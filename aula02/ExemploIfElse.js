const leia = require('readline-sync')

let nota01, nota02, media

nota01 = leia.questionFloat("Digite a primeira nota:  " )
nota02 = leia.questionFloat("Digite a Segunda nota:  "  )

media = (nota01+ nota02) / 2

if (media >= 6) {

    console.log ("PARABENS VOCE PASSOU!")

}else  if (media == 5 ){
    console.log ("VOCE ESTA DE EXAME!")
   
} else {

        console.log ("VOCE REPROVOU!!")
    }