const socket = io('http://localhost:8000');

const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageinput');
const messageContainer = document.querySelector(".container");

const append = (message, position) => {
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    messageElement.classList.add('message', position);
    messageContainer.append(messageElement);
};

form.addEventListener('submit', e => {
    e.preventDefault();
    const message = messageInput.value;
    append(`You: ${message}`, 'right');
    socket.emit('send', message);
    messageInput.value = '';
});

let audio = new Audio('news-ting-6832.mp3');

let name = prompt("Enter your name to join") || "Anonymous";

socket.emit('new-user-joined', name);

socket.on('user-joined', name => {
    append(`${name} joined the chat`, 'left');
    audio.play();
});

socket.on('receive', data => {
    append(`${data.name}: ${data.message}`, 'left');
    audio.play();
});

socket.on('user-left', name => {
    append(`${name} left the chat`, 'left');
});
