 const daysRef = document.querySelector(".days");
 const hoursRef = document.querySelector(".hours");
 const minutesRef = document.querySelector(".minutes");
 const secondsRef = document.querySelector(".seconds");
 const action = document.querySelector(".action");
let total = 30;

const timerId =setInterval(() => {
    if (total === 15){
        action.textContent = "Залишилось менше половини часу"
    }
    if (total <= 0) {
        clearInterval(timerId) 
        action.textContent ="Час вийшов"
        return
       
    }
    total -= 1;

    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;

    daysRef.textContent = days<10? "0" + days: days;
    hoursRef.textContent = hours<10? "0" + hours: minutes;
    minutesRef.textContent = minutes<10? "0" + minutes: minutes;
    secondsRef.textContent = seconds<10? "0" + seconds: seconds;
}, 1000);