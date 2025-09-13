const monitor = require('./system-monitor');// Llamamos al modulo Monitor
const resgistro = require('./registro-sistema');// Llamamos al modulo Registro

// Función para mostrar el menú y manejar comandos
const menu = () =>{
  console.log('\n=============================');
  console.log('Bienvenido al Sistema CLI ⚙️');
  console.log('=============================\n');

  
  console.log('Comandos disponibles 📝 : \n\n 👋 1.Hola  \n ⌚ 2.Tiempo \n 🖥️  3.Monitor \n ✍️  4.Registro \n 🚪 5.Salir');

  // Configuramos la entrada estándar para leer comandos
  process.stdin.setEncoding('utf-8');
  process.stdin.on('data', (data) => {
    const input = data.trim().toLowerCase();

    switch (input) {
      case 'hola' :
      case '1':
        console.log('\n¡Hola! ¿Cómo estás?\n');
        break;
      case 'tiempo' :
      case '2':
        console.log(`\nTiempo activo: ${process.uptime().toFixed(2)} segundos\n`);
        break;
      case 'monitor': 
      case '3':
        monitor.mostrarInformacion();;
        break;
      case 'registro':
      case '4':
        resgistro.registro();
        break;
      case 'salir':
      case'5':
        console.log('Saliendo...');
        process.exit(0);
        break;
      default:
        console.log('Comando no reconocido\n');
    }
    // Re-prompt para el siguiente comando
  process.stdout.write('Ingresa un nuevo comando: ');
});
};

// Exportamos la función para usarla en otros módulos
module.exports = { menu };