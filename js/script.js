// Basic Browser Speech-to-Text
const recordBtn = document.getElementById("recordBtn");
const output = document.getElementById("output");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.interimResults = false;

recordBtn.onclick = () => {
    recognition.start();
    recordBtn.innerText = "Listening...";
};

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    output.innerText += transcript + "\n";
    recordBtn.innerText = "Start Recording";
};

recognition.onerror = (err) => {
    output.innerText += "Error: " + err.error + "\n";
    recordBtn.innerText = "Start Recording";
};
