// Welcome Message

console.log("AI Review Platform Loaded");

// Search Reviews

const searchInput =
document.getElementById("search");

if(searchInput){

searchInput.addEventListener(
"keyup",
function(){

let filter =
this.value.toLowerCase();

let cards =
document.querySelectorAll(".card");

cards.forEach(card => {

let text =
card.innerText.toLowerCase();

if(text.includes(filter)){
card.style.display="block";
}
else{
card.style.display="none";
}

});

});
}

// Dark Mode

function toggleDarkMode(){

document.body.classList.toggle(
"dark-mode"
);

}

// Success Message

function reviewSubmitted(){

alert(
"Review Submitted Successfully!"
);

}
// Chatbot

function toggleChat(){

let box =
document.getElementById(
"chat-box"
);

if(box.style.display==="block"){
box.style.display="none";
}
else{
box.style.display="block";
}

}

function sendMessage(){

let input =
document.getElementById(
"user-input"
);

let msg =
input.value;

if(msg===""){
return;
}

let chat =
document.getElementById(
"chat-messages"
);

chat.innerHTML +=
"<div class='user'>"+
msg+
"</div>";

let reply =
"Sorry, I didn't understand.";

msg =
msg.toLowerCase();

if(msg.includes("hello")){
reply =
"Hello! Welcome to AI Review Platform.";
}

else if(
msg.includes("review")
){
reply =
"Click Submit Review to add your review.";
}

else if(
msg.includes("dashboard")
){
reply =
"Dashboard shows review statistics.";
}

else if(
msg.includes("contact")
){
reply =
"Go to Contact page for details.";
}

chat.innerHTML +=
"<div class='bot'>"+
reply+
"</div>";

input.value="";

chat.scrollTop =
chat.scrollHeight;

}