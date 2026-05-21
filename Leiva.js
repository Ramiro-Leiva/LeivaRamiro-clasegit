const alumnos = [
  { nombre: "Juan", edad: 20 },
  { nombre: "María", edad: 22 },
  { nombre: "Ramiro", edad: 23},
]

alumnos.sort(a, b) (a = ${alumno.nombre}, b =${alumno.nombre}, localCompare(a, b))  //creo que asi era//

function mostrarAlumnos() {
  console.log("Lista de alumnos:");
  alumnos.forEach(alumno => {
    console.log(`El Nombre del alumno: ${alumno.nombre}, y su Edad: ${alumno.edad}`);
  });
}

mostrarAlumnos();
