let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;
let timer = null;

function update() {
    ms++;

    if (ms == 100) {
        ms = 0;
        sec++;
    }

    if (sec == 60) {
        sec = 0;
        min++;
    }

    if (min == 60) {
        min = 0;
        hr++;
    }

    let h = hr < 10 ? "0" + hr : hr;
    let m = min < 10 ? "0" + min : min;
    let s = sec < 10 ? "0" + sec : sec;
    let milli = ms < 10 ? "0" + ms : ms;

    document.getElementById("display").innerHTML =
        h + ":" + m + ":" + s + ":" + milli;
}

function start() {
    if (timer == null) {
        timer = setInterval(update, 10);
    }
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;
    document.getElementById("display").innerHTML = "00:00:00:00";
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    let li = document.createElement("li");
    li.innerHTML = document.getElementById("display").innerHTML;
    document.getElementById("laps").appendChild(li);
}