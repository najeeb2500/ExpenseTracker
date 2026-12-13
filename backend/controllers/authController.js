const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt= require('jsonwebtoken');

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ 
            name, 
            email, 
            password: hashedPassword 
        });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error registering user' });
        
    }
};

//login function

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(200).json({ 
            message: 'Login successful',
            token: token,
            user:{
                name: user.name,
                email: user.email
            }
         });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error logging in user' });
        
    }
    
}

const getCurrentUser = async (req, res)=>{
    
    try{
        const user = await User.findById(req.user.userId).select('-password');
        if(!user){
            return res.status(404).json({message:'User not found'});
        }
        res.status(200).json({user});   
      
    }catch (e){
        console.log(e);
        res.status(500).json({message:'Error'});

    }
}

module.exports = { registerUser, loginUser, getCurrentUser };