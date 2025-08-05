const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const localVideo = document.getElementById("localVideo");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const historyContent = document.getElementById("historyContent");

let stream;

startBtn.onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localVideo.srcObject = stream;
  } catch (e) {
    alert("Failed to access camera or mic.");
  }
};

stopBtn.onclick = () => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    localVideo.srcObject = null;
  }
};

sendBtn.onclick = () => {
  const msg = messageInput.value.trim();
  if (msg) {
    const el = document.createElement("div");
    el.textContent = "You: " + msg;
    chatBox.appendChild(el);
    historyContent.innerHTML += `<div>${new Date().toLocaleTimeString()}: ${msg}</div>`;
    messageInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
  }
};


document.getElementById('sendBtn').addEventListener('click', () => {
  const msg = document.getElementById('messageInput').value;
  if (msg.trim() !== "") {
    const chatBox = document.getElementById('chatBox');
    const history = document.getElementById('historyContent');
    chatBox.innerHTML += `<div>You: ${msg}</div>`;
    history.innerHTML += `<div>You: ${msg}</div>`;
    document.getElementById('messageInput').value = "";
  }
});

document.getElementById('startBtn').addEventListener('click', () => {
  alert("Starting video...");
});

document.getElementById('stopBtn').addEventListener('click', () => {
  alert("Stopping video...");
});



