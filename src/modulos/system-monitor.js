const os = require('os');// Módulo para obtener información del sistema

// Función para mostrar información del sistema
function mostrarInformacion() {
  console.clear();
  console.log('\n========================');
  console.log('🖥️  Monitor de Sistema');
  console.log('========================');
  console.log('\n========================');
  console.log(`Sistema: ${os.platform()} (${os.arch()})`);
  console.log(`CPU: ${os.cpus()[0].model}`);
  console.log(`Cores: ${os.cpus().length}`);
  console.log(`Memoria Libre: ${(os.freemem() / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Memoria Total: ${(os.totalmem() / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Uptime: ${(os.uptime() / 60).toFixed(2)} minutos`);
  console.log(`Usuario: ${os.userInfo().username}`);
  console.log('========================\n');

  console.log('Comandos disponibles 📝 : \n\n 👋 1.Hola  \n ⌚ 2.Tiempo \n 🖥️  3.Monitor \n ✍️  4.Registro \n 🚪 5.Salir\n');
}

// Exportamos la función para usarla en otros módulos
module.exports = { mostrarInformacion };