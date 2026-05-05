console.log("olá javascript")

function acao(){
    let lg = document.querySelector("#nome").value 
    let sn = document.querySelector("#nome").value 
    let n = document.querySelector("#nome").value 
    let em = document.querySelector("#nome").value 
    alert("seu nome é: " + n )
   
//DICIONARIO DE DADOS - METODOS BZS
let dados = [

            {login: n , password:sn, name:n, email:em }

            ]

 Alert: ("Dados: " + dados[0].login)
console.log("Dados:" + dados[0].password)

    document.querySelector ("#nome").value = ""
}