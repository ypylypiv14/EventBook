 import { fetchData, setCurrentUser, getCurrentUser, removeCurrentUser} from "./main.js";
 
 let registrationForm = document.getElementById("registrationForm");
 if (registrationForm) {
    registrationForm.addEventListener('submit', register);
  }

 function register(e){

    e.preventDefault();
    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("pswd").value;

    const user = {
        firstName: fname,
        lastName: lname,
        email: email,
        phone: phone,
        password: password
    }

    console.log(user)

   fetchData('/users/register', user, "POST")
   .then (data => {
      if(!data.message) {
         setCurrentUser(data)
         window.location.href = "index.html"
      }
   })
   .catch(err => {
      let errorSection = e.target.querySelector(".error");
        if (errorSection) {
            errorSection.innerText = err.message;
        } else {
            alert(err.message);
        }
   })
 }

 let loginForm = document.getElementById("login");
 if (loginForm) {
    loginForm.addEventListener('submit', login);
  }

 function login(e){

    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("pswd").value;

    const user = {
        email: email,
        password: password
    }

    console.log(user)

   fetchData('/users/login', user, "POST")
   .then (data => {
      if(!data.message) {
         setCurrentUser(data)
         window.location.href = "index.html"
      }
   })
   .catch(err => {
      let errorSection = e.target.querySelector(".error");
        if (errorSection) {
            errorSection.innerText = err.message;
        } else {
            alert(err.message);
        }
   })
 }

 let updateForm = document.getElementById("update");
 if(updateForm){
   let user = getCurrentUser();
   if(!user){
      window.location.href = "login.html"
   }
   updateForm.addEventListener('submit', update);
 }

 function update(e){
   e.preventDefault();
   let user = getCurrentUser();
   let old_pswd = document.getElementById("pswd1").value;
   let new_pswd = document.getElementById("pswd2").value;

   if(!old_pswd || !new_pswd){
      alert("Please fill out both password fields.");
      return;
   }

   if(old_pswd === new_pswd) {
      let errorSection = e.target.querySelector(".error");
      if(errorSection) errorSection.innerText = "New password must be different from old password.";
      return;
   }

   const user_upd = {
      userID: user.userID,
      oldPassword: old_pswd,
      newPassword: new_pswd
   }

   console.log(user_upd)

   fetchData('/users/updatePassword', user_upd, "PUT")
    .then((data) => {
        if (!data.message) {
            removeCurrentUser();
            setCurrentUser(data);
            alert("Password updated successfully!");
            window.location.href = "index.html";
        }
    })
    .catch((err) => {
        let errorSection = e.target.querySelector(".error");
        if (errorSection) {
            errorSection.innerText = err.message;
        } else {
            alert(err.message);
        }
    });
 }


