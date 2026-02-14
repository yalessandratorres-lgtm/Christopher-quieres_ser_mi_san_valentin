let intentos = 0;

function abrirSobre() {
    document.getElementById('musica').play();
    document.getElementById('pantalla-sobre').classList.add('oculto');
    document.getElementById('pantalla-pregunta').classList.remove('oculto');
}

function rechazar() {
    intentos++;
    const msj = document.getElementById('mensaje-gatito');
    const img = document.getElementById('img-gatito');
    const btnNo = document.getElementById('btn-no');
    
    if (intentos === 1) {
        msj.innerText = "No seas malo, yo te quiero mucho... 😿";
        img.src = "gatito_triste.gif";
    } else if (intentos === 2) {
        msj.innerText = "Juro que no te arrepentirás si me das el sí, te voy a querer muy bonito ✨";
        img.src = "gatito_llorando.gif";
    } else {
        msj.innerText = "Ni modo, ¡ya no te zafas de mí! 😂❤️";
        img.src = "gatito_no_safas.gif";
        btnNo.style.display = "none";
    }
}

function aceptar() {
    document.getElementById('pantalla-pregunta').classList.add('oculto');
    document.getElementById('pantalla-postal').classList.remove('oculto');
    iniciarContador();
    iniciarLluvia();
}

function iniciarContador() {
    // Fecha de inicio: 11 de octubre de 2025
    const fechaInicio = new Date('October 11, 2025 00:00:00').getTime();
    setInterval(() => {
        const ahora = new Date().getTime();
        const diff = ahora - fechaInicio;
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById("contador").innerHTML = `${d} días ${h}h ${m}m ${s}s`;
    }, 1000);
}

function iniciarLluvia() {
    const contenedor = document.getElementById('lluvia-corazones');
    setInterval(() => {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon-caido');
        corazon.innerHTML = '❤️';
        // Corazones caen sobre el área del mensaje
        corazon.style.left = (Math.random() * -250) + 'px'; 
        corazon.style.top = (Math.random() * 50) + 'px';
        contenedor.appendChild(corazon);
        setTimeout(() => corazon.remove(), 3000);
    }, 300);
}
