// Завдання 2

// Створити таймер, який буде починати відлік з 30 секунд та зменшувати час кожну мілісекунду. При досягненні 10 секунд, таймер повинен відтворювати якусь анімацію, а при досягненні 0 секунд — виконувати певну дію, наприклад, робити кнопку почати знову активною.
const body = document.querySelector("body")
 const boxesRef = document.querySelector(".boxes");
 const secondsRef = document.querySelector(".second");
 const msecondsRef = document.querySelector(".msecond");
 const action = document.querySelector(".actions");


let count = 31000;
let id = null


id = setInterval(() => {
    if (count === 10000) {
        boxesRef.classList.add("active-box");
        action.textContent ="Залишилось 10 секунд"
    }
    if (count <= 0) {
        clearInterval(id) 
         document.body.style.backgroundColor = "red";
        action.textContent ="Час вийшов"
       
        return
       
    }
    count -= 10;
    const s = Math.floor((count % 60000) /1000)
    const ms = count % 1000;
    secondsRef.textContent = s<10? "0" + s: s;
    msecondsRef.textContent = ms<10? "0" + ms: ms;

}, 10);
