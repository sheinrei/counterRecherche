chrome.storage.local.get(["count", "date"], (data) => {
  const today = new Date().toISOString().slice(0, 10);
  const count = data.date === today ? data.count : 0;
  document.getElementById("counter").textContent = count;
});