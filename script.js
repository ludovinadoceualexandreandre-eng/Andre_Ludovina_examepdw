// 1. DESTACAR A PÁGINA ATUAL

let pagina = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(function(link) {

    if (link.getAttribute("href") === pagina) {
        link.style.color = "#B76E79";
    }

});

// 2. CONSULTAR DISPONIBILIDADE

let botoes = document.querySelectorAll(".consultar");

botoes.forEach(function(btn) {

    btn.addEventListener("click", function() {

        let produto = this.parentElement.querySelector("h3").textContent;
        alert("Para consultar a disponibilidade de " + produto +
        ", contacte-nos: 856003886 / 874879713.");

    });

});

// 3. FORMULÁRIO

let formulario = document.getElementById("formulario");

if (formulario) {

    let telefone = document.getElementById("telefone");

    // Evento de escrita
    telefone.addEventListener("input", function() {

        this.value = this.value.replace(/\D/g, "").slice(0, 9);

    });

    // Evento de alteração
    formulario.addEventListener("change", function() {

        console.log("Campo atualizado.");

    });

    // Evento de envio
    formulario.addEventListener("submit", function(event) {

        let email = document.getElementById("email").value;

        let numero = telefone.value;

        let resultado = document.getElementById("resultado");

        let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        let telefoneValido = /^[0-9]{9}$/.test(numero);

        if (!formulario.checkValidity() || !emailValido || !telefoneValido) {

            event.preventDefault();

            resultado.textContent = "Verifique os campos. O telefone deve ter 9 dígitos e o e-mail deve ser válido.";

            resultado.style.color = "red";

        } else {

            resultado.textContent = "Formulário validado com sucesso! Obrigado pelo contacto.";

            resultado.style.color = "green";

        }

    });

}