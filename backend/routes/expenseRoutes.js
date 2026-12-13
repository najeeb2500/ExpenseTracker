const router = require('express').Router();
const authmiddleware = require('../middleware/authMiddleware');
const { addExpense,getExpenses,updateExpense,deleteExpense,searchExpenses,filterExpenses,filterExpensesByDate,getTotalExpense,getMonthlyExpense,getCategorySummary } = require('../controllers/expenseController');

//expense routes
router.post('/', authmiddleware, addExpense);
router.get('/', authmiddleware, getExpenses);
router.get('/search', authmiddleware, searchExpenses);
router.get('/filter', authmiddleware, filterExpenses);
router.get('/filter-date', authmiddleware, filterExpensesByDate);
router.get('/summary/total', authmiddleware, getTotalExpense);
router.get('/summary/monthly', authmiddleware, getMonthlyExpense);
router.get('/summary/category', authmiddleware, getCategorySummary);

//dynamic routes
router.put('/:id', authmiddleware, updateExpense);
router.delete('/:id', authmiddleware, deleteExpense);

router.get('/protected', authmiddleware, (req, res) => {
    res.json({
        message: 'This is a protected route',
        User: req.user
    });
});

module.exports = router;