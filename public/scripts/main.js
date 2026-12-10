 export async function fetchData(route = '', data = {}, methodType) {
    const response = await fetch(`http://localhost:3000${route}`, {
        method: methodType, // *POST, PUT, DELETE, etc.
        headers: {
            'Content-Type': 'application/json'
        },
        body: methodType !== "GET" ? JSON.stringify(data) : undefined
    });
    if(response.ok) {
        return await response.json();
    } else {
        throw await response.json();
    }
}

export function setCurrentUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

export function getCurrentUser(){
    return JSON.parse(localStorage.getItem('user'));
}

export function removeCurrentUser(){
    localStorage.removeItem('user');
}

const nav = document.querySelector('.navigation-bar');

if (nav) {
    if (getCurrentUser()) {
        nav.innerHTML = `
            <ul>
                <li><a href="index.html"><i class="fa-solid fa-house"></i>HOME</a></li>
                <li><a href="reservForm.html"><i class="fa-solid fa-calendar-days"></i>BOOK NOW</a></li>
                <li><a href="myReservations.html"><i class="fa-solid fa-list-check"></i>MY RESERVATIONS</a></li>
                <li><a href="updateReservation.html"><i class="fa-solid fa-pen-to-square"></i>UPDATE MY RESERVATION</a></li>
                <li><a href="updatePassword.html"><i class="fa-solid fa-key"></i>UPDATE PASSWORD</a></li>
                <li><a href="#" id="logout"><i class="fa-solid fa-right-from-bracket"></i>LOGOUT</a></li>
                <li><a href ="#" id="delete"><i class="fa-solid fa-user-xmark"></i>DELETE ACCOUNT</a></li>
            </ul>
        `;

        const logoutBtn = document.getElementById("logout");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", (e) => {
                e.preventDefault();
                removeCurrentUser();
                window.location.href = "login.html";
            });
        }

        const deleteBtn = document.getElementById("delete");
        if (deleteBtn) {
            deleteBtn.addEventListener("click", (e) => {
                e.preventDefault();
                let user = getCurrentUser();
                if (!user) return;

                if (confirm("Are you sure you want to delete your account and all reservations?")) {
                    fetchData('/users/delete', { userID: user.userID || user.userId }, "DELETE")
                    .then((data) => {
                        if (!data.message) {
                            removeCurrentUser();
                            alert("Your account has been deleted.");
                            window.location.href = "register.html";
                        }
                    })
                    .catch((err) => {
                        alert(err.message);
                    });
                }
            });
        }

    } else {
        nav.innerHTML = `
            <ul>
                <li><a href="index.html"><i class="fa-solid fa-house"></i>HOME</a></li>
                <li><a href="https://soyuzivka.com/" target="_blank"><i class="fa-solid fa-signs-post"></i>ABOUT US</a></li>
                <li><a href="login.html"><i class="fa-solid fa-right-to-bracket"></i>LOGIN</a></li>
                <li><a href="register.html"><i class="fa-solid fa-user-plus"></i>SIGN UP</a></li>
            </ul>
        `;
    }
}
