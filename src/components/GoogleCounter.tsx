import Script from "next/script";

// Тег Google аккаунта DosLED (Google Реклама + Analytics)
const TAG_ID = "G-7DJDGYFLN5";

// Считает три действия: нажатие WhatsApp, нажатие телефона, успешную отправку формы.
// Имя, email и текст заявки в Google не передаются.
const counter = `
(function () {
  if (window.__dosledCounter) return;
  window.__dosledCounter = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "${TAG_ID}");

  function send(name) {
    window.gtag("event", name, { page_path: location.pathname, transport_type: "beacon" });
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (/wa\\.me\\/|api\\.whatsapp\\.com|^whatsapp:/i.test(href)) send("whatsapp_click");
    else if (/^tel:/i.test(href)) send("phone_click");
  }, true);

  var realFetch = window.fetch;
  window.fetch = function (input) {
    var url = typeof input === "string" ? input : (input && (input.url || input.href)) || "";
    var result = realFetch.apply(this, arguments);
    if (/^https:\\/\\/formspree\\.io\\/f\\//i.test(url)) {
      result.then(function (r) { if (r.ok) send("lead_form_sent"); }, function () {});
    }
    return result;
  };
})();
`;

export default function GoogleCounter() {
  return (
    <>
      <Script id="dosled-counter" strategy="afterInteractive">{counter}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`} strategy="afterInteractive" />
    </>
  );
}
