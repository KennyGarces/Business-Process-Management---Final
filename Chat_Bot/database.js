// Base de datos expandida de vehículos
const vehicleDatabase = {
    carro: [
        {
            id: 1,
            marca: "Toyota",
            modelo: "Corolla",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 25000, 
                    caracteristicas: "Automático, 4 puertas, económico, sistema de seguridad Toyota Sense, pantalla táctil 8\", Apple CarPlay, Android Auto, cámara de retroceso, control crucero adaptativo",
                    combustible: "Híbrido",
                    transmision: "Automática CVT",
                    potencia: "138 HP",
                    eficiencia: "22 km/L ciudad, 25 km/L carretera",
                    colores: ["Blanco Perla", "Negro Azabache", "Plateado Metálico", "Rojo Carmesí", "Gris Grafito"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 15,
                    seguro: 1200,
                    impuestos: 1800
                },
                "2023": { 
                    precio: 23000, 
                    caracteristicas: "Automático, 4 puertas, económico, sistema de seguridad Toyota Sense, pantalla táctil 7\"",
                    combustible: "Híbrido",
                    transmision: "Automática CVT",
                    potencia: "138 HP",
                    eficiencia: "21 km/L ciudad, 24 km/L carretera",
                    colores: ["Blanco", "Negro", "Plateado", "Rojo", "Gris"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 8,
                    seguro: 1100,
                    impuestos: 1700
                }
            }
        },
        {
            id: 2,
            marca: "Honda",
            modelo: "Civic",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 26000, 
                    caracteristicas: "Automático, deportivo, turbo, pantalla táctil 9\", sistema de sonido premium, asientos de cuero, sunroof, asistente de mantenimiento de carril",
                    combustible: "Gasolina",
                    transmision: "Automática CVT",
                    potencia: "158 HP",
                    eficiencia: "17 km/L ciudad, 23 km/L carretera",
                    colores: ["Blanco Título", "Negro Cristal", "Gris Metálico", "Azul Aegean", "Rojo Rallye"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 12,
                    seguro: 1300,
                    impuestos: 1900
                }
            }
        },
        {
            id: 3,
            marca: "Nissan",
            modelo: "Sentra",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 24000, 
                    caracteristicas: "Automático, confort, asientos de cuero, climatizador automático, sistema NissanConnect, alerta de tráfico cruzado",
                    combustible: "Gasolina",
                    transmision: "Automática",
                    potencia: "149 HP",
                    eficiencia: "19 km/L ciudad, 21 km/L carretera",
                    colores: ["Blanco Glaciar", "Negro Brillante", "Rojo Escarlata", "Gris Magnesio", "Azul Profundo"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 10,
                    seguro: 1150,
                    impuestos: 1750
                }
            }
        },
        {
            id: 4,
            marca: "Mazda",
            modelo: "Mazda3",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 28000, 
                    caracteristicas: "Automático, premium, diseño elegante, sistema de sonido Bose, asientos de piel, heads-up display, tracción integral",
                    combustible: "Gasolina",
                    transmision: "Automática",
                    potencia: "186 HP",
                    eficiencia: "15 km/L ciudad, 20 km/L carretera",
                    colores: ["Rojo Alma", "Gris Máquina", "Blanco Nieve", "Negro Jet", "Azul Profundo"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 8,
                    seguro: 1400,
                    impuestos: 2000
                }
            }
        },
        {
            id: 5,
            marca: "Hyundai",
            modelo: "Elantra",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 22000, 
                    caracteristicas: "Automático, diseño moderno, buena garantía, pantalla digital 10.25\", cargador inalámbrico, Hyundai SmartSense",
                    combustible: "Gasolina",
                    transmision: "Automática",
                    potencia: "147 HP",
                    eficiencia: "20 km/L ciudad, 22 km/L carretera",
                    colores: ["Blanco Alpino", "Azul Eléctrico", "Gris Titanio", "Plata Quicksilver", "Rojo Fuego"],
                    garantia: "5 años/100,000 km",
                    disponible: true,
                    stock: 14,
                    seguro: 1050,
                    impuestos: 1650
                }
            }
        },
        {
            id: 6,
            marca: "Kia",
            modelo: "Forte",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 21500, 
                    caracteristicas: "Automático, diseño deportivo, pantalla táctil 8\", sistema UVO, cámara de visión 360°, ventilación de asientos",
                    combustible: "Gasolina",
                    transmision: "Automática CVT",
                    potencia: "145 HP",
                    eficiencia: "18 km/L ciudad, 21 km/L carretera",
                    colores: ["Blanco Perla", "Negro Ebano", "Rojo Pasión", "Gris Grafito", "Azul Cerúleo"],
                    garantia: "5 años/100,000 km",
                    disponible: true,
                    stock: 11,
                    seguro: 1000,
                    impuestos: 1600
                }
            }
        },
        {
            id: 7,
            marca: "Volkswagen",
            modelo: "Jetta",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 24500, 
                    caracteristicas: "Automático, alemán, pantalla digital cockpit, asientos calefactables, control crucero, sistema de sonido BeatsAudio",
                    combustible: "Gasolina",
                    transmision: "Automática Tiptronic",
                    potencia: "158 HP",
                    eficiencia: "16 km/L ciudad, 22 km/L carretera",
                    colores: ["Blanco Candy", "Negro Urano", "Plata Reflex", "Azul Atlántico", "Rojo Tornado"],
                    garantia: "4 años/80,000 km",
                    disponible: true,
                    stock: 9,
                    seguro: 1250,
                    impuestos: 1800
                }
            }
        },
        {
            id: 8,
            marca: "Chevrolet",
            modelo: "Malibu",
            tipo: "Sedán",
            años: {
                "2024": { 
                    precio: 27000, 
                    caracteristicas: "Automático, espacioso, pantalla 8\", OnStar, Wi-Fi hotspot, asistente de parqueo, alerta de punto ciego",
                    combustible: "Gasolina",
                    transmision: "Automática",
                    potencia: "160 HP",
                    eficiencia: "15 km/L ciudad, 21 km/L carretera",
                    colores: ["Blanco Summit", "Negro Midnight", "Gris Shale", "Azul Pacific", "Rojo Red Hot"],
                    garantia: "3 años/60,000 km",
                    disponible: true,
                    stock: 7,
                    seguro: 1350,
                    impuestos: 1950
                }
            }
        }
    ],
    
    moto: [
        {
            id: 9,
            marca: "Yamaha",
            modelo: "YZF-R3",
            tipo: "Deportiva",
            años: {
                "2024": { 
                    precio: 6000, 
                    caracteristicas: "Deportiva, 321cc, inyección electrónica, chasis de aluminio Deltabox, suspensión invertida, frenos ABS, iluminación LED",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades",
                    potencia: "42 HP @ 10,750 RPM",
                    eficiencia: "27 km/L ciudad, 32 km/L carretera",
                    colores: ["Azul Racing", "Negro Mate", "Rojo Performance", "Blanco Glacier"],
                    garantia: "2 años",
                    disponible: true,
                    stock: 6,
                    seguro: 300,
                    impuestos: 450
                }
            }
        },
        {
            id: 10,
            marca: "Honda",
            modelo: "CBR500R",
            tipo: "Deportiva",
            años: {
                "2024": { 
                    precio: 7000, 
                    caracteristicas: "Deportiva, 500cc, ABS, chasis de acero, suspensión Showa, display LCD, luces LED full, modos de conducción",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades",
                    potencia: "47 HP @ 8,500 RPM",
                    eficiencia: "25 km/L ciudad, 30 km/L carretera",
                    colores: ["Rojo Grand Prix", "Negro Matte", "Blanco Tricolor", "Azul Repsol"],
                    garantia: "2 años",
                    disponible: true,
                    stock: 4,
                    seguro: 350,
                    impuestos: 500
                }
            }
        },
        {
            id: 11,
            marca: "Suzuki",
            modelo: "GSX-R150",
            tipo: "Deportiva",
            años: {
                "2024": { 
                    precio: 4500, 
                    caracteristicas: "Deportiva, 147cc, liviana y ágil, chasis de acero, frenos ABS, inyección electrónica, display digital, keyless",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades",
                    potencia: "19 HP @ 10,500 RPM",
                    eficiencia: "35 km/L ciudad, 40 km/L carretera",
                    colores: ["Azul Místico", "Negro Estelar", "Rojo Passion", "Blanco Nacarado"],
                    garantia: "2 años",
                    disponible: true,
                    stock: 8,
                    seguro: 250,
                    impuestos: 350
                }
            }
        },
        {
            id: 12,
            marca: "Kawasaki",
            modelo: "Ninja 400",
            tipo: "Deportiva",
            años: {
                "2024": { 
                    precio: 5500, 
                    caracteristicas: "Deportiva, 399cc, ABS, chasis trellis, suspensión ajustable, asistente de embrague, display TFT, modos de potencia",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades",
                    potencia: "45 HP @ 10,000 RPM",
                    eficiencia: "26 km/L ciudad, 31 km/L carretera",
                    colores: ["Verde Lime", "Negro Ébano", "Rojo Candy", "Azul Metallic"],
                    garantia: "2 años",
                    disponible: true,
                    stock: 5,
                    seguro: 320,
                    impuestos: 480
                }
            }
        },
        {
            id: 13,
            marca: "Ducati",
            modelo: "Panigale V2",
            tipo: "Superdeportiva",
            años: {
                "2024": { 
                    precio: 18500, 
                    caracteristicas: "Superdeportiva, 955cc, chasis monocoque, electrónica completa, suspensiones Öhlins, frenos Brembo, modos de carrera",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades Quick Shift",
                    potencia: "155 HP @ 10,750 RPM",
                    eficiencia: "15 km/L ciudad, 18 km/L carretera",
                    colores: ["Rojo Racing", "Negro Stealth", "Blanco Competition"],
                    garantia: "2 años",
                    disponible: true,
                    stock: 3,
                    seguro: 1200,
                    impuestos: 2200
                }
            }
        },
        {
            id: 14,
            marca: "BMW",
            modelo: "S 1000 RR",
            tipo: "Superdeportiva",
            años: {
                "2024": { 
                    precio: 22000, 
                    caracteristicas: "Superdeportiva, 999cc, electrónica avanzada, suspensiones dinámicas, frenos Race ABS, modos de conducción Pro, cruise control",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades Quick Shift",
                    potencia: "207 HP @ 13,500 RPM",
                    eficiencia: "14 km/L ciudad, 17 km/L carretera",
                    colores: ["Negro Storm", "Blanco Light", "Azul Racing", "Rojo Hockenheim"],
                    garantia: "3 años",
                    disponible: true,
                    stock: 2,
                    seguro: 1500,
                    impuestos: 2800
                }
            }
        },
        {
            id: 15,
            marca: "Harley-Davidson",
            modelo: "Street Glide",
            tipo: "Touring",
            años: {
                "2024": { 
                    precio: 28000, 
                    caracteristicas: "Touring, 1868cc, audio Boom! Box, navegación, control crucero, asientos con calefacción, maletas integradas, pantalla TFT",
                    combustible: "Gasolina",
                    transmision: "Manual 6 velocidades",
                    potencia: "92 HP @ 5,450 RPM",
                    eficiencia: "12 km/L ciudad, 16 km/L carretera",
                    colores: ["Negro Vivid", "Rojo Crimson", "Azul River", "Gris Mineral"],
                    garantia: "2 años",
                    disponible: true,
                    stock: 4,
                    seguro: 1800,
                    impuestos: 3200
                }
            }
        },
        {
            id: 16,
            marca: "Royal Enfield",
            modelo: "Classic 350",
            tipo: "Retro",
            años: {
                "2024": { 
                    precio: 4800, 
                    caracteristicas: "Estilo retro, 349cc, inyección electrónica, frenos ABS, asiento tipo banco, instrumentación clásica, escape cromado",
                    combustible: "Gasolina",
                    transmision: "Manual 5 velocidades",
                    potencia: "20 HP @ 6,100 RPM",
                    eficiencia: "35 km/L ciudad, 40 km/L carretera",
                    colores: ["Negro Mate", "Verde Hunter", "Azul Mar", "Rojo Signals", "Gris Gunmetal"],
                    garantia: "3 años",
                    disponible: true,
                    stock: 10,
                    seguro: 280,
                    impuestos: 420
                }
            }
        }
    ],
    
    camioneta: [
        {
            id: 17,
            marca: "Ford",
            modelo: "Ranger",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 35000, 
                    caracteristicas: "4x4, diesel, capacidad de carga 1 ton, sistema SYNC4, asistente de remolque, bloqueo diferencial, cámara 360°, cabina doble",
                    combustible: "Diésel",
                    transmision: "Automática 10 velocidades",
                    potencia: "210 HP @ 3,750 RPM",
                    eficiencia: "12 km/L ciudad, 15 km/L carretera",
                    colores: ["Blanco Oxford", "Negro Agate", "Rojo Race", "Gris Magnetic", "Azul Velocity"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 11,
                    seguro: 1600,
                    impuestos: 2400
                }
            }
        },
        {
            id: 18,
            marca: "Toyota",
            modelo: "Hilux",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 38000, 
                    caracteristicas: "4x4, premium, durabilidad comprobada, sistema Toyota Safety Sense, control de descenso, cabina doble, caja utilitaria",
                    combustible: "Diésel",
                    transmision: "Automática 6 velocidades",
                    potencia: "204 HP @ 3,400 RPM",
                    eficiencia: "11 km/L ciudad, 14 km/L carretera",
                    colores: ["Blanco Perla", "Plateado Metálico", "Rojo Barcelona", "Gris Grafito", "Azul Profundo"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 9,
                    seguro: 1700,
                    impuestos: 2500
                }
            }
        },
        {
            id: 19,
            marca: "Chevrolet",
            modelo: "Colorado",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 34000, 
                    caracteristicas: "4x4, diesel, tecnología MyLink, trailer sway control, hill descent control, bed view camera, wireless charging",
                    combustible: "Diésel",
                    transmision: "Automática 6 velocidades",
                    potencia: "181 HP @ 3,400 RPM",
                    eficiencia: "13 km/L ciudad, 16 km/L carretera",
                    colores: ["Blanco Summit", "Negro Onyx", "Azul Pacific", "Rojo Red Hot", "Gris Satin Steel"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 7,
                    seguro: 1550,
                    impuestos: 2300
                }
            }
        },
        {
            id: 20,
            marca: "Nissan",
            modelo: "Frontier",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 32000, 
                    caracteristicas: "4x4, diesel, utilitaria, sistema NissanConnect, around view monitor, bedliner utilitario, tow hooks",
                    combustible: "Diésel",
                    transmision: "Automática 9 velocidades",
                    potencia: "190 HP @ 3,600 RPM",
                    eficiencia: "12 km/L ciudad, 15 km/L carretera",
                    colores: ["Blanco Glacier", "Negro Brillante", "Rojo Scarlet", "Gris Boulder", "Azul Forged"],
                    garantia: "5 años/100,000 km",
                    disponible: true,
                    stock: 8,
                    seguro: 1500,
                    impuestos: 2200
                }
            }
        },
        {
            id: 21,
            marca: "Jeep",
            modelo: "Gladiator",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 42000, 
                    caracteristicas: "4x4, off-road, techo y puertas desmontables, sistema Uconnect, tracción seleccionable, barras estabilizadoras desconectables",
                    combustible: "Gasolina",
                    transmision: "Automática 8 velocidades",
                    potencia: "285 HP @ 6,400 RPM",
                    eficiencia: "10 km/L ciudad, 13 km/L carretera",
                    colores: ["Negro Granite", "Rojo Firecracker", "Azul Hydro", "Gris Sting", "Blanco Bright"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 6,
                    seguro: 1900,
                    impuestos: 2800
                }
            }
        },
        {
            id: 22,
            marca: "RAM",
            modelo: "1500",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 45000, 
                    caracteristicas: "4x4, lujo, pantalla 12\", sistema Uconnect 5, air suspension, multicontour seats, panoramic sunroof, premium audio",
                    combustible: "Gasolina",
                    transmision: "Automática 8 velocidades",
                    potencia: "305 HP @ 6,400 RPM",
                    eficiencia: "9 km/L ciudad, 12 km/L carretera",
                    colores: ["Negro Diamond", "Blanco Delmonico", "Rojo Redline", "Gris Granite", "Azul Patriot"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 5,
                    seguro: 2100,
                    impuestos: 3200
                }
            }
        },
        {
            id: 23,
            marca: "GMC",
            modelo: "Sierra",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 48000, 
                    caracteristicas: "4x4, premium, sistema MultiPro Tailgate, camera rearview mirror, super cruise, premium Bose audio, heads-up display",
                    combustible: "Diésel",
                    transmision: "Automática 10 velocidades",
                    potencia: "277 HP @ 3,750 RPM",
                    eficiencia: "11 km/L ciudad, 14 km/L carretera",
                    colores: ["Negro Onyx", "Blanco Summit", "Rojo Crimson", "Gris Dark Sky", "Azul Pacific"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 4,
                    seguro: 2200,
                    impuestos: 3400
                }
            }
        },
        {
            id: 24,
            marca: "Ford",
            modelo: "F-150",
            tipo: "Pickup",
            años: {
                "2024": { 
                    precio: 52000, 
                    caracteristicas: "4x4, capacidad máxima, sistema SYNC4A, Pro Power Onboard, trailer backup assist, max recline seats, B&O sound system",
                    combustible: "Híbrido",
                    transmision: "Automática 10 velocidades",
                    potencia: "430 HP @ 6,000 RPM",
                    eficiencia: "10 km/L ciudad, 12 km/L carretera",
                    colores: ["Blanco Star", "Negro Agate", "Rojo Rapid", "Gris Iconic", "Azul Azure"],
                    garantia: "3 años/100,000 km",
                    disponible: true,
                    stock: 7,
                    seguro: 2400,
                    impuestos: 3800
                }
            }
        }
    ]
};

// Sistema de historial de cotizaciones
let quotationHistory = JSON.parse(localStorage.getItem('autobot_quotations')) || [];

// Funciones de búsqueda
function obtenerMarcas(tipo) {
    console.log('Buscando marcas para:', tipo);
    console.log('Base de datos disponible:', Object.keys(vehicleDatabase));
    
    if (!vehicleDatabase[tipo]) {
        console.log('Tipo no encontrado:', tipo);
        return [];
    }
    
    const marcas = [];
    vehicleDatabase[tipo].forEach(vehiculo => {
        if (!marcas.includes(vehiculo.marca)) {
            marcas.push(vehiculo.marca);
        }
    });
    
    console.log('Marcas encontradas:', marcas);
    return marcas;
}

function obtenerModelos(tipo, marca) {
    console.log('Buscando modelos para:', tipo, marca);
    if (!vehicleDatabase[tipo]) return [];
    
    const modelos = [];
    vehicleDatabase[tipo].forEach(vehiculo => {
        if (vehiculo.marca.toLowerCase() === marca.toLowerCase()) {
            modelos.push(vehiculo.modelo);
        }
    });
    
    console.log('Modelos encontrados:', modelos);
    return modelos;
}

function obtenerAños(tipo, marca, modelo) {
    console.log('Buscando años para:', tipo, marca, modelo);
    if (!vehicleDatabase[tipo]) return [];
    
    const vehiculo = vehicleDatabase[tipo].find(v => 
        v.marca.toLowerCase() === marca.toLowerCase() && 
        v.modelo.toLowerCase() === modelo.toLowerCase()
    );
    
    return vehiculo ? Object.keys(vehiculo.años) : [];
}

function buscarVehiculo(tipo, marca, modelo, año) {
    console.log('Buscando vehículo:', { tipo, marca, modelo, año });
    
    if (!vehicleDatabase[tipo]) {
        return { encontrado: false, mensaje: `No tenemos vehículos del tipo "${tipo}"` };
    }
    
    const vehiculo = vehicleDatabase[tipo].find(v => 
        v.marca.toLowerCase() === marca.toLowerCase() && 
        v.modelo.toLowerCase() === modelo.toLowerCase()
    );
    
    if (!vehiculo) {
        return { encontrado: false, mensaje: `No encontramos ${marca} ${modelo}` };
    }
    
    if (!vehiculo.años[año]) {
        const añosDisponibles = Object.keys(vehiculo.años);
        return { 
            encontrado: false, 
            mensaje: `No tenemos el año ${año}. Años disponibles: ${añosDisponibles.join(', ')}`,
            añosDisponibles 
        };
    }
    
    const datos = vehiculo.años[año];
    return {
        encontrado: true,
        vehiculo: vehiculo,
        precio: datos.precio,
        caracteristicas: datos.caracteristicas,
        combustible: datos.combustible,
        transmision: datos.transmision,
        potencia: datos.potencia,
        eficiencia: datos.eficiencia,
        colores: datos.colores,
        garantia: datos.garantia,
        disponible: datos.disponible,
        stock: datos.stock,
        seguro: datos.seguro,
        impuestos: datos.impuestos,
        año: año
    };
}

// Función para guardar cotización en el historial
function guardarCotizacion(resultado, clienteInfo = null) {
    const cotizacion = {
        id: Date.now(),
        fecha: new Date().toLocaleString('es-ES'),
        vehiculo: `${resultado.vehiculo.marca} ${resultado.vehiculo.modelo} ${resultado.año}`,
        tipo: resultado.vehiculo.tipo,
        precio: resultado.precio,
        datosCompletos: resultado,
        clienteInfo: clienteInfo
    };
    
    quotationHistory.unshift(cotizacion); // Agregar al inicio
    localStorage.setItem('autobot_quotations', JSON.stringify(quotationHistory));
    return cotizacion.id;
}

// Función para obtener historial
function obtenerHistorial() {
    return quotationHistory;
}

// Función para buscar cotización por ID
function buscarCotizacion(id) {
    return quotationHistory.find(q => q.id === id);
}

// Hacer funciones globales
window.obtenerMarcas = obtenerMarcas;
window.obtenerModelos = obtenerModelos;
window.obtenerAños = obtenerAños;
window.buscarVehiculo = buscarVehiculo;
window.guardarCotizacion = guardarCotizacion;
window.obtenerHistorial = obtenerHistorial;
window.buscarCotizacion = buscarCotizacion;