/**
 * AI WORLD - JavaScript de Funcionalidades Interactivas
 * =================================================================
 * Este archivo contiene toda la lógica de interactividad de la página:
 * animaciones Canvas, quizzes dinámicos, chatbot simulado y visualizaciones.
 *
 * Módulos principales:
 * - Partículas interactivas (Canvas API)
 * - Animaciones de scroll (Intersection Observer)
 * - Quiz de conocimientos (DOM manipulation)
 * - Generador de prompts (Templates dinámicos)
 * - Chatbot simulado (Keyword matching)
 * - Visualizador de red neuronal (Canvas Animation)
 *
 * Autor: Cascade AI
 * Fecha: 2026-04-23
 * Actualizado vía: GitHub MCP (Model Context Protocol)
 *
 * ============================================
 * JAVASCRIPT - FUNCIONALIDADES INTERACTIVAS
 * ============================================
 * 
 * Este archivo contiene toda la lógica interactiva de la página:
 * - Animaciones de partículas
 * - Contadores animados
 * - Interacciones de navegación
 * - Quiz interactivo
 * - Generador de prompts
 * - Simulador de chatbot
 * - Visualizador de red neuronal
 */

// ============================================
// ESPERA A QUE EL DOM ESTÉ CARGADO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas las funcionalidades
    initParticles();
    initNavbar();
    initScrollAnimations();
    initCounters();
    initMobileMenu();
    initTabs();
    initQuiz();
    initPromptGenerator();
    initChatSimulator();
    initNeuralVisualizer();
    initBackToTop();
    initSmoothScroll();
});

// ============================================
// 1. ANIMACIÓN DE PARTÍCULAS (CANVAS)
// ============================================
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    let isActive = true;
    
    // Configuración de partículas
    const config = {
        particleCount: 50,        // Número de partículas
        connectionDistance: 100,  // Distancia máxima para conectar
        mouseDistance: 150,       // Distancia de interacción con mouse
        speed: 0.5,               // Velocidad de movimiento
        size: 2                   // Tamaño de partículas
    };
    
    // Posición del mouse
    let mouse = { x: null, y: null };
    
    /**
     * Clase Particle - Representa una partícula individual
     */
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * config.speed;
            this.vy = (Math.random() - 0.5) * config.speed;
            this.size = Math.random() * config.size + 1;
            this.color = `rgba(99, 102, 241, ${Math.random() * 0.5 + 0.3})`;
        }
        
        /**
         * Actualiza la posición de la partícula
         */
        update() {
            // Mover partícula
            this.x += this.vx;
            this.y += this.vy;
            
            // Rebotar en los bordes
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            
            // Interacción con el mouse
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < config.mouseDistance) {
                    const force = (config.mouseDistance - distance) / config.mouseDistance;
                    this.vx += dx * force * 0.02;
                    this.vy += dy * force * 0.02;
                }
            }
        }
        
        /**
         * Dibuja la partícula en el canvas
         */
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }
    
    /**
     * Redimensiona el canvas al tamaño de la ventana
     */
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    /**
     * Crea las partículas iniciales
     */
    function createParticles() {
        particles = [];
        for (let i = 0; i < config.particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    /**
     * Dibuja líneas de conexión entre partículas cercanas
     */
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < config.connectionDistance) {
                    const opacity = (1 - distance / config.connectionDistance) * 0.3;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    /**
     * Bucle principal de animación
     */
    function animate() {
        if (!isActive) return;
        
        // Limpiar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Actualizar y dibujar partículas
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Dibujar conexiones
        drawConnections();
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Event listeners
    window.addEventListener('resize', () => {
        resize();
        createParticles();
    });
    
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Pausar cuando la pestaña no está visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            isActive = false;
            cancelAnimationFrame(animationId);
        } else {
            isActive = true;
            animate();
        }
    });
    
    // Inicializar
    resize();
    createParticles();
    animate();
}

// ============================================
// 2. NAVEGACIÓN FIJA CON EFECTO DE SCROLL
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Añadir clase cuando se hace scroll
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Actualizar link activo basado en la sección visible
        updateActiveLink();
        
        lastScroll = currentScroll;
    });
}

/**
 * Actualiza el link de navegación activo según la sección visible
 */
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && 
            window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ============================================
// 3. ANIMACIONES AL HACER SCROLL
// ============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.timeline-item, .type-card, .future-card, .stat-card, .interactive-card'
    );
    
    // Configuración del Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ============================================
// 4. CONTADORES ANIMADOS
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

/**
 * Anima un contador desde 0 hasta el valor objetivo
 */
function animateCounter(element, target) {
    const duration = 2000; // 2 segundos
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function para animación suave
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);
        
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(update);
}

// ============================================
// 5. MENÚ MÓVIL
// ============================================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuBtn || !navLinks) return;
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animación del botón hamburguesa
        const spans = menuBtn.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Cerrar menú al hacer click en un link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const spans = menuBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ============================================
// 6. TABS INTERACTIVAS
// ============================================
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Desactivar todos los tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Activar el tab seleccionado
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// ============================================
// 7. QUIZ INTERACTIVO
// ============================================
function initQuiz() {
    // Preguntas del quiz
    const questions = [
        {
            question: '¿En qué año se acuñó el término "Inteligencia Artificial"?',
            options: ['1945', '1956', '1969', '1980'],
            correct: 1
        },
        {
            question: '¿Qué es un "Large Language Model" (LLM)?',
            options: [
                'Un modelo de procesamiento de imágenes',
                'Una red neuronal entrenada con enormes cantidades de texto',
                'Un sistema de bases de datos',
                'Un algoritmo de ordenamiento'
            ],
            correct: 1
        },
        {
            question: '¿Cuál fue la primera IA en vencer a un campeón mundial de ajedrez?',
            options: ['AlphaGo', 'Watson', 'Deep Blue', 'ChatGPT'],
            correct: 2
        },
        {
            question: '¿Qué significa AGI (Artificial General Intelligence)?',
            options: [
                'IA que puede realizar cualquier tarea intelectual humana',
                'IA especializada en una sola tarea',
                'Un tipo de red neuronal',
                'Un lenguaje de programación'
            ],
            correct: 0
        },
        {
            question: '¿Cuál es la principal diferencia entre Machine Learning y Deep Learning?',
            options: [
                'El precio',
                'Las redes neuronales profundas vs algoritmos tradicionales',
                'El tipo de datos',
                'La velocidad'
            ],
            correct: 1
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    let answered = false;
    
    const questionEl = document.getElementById('quizQuestion');
    const resultEl = document.getElementById('quizResult');
    const resultText = document.getElementById('resultText');
    const scoreEl = document.getElementById('score');
    const nextBtn = document.getElementById('nextQuestion');
    
    if (!questionEl) return;
    
    /**
     * Renderiza la pregunta actual
     */
    function renderQuestion() {
        answered = false;
        const q = questions[currentQuestion];
        
        questionEl.innerHTML = `
            <p>${q.question}</p>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option" data-index="${i}">${opt}</button>
                `).join('')}
            </div>
        `;
        
        resultEl.style.display = 'none';
        questionEl.style.display = 'block';
        
        // Agregar event listeners a las opciones
        questionEl.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', handleAnswer);
        });
    }
    
    /**
     * Maneja la respuesta seleccionada
     */
    function handleAnswer(e) {
        if (answered) return;
        answered = true;
        
        const selectedIndex = parseInt(e.target.getAttribute('data-index'));
        const q = questions[currentQuestion];
        const isCorrect = selectedIndex === q.correct;
        
        // Actualizar UI
        const options = questionEl.querySelectorAll('.quiz-option');
        options.forEach((btn, i) => {
            btn.disabled = true;
            if (i === q.correct) {
                btn.classList.add('correct');
            } else if (i === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        // Actualizar puntuación
        if (isCorrect) {
            score++;
            scoreEl.textContent = score;
            resultText.innerHTML = '<span style="color: #22c55e;">✓ ¡Correcto!</span>';
        } else {
            resultText.innerHTML = '<span style="color: #ef4444;">✗ Incorrecto</span><br>La respuesta correcta era: ' + q.options[q.correct];
        }
        
        // Mostrar resultado
        setTimeout(() => {
            resultEl.style.display = 'block';
            
            // Cambiar texto del botón si es la última pregunta
            if (currentQuestion === questions.length - 1) {
                nextBtn.textContent = 'Ver Resultado Final';
            }
        }, 500);
    }
    
    /**
     * Pasa a la siguiente pregunta o muestra resultados
     */
    function nextQuestion() {
        currentQuestion++;
        
        if (currentQuestion < questions.length) {
            renderQuestion();
        } else {
            // Quiz terminado
            const percentage = Math.round((score / questions.length) * 100);
            let message = '';
            
            if (percentage >= 80) {
                message = '🏆 ¡Excelente! Eres un experto en IA.';
            } else if (percentage >= 60) {
                message = '👍 ¡Bien hecho! Tienes buenos conocimientos.';
            } else {
                message = '📚 ¡Sigue aprendiendo! La IA es fascinante.';
            }
            
            questionEl.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <h3>Quiz Completado</h3>
                    <p style="font-size: 3rem; margin: 1rem 0;">${percentage}%</p>
                    <p>${score}/${questions.length} correctas</p>
                    <p style="margin-top: 1rem;">${message}</p>
                    <button class="btn btn-primary" id="restartQuiz" style="margin-top: 1rem;">
                        Reintentar
                    </button>
                </div>
            `;
            
            resultEl.style.display = 'none';
            
            // Event listener para reiniciar
            document.getElementById('restartQuiz').addEventListener('click', () => {
                currentQuestion = 0;
                score = 0;
                scoreEl.textContent = '0';
                nextBtn.textContent = 'Siguiente pregunta';
                renderQuestion();
            });
        }
    }
    
    // Event listener para botón siguiente
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    
    // Inicializar primera pregunta
    renderQuestion();
}

// ============================================
// 8. GENERADOR DE PROMPTS
// ============================================
function initPromptGenerator() {
    const categorySelect = document.getElementById('promptCategory');
    const topicInput = document.getElementById('promptTopic');
    const generateBtn = document.getElementById('generatePrompt');
    const outputDiv = document.getElementById('promptOutput');
    
    if (!generateBtn) return;
    
    // Templates de prompts por categoría
    const promptTemplates = {
        imagen: (topic) => `Crea una imagen detallada de ${topic}. Estilo: arte digital de alta calidad, iluminación cinematográfica, colores vibrantes, 8k ultra detallado, composición equilibrada, trending en ArtStation.`,
        
        texto: (topic) => `Escribe un artículo completo sobre ${topic}. Incluye: introducción atractiva, 3 secciones principales con subtítulos descriptivos, datos relevantes y actualizados, conclusión con llamada a la acción. Tono: profesional pero accesible, longitud: 800-1000 palabras.`,
        
        codigo: (topic) => `Escribe código en [lenguaje específico] para implementar ${topic}. Requisitos: código limpio y bien comentado, manejo de errores, eficiencia optimizada, ejemplos de uso, sigue las mejores prácticas de la industria, incluye tests unitarios.`,
        
        analisis: (topic) => `Analiza los siguientes datos sobre ${topic}. Realiza: análisis exploratorio de datos, identificación de patrones y tendencias, visualizaciones clave, insights accionables, recomendaciones basadas en evidencia, informe ejecutivo de una página.`
    };
    
    generateBtn.addEventListener('click', () => {
        const category = categorySelect.value;
        const topic = topicInput.value.trim();
        
        if (!category) {
            outputDiv.innerHTML = '<p style="color: #ef4444;">⚠️ Por favor selecciona una categoría</p>';
            return;
        }
        
        if (!topic) {
            outputDiv.innerHTML = '<p style="color: #ef4444;">⚠️ Por favor ingresa un tema</p>';
            return;
        }
        
        // Generar prompt con efecto de typing
        const prompt = promptTemplates[category](topic);
        typeWriter(outputDiv, prompt);
    });
}

/**
 * Efecto de máquina de escribir para el prompt generado
 */
function typeWriter(element, text) {
    element.innerHTML = '<strong>Tu prompt optimizado:</strong><br><br>';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 20);
        }
    }
    
    type();
}

// ============================================
// 9. SIMULADOR DE CHATBOT
// ============================================
function initChatSimulator() {
    const chatContainer = document.getElementById('chatContainer');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendMessage');
    const suggestions = document.querySelectorAll('.suggestion');
    
    if (!chatInput || !sendBtn) return;
    
    // Base de conocimientos del chatbot
    const responses = {
        'ia': 'La Inteligencia Artificial es la capacidad de las máquinas para simular procesos cognitivos humanos como el aprendizaje, el razonamiento y la resolución de problemas.',
        'machine learning': 'El Machine Learning es una rama de la IA donde los algoritmos aprenden patrones de datos sin ser programados explícitamente para cada tarea.',
        'deep learning': 'El Deep Learning utiliza redes neuronales profundas con múltiples capas para aprender representaciones complejas de datos, especialmente efectivo en visión por computadora y NLP.',
        'chatgpt': 'ChatGPT es un modelo de lenguaje desarrollado por OpenAI basado en la arquitectura GPT. Puede mantener conversaciones, escribir código, crear contenido y responder preguntas.',
        'reemplazar': 'La IA complementará más que reemplazará a los humanos. Automatizará tareas repetitivas, permitiéndonos enfocarnos en trabajo creativo, estratégico y emocional que requiere empatía humana.',
        'futuro': 'El futuro de la IA incluye AGI (Inteligencia General), agentes autónomos, interfaces cerebro-computadora y potencialmente la singularidad tecnológica donde la IA supera la inteligencia humana.',
        'riesgos': 'Los riesgos incluyen: sesgos algorítmicos, pérdida de privacidad, desempleo por automatización, armas autónomas y la posible pérdida de control si no se desarrolla de manera segura.',
        'default': '¡Interesante pregunta! La IA es un campo vasto en constante evolución. Te recomiendo explorar la sección "Tipos" de esta página para aprender más sobre los diferentes tipos de inteligencia artificial.'
    };
    
    /**
     * Agrega un mensaje al chat
     */
    function addMessage(text, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${isUser ? 'user' : 'bot'}`;
        messageDiv.innerHTML = `
            <div class="message-avatar">${isUser ? '👤' : '🤖'}</div>
            <div class="message-content">${text}</div>
        `;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    /**
     * Obtiene la respuesta más relevante
     */
    function getResponse(input) {
        const lowerInput = input.toLowerCase();
        
        // Buscar palabras clave
        for (const [key, response] of Object.entries(responses)) {
            if (lowerInput.includes(key)) {
                return response;
            }
        }
        
        return responses.default;
    }
    
    /**
     * Maneja el envío de mensaje
     */
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Agregar mensaje del usuario
        addMessage(message, true);
        chatInput.value = '';
        
        // Simular "pensando" del bot
        setTimeout(() => {
            const response = getResponse(message);
            addMessage(response);
        }, 800 + Math.random() * 500);
    }
    
    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Sugerencias predefinidas
    suggestions.forEach(suggestion => {
        suggestion.addEventListener('click', () => {
            chatInput.value = suggestion.getAttribute('data-question');
            sendMessage();
        });
    });
}

// ============================================
// 10. VISUALIZADOR DE RED NEURONAL
// ============================================
function initNeuralVisualizer() {
    const canvas = document.getElementById('neuralCanvas');
    const startBtn = document.getElementById('startNeural');
    const resetBtn = document.getElementById('resetNeural');
    
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationId = null;
    let isRunning = false;
    
    // Configuración de la red
    const layers = [3, 4, 2]; // Neuronas por capa: entrada, oculta, salida
    const neurons = [];
    const connections = [];
    const signals = [];
    
    // Espaciado
    const layerSpacing = canvas.width / (layers.length + 1);
    const neuronRadius = 15;
    
    /**
     * Clase Neuron - Representa una neurona en la red
     */
    class Neuron {
        constructor(x, y, layer) {
            this.x = x;
            this.y = y;
            this.layer = layer;
            this.activation = 0;
            this.targetActivation = 0;
        }
        
        draw() {
            // Interpolación suave de la activación
            this.activation += (this.targetActivation - this.activation) * 0.1;
            
            // Color basado en activación
            const r = Math.floor(99 + (236 - 99) * this.activation);
            const g = Math.floor(102 + (72 - 102) * this.activation);
            const b = Math.floor(241 + (153 - 241) * this.activation);
            
            // Dibujar círculo de la neurona
            ctx.beginPath();
            ctx.arc(this.x, this.y, neuronRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Brillo si está activada
            if (this.activation > 0.3) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, neuronRadius + 5, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${this.activation * 0.5})`;
                ctx.lineWidth = 3;
                ctx.stroke();
            }
        }
    }
    
    /**
     * Clase Signal - Representa una señal viajando entre neuronas
     */
    class Signal {
        constructor(from, to) {
            this.from = from;
            this.to = to;
            this.progress = 0;
            this.speed = 0.02;
        }
        
        update() {
            this.progress += this.speed;
            
            // Activar neurona destino cuando llega la señal
            if (this.progress >= 1) {
                this.to.targetActivation = 1;
                return true; // Señal completada
            }
            return false;
        }
        
        draw() {
            const x = this.from.x + (this.to.x - this.from.x) * this.progress;
            const y = this.from.y + (this.to.y - this.from.y) * this.progress;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#06b6d4';
            ctx.fill();
            
            // Brillo de la señal
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(6, 182, 212, 0.3)';
            ctx.fill();
        }
    }
    
    /**
     * Inicializa la estructura de la red neuronal
     */
    function initNetwork() {
        neurons.length = 0;
        connections.length = 0;
        signals.length = 0;
        
        // Crear neuronas
        layers.forEach((count, layerIndex) => {
            const x = layerSpacing * (layerIndex + 1);
            const ySpacing = canvas.height / (count + 1);
            
            for (let i = 0; i < count; i++) {
                const y = ySpacing * (i + 1);
                neurons.push(new Neuron(x, y, layerIndex));
            }
        });
        
        // Crear conexiones entre capas
        let neuronIndex = 0;
        layers.forEach((count, layerIndex) => {
            if (layerIndex < layers.length - 1) {
                const currentLayerNeurons = neurons.slice(neuronIndex, neuronIndex + count);
                const nextLayerStart = neuronIndex + count;
                const nextLayerCount = layers[layerIndex + 1];
                const nextLayerNeurons = neurons.slice(nextLayerStart, nextLayerStart + nextLayerCount);
                
                // Conectar cada neurona de la capa actual con todas las de la siguiente
                currentLayerNeurons.forEach(from => {
                    nextLayerNeurons.forEach(to => {
                        connections.push({ from, to });
                    });
                });
            }
            neuronIndex += count;
        });
    }
    
    /**
     * Dibuja las conexiones entre neuronas
     */
    function drawConnections() {
        connections.forEach(conn => {
            ctx.beginPath();
            ctx.moveTo(conn.from.x, conn.from.y);
            ctx.lineTo(conn.to.x, conn.to.y);
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
            ctx.lineWidth = 1;
            ctx.stroke();
        });
    }
    
    /**
     * Genera nuevas señales desde neuronas activadas
     */
    function generateSignals() {
        neurons.forEach(neuron => {
            if (neuron.layer < layers.length - 1 && neuron.activation > 0.8) {
                // Encontrar conexiones desde esta neurona
                connections.forEach(conn => {
                    if (conn.from === neuron && Math.random() > 0.7) {
                        signals.push(new Signal(conn.from, conn.to));
                    }
                });
                
                // Reducir activación
                neuron.targetActivation = 0;
            }
        });
    }
    
    /**
     * Activa aleatoriamente neuronas de entrada
     */
    function activateInputLayer() {
        const inputNeurons = neurons.filter(n => n.layer === 0);
        inputNeurons.forEach(neuron => {
            if (Math.random() > 0.95) {
                neuron.targetActivation = 1;
            }
        });
    }
    
    /**
     * Bucle de animación de la red neuronal
     */
    function animate() {
        if (!isRunning) return;
        
        // Limpiar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Dibujar conexiones
        drawConnections();
        
        // Actualizar y dibujar señales
        for (let i = signals.length - 1; i >= 0; i--) {
            const completed = signals[i].update();
            signals[i].draw();
            
            if (completed) {
                signals.splice(i, 1);
            }
        }
        
        // Generar nuevas señales
        generateSignals();
        
        // Activar capa de entrada aleatoriamente
        activateInputLayer();
        
        // Dibujar neuronas
        neurons.forEach(neuron => {
            neuron.draw();
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Event listeners
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            if (!isRunning) {
                isRunning = true;
                animate();
                startBtn.textContent = '⏸ Pausar';
            } else {
                isRunning = false;
                cancelAnimationFrame(animationId);
                startBtn.textContent = '▶ Iniciar';
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            isRunning = false;
            cancelAnimationFrame(animationId);
            initNetwork();
            
            // Dibujar estado inicial
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawConnections();
            neurons.forEach(n => n.draw());
            
            startBtn.textContent = '▶ Iniciar';
        });
    }
    
    // Inicializar
    initNetwork();
    drawConnections();
    neurons.forEach(n => n.draw());
}

// ============================================
// 11. BOTÓN VOLVER ARRIBA
// ============================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// 12. SCROLL SUAVE PARA LINKS INTERNOS
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Espacio para la navbar fija
                const targetPosition = target.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// UTILIDADES ADICIONALES
// ============================================

/**
 * Debounce para limitar la frecuencia de ejecución de funciones
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle para limitar ejecución durante eventos frecuentes
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}