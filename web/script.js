document.getElementById("year").innerHTML = new Date().getFullYear();

function toggleDark() {
  document.body.classList.toggle("dark");
}

function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let result = document.getElementById("result");

  if (name === "") {
    result.innerHTML = "Error: Name is required.";
    result.style.color = "red";
    return false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    result.innerHTML = "Error: Enter a valid email.";
    result.style.color = "red";
    return false;
  }
  if (message.length < 10) {
    result.innerHTML = "Error: Message must be at least 10 characters.";
    result.style.color = "red";
    return false;
  }
  result.innerHTML = "Success! Message sent.";
  result.style.color = "green";
  return false;
}