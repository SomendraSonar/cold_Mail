document.addEventListener("DOMContentLoaded", function () {
  chrome.storage.local.get(["linkedinData"], function (result) {
    if (!result.linkedinData) {
      document.getElementById("emailContent").value =
        "No data found.\n\nSelect LinkedIn post text and click Generate Mail first.";
      return;
    }

    const { author, selectedText, profileLink } = result.linkedinData;

    const email = `Subject: Inspired by your LinkedIn post

Hi ${author},

I recently came across your LinkedIn post:

"${selectedText.substring(0, 200)}..."

It really resonated with me. I would love to connect and explore potential opportunities where I can contribute.

Profile: ${profileLink}

Best regards,
Somendra Sonar`;

    document.getElementById("details").innerHTML = `
      <p><strong>Name:</strong> ${author}</p>
      <p><strong>Profile:</strong> ${profileLink}</p>
    `;

    document.getElementById("emailContent").value = email;
  });
});

document.getElementById("copyBtn").addEventListener("click", function () {
  const textarea = document.getElementById("emailContent");
  textarea.select();
  document.execCommand("copy");
  alert("Email copied!");
});
