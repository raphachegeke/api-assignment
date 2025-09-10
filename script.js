// Difference between functions and methods
{
    function sayHi() {
        console.log("Hi Leon! This is a function");
    }
    sayHi();

    let dog = {
        name: "Max",
        bark: function () {
            console.log("Woof! My name is " + this.name, "and this is an object");
        }
    };
    dog.bark();
}

//THE CAROUSEL
{
    let images = [
        "https://raw.githubusercontent.com/raphachegeke/iriaini/refs/heads/main/images/gallery/gallery1.jpg",
        "https://raw.githubusercontent.com/raphachegeke/iriaini/refs/heads/main/images/gallery/gallery2.jpg",
        "https://raw.githubusercontent.com/raphachegeke/iriaini/refs/heads/main/images/gallery/gallery3.jpg",
        "https://raw.githubusercontent.com/raphachegeke/iriaini/refs/heads/main/images/gallery/gallery4.jpg",
    ];
    let index = 0;
    let slide = document.getElementById("slide");
    function showSlide() {
        slide.src = images[index];
    }
    function prevSlide() {
        index = (index - 1 + images.length) % images.length;
        showSlide();
    }
    function nextSlide() {
        index = (index + 1 + images.length) % images.length;
        showSlide();
    }
    setInterval(nextSlide, 5000)

}

// If statement and switchcase
{
    // if statement 
    let score = 90
    if (score >= 90) {
        console.log("Grade A");
    } else if (score >= 50) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }

    // switchcase
    let color = "red"
    switch (color) {
        case "red":
            console.log("Stop!");
            break;
        case "green":
            console.log("Go!");
            break;
        case "yellow":
            console.log("Slow down!");
            break;
        default:
            console.log("Not a traffic light color");
    }
}

// increment and decrement
{
    // incrementing in for loop
    for (let i = 0; i < 5; i++) {
        console.log("Number: " + i);
    }


    // decrementing in while loop
    let i = 5;
    while (i > 0) {
        console.log("Countdown: " + i);
        i--; // subtract 1 each time
    }

    // incrementing and decrementing in for each loop
    let numbers = [1, 2, 3];

    numbers.forEach(num => {
        let inc = num++;   // increments after using value
        let dec = num--;   // decrements after using value
        console.log("Start: " + num + " | After ++: " + (num + 1) + " | After --: " + (num - 1));
    });
}

//fetching all posts from the link in postsUrl Variable
{
    let postsUrl = "https://jsonplaceholder.typicode.com/posts";
    let postList = document.getElementById("posts");
    let filteredPostList = document.getElementById("filteredPosts")

    fetch(postsUrl)
        .then(response => response.json())
        .then(data => {
            console.log("All Posts: ", data)

            data.forEach(post => {
                let listposts = document.createElement("li");
                listposts.textContent = post.title;
                postList.appendChild(listposts);
            })

            let filteredPosts = data.slice(0, 5)
            console.log("Filtered Posts", filteredPosts)
            filteredPosts.forEach(posts => {
                let listfilteredposts = document.createElement("li");
                listfilteredposts.textContent = posts.title;
                filteredPostList.appendChild(listfilteredposts)
            })
        })
}

//fetching all users from the link in usersUrl Variable
{
    let usersUrl = "https://jsonplaceholder.typicode.com/users";
    let userList = document.getElementById("users");
    let filteredUserList = document.getElementById("filteredUsers")

    fetch(usersUrl)

        // changes the fetched data into a json format
        .then(response => response.json())

        // logs the data received to the console
        .then(data => {
            console.log("All users: ", data);
            // function to sort data for each user from the response
            data.forEach(user => {

                // added a variable to create an <li> element
                let listusers = document.createElement("li");

                // the text content in the <li> contains user's name and email
                listusers.textContent = user.name + ": " + user.email

                // adds the <li> inside the <ol>
                userList.appendChild(listusers)
            });

            // filtering users using ".slice"
            let filteredUsers = data.slice(5, 9);
            console.log("Filtered Users: ", filteredUsers)
            filteredUsers.forEach(user => {
                let listfilteredusers = document.createElement("li");
                listfilteredusers.textContent = user.name;
                filteredUserList.appendChild(listfilteredusers)
            })
        })
}

