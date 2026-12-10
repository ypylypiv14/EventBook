const express = require("express")
const app = express()
require("dotenv").config()

app.use(express.json())
app.use(express.static('public'));

const userRoutes = require("./server/routes/user")
const reservRoutes = require("./server/routes/reservation")

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");  
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");  
    next();
  });

app.use("/users", userRoutes)
app.use("/reservations", reservRoutes)


const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`))