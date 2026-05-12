document.getElementById("registerForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    // Get form values
    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    // Create object
    let user = {

        name:name,
        email:email,
        password:password

    };

    // AJAX POST Method
    let xhr = new XMLHttpRequest();

    xhr.open("POST",
    "https://jsonplaceholder.typicode.com/posts",
    true);

    xhr.setRequestHeader(
    "Content-Type",
    "application/json"
    );

    xhr.onload = function(){

        if(xhr.status == 201){

            // Get existing users
            let users =
            JSON.parse(localStorage.getItem("users"))
            || [];

            // Push new user
            users.push(user);

            // Store back to local storage
            localStorage.setItem(
            "users",
            JSON.stringify(users)
            );

            alert("Registration Successful");

            document.getElementById(
            "registerForm"
            ).reset();

        }

    };

    // Send data
    xhr.send(JSON.stringify(user));

});