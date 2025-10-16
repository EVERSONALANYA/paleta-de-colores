// JavaScript source code
const PALETTE_SIZE = 5; // Queremos 5 colores
const paletteContainer = document.getElementById('palette-container');

// 1. Función para generar un color hexadecimal aleatorio
function generateRandomHexColor() {
    // Genera un número entero aleatorio entre 0 y 16777215 (FFFFFF en decimal)
    const randomColor = Math.floor(Math.random() * 16777215); 
    
    // Convierte el número a hexadecimal y asegura que tenga 6 dígitos, rellenando con ceros al inicio
    let hexColor = randomColor.toString(16).padStart(6, '0');
    
    // Devuelve el color con el signo de numeral (#)
    return '#' + hexColor;
}

// 2. Función principal para generar y mostrar toda la paleta
function generatePalette() {
    // Limpia el contenedor antes de generar la nueva paleta
    paletteContainer.innerHTML = ''; 

    for (let i = 0; i < PALETTE_SIZE; i++) {
        const hexCode = generateRandomHexColor();
        
        // Crea el elemento div para el color
        const colorBlock = document.createElement('div');
        colorBlock.classList.add('color-block');
        colorBlock.style.backgroundColor = hexCode; // Aplica el color como fondo

        // Crea el elemento p para el código HEX
        const codeText = document.createElement('p');
        codeText.classList.add('hex-code');
        codeText.textContent = hexCode.toUpperCase(); // Muestra el código en mayúsculas
        
        // Agrega la funcionalidad de copiar al hacer clic
        codeText.onclick = () => copyToClipboard(hexCode);

        // Agrega el código de texto al bloque de color
        colorBlock.appendChild(codeText);
        
        // Agrega el bloque de color al contenedor principal
        paletteContainer.appendChild(colorBlock);
    }
}

// 3. Función para copiar al portapapeles
function copyToClipboard(text) {
    // Usa la API moderna del portapapeles
    navigator.clipboard.writeText(text).then(() => {
        alert(`¡Copiado! ${text}`);
    }).catch(err => {
        console.error('Error al intentar copiar: ', err);
        alert('Error al copiar. Intenta copiar manualmente.');
    });
}


// Generar la primera paleta al cargar la página
window.onload = generatePalette;