// Stored credentials (like a fake database)
let storedUsername = "admin";
let storedPassword = "12345";

// Ask user for login details
let enteredUsername = prompt("Enter your username:");
let enteredPassword = prompt("Enter your password:");

// Check login
if (enteredUsername === storedUsername && enteredPassword === storedPassword) {
  alert("Login Successful ✅");
} else {
  alert("Invalid username or password ❌");
}
