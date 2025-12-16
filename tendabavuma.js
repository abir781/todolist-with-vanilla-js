const callbavuma = () =>{
    console.log("tenda is the best test captain of africa who came from langa");

    const sky = document.getElementById("task-listener");
    const water = sky.value.trim();

    if(water===""){
        return;
    }
    const listcreator = document.createElement("li");
    listcreator.textContent=water;
    listcreator.classList.add(

        "mt-3",
        

    );
    const rain = document.getElementById("task-maker");
    rain.appendChild(listcreator);
    sky.value="";
}