const ekaAudio = document.getElementById("ekaAudio");
const aaniEkaNappi = document.getElementById("aaniEkaNappi");

const tokaAudio = document.getElementById("tokaAudio");
const aaniTokaNappi = document.getElementById("aaniTokaNappi");

const kolmasAudio = document.getElementById("kolmasAudio");
const aaniKolmaNappi = document.getElementById("aaniKolmaNappi");

const kaikkiAanet = [ekaAudio, tokaAudio, kolmasAudio];
const volyymi = document.getElementById("volyymi"); 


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

