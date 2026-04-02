function UI() {
    this.body = document.querySelector("#body");
    this.btnStart = document.querySelector(".btn-start");
    this.btnNext = document.querySelector(".btn-next");
    this.quizBox = document.querySelector(".quiz-box");
    this.scoreBox= document.querySelector(".score-box");
    this.buttonBox = document.querySelector(".button-box");
    this.btnReplay = document.querySelector(".btn-replay");
    this.counter = document.querySelector(".question-counter");
    this.correctIcon = '<i class="bi bi-check-circle"></i>';
    this.IncorrectIcon = '<i class="bi bi-x-circle"></i>';
    this.scoreText = document.querySelector(".score-text");
    this.timeText = document.querySelector(".time-text");
    this.timeSecond = document.querySelector(".time-second");
    this.time = document.querySelector(".time");

}

UI.prototype.soruGoster = function(soru) {

     

    this.body.innerHTML = "";
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    const questionBox = document.createElement("h5");
    questionBox.classList.add("question-box");
    questionBox.textContent = soru.soru;

    const list = document.createElement("div");
    list.classList.add("option-list");

    const options =soru.siklar;

    for(let [key,value] of Object.entries(options)) {
    const span = document.createElement("span");
          span.classList.add("option");
          span.textContent = key + ") " + value;
          span.addEventListener("click", cevapKontrolu);

          list.appendChild(span);
    }

    cardBody.appendChild(questionBox);
    cardBody.appendChild(list);

    this.body.appendChild(cardBody);
}

UI.prototype.soruSayisiniGoster = function() {
    ui.counter.innerHTML = `${quiz.soruIndex+1} / ${quiz.sorular.length}`;
}

UI.prototype.disableAllOption = function() {
    const options = document.querySelectorAll(".option");
    for(let o of options){
        o.classList.add("disable");
    }
}


