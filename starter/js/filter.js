// Person 2 · The filter buttons

// Write your code here.
//
// R1. Select all the cards
const cards=document.querySelectorAll(".card");

// R2. The function showCategory(category)
// R3. The count in #count

function showCategory(category)
{
  let shown = 0;
  for(const card of cards)
  {
     
    if(category ==="all" || card.classList.contains(category))
    {
      card.classList.remove("hidden");
      shown++;
    }
    else
    {
      card.classList.add("hidden");
    }
  }
 
  const count = document.getElementById("count");
  count.textContent = `${shown} items`;
 
}


// R4. The buttons + show all at the start
const allBtn = document.getElementById("allBtn");
const novelBtn = document.getElementById("novelBtn");
const scienceBtn = document.getElementById("scienceBtn");
const kidsBtn = document.getElementById("kidsBtn");

allBtn.addEventListener("click", () => {
  showCategory("all");
  
});

novelBtn.addEventListener("click", () => {
  showCategory("novel");
});

scienceBtn.addEventListener("click", () => {
  showCategory("science");
});

kidsBtn.addEventListener("click", () => {
  showCategory("kids");
});

showCategory("all");

