const { registrar, leer } = require('./operaciones');

//  argumentos desde la posición 2 del arreglo
const [operacion, nombre, edad, animal, color, enfermedad] = process.argv.slice(2);

if (operacion === "registrar") {
    //  función con los argumentos capturados
    registrar(nombre, edad, animal, color, enfermedad);
} else if (operacion === "leer") {
    // función leer
    leer();
} else {
    console.log("❌ Operación no válida. Usa 'registrar' o 'leer'.");
}