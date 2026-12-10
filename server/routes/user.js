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

.put('/updatePassword', async (req, res) => {
    try {
        const user = await User.updatePassword(req.body);
        res.send({ ...user, password: "****" });
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

router.delete('/delete', async (req, res) => {
    try {
        await User.deleteUser(req.body.userID);
        res.send({ success: "Account deleted" });
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

module.exports = router