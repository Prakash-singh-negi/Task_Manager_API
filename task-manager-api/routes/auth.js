const express = require('express');
const jwt = require('jsonwebtoken');
const User =  require('../models/User');

const router = express.Router();

router.post('/register', async (req,res)=>{
    const {username,password} = req.body;
    try{
        const user = await User.create({ username, password});
        res.status(201).json({ msg: 'User Created'});
    }catch(err){
        res.status(400).json({ error: err.message});
    }
});

router.post('/login', async (req,res)=>{
    const {username,password} = req.body;
    const user = await User.findOne({username});
    if(!user || !(await user.comparePassword(password))){
        return res.status(401).json({msg: 'Invalid credentials'});
    }

    const token = jwt.sign({ userId: user._id},process.env.JWT_SECRET,{expiresIn: '1h'});

    res.json({token});
})


module.exports = router;