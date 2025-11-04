const express = require('express');
const socketio = require('socket.io');
const path = require('path');
require('dotenv').config();

const app = express();
const server = require('http').createServer(app);
const io = socketio(server);
module.exports.io = io; // export first!

// Import sockets AFTER io is exported
require('./sockets/socket');

// Serve static files
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

// Start the server
server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
