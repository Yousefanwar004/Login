// العناصر
var enterFace = document.querySelector(".all");
var signupName = document.getElementById('signupName');
var signupEmail = document.getElementById('signupEmail');
var signupPassword = document.getElementById('signinPassword');
var sucess=document.getElementById('sucess');
var signinEmail = document.getElementById('signinEmail');
var loginPassword = document.getElementById('loginPassword');

var usersList = JSON.parse(localStorage.getItem('user')) || [];

function signUp() {
  var user = {
    name: signupName.value.trim(),
    email: signupEmail.value.trim().toLowerCase(), 
    pass: signupPassword.value.trim(),
  };

  if (user.name === "" || user.email === "" || user.pass === "") {
    document.querySelector('.required').classList.remove('d-none');
    return;
  }
  else if (
    validateForm(signupEmail) &&
    validateForm(signupName) &&
    validateForm(signupPassword)
  ) {
    document.querySelector('.required').classList.add('d-none');

    var emailExists = usersList.some(u => (u.email || "").toLowerCase() === user.email);

    if (emailExists) {
      document.querySelector('.already-exists').classList.remove('d-none')
      return;
    }

    usersList.push(user);
    localStorage.setItem('user', JSON.stringify(usersList));

    console.log("User signed up:", user);
    sucess.classList.remove('d-none');
    signUpOut();
  }
}


function login() {
    var email = signinEmail.value.trim();
    var pass = loginPassword.value.trim();

    if (email === "" || pass === "") {
        loginPassword.nextElementSibling.classList.remove('d-none');
        return;
    }

    var usersList = JSON.parse(localStorage.getItem('user')) || [];

    var foundUser = usersList.find(u => u.email === email && u.pass === pass);

    if (foundUser) {
        console.log("Welcome", foundUser.name);

        document.querySelector(".navbar").classList.remove("d-none");
        document.querySelector(".all").classList.add("d-none");
        document.querySelector("#username").innerText = "Welcome " + foundUser.name;
        document.querySelector(".vh-100").classList.remove("d-none");
    } else {

        document.querySelector('.cheak').classList.remove('d-none');
    }
}

function signUpEnter() {
    enterFace.firstElementChild.classList.add('d-none');
    enterFace.lastElementChild.classList.remove('d-none');
}

function signUpOut() {
    enterFace.firstElementChild.classList.remove('d-none');
    enterFace.lastElementChild.classList.add('d-none');
}

function logout() {
    document.querySelector(".navbar").classList.add("d-none");
    document.querySelector(".all").classList.remove("d-none");
    document.querySelector(".vh-100").classList.add("d-none");

    signinEmail.value = "";
    loginPassword.value = "";
}


function validateForm(element) {
      
    var regex={
             signupName:/^[a-z0-9_-]{3,15}$/,
             signupEmail:/[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
             signinPassword:/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,


    }
      if (regex[element.id].test(element.value)) {
         element.classList.add('text-danger');
     element.classList.remove('text-danger');
    element.nextElementSibling.classList.add('d-none');
        return true

      }
      else{

    element.classList.add('text-danger');
    element.classList.remove('text-danger');
    element.classList.remove("d-none");
    element.nextElementSibling.classList.remove('d-none');
   return false



      }
     
     


}