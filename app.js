const usuarioInventario = "prestamos_emanuel";
const claveInventario = "manolo123";
const intentosLogin = 3;
let inventario = 5;

const ingresoInventario = () => {
  let contadorIntentos = 0;

  do {
    let usuarioIngresado = prompt("Ingresa tu usuario");
    let claveIngresada = prompt("Ingresa tu contraseña");
    contadorIntentos++;

    if (
      usuarioIngresado === usuarioInventario &&
      claveIngresada === claveInventario
    ) {
      console.log("Bienvenid@ al inventario de herramientas");
      return true;
    } else {
      console.log(
        `Datos incorrectos. Intentos restantes:${intentosLogin - contadorIntentos}`,
      );
    }
  } while (contadorIntentos < intentosLogin);

  console.log("Acceso bloqueado, numero de maximo de intentos alcanzado");
  return false;
};

const prestarHerramientas = (inventarioActual, cantidadPrestada) => {
  return inventarioActual - cantidadPrestada;
};

const calcularRecargo = (diasRetraso, valorPorDia) => {
  return diasRetraso * valorPorDia;
};

const menuInventario = () => {
  let opcion;

  do {
    opcion = prompt(
      "1. Prestar herramientas\n2. Calcular recargo por retraso\n3. Ver inventario\n4. Salir",
    );

    switch (opcion) {
      case "1": {
        let cantidad = Number(prompt("¿Cuántas herramientas se prestan?"));
        if (Number.isNaN(cantidad) || cantidad <= 0) {
          console.log("Ingresa un numero valido.");
        } else if (cantidad > inventario) {
          console.log("No hay suficientes herramientas.");
        } else {
          inventario = prestarHerramientas(inventario, cantidad);
          console.log(`Quedan ${inventario} herramientas.`);
        }
        break;
      }
      case "2": {
        let diasRetraso = Number(prompt("Cuantos dias de retraso llevas"));
        let valorPorDia = Number(prompt("Cuánto cuesta cada día de retraso?"));
        if (Number.isNaN(diasRetraso) || diasRetraso < 0 || (Number.isNaN(valorPorDia) || valorPorDia <= 0)){
            console.log("Ingresa valores numericos validos.");
        } else {
        let costoRecargo = calcularRecargo(diasRetraso, valorPorDia);
        console.log(`El valor de los dias de retraso es: ${costoRecargo}`);
        }
        break;
      }
      case "3":
        console.log(`En el inventario hay ${inventario} herramientas.`);
        break;
      case "4":
        console.log("Saliendo del sistema");
        break;
      default:
        console.log("Opción no válida");
    }
  } while (opcion !== "4");
};

if (ingresoInventario()) {
  menuInventario();
}
