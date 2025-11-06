// Estado de la conversación
let conversationState = {
    step: 'welcome',
    selectedType: '',
    selectedMarca: '',
    selectedModelo: '',
    selectedAño: '',
    currentQuotation: null,
    clienteInfo: null
};

// Función para selección rápida de tipo
function selectType(tipo) {
    console.log('Tipo seleccionado:', tipo);
    conversationState.selectedType = tipo;
    conversationState.step = 'select_marca';
    
    const typeNames = {
        'carro': 'carro 🚗',
        'moto': 'moto 🏍️', 
        'camioneta': 'camioneta 🚙'
    };
    
    addMessage(`**¡Excelente! ${typeNames[tipo].toUpperCase()}**\n\n¿Qué marca te interesa?`, 'bot');
    showAvailableBrands();
}

// Función para mostrar marcas disponibles
function showAvailableBrands() {
    const tipo = conversationState.selectedType;
    console.log('Mostrando marcas para tipo:', tipo);
    
    const marcas = obtenerMarcas(tipo);
    console.log('Marcas obtenidas:', marcas);
    
    if (marcas.length > 0) {
        const suggestionsContainer = document.getElementById('suggestions');
        suggestionsContainer.innerHTML = '';
        
        marcas.forEach(marca => {
            const chip = document.createElement('div');
            chip.className = 'suggestion-chip';
            chip.innerHTML = `<i class="fas fa-tag"></i>${marca}`;
            chip.onclick = () => selectMarca(marca);
            suggestionsContainer.appendChild(chip);
        });
        
        // También mostrar las marcas en el mensaje
        addMessage(`Marcas disponibles: **${marcas.join(', ')}**\n\nSelecciona una marca o escribe el nombre:`, 'bot');
    } else {
        addMessage('❌ No hay marcas disponibles para este tipo de vehículo. Por favor selecciona otro tipo.', 'bot');
        // Volver al paso anterior
        conversationState.step = 'welcome';
        showInitialOptions();
    }
}

// Función para seleccionar marca
function selectMarca(marca) {
    console.log('Marca seleccionada:', marca);
    conversationState.selectedMarca = marca;
    conversationState.step = 'select_modelo';
    
    addMessage(`**${marca}** - ¡Buena elección! 🎯\n\n¿Qué modelo te interesa?`, 'bot');
    showAvailableModels();
}

// Función para mostrar modelos disponibles
function showAvailableModels() {
    const tipo = conversationState.selectedType;
    const marca = conversationState.selectedMarca;
    console.log('Mostrando modelos para:', tipo, marca);
    
    const modelos = obtenerModelos(tipo, marca);
    console.log('Modelos obtenidos:', modelos);
    
    if (modelos.length > 0) {
        const suggestionsContainer = document.getElementById('suggestions');
        suggestionsContainer.innerHTML = '';
        
        modelos.forEach(modelo => {
            const chip = document.createElement('div');
            chip.className = 'suggestion-chip';
            chip.innerHTML = `<i class="fas fa-car-side"></i>${modelo}`;
            chip.onclick = () => selectModelo(modelo);
            suggestionsContainer.appendChild(chip);
        });
        
        // También mostrar los modelos en el mensaje
        addMessage(`Modelos disponibles: **${modelos.join(', ')}**\n\nSelecciona un modelo o escribe el nombre:`, 'bot');
    } else {
        addMessage('❌ No hay modelos disponibles para esta marca. Por favor selecciona otra marca.', 'bot');
        // Volver al paso anterior
        conversationState.step = 'select_marca';
        showAvailableBrands();
    }
}

// Función para seleccionar modelo
function selectModelo(modelo) {
    console.log('Modelo seleccionado:', modelo);
    conversationState.selectedModelo = modelo;
    conversationState.step = 'select_año';
    
    const años = obtenerAños(conversationState.selectedType, conversationState.selectedMarca, modelo);
    console.log('Años disponibles:', años);
    
    if (años.length > 0) {
        addMessage(`**${modelo}** seleccionado ✅\n\n¿De qué año te interesa?`, 'bot');
        showAvailableYears();
    } else {
        addMessage(`❌ No hay años disponibles para el modelo ${modelo}. Por favor selecciona otro modelo.`, 'bot');
        // Volver al paso anterior
        conversationState.step = 'select_modelo';
        showAvailableModels();
    }
}

// Función para mostrar años disponibles
function showAvailableYears() {
    const tipo = conversationState.selectedType;
    const marca = conversationState.selectedMarca;
    const modelo = conversationState.selectedModelo;
    const años = obtenerAños(tipo, marca, modelo);
    
    console.log('Mostrando años para:', tipo, marca, modelo, años);
    
    if (años.length > 0) {
        const suggestionsContainer = document.getElementById('suggestions');
        suggestionsContainer.innerHTML = '';
        
        años.forEach(año => {
            const chip = document.createElement('div');
            chip.className = 'suggestion-chip';
            chip.innerHTML = `<i class="fas fa-calendar-alt"></i>${año}`;
            chip.onclick = () => selectAño(año);
            suggestionsContainer.appendChild(chip);
        });
        
        // También mostrar los años en el mensaje
        addMessage(`Años disponibles: **${años.join(', ')}**\n\nSelecciona un año:`, 'bot');
    } else {
        addMessage('❌ No hay años disponibles para este vehículo. Por favor selecciona otro modelo.', 'bot');
        // Volver al paso anterior
        conversationState.step = 'select_modelo';
        showAvailableModels();
    }
}

// Función para seleccionar año
function selectAño(año) {
    console.log('Año seleccionado:', año);
    conversationState.selectedAño = año;
    
    const resultado = buscarVehiculo(
        conversationState.selectedType,
        conversationState.selectedMarca,
        conversationState.selectedModelo,
        año
    );
    
    console.log('Resultado de búsqueda:', resultado);
    
    if (resultado.encontrado) {
        conversationState.currentQuotation = resultado;
        mostrarCotizacion(resultado);
    } else {
        addMessage(resultado.mensaje, 'bot');
        if (resultado.añosDisponibles) {
            showAvailableYears();
        } else {
            // Si no hay años disponibles, volver al paso de selección de modelo
            conversationState.step = 'select_modelo';
            showAvailableModels();
        }
    }
}

// Función para mostrar cotización (versión mejorada)
function mostrarCotizacion(resultado) {
    console.log('Mostrando cotización:', resultado);
    
    const precioTotal = resultado.precio + resultado.seguro + resultado.impuestos;
    
    const cotizacionHTML = `
        <div class="quotation-card">
            <div class="quotation-header">
                <div class="quotation-title">
                    ${resultado.vehiculo.marca} ${resultado.vehiculo.modelo} ${resultado.año}
                </div>
                <div class="quotation-price">
                    $${resultado.precio.toLocaleString()}
                </div>
            </div>
            
            <div class="quotation-details">
                <div class="detail-item">
                    <span class="detail-label">Tipo</span>
                    <span class="detail-value">${resultado.vehiculo.tipo}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Combustible</span>
                    <span class="detail-value">${resultado.combustible}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Transmisión</span>
                    <span class="detail-value">${resultado.transmision}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Potencia</span>
                    <span class="detail-value">${resultado.potencia}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Eficiencia</span>
                    <span class="detail-value">${resultado.eficiencia}</span>
                </div>
            </div>
            
            <div class="cost-breakdown">
                <div class="cost-item">
                    <span>Precio base:</span>
                    <span>$${resultado.precio.toLocaleString()}</span>
                </div>
                <div class="cost-item">
                    <span>Seguro anual:</span>
                    <span>$${resultado.seguro.toLocaleString()}</span>
                </div>
                <div class="cost-item">
                    <span>Impuestos:</span>
                    <span>$${resultado.impuestos.toLocaleString()}</span>
                </div>
                <div class="cost-total">
                    <span>Total estimado:</span>
                    <span>$${precioTotal.toLocaleString()}</span>
                </div>
            </div>
            
            <div class="characteristics-section">
                <strong>Características:</strong>
                ${resultado.caracteristicas}
            </div>
            
            <div style="margin: 16px 0; padding: 16px; background: rgba(255,255,255,0.05); border-radius: var(--border-radius);">
                <strong>Colores disponibles:</strong> ${resultado.colores.join(', ')}
            </div>
            
            <div style="margin: 16px 0; padding: 16px; background: rgba(255,255,255,0.05); border-radius: var(--border-radius);">
                <strong>Garantía:</strong> ${resultado.garantia}
            </div>
            
            <div class="stock-section">
                ✅ Disponible en stock: ${resultado.stock} unidades
            </div>
            
            <div class="quotation-actions">
                <button class="quotation-btn secondary-btn" onclick="solicitarDatosCliente()">
                    <i class="fas fa-phone-alt"></i>
                    Contactar Asesor
                </button>
                <button class="quotation-btn primary-btn" onclick="guardarYResetear()">
                    <i class="fas fa-save"></i>
                    Guardar Cotización
                </button>
                <button class="quotation-btn tertiary-btn" onclick="resetChat()">
                    <i class="fas fa-sync"></i>
                    Nueva Cotización
                </button>
            </div>
        </div>
    `;
    
    addMessage(cotizacionHTML, 'bot', true);
    conversationState.step = 'complete';
    
    // Mostrar opciones finales como botones claros
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = `
        <div class="suggestion-chip" onclick="solicitarDatosCliente()">
            <i class="fas fa-phone-alt"></i>
            Contactar Asesor
        </div>
        <div class="suggestion-chip" onclick="guardarYResetear()">
            <i class="fas fa-save"></i>
            Guardar Cotización
        </div>
        <div class="suggestion-chip" onclick="resetChat()">
            <i class="fas fa-sync"></i>
            Nueva Cotización
        </div>
        <div class="suggestion-chip" onclick="verHistorial()">
            <i class="fas fa-history"></i>
            Ver Historial
        </div>
    `;
}

// Función para solicitar datos del cliente (versión mejorada)
function solicitarDatosCliente() {
    conversationState.step = 'solicitar_datos';
    
    const formHTML = `
        <div class="quotation-card">
            <div class="quotation-header">
                <div class="quotation-title">
                    <i class="fas fa-user-circle"></i>
                    Datos de Contacto
                </div>
            </div>
            
            <div style="margin: 20px 0;">
                <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 14px;">
                    Para contactarte con un asesor especializado, necesitamos tus datos de contacto:
                </p>
                
                <div class="form-group">
                    <label for="clientName">
                        <i class="fas fa-user"></i>
                        Nombre completo
                    </label>
                    <input type="text" id="clientName" placeholder="Ej: Juan Pérez García" class="form-input" required>
                </div>
                
                <div class="form-group">
                    <label for="clientPhone">
                        <i class="fas fa-phone"></i>
                        Teléfono
                    </label>
                    <input type="tel" id="clientPhone" placeholder="Ej: +52 55 1234 5678" class="form-input" required>
                </div>
                
                <div class="form-group">
                    <label for="clientEmail">
                        <i class="fas fa-envelope"></i>
                        Correo electrónico
                    </label>
                    <input type="email" id="clientEmail" placeholder="Ej: juan@email.com" class="form-input" required>
                </div>
                
                <div class="privacy-notice">
                    <label class="checkbox-label">
                        <input type="checkbox" id="privacyConsent" required>
                        <span class="checkmark"></span>
                        Autorizo el uso de mis datos personales para fines de contacto y seguimiento de la cotización. 
                        <a href="#" onclick="mostrarPoliticaPrivacidad()">Ver política de privacidad</a>
                    </label>
                </div>
            </div>
            
            <div class="quotation-actions">
                <button class="quotation-btn primary-btn" onclick="procesarDatosCliente()">
                    <i class="fas fa-paper-plane"></i>
                    Enviar Datos
                </button>
                <button class="quotation-btn secondary-btn" onclick="cancelarContacto()">
                    <i class="fas fa-times"></i>
                    Cancelar
                </button>
            </div>
        </div>
    `;
    
    addMessage(formHTML, 'bot', true);
    
    // Limpiar sugerencias
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = '';
}

// Función para procesar datos del cliente
function procesarDatosCliente() {
    const nombre = document.getElementById('clientName').value.trim();
    const telefono = document.getElementById('clientPhone').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const consentimiento = document.getElementById('privacyConsent').checked;
    
    if (!nombre || !telefono || !email) {
        addMessage('❌ Por favor completa todos los campos obligatorios.', 'bot');
        return;
    }
    
    if (!consentimiento) {
        addMessage('❌ Debes autorizar el uso de tus datos para poder contactarte.', 'bot');
        return;
    }
    
    // Validar email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        addMessage('❌ Por favor ingresa un correo electrónico válido.', 'bot');
        return;
    }
    
    conversationState.clienteInfo = {
        nombre,
        telefono,
        email,
        fecha: new Date().toLocaleString('es-ES')
    };
    
    // Guardar cotización con datos del cliente
    const cotizacionId = guardarCotizacion(conversationState.currentQuotation, conversationState.clienteInfo);
    
    const vehiculo = `${conversationState.currentQuotation.vehiculo.marca} ${conversationState.currentQuotation.vehiculo.modelo} ${conversationState.currentQuotation.año}`;
    
    addMessage(`✅ **¡Gracias ${nombre}!**\n\n📞 **Hemos registrado tu interés en el ${vehiculo}**\n\n**Datos registrados:**\n• 📱 Teléfono: ${telefono}\n• 📧 Email: ${email}\n\nUn asesor se contactará contigo en las próximas 24 horas para brindarte más información y coordinar una prueba de manejo.\n\n**Número de cotización:** #${cotizacionId}`, 'bot');
    
    // Mostrar opciones finales
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = `
        <div class="suggestion-chip" onclick="resetChat()">
            <i class="fas fa-sync"></i>
            Nueva Cotización
        </div>
        <div class="suggestion-chip" onclick="verHistorial()">
            <i class="fas fa-history"></i>
            Ver Historial
        </div>
    `;
    
    conversationState.step = 'contacto_completo';
}

// Función para cancelar contacto
function cancelarContacto() {
    addMessage('Has cancelado el proceso de contacto. ¿Te interesa guardar esta cotización o hacer una nueva?', 'bot');
    
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = `
        <div class="suggestion-chip" onclick="guardarYResetear()">
            <i class="fas fa-save"></i>
            Guardar Cotización
        </div>
        <div class="suggestion-chip" onclick="resetChat()">
            <i class="fas fa-sync"></i>
            Nueva Cotización
        </div>
        <div class="suggestion-chip" onclick="verHistorial()">
            <i class="fas fa-history"></i>
            Ver Historial
        </div>
    `;
    
    conversationState.step = 'complete';
}

// Función para mostrar política de privacidad
function mostrarPoliticaPrivacidad() {
    const politicaHTML = `
        <div class="quotation-card">
            <div class="quotation-header">
                <div class="quotation-title">
                    📄 Política de Privacidad
                </div>
            </div>
            
            <div style="max-height: 300px; overflow-y: auto; margin: 16px 0;">
                <p><strong>Uso de Datos Personales</strong></p>
                <p>Los datos proporcionados serán utilizados exclusivamente para:</p>
                <ul>
                    <li>Contactarte respecto a tu cotización</li>
                    <li>Enviarte información sobre el vehículo de tu interés</li>
                    <li>Coordinar pruebas de manejo</li>
                    <li>Enviar promociones y ofertas relacionadas (opcional)</li>
                </ul>
                
                <p><strong>Protección de Datos</strong></p>
                <p>Tus datos están protegidos y no serán compartidos con terceros sin tu consentimiento explícito.</p>
                
                <p><strong>Derechos ARCO</strong></p>
                <p>Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al uso de tus datos personales.</p>
                
                <p>Para más información, contacta a nuestro departamento de privacidad.</p>
            </div>
            
            <div class="quotation-actions">
                <button class="quotation-btn primary-btn" onclick="cerrarPolitica()">
                    ✅ Entendido
                </button>
            </div>
        </div>
    `;
    
    addMessage(politicaHTML, 'bot', true);
}

function cerrarPolitica() {
    // El mensaje se queda, pero el usuario puede continuar
}

// Función para guardar y resetear
function guardarYResetear() {
    const cotizacionId = guardarCotizacion(conversationState.currentQuotation);
    addMessage(`✅ **Cotización guardada en tu historial**\n\n**Número de cotización:** #${cotizacionId}\n\nPuedes ver todas tus cotizaciones en cualquier momento seleccionando "Ver Historial".`, 'bot');
    resetChat();
}

// Función para ver historial
function verHistorial() {
    const historial = obtenerHistorial();
    
    if (historial.length === 0) {
        addMessage('📋 **Historial de Cotizaciones**\n\nAún no tienes cotizaciones guardadas.', 'bot');
        
        const suggestionsContainer = document.getElementById('suggestions');
        suggestionsContainer.innerHTML = `
            <div class="suggestion-chip" onclick="resetChat()">
                <i class="fas fa-sync"></i>
                Nueva Cotización
            </div>
        `;
        return;
    }
    
    let historialHTML = `
        <div class="quotation-card">
            <div class="quotation-header">
                <div class="quotation-title">
                    📋 Historial de Cotizaciones (${historial.length})
                </div>
            </div>
            
            <div style="max-height: 400px; overflow-y: auto;">
    `;
    
    historial.forEach((cotizacion, index) => {
        historialHTML += `
            <div class="history-item" onclick="verCotizacionCompleta(${cotizacion.id})">
                <div class="history-header">
                    <span class="history-vehicle">${cotizacion.vehiculo}</span>
                    <span class="history-price">$${cotizacion.precio.toLocaleString()}</span>
                </div>
                <div class="history-details">
                    <span class="history-date">${cotizacion.fecha}</span>
                    <span class="history-type">${cotizacion.tipo}</span>
                </div>
                ${cotizacion.clienteInfo ? '<div class="history-contact">📞 Con datos de contacto</div>' : ''}
            </div>
        `;
    });
    
    historialHTML += `
            </div>
            
            <div class="quotation-actions">
                <button class="quotation-btn primary-btn" onclick="resetChat()">
                    <i class="fas fa-sync"></i>
                    Nueva Cotización
                </button>
            </div>
        </div>
    `;
    
    addMessage(historialHTML, 'bot', true);
    
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = `
        <div class="suggestion-chip" onclick="resetChat()">
            <i class="fas fa-sync"></i>
            Nueva Cotización
        </div>
    `;
}

// Función para ver cotización completa del historial
function verCotizacionCompleta(id) {
    const cotizacion = buscarCotizacion(id);
    
    if (!cotizacion) {
        addMessage('❌ No se encontró la cotización solicitada.', 'bot');
        return;
    }
    
    const resultado = cotizacion.datosCompletos;
    const precioTotal = resultado.precio + resultado.seguro + resultado.impuestos;
    
    const cotizacionHTML = `
        <div class="quotation-card">
            <div class="quotation-header">
                <div class="quotation-title">
                    ${resultado.vehiculo.marca} ${resultado.vehiculo.modelo} ${resultado.año}
                </div>
                <div class="quotation-price">
                    $${resultado.precio.toLocaleString()}
                </div>
            </div>
            
            <div style="margin: 8px 0; padding: 8px; background: #24815dff; border-radius: 6px;">
                <strong>Cotización #${cotizacion.id}</strong> - ${cotizacion.fecha}
            </div>
            
            ${cotizacion.clienteInfo ? `
            <div style="margin: 8px 0; padding: 8px; background: #505282ff; border-radius: 6px;">
                <strong>Datos de contacto:</strong><br>
                👤 ${cotizacion.clienteInfo.nombre}<br>
                📱 ${cotizacion.clienteInfo.telefono}<br>
                📧 ${cotizacion.clienteInfo.email}
            </div>
            ` : ''}
            
            <div class="quotation-details">
                <div class="detail-item">
                    <span class="detail-label">Tipo</span>
                    <span class="detail-value">${resultado.vehiculo.tipo}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Combustible</span>
                    <span class="detail-value">${resultado.combustible}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Transmisión</span>
                    <span class="detail-value">${resultado.transmision}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Potencia</span>
                    <span class="detail-value">${resultado.potencia}</span>
                </div>
            </div>
            
            <div class="cost-breakdown">
                <div class="cost-item">
                    <span>Precio base:</span>
                    <span>$${resultado.precio.toLocaleString()}</span>
                </div>
                <div class="cost-item">
                    <span>Seguro anual:</span>
                    <span>$${resultado.seguro.toLocaleString()}</span>
                </div>
                <div class="cost-item">
                    <span>Impuestos:</span>
                    <span>$${resultado.impuestos.toLocaleString()}</span>
                </div>
                <div class="cost-total">
                    <span><strong>Total estimado:</strong></span>
                    <span><strong>$${precioTotal.toLocaleString()}</strong></span>
                </div>
            </div>
            
            <div style="margin: 16px 0; padding: 12px; background: #505282ff; border-radius: 8px;">
                <strong>Características:</strong><br>
                ${resultado.caracteristicas}
            </div>
            
            <div class="quotation-actions">
                <button class="quotation-btn primary-btn" onclick="verHistorial()">
                    📋 Volver al Historial
                </button>
                <button class="quotation-btn secondary-btn" onclick="resetChat()">
                    🔄 Nueva Cotización
                </button>
            </div>
        </div>
    `;
    
    addMessage(cotizacionHTML, 'bot', true);
}

// Función para resetear chat
function resetChat() {
    conversationState = {
        step: 'welcome',
        selectedType: '',
        selectedMarca: '',
        selectedModelo: '',
        selectedAño: '',
        currentQuotation: null,
        clienteInfo: null
    };
    
    document.getElementById('chatMessages').innerHTML = `
        <div class="message bot-message">
            <div class="message-avatar">
                <div class="avatar-gradient">
                    <i class="fas fa-robot"></i>
                </div>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">AutoBot</span>
                    <span class="message-time">${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div class="message-text">
                    <strong>¡Hola! 👋 Soy AutoBot</strong>
                    <br><br>
                    Te ayudo a cotizar vehículos de forma rápida y sencilla.
                    <br><br>
                    <strong>¿Qué tipo de vehículo te interesa?</strong>
                </div>
            </div>
        </div>
    `;
    
    showInitialOptions();
}

// Función para mostrar opciones iniciales (versión mejorada)
function showInitialOptions() {
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = `
        <div class="suggestion-chip" onclick="selectType('carro')">
            <i class="fas fa-car"></i>
            Carros
        </div>
        <div class="suggestion-chip" onclick="selectType('moto')">
            <i class="fas fa-motorcycle"></i>
             Motos
        </div>
        <div class="suggestion-chip" onclick="selectType('camioneta')">
            <i class="fas fa-truck"></i>
             Camionetas
        </div>
        <div class="suggestion-chip" onclick="verHistorial()">
            <i class="fas fa-history"></i>
             Ver Historial
        </div>
    `;
}

// Función para enviar mensajes (soporte para entrada de texto)
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (message === '') return;
    
    addMessage(message, 'user');
    userInput.value = '';
    
    // Procesar mensaje después de un delay
    setTimeout(() => {
        processTextMessage(message);
    }, 1000);
}

// Función para procesar mensajes de texto
function processTextMessage(message) {
    const lowerMessage = message.toLowerCase();
    
    // Si ya estamos en un paso específico, procesar según el paso actual
    if (conversationState.step === 'select_marca') {
        // Buscar si la marca existe
        const marcas = obtenerMarcas(conversationState.selectedType);
        const marcaEncontrada = marcas.find(m => m.toLowerCase() === lowerMessage);
        
        if (marcaEncontrada) {
            selectMarca(marcaEncontrada);
        } else {
            addMessage(`No encontré la marca "${message}". Por favor selecciona una de las opciones disponibles:`, 'bot');
            showAvailableBrands();
        }
    } 
    else if (conversationState.step === 'select_modelo') {
        // Buscar si el modelo existe
        const modelos = obtenerModelos(conversationState.selectedType, conversationState.selectedMarca);
        const modeloEncontrado = modelos.find(m => m.toLowerCase() === lowerMessage);
        
        if (modeloEncontrado) {
            selectModelo(modeloEncontrado);
        } else {
            addMessage(`No encontré el modelo "${message}". Por favor selecciona una de las opciones disponibles:`, 'bot');
            showAvailableModels();
        }
    }
    else if (conversationState.step === 'select_año') {
        // Buscar si el año existe
        const años = obtenerAños(conversationState.selectedType, conversationState.selectedMarca, conversationState.selectedModelo);
        const añoEncontrado = años.find(a => a === message);
        
        if (añoEncontrado) {
            selectAño(añoEncontrado);
        } else {
            addMessage(`No encontré el año "${message}". Por favor selecciona una de las opciones disponibles:`, 'bot');
            showAvailableYears();
        }
    }
    else if (conversationState.step === 'solicitar_datos') {
        addMessage('Por favor utiliza el formulario para ingresar tus datos.', 'bot');
    }
    else {
        // Detectar tipo de vehículo
        if (lowerMessage.includes('carro') || lowerMessage.includes('auto') || lowerMessage.includes('coche')) {
            selectType('carro');
        } else if (lowerMessage.includes('moto') || lowerMessage.includes('motocicleta')) {
            selectType('moto');
        } else if (lowerMessage.includes('camioneta') || lowerMessage.includes('pickup') || lowerMessage.includes('suv')) {
            selectType('camioneta');
        } else if (lowerMessage.includes('historial') || lowerMessage.includes('cotizaciones')) {
            verHistorial();
        } else if (lowerMessage.includes('hola') || lowerMessage.includes('buenos') || lowerMessage.includes('buenas')) {
            addMessage('¡Hola! 👋 ¿En qué puedo ayudarte? ¿Qué tipo de vehículo te interesa?', 'bot');
            showInitialOptions();
        } else if (lowerMessage.includes('ayuda') || lowerMessage.includes('help')) {
            addMessage('¡Claro! Te ayudo. Puedes seleccionar el tipo de vehículo que te interesa o escribir directamente lo que buscas. Por ejemplo: "Quiero cotizar un carro Toyota"', 'bot');
            showInitialOptions();
        } else {
            // Si no se reconoce, guiar al usuario
            addMessage('No entendí tu mensaje. Por favor selecciona un tipo de vehículo de las opciones o dime qué tipo de vehículo te interesa.', 'bot');
            showInitialOptions();
        }
    }
}

// Función para agregar mensajes al chat
function addMessage(text, sender, isHTML = false) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const timestamp = new Date().toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const avatar = sender === 'bot' 
        ? '<div class="avatar-gradient"><i class="fas fa-robot"></i></div>'
        : '<div class="avatar-gradient"><i class="fas fa-user"></i></div>';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            ${avatar}
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-sender">${sender === 'bot' ? 'AutoBot' : 'Tú'}</span>
                <span class="message-time">${timestamp}</span>
            </div>
            <div class="message-text">
                ${isHTML ? text : text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
            </div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Funciones para la interfaz premium
function mostrarAyuda() {
    document.getElementById('helpModal').classList.add('active');
}

function cerrarAyuda() {
    document.getElementById('helpModal').classList.remove('active');
}

// Actualizar contador del historial
function actualizarContadorHistorial() {
    const historial = obtenerHistorial();
    document.getElementById('historialCount').textContent = historial.length;
}

// Inicialización mejorada
document.addEventListener('DOMContentLoaded', function() {
    console.log('AutoBot Premium inicializado');
    
    // Establecer hora actual
    document.getElementById('currentTime').textContent = 
        new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    
    // Actualizar contador del historial
    actualizarContadorHistorial();
    
    // Permitir enviar con Enter
    document.getElementById('userInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Cerrar modal al hacer clic fuera
    document.getElementById('helpModal').addEventListener('click', function(e) {
        if (e.target === this) {
            cerrarAyuda();
        }
    });
    
    // Efecto de carga inicial
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Hacer funciones globales
window.selectType = selectType;
window.selectMarca = selectMarca;
window.selectModelo = selectModelo;
window.selectAño = selectAño;
window.sendMessage = sendMessage;
window.resetChat = resetChat;
window.solicitarDatosCliente = solicitarDatosCliente;
window.procesarDatosCliente = procesarDatosCliente;
window.cancelarContacto = cancelarContacto;
window.mostrarPoliticaPrivacidad = mostrarPoliticaPrivacidad;
window.cerrarPolitica = cerrarPolitica;
window.guardarYResetear = guardarYResetear;
window.verHistorial = verHistorial;
window.verCotizacionCompleta = verCotizacionCompleta;
window.mostrarAyuda = mostrarAyuda;
window.cerrarAyuda = cerrarAyuda;