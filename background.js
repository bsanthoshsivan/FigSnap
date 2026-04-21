chrome.action.onClicked.addListener((tab) => {
  
  // Step 1: Inject the main capture library
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["capture.js"]
  }).then(() => {
    // Step 2: Run the initialization logic from your original script
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        window.location.hash = 'figmacapture&figmadelay=1000';
        // We re-run the capture logic now that the hash is set
        console.log("Figma capture initialized...");
      }
    });
  });
});