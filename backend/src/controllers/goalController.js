const Goal = require('../models/Goal');

const format = (goal) => ({
  id: goal._id.toString(),
  title: goal.title,
  target: goal.target,
  progress: goal.progress,
  completed: goal.progress >= goal.target
});

const getGoals = async (req, res, next) => {
  try {
    const goals = await Goal.find({ userId: req.userId }).sort({ createdAt: -1 });
    return res.status(200).json({ goals: goals.map(format) });
  } catch (error) {
    next(error);
  }
};

const createGoal = async (req, res, next) => {
  try {
    const goal = await Goal.create({ userId: req.userId, title: req.body.title, target: req.body.target });
    return res.status(201).json({ message: 'Goal created successfully', goal: format(goal) });
  } catch (error) {
    next(error);
  }
};

// Adds one unit of progress, capped at the target.
const incrementProgress = async (req, res, next) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId, $expr: { $lt: ['$progress', '$target'] } },
      { $inc: { progress: 1 } },
      { new: true }
    );
    if (goal) return res.status(200).json({ goal: format(goal) });

    const existing = await Goal.findOne({ _id: req.params.id, userId: req.userId });
    if (!existing) return res.status(404).json({ error: 'Goal not found' });
    return res.status(200).json({ goal: format(existing) });
  } catch (error) {
    next(error);
  }
};

const deleteGoal = async (req, res, next) => {
  try {
    const result = await Goal.deleteOne({ _id: req.params.id, userId: req.userId });
    if (!result.deletedCount) return res.status(404).json({ error: 'Goal not found' });
    return res.status(200).json({ message: 'Goal deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getGoals, createGoal, incrementProgress, deleteGoal };
