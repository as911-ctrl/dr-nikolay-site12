/* =====================================================
   ЗАПИСЬ НА ПРИЕМ
===================================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        const bookings =
            JSON.parse(localStorage.getItem("bookings")) || [];

        const busy = bookings.some(item =>
            item.date === date &&
            item.time === time
        );

        if (busy) {

            alert("Это время уже занято.");

            return;

        }

        bookings.push({
            name,
            phone,
            date,
            time
        });

        localStorage.setItem(
            "bookings",
            JSON.stringify(bookings)
        );

        alert(
            `Спасибо, ${name}!\nВы записаны:\n${date} ${time}`
        );

        bookingForm.reset();

        loadBookings();

    });

}


/* =====================================================
   СПИСОК ЗАПИСЕЙ
===================================================== */

function loadBookings() {

    const list =
        document.getElementById("bookingsList");

    if (!list) return;

    list.innerHTML = "";

    const bookings =
        JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.forEach(item => {

        const li =
            document.createElement("li");

        li.innerHTML =

        `<strong>${item.name}</strong><br>
        📞 ${item.phone}<br>
        📅 ${item.date} ${item.time}`;

        list.appendChild(li);

    });

}

loadBookings();


/* =====================================================
   КНОПКА "ЗАПИСАТЬСЯ"
===================================================== */

const bookBtn =
document.getElementById("bookBtn");

if(bookBtn){

bookBtn.addEventListener("click",()=>{

document
.getElementById("booking")
.scrollIntoView({

behavior:"smooth"

});

});

}


/* =====================================================
   КНОПКА НАВЕРХ
===================================================== */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="flex";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/* =====================================================
   АНИМАЦИЯ ПОЯВЛЕНИЯ
===================================================== */

const hidden =
document.querySelectorAll(".hidden");

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

hidden.forEach(section=>{

observer.observe(section);

});


/* =====================================================
   ДО / ПОСЛЕ
===================================================== */

document.querySelectorAll(".compare").forEach(compare=>{

const before =
compare.querySelector(".before-wrapper");

const slider =
compare.querySelector(".slider");

if(!before || !slider) return;

let active=false;

slider.addEventListener("mousedown",()=>{

active=true;

});

window.addEventListener("mouseup",()=>{

active=false;

});

window.addEventListener("mousemove",(e)=>{

if(!active) return;

const rect =
compare.getBoundingClientRect();

let x =
e.clientX-rect.left;

if(x<0)x=0;

if(x>rect.width)x=rect.width;

before.style.width=x+"px";

slider.style.left=x+"px";

});

});


/* ==========================================
   Слайдер "До / После"
========================================== */

document.querySelectorAll(".compare").forEach(compare => {

    const before = compare.querySelector(".before-wrapper");
    const slider = compare.querySelector(".slider");

    if (!before || !slider) return;

    let isDragging = false;

    // Функция обновления положения
    function updateSlider(clientX) {

        const rect = compare.getBoundingClientRect();

        let x = clientX - rect.left;

        if (x < 0) x = 0;
        if (x > rect.width) x = rect.width;

        before.style.width = x + "px";
        slider.style.left = x + "px";
    }

    /* ---------- ПК ---------- */

    slider.addEventListener("mousedown", () => {
        isDragging = true;
    });

    window.addEventListener("mouseup", () => {
        isDragging = false;
    });

    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        updateSlider(e.clientX);
    });

    /* ---------- Телефон ---------- */

    slider.addEventListener("touchstart", () => {
        isDragging = true;
    });

    window.addEventListener("touchend", () => {
        isDragging = false;
    });

    window.addEventListener("touchmove", (e) => {
        if (!isDragging) return;
        updateSlider(e.touches[0].clientX);
    });

});


/* =====================================================
   ПЛАВНОЕ ПОЯВЛЕНИЕ HEADER
===================================================== */

window.addEventListener("scroll",()=>{

const header=
document.querySelector("header");

if(window.scrollY>80){

header.style.background=
"rgba(255,255,255,.75)";

header.style.backdropFilter=
"blur(25px)";

}else{

header.style.background=
"rgba(255,255,255,.35)";

}

});


/* =====================================================
   КОНЕЦ SCRIPT.JS
===================================================== */