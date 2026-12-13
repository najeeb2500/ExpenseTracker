const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');

const app = express();
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(express.json());

//temporary test route
app.post('/api/test', (req, res) => {
    console.log(req.body);
    
    res.json({ message: 'hello backend', data: req.body });
});

//auth routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);


connectDB().then(() => {
    app.listen(5000, () => {
    console.log('Server running on port 5000');
});
});