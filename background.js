chrome.webNavigation.onCompleted.addListener((details) => {
  const url = details.url;

  if (url.includes("https://www.google.") && url.includes("/search?")) {
    const today = new Date().toISOString().slice(0, 10);

    chrome.storage.local.get(["date", "count"], (data) => {
      let count = data.count || 0;
      let storedDate = data.date;

      if (storedDate === today) {
        count += 1;
      } else {
        count = 1;
        storedDate = today;
      }

      chrome.storage.local.set({ date: storedDate, count: count });
    });
  }
}, {
  url: [
    { hostSuffix: "google.com" },
    { hostSuffix: "google.fr" }
  ]
});