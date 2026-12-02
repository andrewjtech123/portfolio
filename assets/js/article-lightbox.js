(function () {
  var images = document.querySelectorAll(".article-visual img");
  if (!images.length) {
    return;
  }

  var dialog = document.createElement("dialog");
  dialog.className = "article-lightbox";
  dialog.setAttribute("aria-label", "Image preview");

  var closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "article-lightbox__close";
  closeButton.setAttribute("aria-label", "Close image preview");
  closeButton.textContent = "Close";

  var preview = document.createElement("img");
  preview.className = "article-lightbox__image";

  var caption = document.createElement("p");
  caption.className = "article-lightbox__caption";

  dialog.appendChild(closeButton);
  dialog.appendChild(preview);
  dialog.appendChild(caption);
  document.body.appendChild(dialog);

  var activeImage = null;
  var pageScrollPosition = null;

  function showImage(image) {
    if (typeof dialog.showModal !== "function") {
      window.open(image.currentSrc || image.src, "_blank", "noopener");
      return;
    }

    activeImage = image;
    pageScrollPosition = {
      x: window.scrollX,
      y: window.scrollY
    };
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt;

    var figure = image.closest("figure");
    var figureCaption = figure && figure.querySelector("figcaption");
    caption.textContent = figureCaption ? figureCaption.textContent.trim() : image.alt;

    image.focus({ preventScroll: true });
    dialog.showModal();
  }

  images.forEach(function (image) {
    image.classList.add("article-visual__zoom");
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-haspopup", "dialog");
    image.setAttribute("aria-label", "View larger image: " + image.alt);

    image.addEventListener("click", function () {
      showImage(image);
    });

    image.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showImage(image);
      }
    });
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", function () {
    if (activeImage) {
      var image = activeImage;
      var scrollPosition = pageScrollPosition;
      activeImage = null;
      pageScrollPosition = null;

      window.requestAnimationFrame(function () {
        image.focus({ preventScroll: true });
        window.scrollTo(scrollPosition.x, scrollPosition.y);
      });
    }
  });
})();
