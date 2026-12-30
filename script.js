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

// ---------- Locais de investimento ----------
var locationTabs = document.querySelectorAll(".location-tab");

function updateLocationSliderHeight(panel) {
  var slider = panel.querySelector(".location-slider");

  if (!window.matchMedia("(max-width: 600px)").matches) {
    slider.style.height = "";
    return;
  }

  var activeSlide = panel.querySelector(".location-slide:not([inert])");
  if (activeSlide) {
    slider.style.height = activeSlide.offsetHeight + "px";
  }
}

function updateLocationVideoPlayback(panel) {
  panel.querySelectorAll(".location-slide").forEach(function (slide) {
    var video = slide.querySelector("video");
    if (!video) {
      return;
    }

    if (panel.hidden || slide.inert) {
      video.pause();
      return;
    }

    var playback = video.play();
    if (playback) {
      playback.catch(function (error) {
        if (error.name !== "NotAllowedError") {
          console.error("Não foi possível reproduzir o vídeo do slide.", error);
        }
      });
    }
  });
}

locationTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    locationTabs.forEach(function (otherTab) {
      var selected = otherTab === tab;
      otherTab.classList.toggle("active", selected);
      otherTab.setAttribute("aria-selected", selected);
      otherTab.tabIndex = selected ? 0 : -1;
    });

    document.querySelectorAll(".location-panel").forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== tab.dataset.location;
      if (!panel.hidden) {
        updateLocationSliderHeight(panel);
      }
      updateLocationVideoPlayback(panel);
    });
  });

  tab.addEventListener("keydown", function (event) {
    var currentIndex = Array.prototype.indexOf.call(locationTabs, tab);
    var nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % locationTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + locationTabs.length) % locationTabs.length;
    } else {
      return;
    }

    event.preventDefault();
    locationTabs[nextIndex].focus();
    locationTabs[nextIndex].click();
  });
});

document.querySelectorAll(".location-panel").forEach(function (panel) {
  var track = panel.querySelector(".location-track");
  var slides = panel.querySelectorAll(".location-slide");
  var count = panel.querySelector(".location-count");
  var currentSlide = 0;

  function showLocationSlide() {
    track.style.transform = "translateX(-" + currentSlide * 100 + "%)";
    count.innerText = (currentSlide + 1) + "/" + slides.length;

    slides.forEach(function (slide, index) {
      var inactive = index !== currentSlide;
      slide.setAttribute("aria-hidden", inactive);
      slide.inert = inactive;
    });

    updateLocationSliderHeight(panel);
    updateLocationVideoPlayback(panel);
  }

  showLocationSlide();

  panel.querySelector(".location-prev").addEventListener("click", function () {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showLocationSlide();
  });

  panel.querySelector(".location-next").addEventListener("click", function () {
    currentSlide = (currentSlide + 1) % slides.length;
    showLocationSlide();
  });

  var gallery = panel.querySelector(".location-gallery-layout");
  var gallerySlide = gallery.closest(".location-slide");
  var thumbnails = gallery.querySelectorAll(".location-gallery-thumb");
  var mainPhoto = gallery.querySelector(".location-gallery-main");
  var currentPhoto = 0;

  function showGalleryPhoto(index) {
    currentPhoto = index;
    var photoNumber = currentPhoto + 1;
    var photoLabel = "Foto " + photoNumber + " de " + gallery.dataset.location;

    mainPhoto.dataset.photo = photoNumber;
    mainPhoto.setAttribute("aria-label", photoLabel);
    mainPhoto.querySelector("span").innerText = photoLabel;

    thumbnails.forEach(function (thumbnail, thumbnailIndex) {
      thumbnail.setAttribute("aria-pressed", thumbnailIndex === currentPhoto);
    });
  }

  thumbnails.forEach(function (thumbnail, index) {
    thumbnail.addEventListener("click", function () {
      showGalleryPhoto(index);
    });
  });

  showGalleryPhoto(currentPhoto);

  window.setInterval(function () {
    if (!panel.hidden && !gallerySlide.inert) {
      showGalleryPhoto((currentPhoto + 1) % thumbnails.length);
    }
  }, 5000);
});

window.addEventListener("resize", function () {
  document.querySelectorAll(".location-panel:not([hidden])").forEach(function (panel) {
    updateLocationSliderHeight(panel);
  });
});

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
