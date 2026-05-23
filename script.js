// ========================================================
// 1. CONEXIONES CON EL HTML (CAPTURAR ELEMENTOS)
// ========================================================

// Entradas de texto (Inputs) y Botón de Calcular
const billInput = document.getElementById('total');
const customTipInput = document.getElementById('per_total');
const calculateBtn = document.getElementById('calculate_num');

// Resultados en pantalla (Spans)
const tipAmountSpan = document.getElementById('tip_amount');
const totalAmountSpan = document.getElementById('total_amount');

// Capturamos TODOS los botones de porcentaje a la vez usando su clase
const tipButtons = document.querySelectorAll('.buttons_num');


// ========================================================
// 2. LÓGICA PARA EL BOTÓN "CALCULATE" (PROPINA PERSONALIZADA)
// ========================================================
calculateBtn.addEventListener('click', function() {
    /* Convierte textos a números con decimales */
    const billNumber = parseFloat(billInput.value);
    const customTipNumber = parseFloat(customTipInput.value);

    // Multiplicamos la cuenta por el porcentaje dividido entre 100
    let calculatedTip = billNumber * (customTipNumber / 100);

    /* Calcular el gran total (Suma, no multiplicación) */
    let grandTotal = billNumber + calculatedTip;
    
    // Inyectamos las respuestas formateadas a 2 decimales en el HTML
    tipAmountSpan.textContent = calculatedTip.toFixed(2);
    totalAmountSpan.textContent = grandTotal.toFixed(2);

    console.log("Cálculo personalizado realizado para la cuenta: " + billInput.value);
});


// ========================================================
// 3. LÓGICA PARA LOS BOTONES FIJOS (15%, 18%, 20%)
// ========================================================

// Recorremos la lista de botones y le ponemos una "oreja" a cada uno
tipButtons.forEach(function(button) {
    
    button.addEventListener('click', function() {
        // Extraemos el número de la cuenta
        const billNumber = parseFloat(billInput.value);
        
        // Extraemos el valor decimal oculto del botón presionado (0.15, 0.18 o 0.20)
        const tipPercentage = parseFloat(button.value);
        
        // Matemática directa (aquí no dividimos entre 100 porque en el HTML ya vale 0.15)
        let calculatedTip = billNumber * tipPercentage;
        let grandTotal = billNumber + calculatedTip;
        
        // Mostramos el resultado inmediatamente en pantalla
        tipAmountSpan.textContent = calculatedTip.toFixed(2);
        totalAmountSpan.textContent = grandTotal.toFixed(2);
        
        console.log("Se presionó el botón fijo de valor: " + button.value);
    });
    
});