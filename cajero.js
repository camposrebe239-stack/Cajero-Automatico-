//Variables globales para almacenar el estado de la aplicacio
//no se inicializan con valores, solo se declaran
let usuario = "";
let usuarios = {};
let saldo = 0;
let historial = [];

//esta funcion se automatiza cuando la pagina se carga
window.onload = function() {
    //1. se carga el usuario actual y todos los usuarios registrados desde el localstorage
    //json.parse() convierte las cadenas de texto json de localstrorage a objetos javascript
    // el "|| {}" es una proteccion si no hay datos, crea un objeto vacio para evitar errores
    const actual = JSON.parse(localStorage.getItem("usuario_actual"));
    usuarios = JSON.parse(localStorage.getItem("usuarios") || "{}");

    //2. Verifica la sesion del usuario
    //si no hay un usuario actual o si ese usuario no existe en la lista de usuarios
    if (!actual || !usuarios[actual.usuario]) {
        //si la sesion es incorrecta, muestra un mensaje y lo manda a la pantalla de inicio
        this.alert("Sesion Invalida");
        window.location.href = "index.html";
        return; //se detiene la ejecucion de la funcion
    }  

    //3. inicializa el estado de la aplicacion para el susuario logueado
    usuario = actual.usuario;
    saldo = usuarios[usuario].saldo;
    //carga el historial de transacciones especifica para el usuario
    //cada historial se guarda con una clave unica_ "historial_" + nombre de usuario
    historial = JSON.parse(localStorage.getItem("historial_" + usuario) || "[]");

    //actualizar la interfaz de usuario
    //se muestra el nombre del usuario y su saldo actual en la pagina
    document.getElementById("usuario").textContent = usuario;
    document.getElementById("saldo").textContent = saldo;
    //se llama a la funcion para mostrar el historial en la tabla
    mostrarhistorial();
};

//funcion para actualizar el saldo
function actualizarsaldo() {
    //actualiza el texto del saldo del usuario
    document.getElementById("saldo").textContent = saldo;

    //actualiza el saldo en usuarios
    usuarios[usuario].saldo = saldo;
    //guarda el objeto usuarios completo y actualizado denuevo en el local
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

//funcion para registrar una nueva transaccion
function registrarTransaccion(tipo, monto) {
    const fecha = new Date().toLocaleDateString();
    //agrega la nueva transaccion al array de historial
    historial.push({ tipo, monto, fecha });
    //guarda el historial actualizado en la IU
    localStorage.setItem("historial_" + usuario, JSON.stringify(historial));
    //MUESTRA EL HISTORIAL ACTUALIZADO
    mostrarhistorial();
}

//funcion para renderizar (mostrar) el historial de transacciones en la tabla
function mostrarhistorial() {
    const tbody = document.getElementById("historial-body");
    tbody.innerHTML = ""; //limpia el contenido actual

    //el .slice().reverse() crea una copia del array y lo invierte para mostrar
    //las transacciones más recientes van primero
    historial.slice().reverse().forEach(tx => {
        const fila = `<tr><td>${tx.tipo}</td><td>${tx.monto}</td><td>${tx.fecha}</td></tr>`;
        //agrega la fila a la tabla
        tbody.innerHTML += fila; 
    });
}

//funcion para la operacion de deposito
function depositar() {
    const monto = parseFloat(document.getElementById("monto").value); //convierte el valor en un numero decimal
    //valida que el monto sea un numero y que sea positivo
    if (isNaN(monto) || monto <= 0) {
        alert("Ingrese un monto válido");
        return;
    }
    saldo += monto; //suma el monto al saldo actual
    actualizarsaldo(); //llamamos la funcion para que guarde el nuevo dato
    registrarTransaccion("Depósito", monto); //registra la transaccion
    document.getElementById("monto").value = ""; //se encarga de limpiar el campo
}

//funcion para retirar
function retirar() {
    const monto = parseFloat(document.getElementById("monto").value); //convierte el valor en un numero
    //valida que el monto sea un numero y sea positivo 
    if (isNaN(monto) || monto <= 0) {
        alert("Ingrese un monto válido");
        return;
    }
    //valida que haya fondos suficientes
    if (monto > saldo) {
        alert("Fondos insuficientes");
        return;
    }
    saldo -= monto;                                         //resta el monto al saldo actual
    actualizarsaldo();                                      //se llama la funcion para que se guarde el nuevo saldo
    registrarTransaccion("Retiro", monto);
    document.getElementById("monto").value = "";            //limpia el campo
}

//Para cerrar sesión
function cerrarSesion() {
    //elimina la clave 'usuario_actual' de localStorage
    localStorage.removeItem("usuario_actual");

    //manda al usuario a la pagina de login
    window.location.href = "index.html";
}
