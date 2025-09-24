function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
let pergunta = document.querySelector("input").value;
exibirTextoNaTela("h1", "Escalas Sax alto");
exibirTextoNaTela("p", "escalas");

    let A = "C";
    let a = "C-"
    let asu = "C#";
    let asum = "C#-"
    let B = "D";
    let b = "D-"
    let C = "D#";
    let c = "D#-"
    let csu = "E";
    let csum = "E-"
    let D = "F";
    let d = "F-"
    let dsu = "F#";
    let dsum = "F#-"
    let E = "G";
    let e = "G-"
    let F = "G#"
    let f = "G#-"
    let fsu = "A";
    let fsum = "A-"
    let G = "A#";
    let g = "A#-"
    let gsu = "B";
    let gsum = "B-"

    function verificarTom(){
        let pergunta = document.querySelector("input").value;
    if(pergunta == A){
        exibirTextoNaTela("p", "A B C# D E F# G# A")
    }
    if(pergunta == a){
        exibirTextoNaTela("p", `A B C D E F G A`);
        
    }
    if(pergunta == asu){
        exibirTextoNaTela("p", "A# C D D# F G A A#")
    }
    if(pergunta == asum){
        exibirTextoNaTela("p", `A# C C# D# F F# G# A#`);
        
    }
    if(pergunta == B){
        exibirTextoNaTela("p", "B C# D# E F# G# A# B")
    }
    if(pergunta == b){
        exibirTextoNaTela("p", `B C# D E F# G A B`);
        
    }
    if(pergunta == C){
        exibirTextoNaTela("p", "C D E F G A B C")
    }
    if(pergunta == c){
        exibirTextoNaTela("p", `C D D# F G G# A# C`);
        
    }
    if(pergunta == csu){
        exibirTextoNaTela("p", "C# D# F F# G# A# C C#")
    }
    if(pergunta == csum){
        exibirTextoNaTela("p", `C# D# E F# G# A B C#`);
        
    }
     if(pergunta == D){
        exibirTextoNaTela("p", "D E F# G A B C# D")
    }
    if(pergunta == d){
        exibirTextoNaTela("p", `D E F G A A# C D`);
        
    }
     if(pergunta == dsu){
        exibirTextoNaTela("p", "D# F G G# A# C D D#")
    }
    if(pergunta == dsum){
        exibirTextoNaTela("p", `D# F F# G# A# B C# D#`);
        
    }
     if(pergunta == E){
        exibirTextoNaTela("p", "E F# G# A B C# D# E")
    }
    if(pergunta == e){
        exibirTextoNaTela("p", `E F# G A B C D E`);
        
    }
     if(pergunta == F){
        exibirTextoNaTela("p", "F G A A# C D E F")
    }
    if(pergunta == f){
        exibirTextoNaTela("p", `F G G# A# C C#  D# F`);
        
    }
     if(pergunta == fsu){
        exibirTextoNaTela("p", "F# G# A# C C# D# F F#")
    }
    if(pergunta == fsum){
        exibirTextoNaTela("p", `F# G# A B C# D E F#`);
        
    }
     if(pergunta == G){
        exibirTextoNaTela("p", "G A B C# D E F# G")
    }
    if(pergunta == g){
        exibirTextoNaTela("p", `G A A# C D D# F G`);
        
    }
     if(pergunta == gsu){
        exibirTextoNaTela("p", "G# A# C D D# F G G#")
    }
    if(pergunta == gsum){
        exibirTextoNaTela("p", `A B C# D E F# G# A`);
        
    }
    }