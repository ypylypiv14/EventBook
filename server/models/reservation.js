
const con = require("./db_connect");

async function createTable(){
    let sql = 
    `CREATE TABLE IF NOT EXISTS RESERVATION (
    reservationD INT AUTO_INCREMENT PRIMARY KEY,
    userID INT NOT NULL,
    eventID INT NULL,
    venueID INT NULL,
    coordinatorID INT NULL,
    reservationDate DATE NOT NULL,
    description TEXT NOT NULL,
    timeCreated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT userFK FOREIGN KEY (userID) REFERENCES USER(userID) ON DELETE CASCADE,
    CONSTRAINT eventFK FOREIGN KEY (eventID) REFERENCES EVENT(eventID),
    CONSTRAINT venueFK FOREIGN KEY (venueID) REFERENCES VENUE(venueID),
    CONSTRAINT coordinatorFK FOREIGN KEY (coordinatorID) REFERENCES USER(userID)
);`

    await con.query(sql)

}

async function reservExists(reserv) {
    let sql = `
      SELECT * FROM Reservation 
      WHERE reservationDate=?
    `
    let creserv = await con.query(sql, [reserv.reservationDate])
    return creserv[0]
}

async function create(reserv){
    let creserv = await reservExists(reserv)
    if(creserv) throw Error("This date is already booked!")

    let sql = `
      INSERT INTO Reservation(userID, reservationDate, description)
      VALUES(?, ?, ?)
    `

    await con.query(sql, [reserv.userID, reserv.reservationDate, reserv.description])

    creserv = await reservExists(reserv)
    return creserv
}

async function getAllReserv(){
   let sql = "SELECT reservationID, userID, reservationDate, description, timeCreated FROM RESERVATION;";
    return await con.query(sql);
}

async function getReservationsByUser(userID) {
    let sql = "SELECT reservationDate, description FROM RESERVATION WHERE userID = ? ORDER BY reservationDate ASC;";
    return await con.query(sql, [userID]);
}

async function updateReservation(res) {
    let checkSql = "SELECT * FROM RESERVATION WHERE userID = ? AND reservationDate = ?";
    let rows = await con.query(checkSql, [res.userID, res.oldDate]);
    if (!rows[0]) throw Error("No reservation found for you on that date!");

    let updateSql = "UPDATE RESERVATION SET reservationDate = ?, description = ? WHERE userID = ? AND reservationDate = ?";
    await con.query(updateSql, [res.newDate, res.description, res.userID, res.oldDate]);

    return { success: "Reservation updated" };
}

async function deleteReservation(res) {
    let checkSql = "SELECT * FROM RESERVATION WHERE userID = ? AND reservationDate = ?";
    let rows = await con.query(checkSql, [res.userID, res.reservationDate]);
    if (!rows[0]) throw Error("No reservation found for you on that date!");

    let deleteSql = "DELETE FROM RESERVATION WHERE userID = ? AND reservationDate = ?";
    await con.query(deleteSql, [res.userID, res.reservationDate]);
}

createTable()

module.exports = {getAllReserv, create, getReservationsByUser, updateReservation, deleteReservation}
