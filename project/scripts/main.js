// ----- Footer dates -----
function setFooterDates() {
    const year = new Date().getFullYear();
    document.querySelector("#currentyear").textContent = `${year}`;
    document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;
}

// ----- Hamburger menu -----
function setupMenu() {
    const menuButton = document.querySelector("#menu");
    const navigation = document.querySelector(".navigation");

    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");
        menuButton.classList.toggle("open");
        const isOpen = navigation.classList.contains("open");
        menuButton.setAttribute("aria-expanded", `${isOpen}`);
    });
}

setFooterDates();
setupMenu();