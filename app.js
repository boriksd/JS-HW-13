let vaqt = new Date()
let b = document.querySelector("#a")
let c = document.querySelector("#b")
let d = document.querySelector("#c")


a.innerHTML =  vaqt.getHours()
b.innerHTML =  vaqt.getMinutes()
c.innerHTML =  vaqt.getSeconds()
d.innerHTML = vaqt.getSeconds()

function updateClock() {
    let vaqt = new Date(); 

    b.innerHTML = vaqt.getHours();
    c.innerHTML = vaqt.getMinutes();
    d.innerHTML = vaqt.getSeconds();
}
setInterval(updateClock, 1000);
