

// 1. Base de datos de preguntas
const preguntas = [
    {
        pregunta: "¿Si tu pareja dice 'sí' porque la presionaste, cuenta como consentimiento?",
        opciones: ["Sí, porque dijo que sí", "No, debe ser libre", "Depende del momento"],
        correcta: 1 // La posición 1 es "No, debe ser libre" (empieza en 0)
    },
    {
        pregunta: "¿Qué es lo más importante en una relación saludable?",
        opciones: ["Celos", "Comunicación y Respeto", "Regalos caros"],
        correcta: 1
    },
    {
        pregunta: "¿A quién debes acudir si sientes ansiedad grave?",
        opciones: ["Guardarlo en secreto", "Un profesional de salud", "Ignorarlo"],
        correcta: 1
    },
    {
        pregunta: "¿El consentimiento se puede retirar una vez dado?",
        opciones: ["No, ya dijiste que sí", "Sí, en cualquier momento", "Solo al principio"],
        correcta: 1
    }
];

let indicePreguntaActual = 0;
let puntaje = 0;

// Función para abrir el modal e iniciar el quiz
function abrirQuiz() {
    const modal = document.getElementById("quiz-modal");
    modal.style.display = "block";
    
    // Reiniciar variables
    indicePreguntaActual = 0;
    puntaje = 0;
    cargarPregunta();
}

function cerrarQuiz() {
    document.getElementById("quiz-modal").style.display = "none";
}

// Función para cargar la pregunta actual en el HTML
function cargarPregunta() {
    const preguntaObj = preguntas[indicePreguntaActual];
    
    // Actualizar textos
    document.getElementById("quiz-progress").innerText = `Pregunta ${indicePreguntaActual + 1} de ${preguntas.length}`;
    document.getElementById("question-text").innerText = preguntaObj.pregunta;
    
    // Limpiar resultados y botón siguiente
    document.getElementById("quiz-result").innerText = "";
    document.getElementById("quiz-result").className = "result-message";
    document.getElementById("btn-next").style.display = "none";

    // Generar botones de opciones dinámicamente
    const contenedorOpciones = document.getElementById("options-container");
    contenedorOpciones.innerHTML = ""; // Limpiar botones anteriores

    preguntaObj.opciones.forEach((opcion, index) => {
        const boton = document.createElement("button");
        boton.innerText = opcion;
        boton.classList.add("btn-option");
        // Al hacer click, llamamos a verificar con el índice de este botón
        boton.onclick = () => verificarRespuesta(index, boton);
        contenedorOpciones.appendChild(boton);
    });
}

function verificarRespuesta(indiceSeleccionado, botonPresionado) {
    const preguntaObj = preguntas[indicePreguntaActual];
    const botones = document.querySelectorAll('.btn-option');
    const resultDiv = document.getElementById("quiz-result");

    // Desactivar todos los botones
    botones.forEach(btn => btn.disabled = true);

    if (indiceSeleccionado === preguntaObj.correcta) {
        botonPresionado.style.backgroundColor = "#d4edda";
        botonPresionado.style.borderColor = "#28a745";
        resultDiv.innerText = "🎉 ¡Correcto!";
        resultDiv.classList.add("correct");
        puntaje++;
    } else {
        botonPresionado.style.backgroundColor = "#f8d7da";
        botonPresionado.style.borderColor = "#dc3545";
        resultDiv.innerText = "❌ Incorrecto.";
        resultDiv.classList.add("incorrect");
        
        // Mostrar cuál era la correcta (opcional)
        botones[preguntaObj.correcta].style.backgroundColor = "#d4edda"; 
    }

    // Mostrar botón de siguiente
    document.getElementById("btn-next").style.display = "block";
}

function siguientePregunta() {
    indicePreguntaActual++;

    if (indicePreguntaActual < preguntas.length) {
        cargarPregunta();
    } else {
        mostrarResultadoFinal();
    }
}

function mostrarResultadoFinal() {
    const quizBody = document.querySelector(".quiz-body");
    const quizTitle = document.getElementById("quiz-title");
    const quizProgress = document.getElementById("quiz-progress");
    
    // Calcular porcentaje
    const porcentaje = (puntaje / preguntas.length) * 100;
    
    let mensaje = "";
    let icono = "";
    let colorBorde = "";

    // Definir mensaje según la nota
    if (porcentaje === 100) {
        mensaje = "¡Perfecto! Eres todo un experto en salud y bienestar.";
        icono = "🏆";
        colorBorde = "#2ecc71"; // Verde
    } else if (porcentaje >= 50) {
        mensaje = "¡Buen trabajo! Tienes los conceptos claros, pero repasa un poco.";
        icono = "👍";
        colorBorde = "#f1c40f"; // Amarillo
    } else {
        mensaje = "Sigue aprendiendo. Revisa los módulos y vuelve a intentarlo.";
        icono = "📚";
        colorBorde = "#e74c3c"; // Rojo
    }

    // Inyectar el HTML de la tarjeta de resultados
    quizBody.innerHTML = `
        <div class="final-score-container">
            <div class="score-icon">${icono}</div>
            <h3>Test Finalizado</h3>
            
            <div class="score-circle" style="border-color: ${colorBorde};">
                ${puntaje} / ${preguntas.length}
            </div>
            
            <p class="score-message">${mensaje}</p>
            
            <button class="btn-secondary" onclick="cerrarQuiz()">Cerrar</button>
            <br>
            <button class="btn-restart" onclick="reiniciarQuiz()">🔄 Intentar de nuevo</button>
        </div>
    `;

    // Limpiar encabezado
    quizTitle.innerText = "Resultados";
    quizProgress.innerText = "";
    document.getElementById("btn-next").style.display = "none";
}

// Función extra para reiniciar sin recargar la página
function reiniciarQuiz() {
    // Restaurar el HTML original del cuerpo del quiz para que funcione de nuevo
    const quizBody = document.querySelector(".quiz-body");
    quizBody.innerHTML = `
        <p id="question-text" class="question-text">Cargando pregunta...</p>
        <div id="options-container" class="quiz-options"></div>
        <div id="quiz-result" class="result-message"></div>
        <button id="btn-next" class="btn-next" onclick="siguientePregunta()" style="display:none;">Siguiente Pregunta ➡️</button>
    `;
    
    // Volver a empezar
    abrirQuiz();
}

// Cerrar modal si clicamos fuera
window.onclick = function(event) {
    const modal = document.getElementById("quiz-modal");
    if (event.target == modal) {
        cerrarQuiz();
    }
}

// Cerrar modal si clicamos fuera de la caja blanca
window.onclick = function(event) {
    const modal = document.getElementById("quiz-modal");
    if (event.target == modal) {
        cerrarQuiz();
    }
}

/* PARTE 2: LÓGICA QUE ESPERA A QUE CARGUE LA PÁGINA
   (Chat y Botones de Módulos)
*/
document.addEventListener('DOMContentLoaded', function() {
    
    /* =========================================
       CÓDIGO NUEVO: CARGAR NOMBRE DE USUARIO
       ========================================= */
    const nombreGuardado = localStorage.getItem('usuarioActivo');
    
    if (nombreGuardado) {
        // 1. Cambiar el texto "Hola, Alex"
        const perfilTexto = document.querySelector('.user-profile span');
        if (perfilTexto) {
            perfilTexto.innerText = `Hola, ${nombreGuardado}`;
        }

        // 2. Cambiar la letra del Avatar (Círculo de color)
        const avatar = document.querySelector('.avatar');
        if (avatar) {
            // Toma la primera letra del nombre
            avatar.innerText = nombreGuardado.charAt(0);
        }
    }

    
    // --- LÓGICA DEL CHAT ---
    const chatInput = document.querySelector('.chat-input-area input');
    const sendBtn = document.querySelector('.btn-send');
    const chatMessages = document.querySelector('.chat-messages');

    const respuestasIA = {
        "hola": "¡Hola! ¿Cómo te sientes hoy? Estoy aquí para escucharte.",
        "bien": "Me alegra saber eso. ¿Te gustaría aprender algo nuevo hoy?",
        "mal": "Siento escuchar eso. Recuerda que hablar ayuda. ¿Quieres contarme más?",
        "consentimiento": "El consentimiento es un 'SÍ' claro, voluntario y entusiasta. Si hay dudas o presión, no es consentimiento.",
        "salud": "La salud no es solo física, también es mental y emocional. ¿Tienes dudas sobre ansiedad o estrés?",
        "default": "Esa es una pregunta interesante. Como soy un prototipo, mi conocimiento es limitado, pero te sugiero revisar el Módulo 1."
    };

    function agregarMensaje(texto, remitente) {
        const mensajeDiv = document.createElement('div');
        mensajeDiv.classList.add('message', remitente);
        
        const contenidoDiv = document.createElement('div');
        contenidoDiv.classList.add('msg-content');
        contenidoDiv.innerText = texto;

        mensajeDiv.appendChild(contenidoDiv);
        chatMessages.appendChild(mensajeDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function responderIA(textoUsuario) {
        setTimeout(() => {
            const textoLower = textoUsuario.toLowerCase();
            let respuesta = respuestasIA["default"];

            for (let clave in respuestasIA) {
                if (textoLower.includes(clave)) {
                    respuesta = respuestasIA[clave];
                    break;
                }
            }
            agregarMensaje(respuesta, 'ai');
        }, 1000);
    }

    if(sendBtn && chatInput) {
        sendBtn.addEventListener('click', () => {
            const texto = chatInput.value.trim();
            if (texto !== "") {
                agregarMensaje(texto, 'user');
                chatInput.value = ""; 
                responderIA(texto);
            }
        });

        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendBtn.click();
            }
        });
    }

    // --- LÓGICA BOTONES CURSOS ---
    const botonesCurso = document.querySelectorAll('.btn-secondary');
    botonesCurso.forEach((boton) => {
        boton.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            const tituloModulo = card.querySelector('h3').innerText;
            
            const chatSection = document.getElementById('chat-section');
            if(chatSection) {
                chatSection.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => {
                    agregarMensaje(`Has seleccionado el módulo: "${tituloModulo}". ¿Qué te gustaría saber al respecto?`, 'ai');
                }, 800);
            }
        });
    });
});