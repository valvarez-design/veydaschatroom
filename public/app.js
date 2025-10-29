console.log("Hello!");


//Initialize and connect socket
let socket = io();

//Listen for confirmation of connection
socket.on('connect', () => {
    console.log("Connected");
});

// Get references to HTML elements
let messageInput = document.getElementById('message-input');
let sendButton = document.getElementById('send-button');
let messagesDiv = document.getElementById('messages');

//Send message when Enter key is pressed
messageInput.addEventListener('keypress', (e) => {
    //Check if the pressed key is Entered
    if (e.key === 'Enter') {
        sendMessage();
    }
});

//Send message when button is clicked
sendButton.addEventListener('click', () => {
    sendMessage();
});

//Function to send message to the server
function sendMessage() {
    let messageText = messageInput.value;

    //Only send if message is not empty
    if (messageText.trim() !== '') {
        
        //Send message to the server
        socket.emit('message', messageText);

        //Clear the input box
        messageInput.value = '';
    }
}

//Listen for an event named 'message-share' from the server
socket.on('message-share', (data) => {
    console.log(data);
    displayMessage(data);
});

//Expects a string with the message text
function displayMessage(messageText) {
    //Create a new div element for the message
    let messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.textContent = messageText;

    //Add the message to the messages container
    messagesDiv.appendChild(messageElement);

    //Scroll to the bottom to show the new message
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
