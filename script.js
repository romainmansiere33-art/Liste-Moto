const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const PLACEHOLDER = "images/placeholder.svg";
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

let cat = "Toutes";

const tabs = ["Toutes", ...Object.keys(CATEGORIES)];
$("tabs").innerHTML = tabs.map(t =>
  `<button class="tab" type="button" data-t="${esc(t)}" aria-pressed="${t === cat}">${esc(t)}</button>`).join("");

const brands = [...new Set(MOTOS.map(m => m.marque))].sort((a, b) => a.localeCompare(b, "fr"));
$("brand").innerHTML = `<option value="">Toutes les marques</option>` +
  brands.map(b => `<option>${esc(b)}</option>`).join("");

function sorter(mode) {
  if (mode === "asc") return (a, b) => (a.prix ?? Infinity) - (b.prix ?? Infinity);
  if (mode === "desc") return (a, b) => (b.prix ?? -1) - (a.prix ?? -1);
  return (a, b) => (a.marque + a.modele).localeCompare(b.marque + b.modele, "fr");
}

function card(m) {
  const photo = m.photo || `images/${slug(m.marque)}-${slug(m.modele)}.jpg`;
  const prix = m.prix ? `<small>Prix neuf${m.approx ? " env." : ""}</small>${euro.format(m.prix)}` : `<small>Prix neuf</small>à confirmer`;
  return `<article class="card">
    <img src="${esc(photo)}" alt="${esc(m.marque + " " + m.modele)}" loading="lazy" data-photo>
    <div class="body">
      <p class="brand">${esc(m.marque)}</p>
      <h3 class="name">${esc(m.modele)}</h3>
      <div class="row"><span class="cc">${m.cc ? m.cc + " cm³" : ""}</span><span class="price">${prix}</span></div>
      ${m.note ? `<p class="note">${esc(m.note)}</p>` : ""}
    </div></article>`;
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const b = $("brand").value;
  const rows = MOTOS.filter(m =>
    (cat === "Toutes" || m.categorie === cat) &&
    (!b || m.marque === b) &&
    (!q || (m.marque + " " + m.modele).toLowerCase().includes(q)));

  $("count").textContent = rows.length + (rows.length > 1 ? " modèles" : " modèle");
  if (!rows.length) {
    $("list").innerHTML = `<p class="empty">Aucun modèle ne correspond. Change de catégorie ou efface la recherche.</p>`;
    return;
  }
  const cmp = sorter($("sort").value);
  $("list").innerHTML = Object.keys(CATEGORIES).map(c => {
    const items = rows.filter(m => m.categorie === c).sort(cmp);
    if (!items.length) return "";
    return `<section class="group" data-cat="${esc(c)}"><h2>${esc(c)}</h2>
      <p class="desc">${esc(CATEGORIES[c])}</p>
      <div class="grid">${items.map(card).join("")}</div></section>`;
  }).join("");
}

// Photo manquante ou introuvable : on affiche l'image par défaut
$("list").addEventListener("error", e => {
  const img = e.target;
  if (img.tagName === "IMG" && !img.src.endsWith(PLACEHOLDER)) img.src = PLACEHOLDER;
}, true);

$("tabs").addEventListener("click", e => {
  const t = e.target.closest(".tab"); if (!t) return;
  cat = t.dataset.t;
  document.querySelectorAll(".tab").forEach(x => x.setAttribute("aria-pressed", x === t));
  render();
});
$("q").addEventListener("input", render);
$("brand").addEventListener("change", render);
$("sort").addEventListener("change", render);
render();
