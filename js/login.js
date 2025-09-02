function validateLogin() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("All fields are required!");
    return false;
  }
  sessionStorage.setItem("username", username);

  return true;
}
