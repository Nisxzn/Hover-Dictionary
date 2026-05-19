// Hover Dictionary background service worker
// Designed for quiet browsing by nisxzn

chrome.runtime.onInstalled.addListener(() => {
  console.log("Hover Dictionary is successfully installed.");
  console.log("Hold ALT and hover over any word to begin your calm reading journey.");
});
