require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const User = require('./models/user')

const cors = require('cors')

const app = express()

app.use(cors())


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log('Connection Error: ', err))

app.use(express.json())

// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next()
})

app.get('/', (req, res) => {
    res.send('Hello from Express!')
})

app.get('/about', (req, res) => {
    res.send('The About Page')
})

// GET all users from MongoDB
app.get('/users', async (req, res) => {
    try {
        const users = await User.find()
        res.json(users)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// GET user by ID
app.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        res.json(user)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// POST - Create new user
app.post('/users', async (req, res) => {
    try {
        const newUser = new User(req.body)
        await newUser.save()
        res.json({ message: 'User Created!', user: newUser })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// PUT - Update user
app.put('/users/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        res.json({ message: 'User Updated!', user: updatedUser })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

// DELETE - Delete user
app.delete('/users/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id)
        res.json({ message: `User Deleted!` })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`)
})