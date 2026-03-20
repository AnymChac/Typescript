// Función de flecha con tipado de TypeScript
var calcularEdad = function (fechaNacimiento) {
    var hoy = new Date();
    var cumpleanios = new Date(fechaNacimiento);
    var edad = hoy.getFullYear() - cumpleanios.getFullYear();
    var mes = hoy.getMonth() - cumpleanios.getMonth();
    // Ajuste por si aún no ha cumplido años este año
    if (mes < 0 || (mes === 0 && hoy.getDate() < cumpleanios.getDate())) {
        edad--;
    }
    return edad;
};
// Pruebas
var fechaPrueba = "2001-06-11";
console.log("La edad para la fecha ".concat(fechaPrueba, " es: ").concat(calcularEdad(fechaPrueba), " a\u00F1os."));
