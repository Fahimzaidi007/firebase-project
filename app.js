
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";


const firebaseConfig = {
    apiKey: "AIzaSyBjgtsgweQNBkPwQwkGVYsk-7EdatlE2_4",
    authDomain: "test-71703.firebaseapp.com",
    projectId: "test-71703",
    storageBucket: "test-71703.appspot.com",
    messagingSenderId: "1071107281166",
    appId: "1:1071107281166:web:19f00f14e906721275475f",
    measurementId: "G-M93R1S9671"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("sbtn").addEventListener("click", () => {
  const email = document.getElementById("semail").value;
  const password = document.getElementById("spassword").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(userCredential => {
      alert("Sign Up Successful!");
      console.log("User:", userCredential.user);

      // Optional: Show a success modal and redirect afterwards
      if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
          e.preventDefault();
          Swal.fire({
            icon: 'success',
            title: 'Signup Successful',
            text: 'Redirecting to login...',
            confirmButtonText: 'OK'
          }).then(() => {
            window.location.href = '/login/login.html';
          });
        });
      }
    })
    .catch(error => {
      alert("Error: " + error.message);
    });
});


















