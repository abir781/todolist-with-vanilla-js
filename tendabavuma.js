const callbavuma = () =>{
    console.log("tendas is the best test captain of africa who came from langa");

    const sky = document.getElementById("task-listener");
    const water = sky.value.trim();

    if(water===""){
        return;
    }
   

    const bin = document.getElementById("create-ol");
    let orderlistcreator = bin.querySelector("ol");
    const listcreator = document.createElement("li");

    listcreator.classList.add("mt-3")

    // If no <ol> exists yet, create it once
    if (!orderlistcreator) {
        orderlistcreator = document.createElement("ol");

        orderlistcreator.classList.add("list-decimal")
     
        bin.appendChild(orderlistcreator);
    }
   
    
    bin.appendChild(orderlistcreator);
     const textSpan = document.createElement("span");
    textSpan.textContent=water;
    textSpan.classList.add("mr-16");
    listcreator.appendChild(textSpan);

      const iconEl = document.createElement("i");
    // iconEl.className = "inline-block w-9 h-5 cursor-pointer text-red-500  transition-transform hover:scale-110  ";

  iconEl.className = "inline-block text-red-500 text-3xl cursor-pointer " +
  "filter " +
  "drop-shadow-[0_0_12px_rgba(239,68,68,1)] " +    // stronger core glow
  "drop-shadow-[0_0_24px_rgba(239,68,68,0.9)] " +  // brighter mid glow
  "drop-shadow-[0_0_36px_rgba(239,68,68,0.7)] " +  // extended outer halo
  "drop-shadow-[0_0_48px_rgba(239,68,68,0.5)] " +  // extra far glow layer
  "hover:drop-shadow-[0_0_16px_rgba(239,68,68,1)] " +  // even stronger hover core
  "hover:drop-shadow-[0_0_32px_rgba(239,68,68,1)] " +  // intense hover mid
  "hover:drop-shadow-[0_0_48px_rgba(239,68,68,0.8)] " + // bright hover outer
  "hover:drop-shadow-[0_0_64px_rgba(239,68,68,0.6)] " + // massive hover halo
  "transition-all duration-300 hover:scale-110";
    
    // Example: Trash/Delete icon SVG
   iconEl.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg"
       viewBox="0 0 24 24"
       fill="currentColor"
       class="w-6 h-6 filter drop-shadow-[0_0_6px_rgba(248,113,113,0.7)] transition-transform hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(248,113,113,1)]">
    <path d="M22.706,1.731c-.424-.711-1.345-.941-2.056-.521-.197,.118-4.323,2.597-8.65,6.738C7.673,3.807,3.547,1.328,3.35,1.211c-.71-.422-1.631-.191-2.056,.521-.424,.712-.191,1.632,.521,2.057,.045,.027,3.993,2.398,8.082,6.302-4.691,5.092-7.559,10.477-7.681,10.709-.387,.732-.107,1.64,.625,2.026,.224,.118,.463,.174,.699,.174,.539,0,1.059-.29,1.328-.8,.028-.053,2.761-5.185,7.132-9.964,4.359,4.767,7.104,9.912,7.132,9.965,.269,.509,.79,.799,1.328,.799,.236,0,.476-.056,.699-.174,.732-.388,1.013-1.294,.625-2.026-.122-.232-2.99-5.617-7.681-10.709,4.08-3.893,8.038-6.276,8.083-6.303,.711-.425,.943-1.345,.52-2.057Z"/>
  </svg>
`;

    // Click on icon removes the task
    iconEl.onclick = () => listcreator.remove();

    listcreator.appendChild(iconEl);
    orderlistcreator.appendChild(listcreator);

    sky.value = "";
   
    

   
    // const imaginary_img = document.createElement("img");
    // imaginary_img.src = "./zzz.png"; 
    // imaginary_img.alt = "icon";
    // imaginary_img.className = "w-8 h-8 inline-block";
    // listcreator.appendChild(imaginary_img);
    //  orderlistcreator.appendChild(listcreator);
    //  imaginary_img.onclick = () => listcreator.remove();
    // sky.value="";

   
    
}

const audio = document.getElementById("bg-audio");
audio.volume = 0.7; // Volume set koro (0.0 to 1.0)

// First interaction e audio play hobe
function startAudio() {
  audio.play().catch(err => console.log('Audio play failed:', err));
  document.removeEventListener('click', startAudio);
  document.removeEventListener('keydown', startAudio);
}

document.addEventListener('click', startAudio);
document.addEventListener('keydown', startAudio);

// Jodi audio pause hoy, abar play koro
audio.addEventListener('pause', () => {
  audio.play().catch(() => {});
});


