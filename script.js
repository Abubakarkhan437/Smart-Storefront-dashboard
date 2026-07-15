// Text & input elements
const signText = document.getElementById("signText");
const nameInput = document.getElementById("nameInput");
const changeNameBtn = document.getElementById("changeNameBtn");

// status toggle elemets

const statusBadge = document.getElementById("statusBadge");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");

// Theme Changing elements

const shopSign = document.getElementById("shopSign");
const btnBlue = document.getElementById("btnBlue");
const btnEmerald = document.getElementById("btnEmerald");
const btnPink = document.getElementById("btnPink");

// update sign text & reset input

changeNameBtn.addEventListener("click",function(){
    const newName = nameInput.value;
    
    if (newName.trim() !== ""){
        signText.innerText = newName;
        nameInput.value = "";    //clears the input
    }
});

// toggle status open/closed

changeNameBtn.addEventListener("click",function(){
if (statusBadge.innerText === "OPEN"){
    statusBadge.innerText = "CLOSED";
    statusBadge.className = "statusClosed";
}
else {
    statusBadge.innerText = "OPEN";
    statusBadge.className = "statusOpen";
}

});

// switch colour themes

function switchTheme(themeClass){
    shopSign.classList.remove("themeBlue","themeEmerald","themePink");
    shopSign.classList.add(themeClass);
}

// click events for each colour button

btnBlue.addEventListener("click", function(){
    switchTheme ("themeBlue");
})

btnEmerald.addEventListener("click", function(){
    switchTheme ("themeEmerald");
})
btnPink.addEventListener("click", function(){
    switchTheme ("themePink");
})