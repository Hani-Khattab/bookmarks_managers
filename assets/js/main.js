const inputs = document.querySelectorAll(".form-control");
const bookmarkforms = document.querySelector(".bookmarkforms");
const SitesData = document.querySelector(".SitesData");
let sites = JSON.parse(localStorage.getItem("sites") || "[]");
const deleteAllBtn = document.querySelector(".deleteAll");
const searchInput = document.querySelector(".searchInput");
let currentEditIndex = null;

deleteAllBtn.addEventListener("click",()=>{

    localStorage.removeItem("sites");
    sites = [];
    displaySites();
})

// Site Name Validation //
const validateSiteName =()=>{
    const regex = /^[A-Z][a-zA-Z]{2,12}$/;
        if(!regex.test(inputs[0].value)){
         inputs[0].classList.add('is-invalid');
         inputs[0].classList.remove('is-valid');
         document.querySelector(".nameError").textContent = "Inavalid Site Name";
         return false;
    }
    else{
        inputs[0].classList.add('is-valid');
        inputs[0].classList.remove('is-invalid');
        document.querySelector(".nameError").textContent = "";
        return true;
    } 
}
// To Check If Validation Is Running When Users Trying To Write in Site Name Field //
inputs[0].addEventListener("input", validateSiteName);


//  Site URL Validation //
const validateSiteURL =()=>{
    const regex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[A-Za-z]{2,}(\/.*)?$/;
        if(!regex.test(inputs[1].value)){
         inputs[1].classList.add('is-invalid');
         inputs[1].classList.remove('is-valid');
         document.querySelector(".UrlError").textContent = "Inavalid Site URL";
         return false;
    }
    else{
        inputs[1].classList.add('is-valid');
        inputs[1].classList.remove('is-invalid');
        document.querySelector(".UrlError").textContent = "";
        return true;
    } 
}
// To Check If Validation Is Running When Users Trying To Write in Site URL Field //
inputs[1].addEventListener("input", validateSiteURL);


// Email Validation // 
const validateuserEmail =()=>{
const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        if(!regex.test(inputs[2].value)){
         inputs[2].classList.add('is-invalid');
         inputs[2].classList.remove('is-valid');
         document.querySelector(".emailError").textContent = "Inavalid  Email";
         return false;
    }
    else{
        inputs[2].classList.add('is-valid');
        inputs[2].classList.remove('is-invalid');
        document.querySelector(".emailError").textContent = "";
        return true;
    }
   
}
inputs[2].addEventListener("input", validateuserEmail);


// Password Validation // 
const validatePassword =()=>{
const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if(!regex.test(inputs[3].value)){
         inputs[3].classList.add('is-invalid');
         inputs[3].classList.remove('is-valid');
         document.querySelector(".passwordError").textContent = "The password must contain an uppercase letter, a lowercase letter, a number, and a symbol, and be at least 8 characters long.";
         return false;
    }
    else{
        inputs[3].classList.add('is-valid');
        inputs[3].classList.remove('is-invalid');
        document.querySelector(".passwordError").textContent = "";
        return true;
    }
   
}
inputs[3].addEventListener("input", validatePassword);




bookmarkforms.addEventListener("submit",(e)=>{
e.preventDefault();

 if(!validateSiteName() || !validateSiteURL() || !validateuserEmail() || !validatePassword())
     return;

validateSiteName();
const site = {
    Name :inputs[0].value,
    url :inputs[1].value,
    email :inputs[2].value,
    password :inputs[3].value,
};
if(currentEditIndex !== null){
        sites[currentEditIndex] = site;
        currentEditIndex = null;
    } else {
        sites.push(site);
    }


localStorage.setItem("sites",JSON.stringify(sites));
displaySites();
bookmarkforms.reset();

});

const displaySites = ()=>{
 const result =  sites.map((site,index)=>
        `<tr>
            
            <td>${index}</td>
            <td>${site.Name}</td>
            <td>${site.url}</td>
            <td><a href="./details.html?id=${index}">details</a></td>
            <td>
            <button class = " btn btn-outline-danger " onclick = "deleteSite(${index})" >Delete</button>
            <button class = " btn btn-outline-warning " onclick = "editSite(${index})" >Edit</button>
            </td>
           
            </tr>
`);
   
    document.querySelector(".SitesData").innerHTML = result.join("");
}

displaySites();

const deleteSite = (index)=>{
        if (confirm("Are you sure you want to delete this site?")) {
    sites.splice(index,1);
    localStorage.setItem("sites",JSON.stringify(sites));
        displaySites();
}
}

const editSite = (index) => {
    const site = sites[index];
    inputs[0].value = site.Name;
    inputs[1].value = site.url;
    inputs[2].value = site.email;
    inputs[3].value = site.password;
    currentEditIndex = index;
};

    



searchInput.addEventListener("input",()=>{
  
    const filterText = searchInput.value.toLowerCase();
    const filtedSite = sites.filter( (site) =>{
        return site.Name.toLowerCase().includes(filterText);
    })

    const result =  filtedSite.map((site,index)=>
        `<tr>
            
            <td>${index}</td>
            <td>${site.Name}</td>
            <td>${site.url}</td>
            <td><a href="./details.html?id=${index}">details</a></td>
            <td>
            <button class = " btn btn-outline-danger " onclick = "deleteSite(${index})" >Delete</button>
            <button class = " btn btn-outline-warning " onclick = "editSite(${index})" >Edit</button>
            </td>
           
            </tr>
`);
   
    document.querySelector(".SitesData").innerHTML = result.join("");
});

