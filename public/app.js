// Step 11 - CLIENT: Initialize socket and send request to server to make socket connection
let socket = io();

// Step 12 - CLIENT: Listen for confirmation of socket connection
socket.on("connect", () => {
  console.log("Connected to server via Socket.io");
});

const emotionInput = document.getElementById("emotion-input");
const responseInput = document.getElementById("response-input");
const submitBtn = document.getElementById("submit-btn");
const feed = document.getElementById("feed");

// Load existing data from the database (non-realtime)
fetch("/data")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((entry) => {
      const p = document.createElement("p");
      p.innerHTML = `<strong>${entry.emotion}</strong>: ${entry.response}`;
      feed.appendChild(p);
    });
  });

///PART 1  CLIENT: Send the new message object to the server///

// Step 13 - CLIENT: Capture user input (emotion + response) and emit it to the server
submitBtn.addEventListener("click", () => {
  console.log("Button clicked!");

  let emotion = emotionInput.value;
  let response = responseInput.value;

  if (emotion === "" || response === "") {
    return;
  }

  let entry = {
    emotion: emotion,
    response: response
  };

  console.log("Sending entry via socket:", entry);

  // Step 16: send data via HTTP fetch for database 
  fetch("/new-data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry)
  })
    .then((res) => res.json())
    .then((msg) => {
      console.log(msg);
    });

  // Step 14 - CLIENT: Send the new message object to the server
  socket.emit("message", entry);




  // Step 15 - CLIENT: Display the message locally immediately
  let p = document.createElement("p");
  p.innerHTML = `<strong>${emotion}</strong>: ${response}`;
  feed.appendChild(p);

  // Step 19: Clear input fields
  emotionInput.value = '';
  responseInput.value = '';
});

///PART 4 CLIENT:Each client receives and displays the shared message///

// Step 17 - CLIENT: Listen for shared messages broadcast by the server
socket.on("message-share", (data) => {
  console.log("Received shared message from server:", data);
  

  // Step 18 - CLIENT: Display the shared message on this client’s page
  let p = document.createElement("p");
  p.innerHTML = `<strong>${data.emotion}</strong>: ${data.response}`;
  feed.appendChild(p);
});
