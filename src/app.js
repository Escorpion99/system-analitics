const cli = require('./modulos/cli-tool');// Llamamos al modulo CLI

// Función principal asincrónica
const main = async () => {
    cli.menu();
}

// Ejecutamos la función principal
main();

module.exports = { main };