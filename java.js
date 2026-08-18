document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Form ko direct refresh hone se rokne ke liye

        const rollno = document.getElementById("rollno").value.trim();
        const name = document.getElementById("name").value.trim();
        const password = document.getElementById("password").value.trim();

        // Basic validation check
        if (rollno === "" || name === "" || password === "") {
            alert("Kripya sabhi zaroori fields (Roll No, Name, Password) bharein!");
            return;
        }

        // Success message
        alert("Student Registration Successfully Ho Gaya!");
        form.reset(); // Form clear karne ke liye
    });
});