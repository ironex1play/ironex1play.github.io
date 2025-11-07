function sendMessage() {
    const input = document.getElementById("user-input");
    const output = document.getElementById("chat-output");
    const message = input.value.trim();
  
    if (message === "") return;
  
    // Mostrar mensaje del usuario
    output.innerHTML += `<p><strong>Tú:</strong> ${message}</p>`;
  
    // Generar respuesta
    let respuesta = generarRespuesta(message.toLowerCase());
  
    // Mostrar respuesta
    output.innerHTML += `<p><strong>IA:</strong> ${respuesta}</p>`;
  
    // Limpiar input
    input.value = "";
    output.scrollTop = output.scrollHeight;
  }
  
  function generarRespuesta(mensaje) {
    if (mensaje.includes("hola")) {
      return "¡Hola! ¿En qué puedo ayudarte?";
    } else if (mensaje.includes("que es la ia") || mensaje.includes("inteligencia artificial")) {
      return "La IA es la simulación de procesos de inteligencia humana por parte de máquinas.";
    } else if (mensaje.includes("caracteristicas")) {
      return "Algunas características son: aprendizaje automático, NLP, visión artificial y más.";
    } else if (mensaje.includes("adios")) {
      return "¡Hasta luego! Fue un placer hablar contigo.";
    } else {
      return "Lo siento, todavía estoy aprendiendo. Intenta con otra pregunta.";
    }
  }
  function sendMessage() {
    const input = document.getElementById("user-input");
    const output = document.getElementById("chat-output");
    const message = input.value.trim();
  
    if (message === "") return;
  
    // Mostrar mensaje del usuario
    output.innerHTML += `<p><strong>Tú:</strong> ${escapeHTML(message)}</p>`;
  
    // Generar respuesta
    const respuesta = generarRespuesta(message.toLowerCase());
  
    // Mostrar respuesta con retardo para simular “pensamiento”
    setTimeout(() => {
      output.innerHTML += `<p><strong>IA:</strong> ${respuesta}</p>`;
      output.scrollTop = output.scrollHeight;
    }, 600);
  
    // Limpiar input
    input.value = "";
    input.focus();
  }
  
  // Evitar inyección HTML básica
  function escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  function generarRespuesta(mensaje) {
    if (mensaje.includes("hola") || mensaje.includes("buenos")) {
      return "¡Hola! ¿Cómo puedo ayudarte hoy?";
    } 
    if (mensaje.includes("qué es la ia") || mensaje.includes("inteligencia artificial")) {
      return "La Inteligencia Artificial es la simulación de procesos humanos como el aprendizaje y la toma de decisiones por parte de máquinas.";
    }
    if (mensaje.includes("características") || mensaje.includes("caracteristicas")) {
      return "Algunas características son: aprendizaje automático, procesamiento de lenguaje natural, visión artificial y toma de decisiones autónoma.";
    }
    if (mensaje.includes("gracias") || mensaje.includes("muchas gracias")) {
      return "¡De nada! Si tienes más preguntas, no dudes en escribir.";
    }
    if (mensaje.includes("adiós") || mensaje.includes("hasta luego") || mensaje.includes("chau")) {
      return "¡Hasta luego! Que tengas un gran día.";
    }
    return "Lo siento, no entendí eso. ¿Puedes reformular tu pregunta?";
  }
    
  