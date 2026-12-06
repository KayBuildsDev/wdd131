// 1. READ: get the saved count (or 0 if this is the first review)
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// 2. ADD 1 for the review that was just submitted
reviewCount++;

// 3. WRITE: save the new count back into localStorage
localStorage.setItem("reviewCount", reviewCount);

// 4. SHOW: put the count on the page
document.querySelector("#reviewCount").textContent = reviewCount;