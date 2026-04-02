const soruListesi = [
    new Soru(
        "1-Türkiye’nin başkenti neresidir?",
        { a: "İstanbul", b: "Ankara", c: "İzmir", d: "Bursa" },
        "b"
    ),
    new Soru(
        "2-Türkiye’nin en büyük gölü hangisidir?",
        { a: "Tuz Gölü", b: "Van Gölü", c: "Eğirdir Gölü", d: "Sapanca Gölü" },
        "b"
    ),
    new Soru(
        "3-Türkiye’nin para birimi hangisidir?",
        { a: "Euro", b: "Dolar", c: "Türk Lirası", d: "Ruble" },
        "c"
    ),
    new Soru(
        "4-Türkiye’nin en yüksek dağı hangisidir?",
        { a: "Uludağ", b: "Erciyes Dağı", c: "Kaçkar Dağı", d: "Ağrı Dağı" },
        "d"
    ),
];

const quiz = new Quiz(soruListesi);
const ui = new UI();

ui.btnStart.addEventListener("click", function() {
    ui.btnStart.classList.remove("active");
    ui.quizBox.classList.add("active");
    ui.soruGoster(quiz.soruGetir());
    ui.soruSayisiniGoster();
    KalanSure(10);
    
});

ui.btnNext.addEventListener("click", function() {
    quiz.soruIndex += 1;
    ui.time.classList.remove("timeup");
    
    
    

    if(quiz.soruIndex < 4) {
          ui.soruGoster(quiz.soruGetir());
          ui.soruSayisiniGoster();
    }
    else{
        ui.quizBox.classList.remove("active");
        ui.scoreBox.classList.add("active");
    }


        ui.btnNext.classList.remove("show");
        dogrusayisi();
        KalanSure(10);
        ui.timeText.innerHTML = "Kalan süre";


});

ui.btnReplay.addEventListener("click", function() {
    clearInterval(IntervalId);

    quiz.soruIndex = 0;
    ui.btnStart.click();
    ui.scoreBox.classList.remove("active");
    ui.soruSayisiniGoster();
    quiz.dogruCevapSayisi = 0;

   
});

function cevapKontrolu(e){
    const answer = e.target.textContent[0];
    const kontrol = quiz.sorular[quiz.soruIndex].cevabiKontrolEt(answer);


    if(kontrol) {
        e.target.classList.add("correct");
        e.target.innerHTML += ui.correctIcon;
        quiz.dogruCevapSayisi += 1;

    }else{
        e.target.classList.add("Incorrect");
        e.target.innerHTML += ui.IncorrectIcon;

    }

    ui.disableAllOption();
    ui.btnNext.classList.add("show");
    clearInterval(IntervalId);
    

    
}

function dogrusayisi() {
    ui.scoreText.textContent = `${quiz.sorular.length} soruda ${quiz.dogruCevapSayisi} doğru cevap verdiniz`;
}


let IntervalId;
function KalanSure(time) {
    geriSay();
     IntervalId = setInterval(geriSay, 1000);

    function geriSay() {
        if(time>=0) {
            ui.timeSecond.textContent = time;
            time--;
            
        } else{
            
            ui.timeText.innerHTML = "Süre bitti";
            ui.disableAllOption();
            ui.btnNext.classList.add("show");
            clearInterval(IntervalId);
            ui.time.classList.add("timeup");
        }
    }
}