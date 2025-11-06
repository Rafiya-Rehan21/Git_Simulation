// Added a simple login simulation feature

function greet(name) {
  return `Hello ${name}, this message is from feature-2 branch 🌟`;
}

function login(username, password) {
  if (username === "admin" && password === "1234") {
    return "Login successful ✅";
  } else {
    return "Invalid credentials ❌";
  }
}

console.log(greet("Rafiya"));
console.log(login("admin", "1234"));
