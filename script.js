
document.addEventListener("DOMContentLoaded", function () {

    const chat = document.getElementById("chat");
    const input = document.getElementById("msg");
    const send = document.getElementById("send");

    function addMessage(text, type) {
        const message = document.createElement("div");

        message.className = "msg " + type;
        message.textContent = text;

        chat.appendChild(message);
        chat.scrollTop = chat.scrollHeight;

        return message;
    }

    function getReply(message) {
        const text = message.toLowerCase();

        if (text.includes("hello") || text.includes("hi")) {
            return "Hello Boss! I am J.A.R.V.I.S. How can I help you?";
        }

        if (text.includes("your name")) {
            return "I am J.A.R.V.I.S, your personal assistant.";
        }

        if (text.includes("time")) {
            return "Current time: " + new Date().toLocaleTimeString();
        }

        if (text.includes("date")) {
            return "Today's date: " + new Date().toLocaleDateString();
        }

        if (text.includes("how are you")) {
            return "All systems are functioning normally, Boss.";
        }

        if (text.includes("thank")) {
            return "You are welcome, Boss!";
        }

        if (text.includes("help")) {
            return "I can respond to greetings, tell you the date and time, and answer a few basic commands.";
        }

        if (text.includes("bye")) {
            return "Goodbye Boss. J.A.R.V.I.S signing off.";
        }

        return "Command received, Boss. I am currently running in demo mode.";
    }

    function sendMessage() {

        const message = input.value.trim();

        if (message === "") {
            return;
        }

        addMessage("YOU: " + message, "user");

        input.value = "";

        const processing = addMessage(
            "J.A.R.V.I.S: Processing...",
            "ai"
        );

        send.disabled = true;

        setTimeout(function () {

            const reply = getReply(message);

            processing.textContent = "J.A.R.V.I.S: " + reply;

            send.disabled = false;
            input.focus();

            chat.scrollTop = chat.scrollHeight;

        }, 700);
    }

    send.addEventListener("click", sendMessage);

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

    console.log("J.A.R.V.I.S loaded successfully!");

});

 
