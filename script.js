// ---------- Elementos ----------
var header = document.getElementById("header");
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");
var hero = document.querySelector(".hero");
var slideCount = document.getElementById("slide-count");
var langBtn = document.getElementById("lang-btn");

// ---------- Cabeçalho muda de cor ao rolar ----------
window.onscroll = function () {
  if (window.scrollY > 60) {
    header.classList.add("escuro");
  } else {
    header.classList.remove("escuro");
  }
};

// ---------- Menu do celular ----------
menuBtn.onclick = function () {
  menu.classList.toggle("aberto");
};

// fecha o menu ao clicar em um link
var links = menu.getElementsByTagName("a");
for (var i = 0; i < links.length; i++) {
  links[i].onclick = function () {
    menu.classList.remove("aberto");
  };
}

// ---------- Slider do hero ----------
// Para usar suas fotos, coloque os caminhos aqui (ex: "img/hero1.jpg")
var fotos = ["", "", ""];

var cores = [
  "linear-gradient(135deg, #0b3a66, #1b8aa6 60%, #d9c08a)",
  "linear-gradient(135deg, #1b3a5a, #c98a4b)",
  "linear-gradient(135deg, #0b3a66, #3aa0b5 60%, #e0cfa0)"
];

var atual = 0;

function mostrarSlide() {
  var fundo = cores[atual];
  if (fotos[atual] != "") {
    fundo = "url(" + fotos[atual] + ")";
  }
  hero.style.backgroundImage =
    "linear-gradient(rgba(10,31,61,0.4), rgba(10,31,61,0.6)), " + fundo;
  slideCount.innerText = "0" + (atual + 1) + " / 0" + cores.length;
}

document.getElementById("next").onclick = function () {
  atual = atual + 1;
  if (atual >= cores.length) {
    atual = 0;
  }
  mostrarSlide();
};

document.getElementById("prev").onclick = function () {
  atual = atual - 1;
  if (atual < 0) {
    atual = cores.length - 1;
  }
  mostrarSlide();
};

// troca sozinho a cada 6 segundos
setInterval(function () {
  document.getElementById("next").onclick();
}, 6000);

// ---------- Idioma EN / PT ----------
var idioma = "en";

var textos = {
  en: {
    title: "Strategic Coastal Investments in Brazil",
    text: "Real Estate Investments & Development",
    btn: "Explore Opportunities →",
    botao: "PT"
  },
  pt: {
    title: "Investimentos Costeiros Estratégicos no Brasil",
    text: "Investimentos e Desenvolvimento Imobiliário",
    btn: "Conheça as Oportunidades →",
    botao: "EN"
  }
};

langBtn.onclick = function () {
  if (idioma == "en") {
    idioma = "pt";
  } else {
    idioma = "en";
  }
  document.getElementById("hero-title").innerText = textos[idioma].title;
  document.getElementById("hero-text").innerText = textos[idioma].text;
  document.getElementById("hero-btn").innerText = textos[idioma].btn;
  langBtn.innerText = textos[idioma].botao;
};

// ---------- Formulário de contato ----------
document.getElementById("contact-form").onsubmit = function (e) {
  e.preventDefault();
  var nome = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var msg = document.getElementById("form-msg");

  if (nome == "" || email == "") {
    msg.innerText = "Please fill in your name and email.";
  } else {
    msg.innerText = "Thank you, " + nome + ". We will contact you soon.";
    this.reset();
  }
};
