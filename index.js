// Added a simple login simulation feature

function greet(name) {
  return `Hi ${name}, this is from feature-1 branch 👋`;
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
