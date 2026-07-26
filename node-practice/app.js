require('dotenv').config()
const express = require('express')

const app = express()

app.use(express.json())

//This is Middleware.
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next()
})

app.get('/',(req,res)=>{
    res.send('Hello from Express!')
})
app.get('/about',(req,res)=>{
    res.send('The About Page')
})
app.get('/users',(req,res)=>{
  const users = [
    {id:1, name: "Ashabh"},
    {id:2, name: "Eren"},
    {id:3, name: "Gojo"}
  ]
  res.json(users)
})
app.get('/users/:id',(req,res)=>{
    const id = req.params.id
    res.json({message: `Getting user with id: ${id}`})
    console.log(id);
    
})


//Creating Data
app.post('/users',(req,res)=>{
    const newUser = req.body
    console.log(newUser);
    res.json({message: 'User Created!',user: newUser})
})


//Updating a Data
app.put('/users/:id',(req,res)=>{
    const id = req.params.id
    const updatedUser = req.body
    res.json({message: `User ${id} Updated`,user: updatedUser})
})


//Delete
app.delete("/users/:id",(req,res)=>{
    const id = req.params.id
    res.json({message: `User ${id} Deleted`})
})

const PORT = process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log(`Server Running on Port ${PORT}`);
})
