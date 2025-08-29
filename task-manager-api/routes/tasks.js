const express = require('express')
const Task = require('../models/Task')
const auth = require('../middleware/auth')

const router = express.Router();

router.use(auth);

router.get('/',async (req,res)=>{
    const tasks = await Task.find({user: req.user.userId});
    res.json(tasks)
})

router.post('/',async (req, res)=>{
    const task = await Task.create({...req.body, user: req.user.userId});
    res.status(201).json(task);
});

router.patch('/:id',async (req,res)=>{
    try{
        const task = await Task.findOneAndUpdate(
            {_id: req.params.id, user: req.user.userId},
            req.body,
            {new: true, runValidators: true}
        );

        if(!task){
            return res.status(404).json({msg: 'Task not found'});
        }

        res.json(task);
    } catch(err){
        res.status(500).json({msg: 'something went wrong', error: err.message});
    }
});

router.delete('/:id',async (req,res)=>{
    try{
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.userId
        });

        if(!task){
            return res.status(404).json({msg: 'Task not found'});
        }

        res.json({msg: 'task deleted successfully'});
    }catch(err){
        res.status(500).json({msg: 'Something went wrong', error: err.message});
    }
})

module.exports = router;