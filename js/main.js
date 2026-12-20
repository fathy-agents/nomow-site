// إعدادات التواصل: ضع رقم واتساب الشركة بالصيغة الدولية بدون + أو مسافات (مثال: 2010xxxxxxxx).
// طالما الرقم فاضي، زرار واتساب بيتخفى وبتظهر رسالة "قريباً".
var WHATSAPP_NUMBER = "";
var WHATSAPP_MESSAGE = "أهلاً، عايز أعرف أكتر عن موقع لنشاطي.";

(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (digits.length >= 10) {
    var link = document.getElementById("wa-link");
    var soon = document.getElementById("contact-soon");
    link.href = "https://wa.me/" + digits + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
    link.target = "_blank";
    link.rel = "noopener";
    link.hidden = false;
    if (soon) soon.hidden = true;
  }
})();
