const switchBtn = document.querySelector(".switch-btn");

switchBtn.addEventListener("click", () => {
    switchBtn.classList.toggle("active");
});

// const toggleBtn = document.getElementById("toggleBtn");
// const statusText = document.getElementById("status");

// function updateUI(enabled) {
//     toggleBtn.textContent = enabled
//         ? "Disable Removal Mode"
//         : "Enable Removal Mode";

//     statusText.textContent = enabled
//     ? "removal mode is ON"
//     : "Removal mode is OFF";
// };

// chrome.storage.local.get(["removalMode"], (result) => {
//     const enabled = result.removalMode || false;
//     updateUI(enabled);
// });

// toggleBtn.addEventListener("click", () => {
//     chrome.storage.local.get(["removalMode"], (result) => {
//         const newState = !result.removalMode;

//         chrome.storage.local.set({ removalMode: newState }, () => {
//             updateUI(newState);
//         });
//     });
// });