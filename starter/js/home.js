// Person 4 · The home page
// Write your code here.
//
// R1. Greeting by the hour   (#greeting)
// R2. Dark mode               (#modeBtn)
// R3. Show more               (#moreBtn, #moreText)
// R4. One like only           (#likeBtn, #likes)

const greeting = document.getElementById("greeting");
const timeNow = new Date();
const hour = timeNow.getHours();

if(hour < 12){
    greeting.textContent = "Good morning!";
}else if(hour < 18){
    greeting.textContent = "Good afternoon!";
}else{
    greeting.textContent = "Good evening!";
}

const modeBtn = document.getElementById("modeBtn");
const body = document.querySelector("body");
const moreText = document.getElementById("moreText");
const moreBtn = document.getElementById("moreBtn");
const likes = document.getElementById("likes");
const likeBtn = document.getElementById("likeBtn");
let counter = Number(likes.textContent);

body.addEventListener("click", (event) => {

    if(event.target.id === "modeBtn"){
        
        if(!body.classList.contains("dark")){
        body.classList.remove("light");
        body.classList.add("dark");
        modeBtn.textContent = "Light mode";
        }
        else{
        body.classList.remove("dark");
        body.classList.add("light");
        modeBtn.textContent = "Dark mode";
        }
    
    }
    else if(event.target.id === "moreBtn"){
        if(moreText.classList.contains("hidden")){
            moreText.classList.remove("hidden");
            moreBtn.textContent = "Show less";
        }else{
            moreText.classList.add("hidden");
            moreBtn.textContent = "Show more";
        }
    }else if(event.target.id === "likeBtn"){
        if(likeBtn.textContent !== "♥ Liked."){
            counter += 1;
            likes.textContent = counter.toString();
            likeBtn.textContent = "♥ Liked."
        }
    }
    
});