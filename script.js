// Form validation
document.getElementById("myForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("username").value;
  const message = document.getElementById("formMessage");

  if (name === "") {
    message.textContent = "Please enter your name.";
  } else {
    message.textContent = "Hello, " + name + "!";
  }
});

// Click counter
let count = 0;
document.getElementById("clickMe").addEventListener("click", function() {
  count++;
  document.getElementById("count").textContent = count;
});

// Change background color
document.getElementById("changeColor").addEventListener("click", function() {
  document.body.style.backgroundColor = "#d0f0c0";
});
