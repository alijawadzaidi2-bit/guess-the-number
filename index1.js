let randomNum = Math.floor(Math.random() * 100);

function checkNumber() {
  let userValue = Number(document.getElementById("userinput").value);
  let result = document.getElementById("result");

  if (userValue === "") {
    result.textContent = "Please enter a number!";
  } 
  else if (userValue === randomNum) {
    result.textContent = "🎉 Correct!";
  } 
  else if (userValue > randomNum) {
    result.textContent = "Too high!";
  } 
  else {
    result.textContent = "Too low!";
  }
}