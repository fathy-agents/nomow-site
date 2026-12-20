// يعتمد على js/config.js (متغير WHATSAPP_NUMBER وWHATSAPP_MESSAGE)، ورسالة كل صفحة من data-wa-msg على <body>.
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var digits = (typeof WHATSAPP_NUMBER === "string" ? WHATSAPP_NUMBER : "").replace(/\D/g, "");
  var ready = digits.length >= 10;
  var pageMessage = document.body && document.body.getAttribute("data-wa-msg");
  var message = pageMessage || WHATSAPP_MESSAGE;
  var url = ready
    ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(message)
    : null;

  // كل زرار واتساب فيه data-wa. لو الرقم متوفر يروح لواتساب، لو لأ يفضل على الرابط اللي في HTML (داخل الصفحة).
  var buttons = document.querySelectorAll("[data-wa]");
  for (var i = 0; i < buttons.length; i++) {
    if (ready) {
      buttons[i].href = url;
      buttons[i].target = "_blank";
      buttons[i].rel = "noopener";
    }
  }

  var numberText = document.querySelectorAll("[data-wa-number]");
  for (var j = 0; j < numberText.length; j++) {
    numberText[j].textContent = typeof WHATSAPP_NUMBER === "string" ? WHATSAPP_NUMBER : "XXXXXXXXXXX";
  }
})();
