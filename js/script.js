function login(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === ""){
        document.getElementById("message").innerHTML =
        "<span style='color:red'>Vui lòng nhập đầy đủ thông tin!</span>";
        return;
    }

    document.getElementById("message").innerHTML =
    "<span style='color:green'>Đăng nhập thành công!</span>";
}

function register(){

    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let repassword = document.getElementById("repassword").value;

    if(fullname === "" || email === "" || password === "" || repassword === ""){
        document.getElementById("message").innerHTML =
        "<span style='color:red'>Vui lòng nhập đầy đủ thông tin!</span>";
        return;
    }

    if(password !== repassword){
        document.getElementById("message").innerHTML =
        "<span style='color:red'>Mật khẩu không khớp!</span>";
        return;
    }

    document.getElementById("message").innerHTML =
    "<span style='color:green'>Đăng ký thành công!</span>";
}