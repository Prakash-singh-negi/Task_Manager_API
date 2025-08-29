const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

const authroutes = require('./routes/auth');
const taskroutes = require('./routes/tasks');

app.use('/api/auth',authroutes);
app.use('/api/tasks',taskroutes);

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("Mongodb connected")).catch((err)=> console.log(err));

app.listen(5000, () => console.log("server running on port 5000")
)
