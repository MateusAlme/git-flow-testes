// Movimento Longevo | validação do cadastro de voluntário

const formulario = document.getElementById("form-cadastro");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoTelefone = document.getElementById("telefone");
const campoNascimento = document.getElementById("nascimento");
const campoArea = document.getElementById("area");
const mensagemSucesso = document.getElementById("mensagem-sucesso");

const IDADE_MINIMA = 18;

// Marca o campo como inválido e escreve o motivo embaixo dele.
function mostrarErro(campo, texto) {
  campo.parentElement.classList.add("invalido");
  campo.parentElement.classList.remove("valido");
  document.getElementById("erro-" + campo.id).textContent = texto;
}

// Marca o campo como válido e apaga a mensagem de erro.
function limparErro(campo) {
  campo.parentElement.classList.remove("invalido");
  campo.parentElement.classList.add("valido");
  document.getElementById("erro-" + campo.id).textContent = "";
}

// Filtragem: deixa só os números do que foi digitado.
function apenasNumeros(texto) {
  return texto.replace(/\D/g, "");
}

// Monta a máscara (83) 90000-0000 conforme a pessoa digita.
function formatarTelefone(texto) {
  const numeros = apenasNumeros(texto).slice(0, 11);

  if (numeros.length <= 2) {
    return numeros;
  }
  if (numeros.length <= 6) {
    return "(" + numeros.slice(0, 2) + ") " + numeros.slice(2);
  }
  if (numeros.length <= 10) {
    return "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, 6) + "-" + numeros.slice(6);
  }
  return "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, 7) + "-" + numeros.slice(7);
}

// Calcula a idade em anos completos a partir da data de nascimento.
function calcularIdade(dataTexto) {
  const partes = dataTexto.split("-");
  const ano = Number(partes[0]);
  const mes = Number(partes[1]);
  const dia = Number(partes[2]);
  const hoje = new Date();

  let idade = hoje.getFullYear() - ano;
  const mesAtual = hoje.getMonth() + 1;

  if (mesAtual < mes || (mesAtual === mes && hoje.getDate() < dia)) {
    idade = idade - 1;
  }
  return idade;
}

function validarNome() {
  const nome = campoNome.value.trim();
  const palavras = nome.split(" ").filter(function (palavra) {
    return palavra !== "";
  });

  if (nome === "") {
    mostrarErro(campoNome, "Escreva seu nome.");
    return false;
  }
  if (palavras.length < 2) {
    mostrarErro(campoNome, "Escreva nome e sobrenome.");
    return false;
  }
  limparErro(campoNome);
  return true;
}

function validarEmail() {
  const email = campoEmail.value.trim();
  const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    mostrarErro(campoEmail, "Escreva seu e-mail.");
    return false;
  }
  if (!formato.test(email)) {
    mostrarErro(campoEmail, "Digite um e-mail válido, como nome@email.com.");
    return false;
  }
  limparErro(campoEmail);
  return true;
}

function validarTelefone() {
  const numeros = apenasNumeros(campoTelefone.value);

  if (numeros === "") {
    mostrarErro(campoTelefone, "Escreva seu telefone.");
    return false;
  }
  if (numeros.length < 10) {
    mostrarErro(campoTelefone, "Telefone incompleto, inclua o DDD.");
    return false;
  }
  limparErro(campoTelefone);
  return true;
}

function validarNascimento() {
  if (campoNascimento.value === "") {
    mostrarErro(campoNascimento, "Informe sua data de nascimento.");
    return false;
  }

  const idade = calcularIdade(campoNascimento.value);

  if (idade < 0 || idade > 120) {
    mostrarErro(campoNascimento, "Confira a data de nascimento.");
    return false;
  }
  if (idade < IDADE_MINIMA) {
    mostrarErro(campoNascimento, "É preciso ter pelo menos 18 anos para ser voluntário.");
    return false;
  }
  limparErro(campoNascimento);
  return true;
}

function validarArea() {
  if (campoArea.value === "") {
    mostrarErro(campoArea, "Escolha uma área de atuação.");
    return false;
  }
  limparErro(campoArea);
  return true;
}

// Aplica a máscara do telefone a cada tecla.
campoTelefone.addEventListener("input", function () {
  campoTelefone.value = formatarTelefone(campoTelefone.value);
});

// Valida cada campo quando a pessoa sai dele.
campoNome.addEventListener("blur", validarNome);
campoEmail.addEventListener("blur", validarEmail);
campoTelefone.addEventListener("blur", validarTelefone);
campoNascimento.addEventListener("blur", validarNascimento);
campoArea.addEventListener("change", validarArea);

// No envio, valida tudo e só cadastra se todos os campos passarem.
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mensagemSucesso.textContent = "";

  const nomeValido = validarNome();
  const emailValido = validarEmail();
  const telefoneValido = validarTelefone();
  const nascimentoValido = validarNascimento();
  const areaValida = validarArea();

  if (nomeValido && emailValido && telefoneValido && nascimentoValido && areaValida) {
    const primeiroNome = campoNome.value.trim().split(" ")[0];
    mensagemSucesso.textContent = "Cadastro recebido, " + primeiroNome + ". Obrigado por se voluntariar!";
    formulario.reset();

    const campos = formulario.querySelectorAll(".campo");
    campos.forEach(function (campo) {
      campo.classList.remove("valido");
    });
  }
});
