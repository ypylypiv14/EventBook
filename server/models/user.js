const bcrypt = require("bcrypt")
const con = require("./db_connect");

async function createTable(){
    let sql = 
    `CREATE TABLE IF NOT EXISTS USER (
    userID INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'CLIENT',
    timeCreated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );`

    await con.query(sql)

}

async function userExists(user) {
    let sql = `
      SELECT * FROM User 
      WHERE email=?
    `
    let cuser = await con.query(sql, [user.email])
    return cuser[0]
}

//Create/Register function
async function register(user){
    let cuser = await userExists(user)
    if(cuser) throw Error("Email already in use!")
    
    let hashedPassword = await bcrypt.hash(user.password, 10)
    
    let sql = `
      INSERT INTO User(firstName, lastName, email, phone, password)
      VALUES(?, ?, ?, ?, ?)
    `

    await con.query(sql, [user.firstName, user.lastName, user.email, user.phone, hashedPassword])

    cuser = await userExists(user)
    return cuser
}

async function login(user) {
    let cuser = await userExists(user)
    if(!cuser) throw Error("Email not in use!")
    
    let match = await bcrypt.compare(user.password, cuser.password)
    if(!match) throw Error("Password incorrect!")
        
    return cuser    
}

async function getAllUsers(){
   let sql = "SELECT userID, firstName, lastName, email, phone, role, timeCreated FROM USER;";
    return await con.query(sql);
}

createTable()

module.exports = {getAllUsers, register, login}
