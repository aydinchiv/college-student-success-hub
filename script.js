
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("customForm");
  if (!form) return;
  const preview = document.getElementById("preview");
  const reset = document.getElementById("resetBtn");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    document.body.style.backgroundColor = document.getElementById("bgColor").value;
    document.body.style.color = document.getElementById("textColor").value;
    document.body.style.fontSize = document.getElementById("fontSize").value;
    const message = document.getElementById("message").value.trim();
    preview.textContent = message || "Small steps add up to progress. You can do this!";
    preview.style.color = document.getElementById("textColor").value;
  });
  reset.addEventListener("click", function () {
    form.reset();
    document.body.style.backgroundColor = "";
    document.body.style.color = "";
    document.body.style.fontSize = "";
    preview.innerHTML = "<strong>Your message will appear here.</strong><p>Small steps add up to progress.</p>";
    preview.style.color = "";
  });
});
