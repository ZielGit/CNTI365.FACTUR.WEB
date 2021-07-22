

let password = document.getElementById('txtpassword');

$("#faeye").on("click", function () {
    if (password.type === 'password') {

        password.setAttribute('type', 'text');
        $("#faeyeslash").show();
        $("#faeye").hide();

    }

})

$("#faeyeslash").on("click", function () {
    if (password.type === 'text') {

        password.setAttribute('type', 'password');
        $("#faeyeslash").hide();
        $("#faeye").show();

    }

})


$("#btningresar").on("click", function () {

    let ruc = $("#txtrucdni").val();
    let user = $("#txtuser").val();
    let pass = $("#txtpassword").val();

    if (ruc.trim() == "") {
        $("#msjrucdni").html("* Ingres un ruc").css("color", "red");
    } else if (user.trim() == "") {
        $("#msjuser").html("* Ingres un usuario").css("color", "red");
    } else if (pass.trim() == "") {
        $("#msjpasswords").html("* Ingres una contraseña").css("color", "red");
    } else {

        var params = new Object();
        params.ruc = ruc;
        params.user = user;
        params.pass = pass;
        Post("Login/Acceder", params).done(function (datos) {

            /* response llega null si la API rechaza el token de la aplicacion */
            let respuesta = datos.dt ? datos.dt.response : null;

            if (respuesta == "ok") {
                window.location = fnBaseURLWeb("Panel/Panel");
            } else {
                swal({
                    position: "top-end",
                    type: "error",
                    title: respuesta || "No se pudo validar el acceso con el servicio",
                    text: 'Valide los campos solicitados o contacte con el administrador',
                    showConfirmButton: true,
                    timer: 60000,
                    confirmButtonText: 'Cerrar'
                })
            }
        });
    }

})

$("#txtrucdni").keyup(function () {
    $("#msjrucdni").html("").css("color", "red");
})

$("#txtuser").keyup(function () {
    $("#msjuser").html("").css("color", "red");
})

$("#txtpassword").keyup(function () {
    $("#msjpasswords").html("").css("color", "red");
})