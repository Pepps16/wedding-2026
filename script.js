const tombol = document.getElementById("openInvitation");

const cover = document.getElementById("cover");

const isi = document.getElementById("mainContent");

const musik = document.getElementById("music");

const guest = document.getElementById("guestName");

// mengambil nama tamu dari URL
const url = new URL(window.location.href);

const nama = url.searchParams.get("to");

if(nama){

    guest.innerHTML = decodeURIComponent(nama);

}

tombol.addEventListener("click",()=>{

    cover.classList.add("fadeOut");

    setTimeout(()=>{

        cover.style.display="none";

        isi.style.display="block";

    },900);

    musik.play();

});
// ===========================
// COUNTDOWN
// ===========================

const weddingDate = new Date("July 11, 2026 08:00:00").getTime();

setInterval(function(){

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(distance/(1000*60*60*24));

    const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((distance%(1000*60*60))/(1000*60));

    const seconds = Math.floor((distance%(1000*60))/1000);

    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;

},1000);