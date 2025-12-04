const express = require('express');
const { default: mongoose } = require('mongoose');
const app = express();
const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/auth');

app.use(express.json());
mongoose.connect("mongodb+srv://mongoOne1:mongoOne1@mongoone11.ws8lhk3.mongodb.net/?appName=mongoOne11")


app.use('/api/auth', authRoutes);
app.use('/tasks', taskRoutes);


app.listen(3000,()=>{
    console.log('Hello Im Port 3000')
});