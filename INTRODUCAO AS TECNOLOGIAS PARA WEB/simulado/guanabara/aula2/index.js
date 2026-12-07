function carregar(){
    var msg = document.getElementById('msg')
    var dataAtual = new Date()
    var horaAtual = dataAtual.getHours()
    var minutoAtual = dataAtual.getMinutes()
    
    // Formata os minutos para sempre terem dois dígitos (ex: 14:05 em vez de 14:5)
    var minutoFormatado = minutoAtual < 10 ? '0' + minutoAtual : minutoAtual; // Operador Ternário
    msg.innerHTML = `Agora são ${horaAtual}:${minutoFormatado}`
    
    var saudacao = document.getElementById("saudacao")

    if(horaAtual >= 6 && horaAtual < 12 ){
        saudacao.innerHTML = `<strong>Bom Dia!!!</strong>`
        document.body.style.background = "#e2cd9f" // Amarelo suave da manhã

    }else if(horaAtual >= 12 && horaAtual < 18){
        saudacao.innerHTML = `<strong>Boa Tarde!!!</strong>`
        document.body.style.background = "#b9846f" // Laranja/cobre do entardecer
    }
    else if(horaAtual >= 18 && horaAtual <= 23){
        saudacao.innerHTML = `<strong>Boa Noite!!!</strong>`
        document.body.style.background = "#515154" // Azul escuro/cinzento da noite
    }else{
        saudacao.innerHTML = `<strong>Boa Madrugada!!!</strong>`
        document.body.style.background = "#1b263b" // Azul marinho bem escuro
    }
}
