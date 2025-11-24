// Por Jaime Merino
// Solicita un número al usuario y muestra su tabla de multiplicar del 1 al 10


import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa un número para ver su tabla de multiplicar: ', (num) => {
  const numero = parseInt(num);
  console.log(`Tabla de multiplicar del ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
  rl.close();
});
