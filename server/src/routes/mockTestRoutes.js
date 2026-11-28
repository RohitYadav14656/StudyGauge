import express from 'express';
import {
  createMockTest,
  getMockTests,
  getMockTestById,
  getQuickMockQuiz,
  submitQuickMockQuiz,
} from '../controllers/mockTestController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { createMockTestSchema } from '../validations/mockTestValidation.js';

const router = express.Router();

router.use(protect);

router.get('/quiz', getQuickMockQuiz);
router.post('/submit-quiz', submitQuickMockQuiz);

router
  .route('/')
  .post(validate(createMockTestSchema), createMockTest)
  .get(getMockTests);

router.route('/:id').get(getMockTestById);

export default router;
