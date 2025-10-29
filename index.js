import express from "express";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

// Initialize LowDB database
const defaultData = { relay: [] };
const adapter = new JSONFile("db.json");
const db = new Low(adapter, defaultData);

// Initialize express app
const app = express();

// Route 1 Serve static files from /public
app.use(express.static("public"));

// Middleware for parsing JSON
app.use(express.json());


// Step 5 - SERVER: Initialize the HTTP server
import http from "http";
let server = http.createServer(app);

// Step 7 - SERVER: Install socket.io (npm install socket.io) 
// Step 8 - SERVER: Load and initialize socket.io in index.js
import { Server } from "socket.io";
let io = new Server(server);




/// PART 2 SERVER :listen for incoming messages///

// Step 9 - SERVER: Listen for individual clients to connect 
io.on("connection", (socket) => {
  console.log("We have a new client: " + socket.id);

  // Step 15 - SERVER: Listen for an event named 'message' from client use .on()
  socket.on("message", (data) => {
    console.log("Received 'message' with the following data:");
    console.log(data);



    /// PART 3 SERVER: Share message with everyone///

    // Step 16 - SERVER: Share the message data with everyone using io.emit()
    io.emit("message-share", data);

    

    // Alternative options:
    // socket.broadcast.emit('message-share', data); // everyone except sender
    // socket.emit('message-share', data); // only sender
  });

  // Step 12 - SERVER: Listen for this client to disconnect
  socket.on("disconnect", () => {
    console.log("A client has disconnected: " + socket.id);
  });
});




// Route 2: Receive and store new user data
app.post("/new-data", (req, res) => {
  console.log("Received:", req.body);

  db.read().then(() => {
    let newEntry = req.body;
    newEntry.time = Date();

    db.data.relay.push(newEntry);
    db.write().then(() => {
      res.json({ msg: "Success" });
    });
  });
});

// Route 3: Serve stored data back to users
app.get("/data", (req, res) => {
  db.read().then(() => {
    res.json(db.data.relay);
  });
});

// Step 6 - SERVER: Update the .listen() line to use 'server' instead of 'app'
let port = 3000;
server.listen(port, () => {
  console.log("Server listening on localhost:", port);
});
