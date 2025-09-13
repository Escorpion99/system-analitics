const menu = require('./cli-tool');// Llamamos al modulo CLI

// Módulo para registrar actividades del sistema
const registro = () => {

  console.log('\n==========================');
  console.log("=== Inicio del sistema ===");
  console.log('==========================\n');

  console.time("ProcesoPrincipal");

  // Simulamos accesos de usuarios
  function accesoUsuario(usuario) {
    console.count(`Acceso de usuario ${usuario}`);
  }

  accesoUsuario('Carlos');
  accesoUsuario('Ana');
  accesoUsuario('Carlos');

  console.warn("\nCapacidad de usuarios alcanzando el límite");

  console.error("Error: No se pudo conectar a la base de datos\n");

  // Mostrar una tabla de usuarios
  const usuarios = [
    { nombre: "Carlos", rol: "Admin" },
    { nombre: "Ana", rol: "User" }
  ];

  console.table(usuarios);

  console.timeEnd("ProcesoPrincipal");

  console.log("\n=== Fin del sistema ===");

  console.log('Comandos disponibles 📝 : \n\n 👋 1.Hola  \n ⌚ 2.Tiempo \n 🖥️  3.Monitor \n ✍️  4.Registro \n 🚪 5.Salir\n');
};
// Exportamos la función para usarla en otros módulos
module.exports = { registro };