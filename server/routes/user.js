const express = require("express")
const User = require("../models/user.js")
const router = express.Router()

.get('/getAllUsers', async (req, res) => {
    try{
        const users = await User.getAllUsers()
        res.send({...users, password: undefined})
    }catch(err){
        res.status(401).send({message: err.message})
    }
})

.post('/register', async (req, res) => {
    try {
        const user = await User.register(req.body)
        res.send({...user, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

.post('/login', async (req, res) => {
    try {
        const user = await User.login(req.body)
        res.send({...user, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})


module.exports = router