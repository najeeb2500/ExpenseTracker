const Expense = require('../models/Expense');
const mongoose = require('mongoose');

const addExpense = async (req, res) => {
    const { title, amount,category,date } = req.body;
    const userId = req.user.userId; // Assuming you have user authentication and the user ID is available in req.user

    try {
        const newExpense = new Expense({
            title,
            amount,
            category,
            date,
            user: userId
        });

        const savedExpense = await newExpense.save();
        res.status(201).json(savedExpense);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error adding expense' });
    }

}

const getExpenses = async (req, res) => {
    const userId = req.user.userId;
    try {
        const expenses = await Expense.find({ user: userId })
        .sort({ date: -1 });
        res.status(200).json(expenses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching expenses' });
    }

}

const updateExpense = async (req, res) => {
    const { id } = req.params;
    const { title, amount, category, date } = req.body;
    const userId = req.user.userId;

    try{
      const updatedExpense = await Expense.findOneAndUpdate(
        { _id: id, user: userId },
        { title, amount, category, date },
        { new: true }
       );
       if(!updatedExpense){
        return res.status(404).json({ message: 'Expense not found' });
       }
       res.status(200).json(updatedExpense);
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating expense' });
    }
}

const deleteExpense = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;
    
    try {
        const deletedExpense = await Expense.findOneAndDelete({ _id: id, user: userId });
        if (!deletedExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.status(200).json({ message: 'Expense deleted successfully' });      
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error deleting expense' });
    }

}

const searchExpenses = async (req, res) => {
    const { keyword } = req.query;
    const userId = req.user.userId;

    try {
        const expenses = await Expense.find({
            user: userId,
            title: { $regex: keyword, $options: 'i' }
        });
        res.status(200).json(expenses);
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error searching expenses' });
    }
}

const filterExpenses = async (req, res) => {
      const { category } = req.query; 
      const userId = req.user.userId;
      
      try {
        const expenses = await Expense.find({
          user: userId,
          category: category
        });
        res.status(200).json(expenses);
      }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error filtering expenses' });
      }
}

const filterExpensesByDate = async (req, res) => {
    const { startDate, endDate } = req.query;
    const userId = req.user.userId;

    try {
        const end = new Date(endDate);
        end.setDate(end.getDate() + 1); // Add one day to include the end date in the filter
        const expenses = await Expense.find({
            user: userId,
            date: { $gte: new Date(startDate), $lt: end }
        });
        res.status(200).json(expenses);
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error filtering expenses by date' });
    }
}

const getTotalExpense = async (req, res) => {
    const userId = req.user.userId;
    try{
        const expenses = await Expense.find({ user: userId });
        const total = expenses.reduce((sum, expense)=> sum + expense.amount, 0);
        res.status(200).json({ total });
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error getting total expense' });
    }

     
}

const getMonthlyExpense = async (req, res) => {
    const userId = req.user.userId;
     const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const startOfNextMonth = new Date(startOfMonth);
    startOfNextMonth.setMonth(startOfNextMonth.getMonth() + 1);
    try{
        const expenses = await Expense.find({ date:{
            $gte: startOfMonth,
            $lt: startOfNextMonth
        }, user: userId                                                                                                                         
        });
        const total = expenses.reduce((sum, expense)=> sum + expense.amount, 0);
        res.status(200).json({ total });
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error getting monthly expense' }); 
    }
}

const getCategorySummary = async (req, res) => {
    const userId = req.user.userId;
    try{
        const summary = await Expense.aggregate([
            { $match: { user: new mongoose.Types.ObjectId(userId) } },
            { $group: { _id: "$category", total: { $sum: "$amount" } } },
        ])
        res.status(200).json(summary);
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error getting category summary' });
    }
}

module.exports = {addExpense,getExpenses,updateExpense,deleteExpense,searchExpenses,filterExpenses,filterExpensesByDate,getTotalExpense,getMonthlyExpense,getCategorySummary};