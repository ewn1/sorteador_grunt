document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('form-sorteador').addEventListener('submit', function(evento){
        evento.preventDefault();
        let numeroMaximo = document.getElementById('numero-maximo').value;
        numeroMaximo = parseInt(numeroMaximo) //linha criada para converter o valor para inteiro caso ele venha como uma string

        let numeroAleatorio = Math.random() * numeroMaximo;
        numeroAleatorio = Math.ceil(numeroAleatorio);

        document.getElementById('resultado-valor').innerText = numeroAleatorio;
        document.querySelector('.resultado').style.display = 'block' //linha para spamar a frase com o resultado porque aplicamos o display:none nela
    })
})