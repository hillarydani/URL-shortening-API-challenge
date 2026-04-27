console.log ("hello")

// ================= ELEMENTS =================
const form = document.getElementById("shortenForm");
const input = document.getElementById("urlInput");
console.log(input)
const resultsContainer = document.getElementById("resultsContainer");
const errorMessage = document.querySelector(".error-message");

// ================= EVENT LISTENER =================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const urlValue = input.value.trim();

  // Validate Input
  if (urlValue === "") {
    showError("Please add a link");
    return;
  }

  shortenURL(urlValue);
});

// ================= VALIDATION =================
function showError(message) {
  errorMessage.textContent = message;
  input.classList.add("error");
}

function clearError() {
  errorMessage.textContent = "";
  input.classList.remove("error");
}

// ================= API FUNCTION =================
// async function shortenURL(url) {
//   clearError();

//   try {
//     const response = await fetch(
//       `https://tinyurl.com/api-create.php?url=${url}`
//     //   https://tinyurl.com/api-create.php?url=
//     );

//     const data = await response.text();
// console.log (data)
//     if (!data.ok) {
//       showError("Invalid URL");
//       return;
//     }

//     // displayResult(url, data.result.full_short_link);
//     displayResult(url, data);

//   } catch (error) {
//     showError("Something went wrong. Try again.");
//   }
// }
async function shortenURL(url) {
  clearError();

  try {
    const response = await fetch(
      `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`
    );
    



    if (!response.ok) {
      showError("Invalid URL");
      return;
    }

    const data = await response.text();

    console.log (data)
      if (response.ok) {
        displayResult (url, data)
    }

    // tinyurl returns plain text.
    // If it doesn't start with http, something is wrong.
    if (!data.startsWith("http")) {
      showError("Invalid URL");
      return;
    }

    // displayResult(url, data);
    

  } catch (error) {
    showError("Something went wrong. Try again.");
  }
}

// ================= DISPLAY RESULT =================
function displayResult(original, shortened) {

  const resultItem = document.createElement("div");
  resultItem.classList.add(
    "result-item",
    "d-lg-flex",
    "justify-content-between",
    "align-items-center",
    "bg-white",
    "p-3",
    "rounded",
    "mb-3"
  );

  resultItem.innerHTML = `
    <div class="original-link text-break mb-2 mb-lg-0">
      ${original}
    </div>

    <div class="d-lg-flex align-items-center gap-3">
      <a href="${shortened}" target="_blank" class="short-link text-decoration-none">
        ${shortened}
      </a>
      <button class="btn btn-primary copy-btn px-4 mt-2 mt-lg-0">
        Copy
      </button>
    </div>
  `;

  resultsContainer.prepend(resultItem);

  input.value = "";

  // Copy Function
  const copyBtn = resultItem.querySelector(".copy-btn");

  copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText(shortened);

    copyBtn.textContent = "Copied!";
    copyBtn.classList.remove("btn-primary");
    copyBtn.classList.add("btn-dark");

    // Reset other buttons
    document.querySelectorAll(".copy-btn").forEach(btn => {
      if (btn !== copyBtn) {
        btn.textContent = "Copy";
        btn.classList.remove("btn-dark");
        btn.classList.add("btn-primary");
      }
    });
  });
}