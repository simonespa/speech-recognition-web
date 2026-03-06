const worker = new Worker('worker.js');

const urlInput = document.getElementById("urlInput");
const submitBtn = document.getElementById("submitBtn");
const outputArea = document.getElementById("outputArea");

submitBtn.addEventListener("click", () => {
  const url = urlInput.value.trim();
  outputArea.value = "Processing...";
  worker.postMessage(url);
});

worker.onmessage = function (e) {
  outputArea.value = e.data;
};

urlInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    submitBtn.click();
  }
});
