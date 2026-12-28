
var temperatura = 0;
var humedad = 0;
var ph = 0;

function clasificarTemperatura(valor, idioma) {
    if (valor < 20) {
        return idioma === "es" ? "baja" : "low";
    } else if (valor <= 35) {
        return idioma === "es" ? "normal" : "normal";
    } else {
        return idioma === "es" ? "alta" : "high";
    }
}

function clasificarHumedad(valor, idioma) {
    if (valor < 40) {
        return idioma === "es" ? "baja" : "low";
    } else if (valor <= 80) {
        return idioma === "es" ? "normal" : "normal";
    } else {
        return idioma === "es" ? "alta" : "high";
    }
}

function clasificarPH(valor, idioma) {
    if (valor < 5.5) {
        return idioma === "es" ? "ácido" : "acidic";
    } else if (valor <= 7) {
        return idioma === "es"
            ? "neutro o ligeramente ácido"
            : "neutral or slightly acidic";
    } else {
        return idioma === "es" ? "alcalino" : "alkaline";
    }
}

function mostrarMensaje(mensaje, error) {
    var elemento = document.getElementById("mensaje");
    elemento.textContent = mensaje;
    elemento.classList.toggle("error", Boolean(error));
}

function obtenerIdioma() {
    return document.getElementById("idioma").value;
}

// Cargar valores aleatorios de ejemplo
document.getElementById("datos").addEventListener("click", function () {
    temperatura = Math.floor(Math.random() * 46) - 5;
    humedad = Math.floor(Math.random() * 101);
    ph = Math.round(Math.random() * 140) / 10;

    document.getElementById("temp").value = temperatura;
    document.getElementById("hume").value = humedad;
    document.getElementById("ph").value = ph;

    document.getElementById("texto").value = "";

    var idioma = obtenerIdioma();

    mostrarMensaje(
        idioma === "es"
            ? "Se cargaron los datos de ejemplo. Ahora puedes generar el reporte."
            : "Example data loaded. You can now generate the report.",
        false
    );
});

// Generar el reporte
document.getElementById("generar").addEventListener("click", generarReporte);

function generarReporte() {
    var campoTemp = document.getElementById("temp").value;
    var campoHume = document.getElementById("hume").value;
    var campoPH = document.getElementById("ph").value;
    var idioma = obtenerIdioma();

    if (campoTemp === "" || campoHume === "" || campoPH === "") {
        document.getElementById("texto").value = "";

        mostrarMensaje(
            idioma === "es"
                ? "Completa los tres campos antes de generar el reporte."
                : "Complete all three fields before generating the report.",
            true
        );
        return false;
    }

    temperatura = Number(campoTemp);
    humedad = Number(campoHume);
    ph = Number(campoPH);

    if (
        !Number.isFinite(temperatura) ||
        !Number.isFinite(humedad) ||
        !Number.isFinite(ph) ||
        temperatura < -10 || temperatura > 60 ||
        humedad < 0 || humedad > 100 ||
        ph < 0 || ph > 14
    ) {
        document.getElementById("texto").value = "";

        mostrarMensaje(
            idioma === "es"
                ? "Revisa los valores: temperatura entre -10 y 60 °C, humedad entre 0 y 100 %, y pH entre 0 y 14."
                : "Check the values: temperature from -10 to 60 °C, humidity from 0 to 100%, and pH from 0 to 14.",
            true
        );
        return false;
    }

    var estadoTemp = clasificarTemperatura(temperatura, idioma);
    var estadoHume = clasificarHumedad(humedad, idioma);
    var estadoPH = clasificarPH(ph, idioma);

    var reporte;

    if (idioma === "es") {
        reporte =
            "El invernadero presenta una temperatura " + estadoTemp +
            ", una humedad " + estadoHume +
            " y un pH " + estadoPH + ". " +
            "Los valores registrados son: " +
            temperatura + " grados Celsius, " +
            humedad + " por ciento de humedad y pH " + ph + ".";
    } else {
        reporte =
            "The greenhouse has " + estadoTemp + " temperature, " +
            estadoHume + " humidity, and " + estadoPH + " pH. " +
            "The recorded values are: " +
            temperatura + " degrees Celsius, " +
            humedad + " percent humidity, and pH " + ph + ".";
    }

    document.getElementById("texto").value = reporte;

    mostrarMensaje(
        idioma === "es"
            ? "Reporte generado correctamente."
            : "Report generated successfully.",
        false
    );

    return true;
}

// Leer el reporte en voz alta
document.getElementById("hablar").addEventListener("click", function () {
    var texto = document.getElementById("texto").value;

    if (texto.trim() === "") {
        var generado = generarReporte();

        if (!generado) {
            return;
        }

        texto = document.getElementById("texto").value;
    }

    if (!("speechSynthesis" in window)) {
        mostrarMensaje(
            "Este navegador no permite reproducir la lectura por voz.",
            true
        );
        return;
    }

    window.speechSynthesis.cancel();

    var voz = new SpeechSynthesisUtterance(texto);
    voz.lang = obtenerIdioma() === "es" ? "es-CO" : "en-US";
    voz.rate = 0.9;

    voz.onerror = function () {
        mostrarMensaje(
            obtenerIdioma() === "es"
                ? "No fue posible reproducir la voz."
                : "The voice could not be played.",
            true
        );
    };

    window.speechSynthesis.speak(voz);
});

// Actualizar el reporte si cambia el idioma
document.getElementById("idioma").addEventListener("change", function () {
    var texto = document.getElementById("texto");

    if (texto.value.trim() !== "") {
        generarReporte();
    }
});
