// سكريبت مشترك للنسخ التجريبية: نموذج تجريبي (بدون إرسال) + تحميل المنيو من ملف JSON.
(function () {
  // النماذج: ما بتبعتش أي بيانات، بتعرض رسالة توضح إنها تجريبية.
  var forms = document.querySelectorAll("[data-demo-form]");
  for (var i = 0; i < forms.length; i++) {
    forms[i].addEventListener("submit", function (event) {
      event.preventDefault();
      var msg = this.querySelector("[data-form-msg]");
      if (msg) {
        msg.textContent = "هذه نسخة تجريبية بيانات وهمية، والطلب ما اتبعتش ولا اتسجّل.";
        msg.hidden = false;
      }
    });
  }

  // المنيو: يتقري من ملف JSON (الأسعار وهمية وقابلة للتعديل في الملف).
  var menuBox = document.querySelector("[data-menu-src]");
  if (menuBox && window.fetch) {
    var status = document.querySelector("[data-menu-status]");
    fetch(menuBox.getAttribute("data-menu-src"))
      .then(function (res) {
        if (!res.ok) throw new Error("menu");
        return res.json();
      })
      .then(function (data) {
        (data.categories || []).forEach(function (cat) {
          var title = document.createElement("h3");
          title.className = "menu-category";
          title.textContent = cat.name;
          menuBox.appendChild(title);

          var list = document.createElement("ul");
          list.className = "menu-list";
          (cat.items || []).forEach(function (item) {
            var li = document.createElement("li");
            li.className = "menu-item";

            var info = document.createElement("span");
            info.className = "menu-name";
            info.textContent = item.name;
            if (item.desc) {
              var desc = document.createElement("span");
              desc.className = "menu-desc";
              desc.textContent = item.desc;
              info.appendChild(desc);
            }

            var price = document.createElement("span");
            price.className = "menu-price";
            price.textContent = item.price + " جنيه";

            li.appendChild(info);
            li.appendChild(price);
            list.appendChild(li);
          });
          menuBox.appendChild(list);
        });
        if (status) status.textContent = "أسعار وهمية للتجربة فقط.";
      })
      .catch(function () {
        if (status) status.textContent = "المنيو مش متحمّل دلوقتي. حاول تاني بعد شوية.";
      });
  }
})();
