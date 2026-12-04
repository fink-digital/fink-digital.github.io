(function () {
  var query = window.matchMedia("(max-width: 720px)");
  var cases = document.querySelectorAll("#projects .case");
  if (!cases.length || !query) return;

  cases.forEach(function (article, index) {
    var detail = article.querySelector(".detail");
    var intro = article.querySelector(".case-intro");
    if (!detail || !intro) return;

    var placeholder = document.createComment("");
    detail.parentNode.insertBefore(placeholder, detail);

    var more = document.createElement("div");
    more.className = "case-more";
    more.id = "case-more-" + String(index + 1).padStart(3, "0");
    var inner = document.createElement("div");
    inner.className = "case-more-inner";
    more.appendChild(inner);
    inner.appendChild(detail);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "case-toggle";
    button.setAttribute("aria-controls", more.id);
    var anchor = article.querySelector(".shot-caption")
      || article.querySelector(".figures")
      || article.querySelector(".awards")
      || intro;

    function place(narrow) {
      if (narrow) {
        anchor.parentNode.insertBefore(button, anchor.nextSibling);
        button.parentNode.insertBefore(more, button.nextSibling);
      } else {
        placeholder.parentNode.insertBefore(more, placeholder);
      }
    }

    var touched = false;

    function setOpen(open) {
      var narrow = query.matches;
      var expanded = open || !narrow;
      article.classList.toggle("is-collapsible", narrow);
      article.classList.toggle("is-open", expanded);
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      button.textContent = expanded ? "Show less \u2212" : "Read more +";
      more.inert = narrow && !expanded;
    }

    button.addEventListener("click", function () {
      touched = true;
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    function apply() {
      place(query.matches);
      if (query.matches) {
        setOpen(touched && button.getAttribute("aria-expanded") === "true");
      } else {
        touched = false;
        setOpen(true);
      }
    }

    apply();
    if (query.addEventListener) query.addEventListener("change", apply);
    else query.addListener(apply);
  });
})();
