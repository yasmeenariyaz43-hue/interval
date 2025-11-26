// Start logging "Loading..." every 1 second.
const loadingIntervalId = setInterval(() => {
    console.log("Loading...");
}, 1000);


setTimeout(() => {
    clearInterval(loadingIntervalId); // Stop the interval
    console.log("Loaded successfully!");
}, 5000); // 5000 milliseconds = 5 seconds
