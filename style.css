/* ===== Variáveis de cores e reset ===== */
:root {
  --rosa: #d6336c;
  --rosa-claro: #fde8ef;
  --dourado: #c9a227;
  --texto: #3a2b33;
  --fundo: #fffafc;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: "Segoe UI", Arial, sans-serif; color: var(--texto); background: var(--fundo); line-height: 1.6; }
a { text-decoration: none; color: inherit; }
ul { list-style: none; }

/* ===== Cabeçalho ===== */
.header {
  position: sticky; top: 0; z-index: 50;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 5%; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.08);
}
.logo { font-size: 1.4rem; font-weight: 700; color: var(--rosa); }
.logo span { color: var(--dourado); }
.menu { display: flex; gap: 22px; }
.menu a { font-weight: 500; padding: 4px 0; border-bottom: 2px solid transparent; transition: .2s; }
.menu a:hover { color: var(--rosa); border-color: var(--rosa); }
.menu-btn { display: none; background: none; border: none; font-size: 1.6rem; cursor: pointer; }

/* ===== Botões ===== */
.btn {
  display: inline-block; background: var(--rosa); color: #fff; border: 2px solid var(--rosa);
  padding: 12px 24px; border-radius: 30px; font-size: 1rem; cursor: pointer;
  transition: transform .2s, background .2s, box-shadow .2s;
}
.btn:hover { transform: translateY(-3px); background: #b82a5c; box-shadow: 0 6px 14px rgba(214,51,108,.35); }
.btn-outline { background: transparent; color: var(--rosa); }
.btn-outline:hover { background: var(--rosa-claro); color: var(--rosa); }
.btn-small { padding: 8px 16px; font-size: .9rem; }
.full { width: 100%; margin-top: 8px; }

/* ===== Banner principal ===== */
.hero {
  display: flex; align-items: center; justify-content: space-between; gap: 30px;
  padding: 80px 5%; background: linear-gradient(135deg, var(--rosa-claro), #fff6dc);
}
.hero-text { max-width: 560px; }
.hero h1 { font-size: 2.6rem; line-height: 1.2; margin-bottom: 16px; }
.hero p { margin-bottom: 24px; font-size: 1.1rem; }
.hero-art { font-size: 5rem; letter-spacing: 10px; }

/* ===== Seções ===== */
.section { padding: 70px 5%; }
.section.alt { background: var(--rosa-claro); }
.section h2 { text-align: center; font-size: 2rem; margin-bottom: 24px; color: var(--rosa); }
.center { text-align: center; margin-bottom: 20px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.cards3 { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }

/* ===== Filtros ===== */
.filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 30px; }
.filter { padding: 8px 20px; border-radius: 20px; border: 2px solid var(--rosa); background: #fff; color: var(--rosa); cursor: pointer; transition: .2s; }
.filter:hover, .filter.active { background: var(--rosa); color: #fff; }

/* ===== Produtos ===== */
.card { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,.08); transition: transform .25s; text-align: center; }
.card:hover { transform: translateY(-6px); }
.card .img { aspect-ratio: 1 / 1; overflow: hidden; background: linear-gradient(135deg, var(--rosa-claro), #fff3d1); }
.card .img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.card .body { padding: 16px; }
.card .tag { font-size: .8rem; color: var(--dourado); font-weight: 600; text-transform: uppercase; }
.card h3 { margin: 4px 0; font-size: 1.05rem; }
.card .preco { font-size: 1.2rem; font-weight: 700; color: var(--rosa); margin-bottom: 10px; }
.info { background: #fff; padding: 28px; border-radius: 16px; text-align: center; box-shadow: 0 4px 14px rgba(0,0,0,.06); }
.info span { font-size: 2.6rem; }

/* ===== Simulador e formulário ===== */
.sim, .form { max-width: 520px; margin: 0 auto 30px; display: flex; flex-direction: column; gap: 12px; }
label { display: flex; flex-direction: column; font-weight: 600; gap: 4px; }
input, select, textarea { padding: 12px; border: 2px solid #eed0da; border-radius: 10px; font: inherit; }
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--rosa); }
.erro { color: #c0102f; min-height: 1em; }
.vazio { text-align: center; grid-column: 1 / -1; }

/* ===== Carrinho lateral ===== */
.cart { position: fixed; top: 0; right: -420px; width: 100%; max-width: 400px; height: 100%; background: #fff; z-index: 100; display: flex; flex-direction: column; transition: right .3s; box-shadow: -4px 0 20px rgba(0,0,0,.2); }
.cart.open { right: 0; }
.cart-head { display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid #eee; }
.close { background: none; border: none; font-size: 1.4rem; cursor: pointer; }
.cart-items { flex: 1; overflow-y: auto; padding: 16px 20px; }
.item { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #f2e4ea; }
.item .foto { width: 50px; height: 50px; object-fit: cover; border-radius: 8px; flex-shrink: 0; }
.item .nome { flex: 1; font-size: .95rem; }
.qty { display: flex; align-items: center; gap: 6px; }
.qty button { width: 26px; height: 26px; border-radius: 50%; border: none; background: var(--rosa-claro); color: var(--rosa); font-weight: 700; cursor: pointer; transition: .2s; }
.qty button:hover { background: var(--rosa); color: #fff; }
.remove { background: none; border: none; cursor: pointer; font-size: 1.1rem; }
.cart-foot { padding: 16px 20px; border-top: 1px solid #eee; }
.coupon { display: flex; gap: 8px; margin-bottom: 10px; }
.coupon input { flex: 1; }
.total { font-size: 1.2rem; color: var(--rosa); }
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.4); opacity: 0; pointer-events: none; transition: .3s; z-index: 90; }
.overlay.show { opacity: 1; pointer-events: auto; }

/* ===== Aviso (toast) ===== */
.toast { position: fixed; bottom: 24px; left: 50%; transform: translate(-50%, 100px); background: var(--texto); color: #fff; padding: 12px 24px; border-radius: 30px; z-index: 200; opacity: 0; transition: .4s; max-width: 90%; text-align: center; }
.toast.show { transform: translate(-50%, 0); opacity: 1; }

/* ===== Rodapé ===== */
.footer { background: var(--texto); color: #fff; text-align: center; padding: 30px 5%; }
.footer p { margin: 4px 0; font-size: .95rem; }

/* ===== Responsivo (celulares) ===== */
@media (max-width: 800px) {
  .menu-btn { display: block; }
  .menu { display: none; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; background: #fff; padding: 16px 5%; gap: 12px; box-shadow: 0 6px 10px rgba(0,0,0,.1); }
  .menu.open { display: flex; }
  .hero { flex-direction: column; text-align: center; padding: 50px 5%; }
  .hero h1 { font-size: 2rem; }
  .hero-art { font-size: 3.5rem; }
  .btn-outline { margin-top: 10px; }
}
