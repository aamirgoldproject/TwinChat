<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OmeChat - Random Video Chat</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <header><h1>📺 OmeChat</h1></header>
    <div class="video-section">
      <video id="localVideo" autoplay muted></video>
      <video id="remoteVideo" autoplay></video>
    </div>
    <div class="controls">
      <button onclick="startCall()">Start</button>
      <button onclick="endCall()">Stop</button>
    </div>
    <div class="chat-section">
      <div id="chat-box"></div>
      <input type="text" id="chat-input" placeholder="Type a message..." onkeypress="handleChatKey(event)" />
    </div>
  </div>
  <script src="https://unpkg.com/peerjs@1.3.1/dist/peerjs.min.js"></script>
  <script src="script.js"></script>
</body>
</html>
