import './style.css';

function onSubmit(e) {
  e.preventDefault();
  const FROM_NAME = document.getElementById("FROM_NAME");
  FROM_NAME.value = "";
  const FROM_EMAIL = document.getElementById("FROM_EMAIL");
  FROM_EMAIL.value = "";
  const FROM_PASS = document.getElementById("FROM_PASS");
  FROM_PASS.value = "";
  const OUT = document.getElementById("OUT");
  OUT.innerHTML = "Sikeres regisztráció";
}

const FROM = document.getElementById("FORM");
FROM.addEventListener("submit", onSubmit);