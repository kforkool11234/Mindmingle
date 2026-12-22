const express = require('express');
const { body } = require('express-validator');
const goalController = require('../controllers/goalController');
const achievementController = require('../controllers/achievementController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.get('/goals', auth, goalController.getGoals);

router.post(
  '/goals',
  auth,
  [
    body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
    body('target').isInt({ min: 1, max: 1000 }).withMessage('Target must be a whole number between 1 and 1000').toInt()
  ],
  validate,
  goalController.createGoal
);

router.post('/goals/:id/progress', auth, validateObjectId(), goalController.incrementProgress);
router.delete('/goals/:id', auth, validateObjectId(), goalController.deleteGoal);

router.get('/achievements', auth, achievementController.getAchievements);

module.exports = router;
