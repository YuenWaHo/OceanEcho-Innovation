(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  function safeFile(name) {
    if (typeof name !== "string") return "";
    if (!name || /[\\/:]/.test(name) || name.indexOf("..") !== -1) return "";
    return name;
  }

  function renderPhotos(mount) {
    var source = window.photoGallery || [];
    var group = mount.getAttribute("data-gallery-group");
    var base = mount.getAttribute("data-base") || "";
    var items = source.filter(function (item) {
      if (group) return item && item.group === group;
      return true;
    });
    var note = mount.querySelector(".empty-note");

    if (!items.length) {
      if (note) note.hidden = false;
      return;
    }

    if (note) note.hidden = true;

    var gallery = document.createElement("div");
    gallery.className = "gallery";

    var added = 0;
    items.forEach(function (item) {
      var file = safeFile(item.file);
      if (!file) return;

      var figure = document.createElement("figure");
      if (/\.gif$/i.test(file)) figure.classList.add("is-gif");
      var image = document.createElement("img");
      var captionText = item.caption || file;
      image.alt = captionText;
      image.src = base + file;
      image.addEventListener("error", function () {
        figure.remove();
      });

      if (item.link) {
        var link = document.createElement("a");
        link.href = item.link;
        link.appendChild(image);
        figure.appendChild(link);
      } else {
        figure.appendChild(image);
      }

      var caption = document.createElement("figcaption");
      caption.textContent = captionText;
      figure.appendChild(caption);
      gallery.appendChild(figure);
      added += 1;
    });

    if (added) mount.appendChild(gallery);
  }

  document.querySelectorAll("[data-gallery], [data-gallery-group]").forEach(renderPhotos);

  var models = document.querySelector("[data-models]");
  if (!models) return;

  var modelItems = window.modelGallery || [];
  var modelNote = models.querySelector(".empty-note");
  if (!modelItems.length) {
    if (modelNote) modelNote.hidden = false;
    return;
  }

  if (modelNote) modelNote.hidden = true;

  var list = document.createElement("div");
  list.className = "models";
  var base = models.getAttribute("data-base") || "";

  modelItems.forEach(function (item) {
    var file = safeFile(item.file);
    if (!file) return;

    var article = document.createElement("article");
    var title = document.createElement("h3");
    title.textContent = item.caption || file;
    var viewer = document.createElement("model-viewer");
    viewer.setAttribute("src", base + file);
    viewer.setAttribute("alt", item.caption || file);
    viewer.setAttribute("camera-controls", "");
    viewer.setAttribute("touch-action", "pan-y");
    viewer.setAttribute("shadow-intensity", "0.8");
    viewer.setAttribute("exposure", "0.95");
    article.appendChild(title);
    article.appendChild(viewer);
    list.appendChild(article);
  });

  models.appendChild(list);
})();
