function openChat() {

    let box =
    document.getElementById("chatbox");

    if(box.style.display === "block"){
        box.style.display = "none";
    }
    else{
        box.style.display = "block";
    }

}