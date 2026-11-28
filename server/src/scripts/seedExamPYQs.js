import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Exam from '../models/Exam.js';
import Subject from '../models/Subject.js';
import Topic from '../models/Topic.js';
import PYQ from '../models/PYQ.js';

dotenv.config();

const examPYQs = [
  // ===================== UPSC =====================
  {
    examName: 'UPSC',
    subjectShortName: 'GS-1',
    topicName: 'Modern Indian History & Freedom Struggle',
    year: 2023,
    difficulty: 'medium',
    questionText: 'With reference to Indian freedom struggle, which of the following events occurred earliest?',
    options: [
      { text: 'Swadeshi Movement (1905)', isCorrect: true },
      { text: 'Home Rule League Movement (1916)', isCorrect: false },
      { text: 'Non-Cooperation Movement (1920)', isCorrect: false },
      { text: 'Civil Disobedience Movement (1930)', isCorrect: false },
    ],
    explanation: 'The Swadeshi and Boycott Movement began in 1905 in response to the Partition of Bengal by Lord Curzon, predating Home Rule (1916), Non-Cooperation (1920), and Civil Disobedience (1930).',
    tags: ['modern-history', 'swadeshi', 'upsc-prelims'],
  },
  {
    examName: 'UPSC',
    subjectShortName: 'GS-2',
    topicName: 'Indian Constitution & Political System',
    year: 2024,
    difficulty: 'hard',
    questionText: 'Which Article of the Constitution of India empowers the Supreme Court to issue writs for the enforcement of Fundamental Rights?',
    options: [
      { text: 'Article 32', isCorrect: true },
      { text: 'Article 226', isCorrect: false },
      { text: 'Article 136', isCorrect: false },
      { text: 'Article 142', isCorrect: false },
    ],
    explanation: 'Article 32 confers the right to constitutional remedies and empowers the Supreme Court to issue writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari). Article 226 gives writ jurisdiction to High Courts.',
    tags: ['polity', 'fundamental-rights', 'upsc-prelims'],
  },
  {
    examName: 'UPSC',
    subjectShortName: 'GS-1',
    topicName: 'Physical & Human Geography',
    year: 2022,
    difficulty: 'medium',
    questionText: 'Which of the following rivers flows through a rift valley in India?',
    options: [
      { text: 'Narmada', isCorrect: true },
      { text: 'Godavari', isCorrect: false },
      { text: 'Kaveri', isCorrect: false },
      { text: 'Mahanadi', isCorrect: false },
    ],
    explanation: 'The Narmada and Tapi rivers flow westward through rift valleys between the Vindhya, Satpura, and Ajanta ranges before draining into the Arabian Sea.',
    tags: ['geography', 'rivers', 'upsc-prelims'],
  },
  {
    examName: 'UPSC',
    subjectShortName: 'CSAT',
    topicName: 'Reasoning & Numeracy',
    year: 2023,
    difficulty: 'medium',
    questionText: 'A number N leaves remainder 3 when divided by 5 and remainder 2 when divided by 3. What is the smallest positive integer N satisfying this condition?',
    options: [
      { text: '8', isCorrect: true },
      { text: '13', isCorrect: false },
      { text: '11', isCorrect: false },
      { text: '17', isCorrect: false },
    ],
    explanation: 'Numbers leaving remainder 3 mod 5 are 3, 8, 13, 18... Checking mod 3: 3 mod 3 = 0, 8 mod 3 = 2. Thus 8 is the smallest positive integer.',
    tags: ['csat', 'number-system', 'upsc-prelims'],
  },

  // ===================== SSC CGL =====================
  {
    examName: 'SSC CGL',
    subjectShortName: 'SSC-QA',
    topicName: 'Arithmetic Mathematics',
    year: 2024,
    difficulty: 'medium',
    questionText: 'A shopkeeper marks an article 40% above its cost price and allows a discount of 25%. What is his net profit or loss percentage?',
    options: [
      { text: '5% profit', isCorrect: true },
      { text: '15% profit', isCorrect: false },
      { text: '5% loss', isCorrect: false },
      { text: '10% profit', isCorrect: false },
    ],
    explanation: 'Let CP = 100. Marked Price = 140. Selling Price after 25% discount = 140 * 0.75 = 105. Net profit = 5%.',
    tags: ['profit-loss', 'percentage', 'ssc-cgl'],
  },
  {
    examName: 'SSC CGL',
    subjectShortName: 'SSC-QA',
    topicName: 'Advanced Mathematics',
    year: 2023,
    difficulty: 'hard',
    questionText: 'If x + 1/x = 5, what is the value of x³ + 1/x³?',
    options: [
      { text: '110', isCorrect: true },
      { text: '125', isCorrect: false },
      { text: '115', isCorrect: false },
      { text: '140', isCorrect: false },
    ],
    explanation: 'Using identity x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 5³ - 3(5) = 125 - 15 = 110.',
    tags: ['algebra', 'identities', 'ssc-cgl'],
  },
  {
    examName: 'SSC CGL',
    subjectShortName: 'SSC-REAS',
    topicName: 'Verbal Reasoning',
    year: 2024,
    difficulty: 'easy',
    questionText: 'In a certain code language, "COMPUTER" is written as "RFUVQNPC". How is "MEDICINE" written in that code?',
    options: [
      { text: 'EOJDJEFM', isCorrect: true },
      { text: 'EOJDEJFM', isCorrect: false },
      { text: 'MFEJDJOE', isCorrect: false },
      { text: 'NFEDJJOE', isCorrect: false },
    ],
    explanation: 'Reverse the word and shift each inner letter +1 while keeping first/last reversed: COMPUTER reversed is RETUPMOC -> R(+0), E->F, T->U, U->V, P->Q, M->N, O->P, C(+0). Applying the same to MEDICINE (ENICIDEM) gives EOJDJEFM.',
    tags: ['coding-decoding', 'reasoning', 'ssc-cgl'],
  },
  {
    examName: 'SSC CGL',
    subjectShortName: 'SSC-ENG',
    topicName: 'Grammar & Usage',
    year: 2023,
    difficulty: 'easy',
    questionText: 'Select the most appropriate synonym of the word "EPHEMERAL".',
    options: [
      { text: 'Transitory', isCorrect: true },
      { text: 'Eternal', isCorrect: false },
      { text: 'Rigid', isCorrect: false },
      { text: 'Abundant', isCorrect: false },
    ],
    explanation: 'Ephemeral means lasting for a very short time, which is synonymous with transitory.',
    tags: ['vocabulary', 'synonyms', 'ssc-cgl'],
  },
  {
    examName: 'SSC CGL',
    subjectShortName: 'SSC-GA',
    topicName: 'Indian Polity & History',
    year: 2024,
    difficulty: 'medium',
    questionText: 'Who was the Chairman of the Drafting Committee of the Indian Constituent Assembly?',
    options: [
      { text: 'Dr. B.R. Ambedkar', isCorrect: true },
      { text: 'Dr. Rajendra Prasad', isCorrect: false },
      { text: 'Jawaharlal Nehru', isCorrect: false },
      { text: 'Sardar Vallabhbhai Patel', isCorrect: false },
    ],
    explanation: 'Dr. B.R. Ambedkar was appointed Chairman of the 7-member Drafting Committee on 29 August 1947. Dr. Rajendra Prasad was the President of the Constituent Assembly.',
    tags: ['polity', 'constitution', 'ssc-cgl'],
  },

  // ===================== BANKING =====================
  {
    examName: 'Banking',
    subjectShortName: 'BANK-QA',
    topicName: 'Speed Math & Arithmetic',
    year: 2024,
    difficulty: 'medium',
    questionText: 'A sum of Rs. 10,000 is invested at 10% per annum compound interest compounded annually. What is the compound interest earned after 2 years?',
    options: [
      { text: 'Rs. 2,100', isCorrect: true },
      { text: 'Rs. 2,000', isCorrect: false },
      { text: 'Rs. 2,200', isCorrect: false },
      { text: 'Rs. 1,900', isCorrect: false },
    ],
    explanation: 'Amount = 10000 * (1.1)^2 = 12,100. Compound Interest = 12,100 - 10,000 = Rs. 2,100.',
    tags: ['compound-interest', 'banking-quant', 'ibps'],
  },
  {
    examName: 'Banking',
    subjectShortName: 'BANK-QA',
    topicName: 'Data Interpretation',
    year: 2023,
    difficulty: 'medium',
    questionText: 'A train 180 meters long crosses a pole in 9 seconds. What is the speed of the train in km/hr?',
    options: [
      { text: '72 km/hr', isCorrect: true },
      { text: '60 km/hr', isCorrect: false },
      { text: '80 km/hr', isCorrect: false },
      { text: '64 km/hr', isCorrect: false },
    ],
    explanation: 'Speed = 180 / 9 = 20 m/s. Converting to km/hr: 20 * (18/5) = 72 km/hr.',
    tags: ['time-speed-distance', 'banking-quant', 'sbi-po'],
  },
  {
    examName: 'Banking',
    subjectShortName: 'BANK-REAS',
    topicName: 'Logical Reasoning & Syllogisms',
    year: 2024,
    difficulty: 'medium',
    questionText: 'Statements: All banks are institutions. Some institutions are digital. Conclusions: I. Some banks are digital. II. No bank is digital. Which conclusion follows?',
    options: [
      { text: 'Either Conclusion I or II follows', isCorrect: true },
      { text: 'Only Conclusion I follows', isCorrect: false },
      { text: 'Only Conclusion II follows', isCorrect: false },
      { text: 'Both Conclusions I and II follow', isCorrect: false },
    ],
    explanation: 'There is no direct relation between banks and digital, so individually neither I nor II is definite. Because "Some A are B" and "No A is B" form a complementary pair, Either I or II follows.',
    tags: ['syllogism', 'reasoning', 'banking'],
  },
  {
    examName: 'Banking',
    subjectShortName: 'BANK-GA',
    topicName: 'RBI Functions & Monetary Policy',
    year: 2024,
    difficulty: 'easy',
    questionText: 'Which rate is the interest rate at which the Reserve Bank of India (RBI) lends short-term funds to commercial banks against government securities?',
    options: [
      { text: 'Repo Rate', isCorrect: true },
      { text: 'Reverse Repo Rate', isCorrect: false },
      { text: 'Cash Reserve Ratio (CRR)', isCorrect: false },
      { text: 'Statutory Liquidity Ratio (SLR)', isCorrect: false },
    ],
    explanation: 'Repo (Repurchase Option) Rate is the policy rate at which RBI injects short-term liquidity to commercial banks against eligible collateral.',
    tags: ['rbi', 'monetary-policy', 'banking-awareness'],
  },
  {
    examName: 'Banking',
    subjectShortName: 'BANK-GA',
    topicName: 'Banking Products & Technology',
    year: 2023,
    difficulty: 'medium',
    questionText: 'What does "NEFT" stand for in the Indian banking payment system?',
    options: [
      { text: 'National Electronic Funds Transfer', isCorrect: true },
      { text: 'National Electronic Financial Transaction', isCorrect: false },
      { text: 'New Electronic Funds Transfer', isCorrect: false },
      { text: 'National Express Fund Terminal', isCorrect: false },
    ],
    explanation: 'NEFT stands for National Electronic Funds Transfer, a nationwide centralized payment system owned and operated by the RBI.',
    tags: ['payment-systems', 'neft', 'banking-awareness'],
  },

  // ===================== GRE =====================
  {
    examName: 'GRE',
    subjectShortName: 'GRE-QUANT',
    topicName: 'Arithmetic & Algebra',
    year: 2024,
    difficulty: 'medium',
    questionText: 'If 3^(2x - 1) = 27^(x - 2), what is the value of x?',
    options: [
      { text: '5', isCorrect: true },
      { text: '3', isCorrect: false },
      { text: '4', isCorrect: false },
      { text: '7', isCorrect: false },
    ],
    explanation: 'Rewrite 27 as 3^3: 3^(2x - 1) = 3^(3x - 6). Equating exponents: 2x - 1 = 3x - 6 => x = 5.',
    tags: ['exponents', 'algebra', 'gre-quant'],
  },
  {
    examName: 'GRE',
    subjectShortName: 'GRE-QUANT',
    topicName: 'Geometry & Data Analysis',
    year: 2023,
    difficulty: 'hard',
    questionText: 'A fair six-sided die is rolled twice. What is the probability that the sum of the two rolls is 9?',
    options: [
      { text: '1/9', isCorrect: true },
      { text: '1/6', isCorrect: false },
      { text: '1/12', isCorrect: false },
      { text: '5/36', isCorrect: false },
    ],
    explanation: 'Total outcomes = 36. Pairs summing to 9: (3,6), (4,5), (5,4), (6,3) = 4 outcomes. Probability = 4/36 = 1/9.',
    tags: ['probability', 'data-analysis', 'gre-quant'],
  },
  {
    examName: 'GRE',
    subjectShortName: 'GRE-VERBAL',
    topicName: 'Text Completion & Sentence Equivalence',
    year: 2024,
    difficulty: 'hard',
    questionText: 'Far from being _____, the critic\'s review of the debut novel was remarkably nuanced, praising the prose even while faulting the pacing.',
    options: [
      { text: 'monolithic', isCorrect: true },
      { text: 'laudatory', isCorrect: false },
      { text: 'perspicacious', isCorrect: false },
      { text: 'equivocal', isCorrect: false },
    ],
    explanation: '"Far from being ___" sets up a contrast with "remarkably nuanced". Monolithic (uniform, one-sided) contrasts directly with nuanced.',
    tags: ['text-completion', 'vocabulary', 'gre-verbal'],
  },
  {
    examName: 'GRE',
    subjectShortName: 'GRE-VERBAL',
    topicName: 'Text Completion & Sentence Equivalence',
    year: 2023,
    difficulty: 'medium',
    questionText: 'Despite the researcher\'s _____ attempts to replicate the experiment, the anomalous results persisted across all trials.',
    options: [
      { text: 'assiduous', isCorrect: true },
      { text: 'perfunctory', isCorrect: false },
      { text: 'negligent', isCorrect: false },
      { text: 'capricious', isCorrect: false },
    ],
    explanation: '"Despite" indicates contrast: even with diligent/careful ("assiduous") attempts, the anomaly persisted.',
    tags: ['text-completion', 'gre-verbal'],
  },
  {
    examName: 'GRE',
    subjectShortName: 'GRE-QUANT',
    topicName: 'Geometry & Data Analysis',
    year: 2024,
    difficulty: 'medium',
    questionText: 'In a normal distribution with mean 50 and standard deviation 6, approximately what percentage of values lie between 44 and 56?',
    options: [
      { text: '68%', isCorrect: true },
      { text: '95%', isCorrect: false },
      { text: '50%', isCorrect: false },
      { text: '34%', isCorrect: false },
    ],
    explanation: '44 and 56 are exactly 1 standard deviation below and above the mean (50 ± 6). By the empirical rule, ~68% of data lies within ±1 SD.',
    tags: ['statistics', 'normal-distribution', 'gre-quant'],
  },

  // ===================== GMAT =====================
  {
    examName: 'GMAT',
    subjectShortName: 'GMAT-QUANT',
    topicName: 'Problem Solving & Number Properties',
    year: 2024,
    difficulty: 'hard',
    questionText: 'If n is a positive integer and n² is divisible by 72, what is the largest positive integer that must divide n?',
    options: [
      { text: '12', isCorrect: true },
      { text: '24', isCorrect: false },
      { text: '36', isCorrect: false },
      { text: '6', isCorrect: false },
    ],
    explanation: '72 = 2³ × 3². Since n² is divisible by 2³ × 3², n² must have even powers of prime factors, so n² is divisible by 2⁴ × 3² = 144. Taking the square root, n must be divisible by 2² × 3 = 12.',
    tags: ['number-properties', 'divisibility', 'gmat-quant'],
  },
  {
    examName: 'GMAT',
    subjectShortName: 'GMAT-DI',
    topicName: 'Data Sufficiency',
    year: 2024,
    difficulty: 'hard',
    questionText: 'Data Sufficiency: Is x > y? (1) x² > y²  (2) x - y > 0',
    options: [
      { text: 'Statement (2) ALONE is sufficient, but Statement (1) alone is not sufficient', isCorrect: true },
      { text: 'Statement (1) ALONE is sufficient, but Statement (2) alone is not sufficient', isCorrect: false },
      { text: 'BOTH statements TOGETHER are sufficient', isCorrect: false },
      { text: 'EACH statement ALONE is sufficient', isCorrect: false },
    ],
    explanation: 'From (1), (-5)² > 2² gives x = -5 < y = 2, while 5² > 2² gives x > y (not sufficient). From (2), x - y > 0 directly implies x > y (sufficient).',
    tags: ['data-sufficiency', 'inequalities', 'gmat-di'],
  },
  {
    examName: 'GMAT',
    subjectShortName: 'GMAT-VERBAL',
    topicName: 'Critical Reasoning (CR)',
    year: 2023,
    difficulty: 'hard',
    questionText: 'A city reduced bus fares by 30%, expecting total fare revenue to fall. Instead, total revenue rose by 12%. Which of the following best explains this outcome?',
    options: [
      { text: 'The lower fares attracted a sufficient increase in ridership to offset the per-ticket reduction', isCorrect: true },
      { text: 'Bus maintenance costs decreased during the same quarter', isCorrect: false },
      { text: 'Train fares in neighboring cities increased by 10%', isCorrect: false },
      { text: 'Most commuters already held annual transit passes', isCorrect: false },
    ],
    explanation: 'Total revenue = Fare × Ridership. For revenue to rise despite a 30% fare cut, ridership had to increase by more than 42.8% (0.7 × R_new = 1.12 × R_old).',
    tags: ['critical-reasoning', 'paradox', 'gmat-verbal'],
  },
  {
    examName: 'GMAT',
    subjectShortName: 'GMAT-QUANT',
    topicName: 'Problem Solving & Number Properties',
    year: 2023,
    difficulty: 'medium',
    questionText: 'Working alone at a constant rate, Machine A produces 120 widgets in 4 hours, and Machine B produces 120 widgets in 6 hours. How many hours will they take together to produce 120 widgets?',
    options: [
      { text: '2.4 hours', isCorrect: true },
      { text: '2.5 hours', isCorrect: false },
      { text: '3.0 hours', isCorrect: false },
      { text: '5.0 hours', isCorrect: false },
    ],
    explanation: 'Combined rate = 1/4 + 1/6 = 5/12 job/hour. Time = 12/5 = 2.4 hours.',
    tags: ['work-rate', 'gmat-quant'],
  },
  {
    examName: 'GMAT',
    subjectShortName: 'GMAT-DI',
    topicName: 'Integrated Data Insights',
    year: 2024,
    difficulty: 'medium',
    questionText: 'A portfolio allocates 60% to equities (returning 12%) and 40% to bonds (returning 5%). What is the overall weighted return of the portfolio?',
    options: [
      { text: '9.2%', isCorrect: true },
      { text: '8.5%', isCorrect: false },
      { text: '9.8%', isCorrect: false },
      { text: '10.0%', isCorrect: false },
    ],
    explanation: 'Weighted return = 0.60 × 12% + 0.40 × 5% = 7.2% + 2.0% = 9.2%.',
    tags: ['weighted-average', 'gmat-di'],
  },

  // ===================== CAT (extra) =====================
  {
    examName: 'CAT',
    subjectShortName: 'VARC',
    topicName: 'Verbal Ability',
    year: 2023,
    difficulty: 'medium',
    questionText: 'Identify the odd sentence out in a paragraph about urban microclimates: (1) Urban heat islands elevate city temperatures by 2-5°C. (2) Dark asphalt absorbs solar radiation throughout the day. (3) Deep-sea hydrothermal vents support chemosynthetic ecosystems. (4) Expanding urban tree canopy significantly mitigates daytime heat.',
    options: [
      { text: 'Sentence 3', isCorrect: true },
      { text: 'Sentence 1', isCorrect: false },
      { text: 'Sentence 2', isCorrect: false },
      { text: 'Sentence 4', isCorrect: false },
    ],
    explanation: 'Sentences 1, 2, and 4 discuss urban heat islands and mitigation; Sentence 3 discusses deep-sea hydrothermal vents, which is unrelated.',
    tags: ['odd-one-out', 'varc', 'cat'],
  },

  // ===================== NEET (extra) =====================
  {
    examName: 'NEET',
    subjectShortName: 'BIO',
    topicName: 'Human Physiology',
    year: 2024,
    difficulty: 'medium',
    questionText: 'Which part of the human nephron is primarily responsible for the selective reabsorption of nearly 70-80% of electrolytes and water?',
    options: [
      { text: 'Proximal Convoluted Tubule (PCT)', isCorrect: true },
      { text: 'Distal Convoluted Tubule (DCT)', isCorrect: false },
      { text: 'Loop of Henle', isCorrect: false },
      { text: 'Collecting Duct', isCorrect: false },
    ],
    explanation: 'The Proximal Convoluted Tubule (PCT) is lined by simple cuboidal brush-border epithelium, increasing surface area for reabsorption of ~70-80% of electrolytes and water.',
    tags: ['human-physiology', 'excretory-system', 'neet-bio'],
  },
];

const run = async () => {
  await connectDB();
  console.log('Connected to DB. Seeding exam-specific PYQs and linking topics...');

  let inserted = 0;
  for (const q of examPYQs) {
    const exam = await Exam.findOne({ name: new RegExp(`^${q.examName}$`, 'i') });
    if (!exam) {
      console.log(`Exam ${q.examName} not found, skipping`);
      continue;
    }

    const subject = await Subject.findOne({ examId: exam._id, shortName: q.subjectShortName })
      || await Subject.findOne({ examId: exam._id });

    let topic = null;
    if (subject && q.topicName) {
      topic = await Topic.findOne({ subjectId: subject._id, name: new RegExp(q.topicName, 'i') });
    }
    if (!topic && subject) {
      topic = await Topic.findOne({ subjectId: subject._id });
    }

    const existing = await PYQ.findOne({ questionText: q.questionText });
    if (!existing) {
      await PYQ.create({
        examId: exam._id,
        subjectId: subject?._id,
        topicId: topic?._id,
        year: q.year,
        questionText: q.questionText,
        options: q.options,
        explanation: q.explanation,
        difficulty: q.difficulty,
        tags: q.tags,
      });
      inserted++;
    } else if (!existing.topicId && topic) {
      existing.topicId = topic._id;
      await existing.save();
    }
  }

  // Backfill topicId on any existing PYQs missing topicId
  const pyqsMissingTopic = await PYQ.find({ topicId: { $in: [null, undefined] } });
  let backfilled = 0;
  for (const pyq of pyqsMissingTopic) {
    if (pyq.subjectId) {
      const topic = await Topic.findOne({ subjectId: pyq.subjectId });
      if (topic) {
        pyq.topicId = topic._id;
        await pyq.save();
        backfilled++;
      }
    } else if (pyq.examId) {
      const topic = await Topic.findOne({ examId: pyq.examId });
      if (topic) {
        pyq.topicId = topic._id;
        await pyq.save();
        backfilled++;
      }
    }
  }

  console.log(`Inserted ${inserted} new PYQs, backfilled topicId on ${backfilled} existing PYQs.`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
