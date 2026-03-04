//chamar o botão ordenar

$("#Ordenar").click(function(){                    
    var valorx = parseInt($("#txtvalorx").val());
    var valory = parseInt($("#txtvalory").val());
    var valorz = parseInt($("#txtvalorz").val());

//Validação de dados    
 if(isNaN(valorx) || isNaN(valory) || isNaN(valorz)){
        alert("Por favor, insira valores válidos!!");
      return;
    }

//Variáveis
    var x, y, z; 

//sistema de ordenar com if,else
    
    if (valorx <= valory && valorx <= valorz) {
        z = valorx;
        if (valory <= valorz) {
            x = valory;
            y = valorz;
        } else {
            x = valorz;
            y = valory;
        }


    } else if (valory <= valorx && valory <= valorz) {
        z = valory;
        if (valorx <= valorz) {
            x = valorx;
            y = valorz;
        } else {
            x = valorz;
            y = valorx;
        }


    } else {
        z = valorz;
        if (valorx <= valory) {
            x = valorx;
            y = valory;
        } else {
            x = valory;
            y = valorx;
        }
    }
  
    $("#txtOrdemcrescente").html("Z=" + z + " <br> X=" + x + " <br> Y=" + y);
});




