const  days = document.getElementById("day")
const  hours = document.getElementById("hour")
const  minutes = document.getElementById("minute")
const  seconds = document.getElementById("second")


const newyear = new Date("jan 1,2027 00:00:00").getTime()

updatecountdown()

function updatecountdown(){
    const now = new Date().getTime();
    const gap = newyear - now
    
    const second = 1000;
    const minute = 1000 * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap/day);
    const h = Math.floor((gap % day) / hour);
    const m = Math.floor((gap % hour) / minute)
    const s = Math.floor((gap % minute) / second)
    days.innerText = d
    hours.innerText = h
    minutes.innerText = m
    seconds.innerText = s

    setTimeout(updatecountdown , 1000)
    
}
