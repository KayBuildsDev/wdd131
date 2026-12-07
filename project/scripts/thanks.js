// ----- Read the form answers from the URL -----
const params = new URLSearchParams(window.location.search);
const rocketName = params.get("rocketName");
const firstName = params.get("firstName");

// ----- Personal thank-you message -----
function showThanks() {
    const message = document.querySelector("#thanksMessage");

    if (rocketName && firstName) {
        message.textContent = `Thanks, ${firstName}! We'll take a look at the ${rocketName}.`;
    } else if (rocketName) {
        message.textContent = `Thanks! We'll take a look at the ${rocketName}.`;
    }
}

// ----- Count suggestions with localStorage -----
function countSuggestions() {
    let count = Number(localStorage.getItem("suggestionCount")) || 0;

    if (rocketName) {
        count++;
        localStorage.setItem("suggestionCount", count);
        history.replaceState(null, ``, `thanks.html`);
    }

    document.querySelector("#suggestionCount").textContent = `You have suggested ${count} rocket(s) so far.`;
}

showThanks();
countSuggestions();