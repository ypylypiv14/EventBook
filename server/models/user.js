const users = [
    {
        username: "bobby",
        password: "badpassword"
    },
    {
        username: "cathy123",
        password: "icecream"  
    },
    {
        username: "spongebob",
        password: "patrick"
    }
]

function getAllUsers(){
    return users;
}

module.exports = {getAllUsers}
