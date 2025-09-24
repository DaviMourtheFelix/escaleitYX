function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

exibirTextoNaTela("h1", "escalas trompete/sax tenor");
exibirTextoNaTela("p", "escalas");

    
    let D = "C";
    let d = "C-";
    let dsus = "C#";
    let dsusm = "C#-";
    let E = "D";
    let e = "D-"
    let F = "D#";
    let f = "D#-";
    let fsus = "E";
    let fsusm = "E-"
    let G = "F";
    let g = "F-";
    let gsus = "F#";
    let gsusm = "F#-";
    let A = "G";
    let a = "G-"
    let asus = "G#"
    let asusm = "G#-";
    let B = "A";
    let b = "A-";
    let C = "A#";
    let c = "A#-";
    let csus = "B";
    let csusm = "B-"

    function verificarTom(){
        let pergunta = document.querySelector("input").value;
    if(pergunta == D){
        exibirTextoNaTela("p", `D E F# G A B C# D`);
        
    }
    if(pergunta == d){
        exibirTextoNaTela("p", `D E F G A A# C D`);
        
    }
    if(pergunta == dsus){
        exibirTextoNaTela("p", "D# F G G# A# C D D#");
        
    }
    if(pergunta == dsusm){
        exibirTextoNaTela("p", `D# F F# G# A# B C# D#`);
        
    }
    if(pergunta == E){
        exibirTextoNaTela("p", "E F# G# A C# D# E");
        
    }
    if(pergunta == e){
        exibirTextoNaTela("p", `E F# G A B C D E`);
        
    }
    if(pergunta == F){
        exibirTextoNaTela("p", "F G A A# C D E F");
        
    }
    if(pergunta == f){
        exibirTextoNaTela("p", `F G G# A# C C# D# F`);
        
    }
    if(pergunta == fsus){
        exibirTextoNaTela("p", "F# G# A# B C# D# F F#");
        
    }
    if(pergunta == fsusm){
        exibirTextoNaTela("p", `F# G# A B C# D E F#`);
        
    }
    if(pergunta == G){
        exibirTextoNaTela("p", "G A B C D E F# G");
        
    }
    if(pergunta == g){
        exibirTextoNaTela("p", `G A A# C D D# F G`);
        
    }
    if(pergunta == gsus){
        exibirTextoNaTela("p", "G# A# C C# D# F G G#");
    
    }
    if(pergunta == gsusm){
        exibirTextoNaTela("p", `G# A# B C# D# E F# G#`);
        
    }
    if(pergunta == A){
        exibirTextoNaTela("p", "A B C# D E F# G# A");

    }
    if(pergunta == a){
        exibirTextoNaTela("p", `A B C D E F G A`);
        
    }
    if(pergunta == asus){
        exibirTextoNaTela("p", "A# C D D# F G A A#");
        
    }
    if(pergunta == asusm){
        exibirTextoNaTela("p", `A# C C# D# F F# G# A#`);
        
    }
    if(pergunta == B){
        exibirTextoNaTela("p", "B C# D# E F# G# A# B");
        
    }
    if(pergunta == b){
        exibirTextoNaTela("p", `B C# D E F# G A B`);
        
    }
    if(pergunta == C){
        exibirTextoNaTela("p", "C D E F G A B C");
        
    }
    if(pergunta == c){
        exibirTextoNaTela("p", `C D D# F G G# A# C`);
        
    }
    if(pergunta == csus){
        exibirTextoNaTela("p", "C# D# F F# G# A# C C#");
        
    }
    if(pergunta == csusm){
        exibirTextoNaTela("p", `C# D# E F# G# A B C#`);
        
    }
    }
   


