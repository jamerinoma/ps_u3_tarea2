// Por Jaime Merino
// Mostrar una secuencia de números del 10 al 100 aumentando de 10 en 10

function mostrarSecuencia() {
  console.log('\nSecuencia de números del 10 al 100 (de 10 en 10):');
  for (let i = 10; i <= 100; i += 10) {
    console.log(i);
  }
}

mostrarSecuencia();