// Person 3 · The borrow form
// Write your code here.
//
// R1. On submit: no reload
// R2. Read the 3 values
// R3. Empty name or weeks less than 1: a red message
// R4. The total (20% off for 4 or more)
// R5. The green thank-you message


const form = document.querySelector("form");
const nameInput = document.getElementById("nameInput");
const out = document.getElementById("borrowMsg");
const bookSelect = document.getElementById("bookSelect");
const weeksInput = document.getElementById("weeksInput");

form.addEventListener("submit", (event) => {
    const name = nameInput.value.trim();
    const price = Number(bookSelect.value);
    const weeks = Number(weeksInput.value);
    let total = price * weeks;
    
    event.preventDefault();
    if(name == "" && weeks == ""){
        out.textContent = "Please enter name and choose how many weeks.";
        out.classList.add("error");
    }
    else if(name == ""){
        out.textContent = "Please enter name.";
        out.classList.add("error");
    }else if(weeks == "" || weeks < 1){
        out.textContent = "Please choose how many weeks.";
        out.classList.add("error");
    }else{
        out.classList.remove("error");
        out.classList.add("success");
        if(weeks >= 4){
            total = total * .8;
        }
        out.textContent = `Thank you ${name}!, your total is : ${total.toFixed(2)} JD.`;
        nameInput.value = "";
        weeksInput.value = "";
    }

});
