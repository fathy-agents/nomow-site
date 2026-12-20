// يعتمد على js/config.js (متغير WHATSAPP_NUMBER وWHATSAPP_MESSAGE).
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var digits = (typeof WHATSAPP_NUMBER === "string" ? WHATSAPP_NUMBER : "").replace(/\D/g, "");
  var ready = digits.length >= 10;
  var url = ready
    ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE)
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
