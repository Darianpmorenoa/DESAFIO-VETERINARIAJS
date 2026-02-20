const fs = require('fs');

const registrar = (nombre, edad, tipo, color, enfermedad) => {
    // 1. Leer el archivo actual
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf8'));
    
    // 2. Crear el nuevo objeto de la cita
    const nuevaCita = {
        nombre,
        edad,
        tipo,
        color,
        enfermedad
    };
    
    // 3. Agregar la cita al arreglo
    citas.push(nuevaCita);
    
    // 4. Guardar de nuevo en el archivo
    fs.writeFileSync('citas.json', JSON.stringify(citas, null, 2));
    console.log("✅ Cita registrada con éxito.");
};

const leer = () => {
    // 1. Leer el archivo
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf8'));
    
    // 2. Mostrar en consola de forma ordenada
    console.log("--- Listado de Citas ---");
    console.table(citas); //console.table hace que se vea organizado en la terminal
};

// Exportar las funciones para que index.js las use
module.exports = { registrar, leer };