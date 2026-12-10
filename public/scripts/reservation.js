import { fetchData, getCurrentUser } from "./main.js";

let reservForm = document.getElementById("reservForm");
if(reservForm) reservForm.addEventListener('submit', create);


 function create(e){

    e.preventDefault();
    const user = getCurrentUser();
    if(!user){
        alert("You must be logged in to make a reservation!");
        window.location.href = "login.html";
        return;
    }

    let date = document.getElementById("date").value;
    let description = document.getElementById("description").value;

    const reserv_form = {
        userID: user.userID,
        reservationDate: date,
        description: description
    }

    console.log(reserv_form)

    fetchData('/reservations/create', reserv_form, "POST")
        .then(data => {
            if (!data.message) {
                alert("Reservation created!");
                window.location.href = "myReservations.html";
            }
        })
        .catch(err => {
            let errorSection = e.target.querySelector(".error");
            if (errorSection) {
                errorSection.innerText = err.message;
            } else {
                alert(err.message);
            }
        });

 }

let reservationsContainer = document.getElementById("reservations-list");

if (reservationsContainer) {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
    } else {
        myReservations(user.userID);
    }
}
async function myReservations(userID) {
    try {
        const reservations = await fetchData(`/reservations/user/${userID}`, undefined, "GET");

        if (reservations.length === 0) {
            reservationsContainer.innerHTML = "<p>You have no reservations yet.</p>";
            return;
        }

        reservationsContainer.innerHTML = reservations.map(res => `
            <div class="reservation-card">
                <p><strong>Date:</strong> ${res.reservationDate.split("T")[0]}</p>
                <p><strong>Description:</strong> ${res.description || "No description"}</p>
            </div>
        `).join("");
    } catch (err) {
        reservationsContainer.innerHTML = `<p class="error">${err.message}</p>`;
    }
}

let updateResForm = document.getElementById("updateResForm");
if (updateResForm) {
    const user = getCurrentUser();
    if (!user) window.location.href = "login.html";

    updateResForm.addEventListener("submit", updateReservation);
}

function updateReservation(e) {
    e.preventDefault();
    const user = getCurrentUser();

    const updatedRes = {
        userID: user.userID,
        oldDate: document.getElementById("oldDate").value,
        newDate: document.getElementById("newDate").value,
        description: document.getElementById("newDescription").value
    };

    fetchData('/reservations/update', updatedRes, "PUT")
        .then(data => {
            if (!data.message) {
                alert("Reservation updated!");
                window.location.href = "myReservations.html";
            }
        })
        .catch(err => {
            alert(err.message);
        });
}

const deleteResForm = document.getElementById("deleteResForm");
if (deleteResForm) {
    deleteResForm.addEventListener("submit", deleteReservation);
}

function deleteReservation(e) {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    const reservationDate = document.getElementById("deleteDate").value;

    if (confirm("Are you sure you want to delete this reservation?")) {
        fetchData('/reservations/delete', {
            userID: user.userID || user.userId,
            reservationDate: reservationDate
        }, "DELETE")
        .then(data => {
            if (!data.message) {
                alert("Reservation deleted!");
                window.location.href = "myReservations.html";
            }
        })
        .catch(err => {
            alert(err.message);
        });
    }
}