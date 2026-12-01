const express = require("express")
const Reservation = require("../models/reservation.js")
const router = express.Router()


.get('/getAllReserv', async (req, res) => {
    try{
        const reservs = await Reservation.getAllReserv()
        res.send(reservs)
    }catch(err){
        res.status(401).send({message: err.message})
    }
})

.post('/create', async (req, res) => {
    try {
        const reserv = await Reservation.create(req.body)
        res.send(reserv)
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

module.exports = router