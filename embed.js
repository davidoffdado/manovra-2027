// Stesso metodo del pezzo sulla natura: lo script crea l'iframe nel browser, così WordPress non lo taglia.
// <div id="manovra-flat-tax" style="min-height:520px"><script defer src="https://davidoffdado.github.io/manovra-2027/embed.js" data-target="#manovra-flat-tax" charset="utf-8"></script></div>
(function () {
  var s = document.currentScript; if (!s) return;
  var box = document.querySelector(s.getAttribute('data-target') || '#manovra-flat-tax') || s.parentNode; if (box.querySelector('iframe')) return;
  var f = document.createElement('iframe');
  f.src = s.src.replace(/embed\.js.*$/, '') + '?embed=1';
  f.title = 'Flat tax a 100mila euro, prima e dopo la manovra';
  f.setAttribute('scrolling', 'no'); f.setAttribute('allowtransparency', 'true');
  f.style.cssText = 'display:block;border:0;width:100%;height:' + (parseInt(box.style.minHeight, 10) || 520) + 'px;background:transparent';
  box.appendChild(f);
  window.addEventListener('message', function (e) {
    if (e.source === f.contentWindow && e.data && e.data.manovraAltezza) { f.style.height = e.data.manovraAltezza + 'px'; box.style.minHeight = '0'; }
  });
})();
