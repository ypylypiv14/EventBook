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


.get('/user/:userID', async (req, res) => {
    try {
        const reservations = await Reservation.getReservationsByUser(req.params.userID);
        res.send(reservations);
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

router.put('/update', async (req, res) => {
    try {
        const updated = await Reservation.updateReservation(req.body);
        res.send(updated);
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

router.delete('/delete', async (req, res) => {
    try {
        await Reservation.deleteReservation(req.body);
        res.send({ success: "Reservation deleted." });
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

module.exports = router