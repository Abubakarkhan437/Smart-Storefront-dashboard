
const signText = document.getElementById("signText");
const nameInput = document.getElementById("nameInput");
const changeNameBtn = document.getElementById("changeNameBtn");

const statusBadge = document.getElementById("statusBadge");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");

const shopSign = document.getElementById("shopSign");
const btnBlue = document.getElementById("btnBlue");
const btnEmerald = document.getElementById("btnEmerald");
const btnPink = document.getElementById("btnPink");

// New inventory elements
const itemInput = document.getElementById("itemInput");
const addItemBtn = document.getElementById("addItemBtn");
const inventoryList = document.getElementById("inventoryList");

// --- LOAD LOGIC ---
window.addEventListener('DOMContentLoaded', () => {
    const savedStatus = localStorage.getItem('myStoreStatus');
    if (savedStatus === "CLOSED") {
        updateStatusUI("CLOSED");
    } else {
        updateStatusUI("OPEN");
    }
});

function updateStatusUI(status) {
    statusBadge.innerText = status;
    statusBadge.className = (status === "OPEN") ? "statusOpen" : "statusClosed";
    localStorage.setItem('myStoreStatus', status);
}

// --- EVENT LISTENERS ---

changeNameBtn.addEventListener("click", function(){
    const newName = nameInput.value;
    if (newName.trim() !== ""){
        signText.innerText = newName;
        nameInput.value = ""; 
    }
});

// Toggle Status
toggleStatusBtn.addEventListener("click", function(){
    if (statusBadge.innerText === "OPEN"){
        updateStatusUI("CLOSED");
    } else {
        updateStatusUI("OPEN");
    }
});

// Theme Switching
function switchTheme(themeClass){
    shopSign.classList.remove("themeBlue","themeEmerald","themePink");
    shopSign.classList.add(themeClass);
}

btnBlue.addEventListener("click", function(){ switchTheme ("themeBlue"); });
btnEmerald.addEventListener("click", function(){ switchTheme ("themeEmerald"); });
btnPink.addEventListener("click", function(){ switchTheme ("themePink"); });

// --- Adding items to the list ---

addItemBtn.addEventListener("click", function() {
    const itemName = itemInput.value;

    if (itemName.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = itemName;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Remove";
        deleteBtn.addEventListener("click", function() {
            li.remove();
        });
        li.appendChild(deleteBtn);
        
        // Put the whole li into the list
        inventoryList.appendChild(li);
        
        itemInput.value = "";
    }
});