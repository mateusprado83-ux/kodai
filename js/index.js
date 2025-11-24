
document.getElementById ("creat-form"). addEventListener ("submit"), function(e){
    e.preventDefault()

    const email= document.getElementById("email-create-input").value;
    const passoword= document.getElementById("passoword-create-input").value;

    if(email.leght< 5){
        alert("preencha com email,um campo valido.");
        return;
    }
    if(passoword.leght<4){
        alert("preencha a linha com nominimo 4 digitos.");
        return;
    }
    
    saveAccount{
        login: email
        passoword: passoword
        transaction:[]
    }
    myModal.hide();
    alert("conta criada com sucesso.");

    function saveAccount(data){
        localStorage.setItem(data.login, JSON.stringify(data));
    }
    function saveSession (data, saveSession){
        if(saveSession) {localStorage.setItem ("session", data)
    }

}
