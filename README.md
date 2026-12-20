# Catalogue de motos

Petit site statique qui liste des modèles de moto par catégorie (Roadster, Trail, Sportive, Rétro), avec la photo et le prix de vente neuf de chaque modèle. Aucune installation : il suffit d’ouvrir `index.html`.

## Structure

```
catalogue-motos/
├── index.html        page principale
├── style.css         mise en forme (thème clair et sombre automatique)
├── script.js         affichage, filtres, recherche, tri
├── data/
│   └── motos.js      la liste des motos (le fichier à modifier)
└── images/
    ├── placeholder.svg   image affichée quand une photo manque
    └── (tes photos)
```

## Photos

Chaque moto cherche sa photo dans `images/` avec un nom automatique (marque + modèle, en minuscules, séparés par des tirets). La liste exacte des noms est dans `images/NOMS-DES-FICHIERS.txt`, par exemple `yamaha-mt-07.jpg`. Tant qu’une photo manque, l’image par défaut s’affiche.

## Ajouter une moto

1. Ajoute ta photo dans `images/` sous le nom `marque-modele.jpg`, par exemple `images/yamaha-tracer-9.jpg` (format paysage 4:3 conseillé, 800 × 600 px, moins de 300 Ko).
2. Ajoute une ligne dans `data/motos.js` :

```js
{ marque: "Yamaha", modele: "Tracer 9", categorie: "Trail", cc: 890, prix: 12000 },
```

`categorie` doit être exactement `Roadster`, `Trail`, `Sportive` ou `Rétro`. `prix` est le prix neuf TTC en euros, sans symbole (`null` si inconnu). Options : `approx: true` pour un prix indicatif, `note: "..."` pour une précision, `photo: "images/autre-nom.jpg"` pour imposer un nom de fichier.

> La liste couvre Yamaha, Kawasaki, Honda, CFMoto, QJ Motor, Zontes, Benelli, KTM, BMW, Royal Enfield, Triumph, Suzuki, Aprilia et Husqvarna (plus de 125 cm³, accessibles au permis A2, moins de 8 000 € neuves). Les prix sont des tarifs conseillés relevés en 2026 : ils changent souvent, vérifie-les avant de publier.

## Photos

Utilise tes propres photos ou des visuels dont tu as le droit de te servir (presse constructeur, licence libre). Évite de copier des images au hasard sur Internet : elles sont presque toujours protégées.

## Mettre en ligne sur GitHub

```bash
cd catalogue-motos
git init
git add .
git commit -m "Première version du catalogue de motos"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/catalogue-motos.git
git push -u origin main
```

Pour publier le site gratuitement avec GitHub Pages : dans le dépôt, **Settings → Pages**, source **Deploy from a branch**, branche **main**, dossier **/ (root)**. Le site sera disponible à l’adresse `https://TON-COMPTE.github.io/catalogue-motos/`.
