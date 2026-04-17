function closePopup() {
    // document.getElementById("popup").style.display = "none";
   let popup= document.getElementById("popup");
    popup.style.display = "none";
    popup.style.pointerEvents = "none";
}

function loginUser() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email !== "" && password !== "") {

        localStorage.setItem("isLoggedIn", "true");

        document.getElementById("popup").style.display = "none";

    } else {

        alert("Please enter email and password");

    }

}
window.onload = function () {

    let popup = document.getElementById("popup");

    if (popup) {

        if (localStorage.getItem("isLoggedIn") !== "true") {

            popup.style.display = "flex";

        }

    }
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

function togglePassword() {
    let pass = document.getElementById("password");

    if (pass.type === "password") {
        pass.type = "text";
    } else {
        pass.type = "password";
    }
}
   