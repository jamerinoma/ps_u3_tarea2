// Por Jaime Merino
// Mostrar solo números impares entre 1 y 50

function mostrarImpares() {
  console.log('\nNúmeros impares entre 1 y 50:');
  for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
      console.log(i);
    }
  }
}

mostrarImpares();