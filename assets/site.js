// nfchat-site — menu móvel, ano do rodapé e entrada suave ao rolar.
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Monte seu plano: núcleo por faixa de contratos + módulos opcionais.
  var builder = document.getElementById('builder');
  if (builder) {
    var BUNDLE = 69.9; // preço do pacote quando todos os módulos pagos são escolhidos
    var brl = function (n) { return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var render = function () {
      var tier = builder.querySelector('input[name="tier"]:checked');
      var all = builder.querySelectorAll('input[name="mod"]');
      var on = builder.querySelectorAll('input[name="mod"]:checked');
      var base = parseFloat(tier.dataset.price);
      var qty = parseInt(tier.value, 10);
      var html = '<li><span>Núcleo · até ' + qty.toLocaleString('pt-BR') + ' contratos</span><b>' + brl(base) + '</b></li>';
      var mods = 0, paidOn = 0;
      on.forEach(function (m) {
        var p = parseFloat(m.dataset.price);
        mods += p;
        if (p > 0) paidOn++;
        html += '<li><span>' + m.dataset.name + '</span><b>' + (p > 0 ? brl(p) : 'Sem custo') + '</b></li>';
      });
      var paid = 0;
      all.forEach(function (m) { if (parseFloat(m.dataset.price) > 0) paid++; });
      if (paid > 1 && paidOn === paid && mods > BUNDLE) {
        html += '<li class="off"><span>Pacote dos módulos pagos</span><b>− ' + brl(mods - BUNDLE) + '</b></li>';
        mods = BUNDLE;
      }
      var fixed = base + mods;
      builder.querySelectorAll('input[name="extra"]:checked').forEach(function (m) {
        var p = parseFloat(m.dataset.price);
        fixed += p;
        html += '<li><span>' + m.dataset.name + '</span><b>' + brl(p) + '</b></li>';
      });
      var usage = 0;
      builder.querySelectorAll('input[name="qty"]').forEach(function (q) {
        var n = Math.max(0, Math.floor(parseFloat(q.value) || 0));
        if (!n) return;
        var p = n * parseFloat(q.dataset.price);
        usage += p;
        html += '<li class="est"><span>' + q.dataset.name + ' · ' + n.toLocaleString('pt-BR') + ' envios</span><b>' + brl(p) + '</b></li>';
      });
      var total = fixed + usage;
      document.getElementById('b-lines').innerHTML = html;
      document.getElementById('b-total').textContent = brl(total);
      var over = document.getElementById('b-over');
      if (over) over.textContent = brl(parseFloat(tier.dataset.extra));
      document.getElementById('b-per').textContent = brl(fixed / qty) + ' por contrato na franquia cheia' + (usage ? ', sem contar os envios' : '');
    };
    builder.addEventListener('change', render);
    builder.addEventListener('input', render);
    render();
  }

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();
