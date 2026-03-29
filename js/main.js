
 // ✅ User array OUTSIDE the submit handler
    const users = [];

    const form = document.getElementById("signupForm");
    const msg=document.getElementById('msg')

    form.addEventListener("submit", function(event) {
      event.preventDefault();

      // Get input values
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;


      // Create user object
      const user = {
        name: name,
        email: email,
      };

      // Add user to array
      users.push(user);

      console.log("Users:", users);

      // Clear form
      form.reset();
    });


    