import mongoose from 'mongoose';
import MockTest from '../models/MockTest.js';
import PYQ from '../models/PYQ.js';
import PYQAttempt from '../models/PYQAttempt.js';
import Exam from '../models/Exam.js';
import UserExam from '../models/UserExam.js';
import { clearDashboardCache } from '../services/dashboardService.js';

export const getQuickMockQuiz = async (req, res) => {
  try {
    const userId = req.user._id;
    let { examId, count = 5 } = req.query;
    const limit = Math.min(15, Math.max(3, Number(count) || 5));

    if (!examId) {
      const activeUserExam = await UserExam.findOne({ userId, status: 'active' })
        .sort({ updatedAt: -1 })
        .lean();
      if (activeUserExam?.examId) {
        examId = activeUserExam.examId.toString();
      }
    }

    if (!examId || !mongoose.Types.ObjectId.isValid(examId)) {
      return res.status(400).json({ message: 'Please select an exam to start a mock test.' });
    }

    const exam = await Exam.findById(examId).select('name description level').lean();
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    const questions = await PYQ.find({ examId: new mongoose.Types.ObjectId(examId) })
      .populate('subjectId', 'name')
      .populate('topicId', 'name')
      .sort({ year: -1, createdAt: -1 })
      .limit(limit)
      .lean();

    const sanitizedQuestions = questions.map((q) => ({
      _id: q._id,
      questionText: q.questionText,
      difficulty: q.difficulty,
      year: q.year,
      subjectName: q.subjectId?.name || 'General',
      topicName: q.topicId?.name || 'General',
      options: (q.options || []).map(({ _id, text }) => ({ _id, text })),
    }));

    res.json({
      success: true,
      exam,
      durationMinutes: Math.max(5, sanitizedQuestions.length * 2),
      totalMarks: sanitizedQuestions.length * 4,
      questions: sanitizedQuestions,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const submitQuickMockQuiz = async (req, res) => {
  try {
    const userId = req.user._id;
    const { examId, answers = [], totalTimeTakenSeconds = 60 } = req.body;

    if (!examId || !mongoose.Types.ObjectId.isValid(examId)) {
      return res.status(400).json({ message: 'Valid examId is required.' });
    }

    const exam = await Exam.findById(examId).select('name').lean();
    if (!exam) {
      return res.status(404).json({ message: 'Exam not found' });
    }

    const pyqIds = answers.map((a) => a.pyqId).filter((id) => mongoose.Types.ObjectId.isValid(id));
    const pyqs = await PYQ.find({ _id: { $in: pyqIds } })
      .populate('subjectId', 'name')
      .populate('topicId', 'name')
      .lean();

    const pyqMap = new Map(pyqs.map((p) => [p._id.toString(), p]));

    let correct = 0;
    let wrong = 0;
    let questionsAttempted = 0;
    const subjectAgg = new Map();
    const topicAgg = new Map();
    const review = [];

    for (const ans of answers) {
      const pyq = pyqMap.get(String(ans.pyqId));
      if (!pyq) continue;

      const selectedIdx = typeof ans.selectedOptionIndex === 'number' ? ans.selectedOptionIndex : -1;
      const correctIdx = (pyq.options || []).findIndex((o) => o.isCorrect);
      const isAttempted = selectedIdx >= 0;
      const isCorrect = isAttempted && selectedIdx === correctIdx;

      if (isAttempted) {
        questionsAttempted++;
        if (isCorrect) correct++;
        else wrong++;

        // Record/update PYQAttempt so PYQ stats, Analytics, and Recommendations update
        await PYQAttempt.findOneAndUpdate(
          { userId, pyqId: pyq._id },
          {
            userId,
            pyqId: pyq._id,
            selectedOptionIndex: selectedIdx,
            isCorrect,
            timeTakenSeconds: ans.timeTakenSeconds || Math.round(totalTimeTakenSeconds / Math.max(1, answers.length)),
          },
          { upsert: true, new: true }
        );
      }

      const subName = pyq.subjectId?.name || 'General';
      if (!subjectAgg.has(subName)) subjectAgg.set(subName, { total: 0, correct: 0 });
      const sEntry = subjectAgg.get(subName);
      sEntry.total++;
      if (isCorrect) sEntry.correct++;

      const topName = pyq.topicId?.name;
      if (topName) {
        if (!topicAgg.has(topName)) topicAgg.set(topName, { total: 0, correct: 0 });
        const tEntry = topicAgg.get(topName);
        tEntry.total++;
        if (isCorrect) tEntry.correct++;
      }

      review.push({
        pyqId: pyq._id,
        questionText: pyq.questionText,
        subjectName: subName,
        topicName: topName || 'General',
        options: pyq.options.map((o) => o.text),
        selectedOptionIndex: selectedIdx,
        correctOptionIndex: correctIdx,
        isCorrect,
        explanation: pyq.explanation || 'Review the core concept for this topic.',
      });
    }

    const totalQuestions = review.length || answers.length || 1;
    const totalMarks = totalQuestions * 4;
    const obtainedMarks = Math.max(0, correct * 4 - wrong * 1);

    const subjectPerformance = Array.from(subjectAgg.entries()).map(([subject, val]) => ({
      subject,
      score: Math.round((val.correct / val.total) * 100),
    }));

    const topicPerformance = Array.from(topicAgg.entries()).map(([topic, val]) => ({
      topic,
      score: Math.round((val.correct / val.total) * 100),
    }));

    const mockTest = await MockTest.create({
      userId,
      testName: `${exam.name} Quick Mock Test`,
      exam: exam.name,
      date: new Date(),
      totalMarks,
      obtainedMarks,
      questionsAttempted,
      correct,
      wrong,
      timeTaken: Math.max(1, Math.round(totalTimeTakenSeconds / 60)),
      subjectPerformance,
      topicPerformance,
    });

    clearDashboardCache(userId);

    res.status(201).json({
      success: true,
      mockTest,
      review,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createMockTest = async (req, res) => {
  try {
    const {
      testName,
      exam,
      date,
      totalMarks,
      obtainedMarks,
      questionsAttempted,
      correct,
      wrong,
      timeTaken,
      subjectPerformance,
      topicPerformance,
    } = req.body;

    const mockTest = new MockTest({
      userId: req.user._id,
      testName,
      exam,
      date,
      totalMarks,
      obtainedMarks,
      questionsAttempted,
      correct,
      wrong,
      timeTaken,
      subjectPerformance,
      topicPerformance,
    });

    const createdMockTest = await mockTest.save();
    res.status(201).json(createdMockTest);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMockTests = async (req, res) => {
  try {
    const mockTests = await MockTest.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(mockTests);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMockTestById = async (req, res) => {
  try {
    const mockTest = await MockTest.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!mockTest) {
      return res.status(404).json({ message: 'Mock test not found' });
    }

    res.json(mockTest);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
