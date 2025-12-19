let draggedItem = null;

function enableDragAndDrop(container) {
    // dragstart, dragend, dragover logic এখানে

    container.addEventListener("dragstart",(e)=>{
      if(e.target.tagName==="LI"){
        draggedItem=e.target;
        e.target.style.opacity = "1";
      }
    })

    container.addEventListener("dragend", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.remove("dragging");
    draggedItem = null;
  }
});

container.addEventListener("dragover", (e) => {
  e.preventDefault();

  const target = e.target.closest("li");
  if (!target || target === draggedItem) return;

  const rect = target.getBoundingClientRect();
  const offset = e.clientY - rect.top;

  if (offset > rect.height / 2) {
    target.after(draggedItem);
  } else {
    target.before(draggedItem);
  }
});
}



const callbavuma = () =>{
    console.log("tendas is the best test captain of africa who came from langa");

    const sky = document.getElementById("task-listener");
  //    sky.addEventListener("keydown", function (e) {
  //   if (e.key === "Enter") {
  //     e.preventDefault();
  //     console.log("the lord");        // ⛔ stop new line
  //     sky.contentEditable = "false";
  //     sky.blur();             // optional
  //   }
  // });
    const water = sky.value.trim();

    if(water===""){
        return;
    }

    
   

    const bin = document.getElementById("create-ol");
    let orderlistcreator = bin.querySelector("ol");
    const listcreator = document.createElement("li");
    listcreator.setAttribute("draggable", "true");

    listcreator.classList.add("mt-3")

    // If no <ol> exists yet, create it once
    if (!orderlistcreator) {
        orderlistcreator = document.createElement("ol");

        orderlistcreator.classList.add("list-decimal");

         
     
        bin.appendChild(orderlistcreator);

        enableDragAndDrop(orderlistcreator);
       
    }

    const now = Date.now();
listcreator.setAttribute("data-created", now);

const timeSpan = document.createElement("span");
timeSpan.classList.add("text-sm", "text-cyan-200", "ml-2");
listcreator.appendChild(timeSpan);

function updateTimeAgo() {
  const tasks = document.querySelectorAll("#create-ol li");
  const now = Date.now();

  tasks.forEach(li => {
    const created = parseInt(li.getAttribute("data-created"));
    const diff = now - created; // milliseconds

    let timeText = "";
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) timeText = `Created ${seconds} seconds ago`;
    else if (minutes < 60) timeText = `Created ${minutes} minutes ago`;
    else if (hours < 24) timeText = `Created ${hours} hours ago`;
    else timeText = `Created ${days} days ago`;

    li.querySelector("span.time")?.remove(); // পুরনো value remove
    const span = document.createElement("span");
    span.className = "time text-sm text-cyan-200 ml-2";
    span.textContent = timeText;
    li.appendChild(span);
  });
}

// Update every 30 seconds
setInterval(updateTimeAgo, 60000);
   
    
    bin.appendChild(orderlistcreator);
     const textSpan = document.createElement("span");
    textSpan.textContent=water;
    textSpan.classList.add("mr-16","task-text");
    listcreator.appendChild(textSpan);

   
    const iconEdit = document.createElement("i");
     const iconbox = document.createElement("i");
    const iconEl = document.createElement("p");

   
    

    iconEdit.className="fas fa-edit hover:scale-130 text-[26px] text-white [text-shadow:0_0_2px_#ffffff,0_0_6px_#22d3ee,0_0_14px_#22d3ee,0_0_30px_#22d3ee,0_0_55px_#0ff,0_0_80px_rgba(0,255,255,0.9)] cursor-pointer";
    // iconEl.className = "inline-block w-9 h-5 cursor-pointer text-red-500  transition-transform hover:scale-110  ";

    iconbox.className="fa-regular fa-square hover:scale-130 text-[26px] text-white [text-shadow:0_0_2px_#ffffff,0_0_6px_#22d3ee,0_0_14px_#22d3ee,0_0_30px_#22d3ee,0_0_55px_#0ff,0_0_80px_rgba(0,255,255,0.9)] cursor-pointer";

  iconEl.className = "inline-block text-red-500 text-3xl cursor-pointer text-[26px] font-extrabold text-white tracking-widest hover:scale-130  [text-shadow:0_0_2px_#ffffff,0_0_6px_#22d3ee,0_0_14px_#22d3ee,0_0_30px_#22d3ee,0_0_55px_#0ff,0_0_80px_rgba(0,255,255,0.9)] mr-4" ;
  
    
    // Example: Trash/Delete icon SVG
   iconEl.innerHTML = "X";

  
 

    // Click on icon removes the task
    iconEl.onclick = () => listcreator.remove();

    iconEdit.onclick = () => editTask(listcreator);

    iconbox.onclick = () => {
  iconbox.classList.toggle("fa-regular");
  iconbox.classList.toggle("fa-solid");
  iconbox.classList.toggle("fa-square");
  iconbox.classList.toggle("fa-square-check");
  listcreator.classList.toggle("completed");

  updateTimeAgo();
};





    

     function editTask(listcreator) {
  const textEl = listcreator.querySelector(".task-text"); // example
  textEl.contentEditable = "true";
  textEl.focus();
   textEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();        // ⛔ stop new line
      textEl.contentEditable = "false";
      textEl.blur();             // optional
    }
  });
}




    listcreator.appendChild(iconEdit);
    listcreator.appendChild(iconEl);
    listcreator.appendChild(iconbox);

    
    orderlistcreator.appendChild(listcreator);



    sky.value = "";
   
    

   
    

   
    
}


const startBtn = document.getElementById('start-btn');
const inputField = document.getElementById('task-listener');

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition; // 🔴 global reference

if (!SpeechRecognition) {
  alert("Speech Recognition not supported. Use Chrome or Edge.");
} else {
  recognition = new SpeechRecognition();

  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.continuous = false;

  recognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    inputField.value = transcript;
  };

  recognition.onerror = (e) => {
    console.error("Speech error:", e.error);
  };

 recognition.onend = () => {
  if (inputField.value.trim() !== "" && inputField.value !== "Listening...") {
    callbavuma();
  }
};

  startBtn.addEventListener("click", () => {
    // 🔥 IMPORTANT RESET
    try {
      recognition.stop();
    } catch (e) {}

    inputField.value = "Listening...";
    recognition.start();
  });
}




