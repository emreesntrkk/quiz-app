function Soru(soru, siklar, cevap) {
    this.soru = soru;
    this.siklar = siklar;
    this.cevap = cevap;


    Soru.prototype.cevabiKontrolEt = function(cevap) {
        return cevap === this.cevap;
    }
}