console.log("LinkedIn ColdMail content script loaded");

let floatingButton = null;

document.addEventListener("mouseup", function () {
  setTimeout(() => {
    const selectedText = window.getSelection().toString().trim();

    if (selectedText.length < 30) {
      removeButton();
      return;
    }

    showButton(selectedText);
  }, 100);
});

function showButton(text) {
  removeButton();

  const selection = window.getSelection();
  if (!selection.rangeCount) return;

  const rect = selection.getRangeAt(0).getBoundingClientRect();

  floatingButton = document.createElement("button");
  floatingButton.innerText = "Generate Mail";

  floatingButton.style.position = "fixed";
  floatingButton.style.top = rect.bottom + 10 + "px";
  floatingButton.style.left = rect.left + "px";
  floatingButton.style.padding = "6px 12px";
  floatingButton.style.background = "#0a66c2";
  floatingButton.style.color = "#fff";
  floatingButton.style.border = "none";
  floatingButton.style.borderRadius = "6px";
  floatingButton.style.cursor = "pointer";
  floatingButton.style.zIndex = "999999";
  floatingButton.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

  floatingButton.onclick = () => {
    chrome.storage.local.set({
      linkedinData: {
        author: "LinkedIn User",
        selectedText: text,
        profileLink: window.location.href,
      },
    });

    alert("✅ Data captured! Now click extension icon.");
    removeButton();
  };

  document.body.appendChild(floatingButton);
}

function removeButton() {
  if (floatingButton) {
    floatingButton.remove();
    floatingButton = null;
  }
}
