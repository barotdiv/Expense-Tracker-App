import mongoose from 'mongoose';
import Expense from '../models/Expense.js';

export const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    const trimmedTitle = typeof title === 'string' ? title.trim() : '';
    const parsedAmount = Number(amount);

    if (!trimmedTitle) {
      return res.status(400).json({ message: 'Title is required' });
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    const expense = await Expense.create({
      title: trimmedTitle,
      amount: parsedAmount,
      category,
      date: date || undefined,
      user: req.user.id
    });
    return res.status(201).json({ expense });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.json({ expenses });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid expense ID' });
    }

    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Not found' });
    if (expense.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const { title, amount, category, date } = req.body;

    if (title !== undefined) {
      const trimmedTitle = typeof title === 'string' ? title.trim() : '';
      if (!trimmedTitle) {
        return res.status(400).json({ message: 'Title cannot be empty' });
      }
      expense.title = trimmedTitle;
    }

    if (amount !== undefined) {
      const parsedAmount = Number(amount);
      if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
        return res.status(400).json({ message: 'Amount must be a positive number' });
      }
      expense.amount = parsedAmount;
    }

    if (category !== undefined) {
      expense.category = category;
    }

    if (date !== undefined) {
      expense.date = date;
    }

    await expense.save();
    return res.json({ expense });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid expense ID' });
    }

    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Not found' });
    if (expense.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await expense.deleteOne();
    return res.json({ message: 'Deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};
