//Funcion que maneja el registro de un nuevo usuario
function registrar() {
    //obtiene el valor del campo de usuario y elimina los espacios en blanco
    const user = document.getElementById("user").value.trim();
    //obtiene el valor del campo de PIN y elimina el espacio en blanco
    const pin = document.getElementById("pin").value.trim();

    //valida si los campos estan vacios
    if ( !user  || !pin) {
       
        alert("Debe ingresar usuario y PIN");
        return; //detiene la ejecucion de la funcion
    }

    //obtiene los usuarios del almacenamiento local que se encuentra en google
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "{}");
    
    //comprueba si el usuario el exite en la base de datos local
    if(usuarios[user]) {
        alert("El usuario ya existe"); //alerta si el usuario ya fue registrado

    }else {
    usuarios[user]= {pin: pin, saldo: 0};
    localStorage.setItem("usuarios",JSON.stringify(usuarios));
    alert("usuario registrado con éxito");
 
 }
}
   
 //funcion que maneja el inicio de sesion
function login() {
    //obtiene el valor del campo de usuario y elimina los espacios en blanco

    const user = document.getElementById("user").value.trim(); 
    //obtiene el valor del campo de PIN y elimina los espacios en blanco
    const pin = document.getElementById("pin").value.trim();
    //obtiene los usuarios del almacenamiento local
    const usuarios = JSON.parse(localStorage.getItem("usuarios") ||"{}" );

    //comprueba si el usuario existe y si el pin es correcto
    if(usuarios[user] && usuarios[user].pin === pin ) {
        //almacena el usuario actual en el almacenamiento local
        localStorage.setItem("usuario_actual", JSON.stringify({usuario: user}));
        window.location.href = "cajero.html";
    } else {
        alert("Credenciales incorrectas"); //alerta si las credenciales no son las mismas
    }

}



