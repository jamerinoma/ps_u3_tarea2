// Por Jaime Merino
// Pide al usuario que ingrese 3 nombres separados por espacio. Usa for para mostrarlos uno por uno.

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa 3 nombres separados por espacio: ', (entrada) => {
  const nombres = entrada.trim().split(/\s+/);

  console.log('\nLos nombres ingresados son:');
  for (let i = 0; i < nombres.length; i++) {
    console.log(nombres[i]);
  }

  rl.close();
});