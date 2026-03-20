// Función de flecha con tipado de TypeScript
const calcularEdad = (fechaNacimiento: string): number => {
    const hoy = new Date();
    const cumpleanios = new Date(fechaNacimiento);
    
    let edad = hoy.getFullYear() - cumpleanios.getFullYear();
    const mes = hoy.getMonth() - cumpleanios.getMonth();

    // Ajuste por si aún no ha cumplido años este año
    if (mes < 0 || (mes === 0 && hoy.getDate() < cumpleanios.getDate())) {
        edad--;
    }

    return edad;
};

// Pruebas
const fechaPrueba = "2001-06-11";
console.log(`La edad para la fecha ${fechaPrueba} es: ${calcularEdad(fechaPrueba)} años.`);