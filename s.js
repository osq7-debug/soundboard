const ekaAudio = document.getElementById("ekaAudio");
const aaniEkaNappi = document.getElementById("aaniEkaNappi");

const tokaAudio = document.getElementById("tokaAudio");
const aaniTokaNappi = document.getElementById("aaniTokaNappi");

const kolmasAudio = document.getElementById("kolmasAudio");
const aaniKolmaNappi = document.getElementById("aaniKolmaNappi");

const kaikkiAanet = [ekaAudio, tokaAudio, kolmasAudio];
const volyymi = document.getElementById("volyymi"); 
const alue = document.getElementById("alue");
const nappi = document.getElementById("karkaava");

function soitaAani(valittuAudio) {
    kaikkiAanet.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
    valittuAudio.play();
}

volyymi.addEventListener("input", () => {
    const uusiVolyymi = Number(volyymi.value);

    kaikkiAanet.forEach(audio =>{
        audio.volume = uusiVolyymi;
    });
});

aaniEkaNappi.addEventListener("click", () => {
    soitaAani(ekaAudio);
});

aaniTokaNappi.addEventListener("click", () => {
    soitaAani(tokaAudio);
});

aaniKolmaNappi.addEventListener("click", () => {
    soitaAani(kolmasAudio);
});



function siirraNappi(){
    nappi.style.transform = "none";

    const maxLeveys = alue.clientWidth - nappi.offsetWidth;
    const maxKorkeus = alue.clientHeight - nappi.offsetHeight;

    const uusiX = Math.floor(Math.random() * maxLeveys);
    const uusiY = Math.floor(Math.random() * maxKorkeus);

    nappi.style.left = uusiX + "px";
    nappi.style.top = uusiY + "px";
}

nappi.addEventListener("mouseover", siirraNappi);