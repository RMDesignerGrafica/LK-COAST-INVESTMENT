// ---------- Elementos ----------
var header = document.getElementById("header");
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");
var hero = document.querySelector(".hero");
var slideCount = document.getElementById("slide-count");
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
  var aberto = menu.classList.toggle("aberto");
  menuBtn.setAttribute("aria-expanded", aberto);
  menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  menuBtn.innerText = aberto ? "×" : "☰";
};

// fecha o menu ao clicar em um link
var links = menu.getElementsByTagName("a");

function fecharMenu() {
  menu.classList.remove("aberto");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Abrir menu");
  menuBtn.innerText = "☰";
}

for (var i = 0; i < links.length; i++) {
  links[i].onclick = function () {
    fecharMenu();
  };
}

// ---------- Slider do hero ----------
var totalSlides = 3;
var atual = 0;

function mostrarSlide() {
  hero.classList.remove("slide-1", "slide-2", "slide-3");
  hero.classList.add("slide-" + (atual + 1));
  slideCount.innerText = "0" + (atual + 1) + " / 0" + totalSlides;
}

mostrarSlide();

document.getElementById("next").onclick = function () {
  atual = atual + 1;
  if (atual >= totalSlides) {
    atual = 0;
  }
  mostrarSlide();
};

document.getElementById("prev").onclick = function () {
  atual = atual - 1;
  if (atual < 0) {
    atual = totalSlides - 1;
  }
  mostrarSlide();
};

// troca sozinho a cada 6 segundos
setInterval(function () {
  document.getElementById("next").onclick();
}, 6000);

// ---------- Formulário de contato ----------
var recipientOptions = document.querySelectorAll('input[name="recipient"]');
var contactImage = document.querySelector(".contact-img");

recipientOptions.forEach(function (option) {
  option.addEventListener("change", function () {
    contactImage.src = option.dataset.image;
    contactImage.alt = option.dataset.imageAlt;
  });
});

var potentialModal = document.getElementById("potential-modal");

document.getElementById("open-potential").addEventListener("click", function () {
  potentialModal.showModal();
});

document.getElementById("close-potential").addEventListener("click", function () {
  potentialModal.close();
});

potentialModal.addEventListener("click", function (event) {
  if (event.target === potentialModal) {
    potentialModal.close();
  }
});

document.getElementById("contact-form").onsubmit = function (e) {
  e.preventDefault();
  var nome = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var telefone = document.getElementById("phone").value.trim();
  var destinatario = document.querySelector('input[name="recipient"]:checked').value;
  var mensagem = document.getElementById("message").value.trim();
  var msg = document.getElementById("form-msg");

  var assunto = encodeURIComponent("Contato pelo site — " + nome);
  var corpo = encodeURIComponent(
    "Nome: " + nome +
    "\nE-mail: " + email +
    "\nTelefone: " + telefone +
    "\n\nMensagem:\n" + (mensagem || "Sem mensagem adicional.")
  );

  msg.innerText = "Abrindo seu aplicativo de e-mail para enviar a mensagem...";
  window.location.href = "mailto:" + destinatario + "?subject=" + assunto + "&body=" + corpo;
};
