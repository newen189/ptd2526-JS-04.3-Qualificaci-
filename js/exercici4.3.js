function myNota(){
    let nota = document.getElementById("nota").value ;
    if (nota <= 4){
        document.getElementById("output").innerHTML = `has suspès`
    }
    else if(nota <= 5  ){
        document.getElementById("output").innerHTML = `suficient`
    }
    else if( nota <= 6){
        document.getElementById("output").innerHTML = `bé`
    }
    else if( nota < 9){
        document.getElementById("output").innerHTML = `Notable`
    }
    else if(nota <= 10){
        document.getElementById("output").innerHTML = `excel·lent`
    }
        
    else{
        document.getElementById("output").innerHTML = `excedeix els limits`
    }

}