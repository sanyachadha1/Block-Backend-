import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
//to load the environment variables from .env file
dotenv.config();
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).send
        ('get api hit!')
});
//to establish the mongodb connection with express server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch((err) => {
        console.log('MongoDB connection failed', err.message);
    })
//create blog schema with title and description
const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
})
const Blog = mongoose.model('Blogs', blogSchema);
//create insert blog API
app.post('/', async (req, res) => {
    //to handle the error using try catch block
    try {
        const blog = await Blog.create(req.body);
        res.status(201).json(blog);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
})
//Read the blogs from mongoDB
app.get('/', async (req, res) => {
    try {
        const Blog = await Blog.find();
        res.status(201).json(blog);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
//delete the blogs by Id 
app.delete('/:id', async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id)
        res.status(200).json(blog)
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
//Update blod by ID
// app.put('/:id',async(req,res)=>{


// try{
//     const blog = await Blog.findByIdAndUpdate(

//     )
// }catch(error){
// console.log(error)
// }
// })
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})
