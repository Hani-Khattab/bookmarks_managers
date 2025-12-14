const params = new URLSearchParams(location.search);
const id = params.get("id");

const sites = JSON.parse(localStorage.getItem("sites"));


document.querySelector(".siteName").textContent = sites[id].Name;
document.querySelector(".siteUrl").textContent = sites[id].url;
document.querySelector(".UserEmail").textContent = sites[id].email;
document.querySelector(".UserPassword").textContent = sites[id].password;