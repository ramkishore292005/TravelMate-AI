// const chatBox = document.getElementById("chat-box");
// const input = document.getElementById("message");

// input.addEventListener("keypress", function(event){

//     if(event.key==="Enter"){
//         sendMessage();
//     }

// });

// async function sendMessage(){

//     const message = input.value.trim();

//     if(message==="") return;

//     addMessage(message,"user");

//     input.value="";

//     const response = await fetch("/chat",{

//         method:"POST",

//         headers:{
//             "Content-Type":"application/json"
//         },

//         body:JSON.stringify({
//             message:message
//         })

//     });

//     const data = await response.json();

//     addMessage(data.response,"bot");

// }

// function addMessage(text,sender){

//     const div=document.createElement("div");

//     div.classList.add("message");

//     div.classList.add(sender);

//     div.innerHTML=text.replace(/\n/g,"<br>");

//     chatBox.appendChild(div);

//     chatBox.scrollTop=chatBox.scrollHeight;

// }

// ==============================
// TravelMate AI
// ==============================

const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message");

const sendButton = document.querySelector(".send-btn");
const themeButton = document.querySelector(".theme-btn");
const newTripButton = document.querySelector(".new-chat");


// ==============================
// Enter Key Support
// ==============================

input.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        e.preventDefault();

        sendMessage();

    }

});


// ==============================
// Add Message
// ==============================

function addMessage(message, sender){

    const wrapper = document.createElement("div");

    wrapper.className = sender === "user"
        ? "user-message"
        : "bot-message";

    if(sender === "user"){

        wrapper.innerHTML = `

            <div class="message">

                ${message}

            </div>

        `;

    }

    else{

        wrapper.innerHTML = `

            <div class="avatar">

                🌍

            </div>

            <div class="message">

                <h4>TravelMate AI</h4>

                ${message.replace(/\n/g,"<br>")}

            </div>

        `;

    }

    chatBox.appendChild(wrapper);

    scrollBottom();

}



// ==============================
// Scroll Bottom
// ==============================

function scrollBottom(){

    chatBox.scrollTop = chatBox.scrollHeight;

}



// ==============================
// Typing Indicator
// ==============================

function showTyping(){

    const typing = document.createElement("div");

    typing.className = "bot-message";

    typing.id = "typing";

    typing.innerHTML = `

        <div class="avatar">

            🌍

        </div>

        <div class="typing">

            <span></span>

            <span></span>

            <span></span>

        </div>

    `;

    chatBox.appendChild(typing);

    scrollBottom();

}



function removeTyping(){

    const typing = document.getElementById("typing");

    if(typing){

        typing.remove();

    }

}



// ==============================
// Send Message
// ==============================

async function sendMessage(){

    const text = input.value.trim();

    if(text==="") return;

    addMessage(text,"user");

    input.value="";

    showTyping();

    try{

        const response = await fetch("/chat",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                message:text

            })

        });

        const data = await response.json();

        removeTyping();

        addMessage(data.response,"bot");

    }

    catch(error){

        removeTyping();

        addMessage(

            "⚠ Unable to connect to the server.",

            "bot"

        );

    }

}



// ==============================
// Quick Prompt Buttons
// ==============================

document.querySelectorAll(".quick-prompts button")

.forEach(button=>{

    button.addEventListener("click",()=>{

        input.value = button.innerText;

        sendMessage();

    });

});




// ==============================
// New Trip Button
// ==============================

newTripButton.addEventListener("click",()=>{

    chatBox.innerHTML = `

    <div class="bot-message">

        <div class="avatar">

            🌍

        </div>

        <div class="message">

            <h4>TravelMate AI</h4>

            Hello 👋

            <br><br>

            Where would you like to travel today?

        </div>

    </div>

    `;

});




// ==============================
// Theme Toggle
// ==============================

let dark=true;

themeButton.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    dark=!dark;

    if(dark){

        themeButton.innerHTML =

        '<i class="fa-solid fa-moon"></i>';

    }

    else{

        themeButton.innerHTML =

        '<i class="fa-solid fa-sun"></i>';

    }

});




// ==============================
// Auto Focus
// ==============================

window.onload=()=>{

    input.focus();

};




// ==============================
// Suggestion After Load
// ==============================

setTimeout(()=>{

    addMessage(

`Need inspiration?

Try asking:

✈ Plan a 5-day trip to Japan

🏖 Best beaches in Bali

💰 Budget trip to Goa

❤️ Honeymoon in Maldives

🎒 Backpacking in Europe`,

"bot"

);

},1000);