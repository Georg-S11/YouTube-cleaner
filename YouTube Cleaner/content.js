// let removalMode = false;
// let removedVideos = new Set();

// // Load persistent state
// function loadState() {
//     chrome.storage.local.get(
//         ["removalMode", "removedVideos"],
//         (result) => {
//             removalMode = result.removalMode || false;
//             removedVideos = new Set(result.removedVideos || []);

//             applyStoredRemovals();

//             if (removalMode) {
//                 enableRemovalModeUI();
//             }
//         }
//     );
// }

// // Save removed video IDs
// function saveRemovedVideos() {
//     chrome.storage.local.set({
//         removedVideos: Array.from(removedVideos)
//     });
// }

// // Extract video ID from thumbnail URL
// function getVideoIdFromElement(videoElement) {
//     const link = videoElement.querySelector("a#thumbnail");
//     if (!link) return null;

//     const url = new URL(link.href);
//     return url.searchParams.get("v");
// }

// // Remove video visually
// function removeVideo(videoElement) {
//     videoElement.style.transition = "opacity 0.3s ease";
//     videoElement.style.opacity = "0";
//     setTimeout(() => {
//         videoElement.remove();
//     }, 300);
// }

// // Apply previously removed videos on load
// function applyStoredRemovals() {
//     document.querySelectorAll("ytd-rich-item-renderer").forEach((video) => {
//         const id = getVideoIdFromElement(video);
//         if (id && removedVideos.has(id)) {
//             video.remove();
//         }
//     });
// }

// function enableRemovalModeUI() {
//   document.body.classList.add("yt-cleaner-active");

//   const style = document.createElement("style");
//   style.id = "yt-cleaner-style";
//   style.textContent = `
//     body.yt-cleaner-active ytd-rich-item-renderer {
//       cursor: crosshair !important;
//     }

//     body.yt-cleaner-active a#thumbnail,
//     body.yt-cleaner-active a#video-title-link {
//       pointer-events: none !important;
//     }
//   `;
//   document.head.appendChild(style);
// }

// function disableRemovalModeUI() {
//   document.body.classList.remove("yt-cleaner-active");
//   const existing = document.getElementById("yt-cleaner-style");
//   if (existing) existing.remove();
// }

// function handleTileClick(event) {
//   if (!removalMode) return;
//   if (window.location.pathname !== "/") return;

//   const videoTile = event.target.closest("ytd-rich-item-renderer");
//   if (!videoTile) return;

//   // HARD stop everything
//   event.preventDefault();
//   event.stopPropagation();
//   event.stopImmediatePropagation();

//   const videoId = getVideoIdFromElement(videoTile);
//   if (!videoId) return;

//   removedVideos.add(videoId);
//   saveRemovedVideos();

//   removeVideo(videoTile);
// }

// // MutationObserver for dynamic loading
// const observer = new MutationObserver(() => {
//     applyStoredRemovals();
// });

// // Listen to storage changes (toggle updates live)
// chrome.storage.onChanged.addListener((changes) => {
//   if (changes.removalMode) {
//     removalMode = changes.removalMode.newValue;

//     if (removalMode) {
//       enableRemovalModeUI();
//     } else {
//       disableRemovalModeUI();
//     }
//   }
// });

// // Initialize
// function init() {
//     loadState();
//     document.addEventListener("click", handleTileClick);

//     observer.observe(document.body, {
//         childList: true,
//         subtree: true
//     });
// }

// init();