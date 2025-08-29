const body = document.querySelector("body"),
hourHand = document.querySelector(".hour"),
minuteHand = document.querySelector(".minute"),
secondHand = document.querySelector(".second"),
modeSwitch = document.querySelector(".mode-switch");

if(localStorage.getItem("mode")=== "Dark Mode"){
    body.classList.add("dark");
    modeSwitch.textContent = "Light Mode";

}

//Click event listener to medeswitch
modeSwitch.addEventListener("click", () =>{


    body.classList.toggle("dark");

    const isDarkMode = body.classList.contains("dark");
    modeSwitch.textContent = isDarkMode ? "Light Mode" : "Dark Mode";

    localStorage.setItem("mode",isDarkMode ? "Dark Mode" : "Light Mode")
} );

const updateTime =() => {
    //Get the current time and calculate degrees for clock hands
    let date = new Date(),
    secToDeg = (date.getSeconds() / 60) * 360;
     minToDeg = (date.getMinutes() / 60) * 360;
      hrToDeg = (date.getHours() / 12) * 360;


//Rotate the clock hands to the appropriate degree basedon the current time
   secondHand.style.transform = `rotate(${secToDeg}deg)`;
minuteHand.style.transform = `rotate(${minToDeg}deg)`;
hourHand.style.transform = `rotate(${hrToDeg}deg)`;

   
};







setInterval(updateTime, 1000);
updateTime();