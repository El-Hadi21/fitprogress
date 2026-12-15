# FitProgress — Maquettes UI/UX (Mobile-First)

Package autonome de maquettes interactives HTML/CSS pour le MVP **FitProgress** (Milestone **E1.5 — Design & Maquettes UI/UX**).

## Prévisualisation rapide

Ouvrir directement `maquette/index.html` dans un navigateur (double-clic ou Live Server / VS Code) :
- Cadre smartphone **390 × 844** (iPhone 14/15) avec navigation cliquable entre tous les écrans.
- Possibilité de basculer entre la **vue interactive** et la **maquette de référence** (`assets/reference-dashboard.jpg`).

## Structure

```text
maquette/
├── README.md
├── design-system.md            # Tokens visuels, composants et règles UX
├── styles.css                  # Feuille de style partagée (variables CSS + composants)
├── index.html                  # Hub interactif de prévisualisation
├── assets/
│   └── reference-dashboard.jpg # Référence visuelle initiale
└── screens/
    ├── dashboard.html          # Issue #20 — Dashboard
    ├── saisie.html             # Issue #21 — Saisie de séance (Workout Logger)
    ├── planning.html           # Issue #22 — Planning & Catalogue d'exercices
    ├── historique.html         # Issue #23 — Historique & Statistiques
    ├── profil.html             # Issue #24 — Profil
    └── auth.html               # Issue #24 — Authentification (Connexion / Inscription)
```

## Issues associées (Milestone E1.5)

- **#19** — Initialiser le package `maquette/` et le design system
- **#20** — Maquette écran **Dashboard**
- **#21** — Maquette écran **Saisie de séance (Workout Logger)**
- **#22** — Maquette écran **Planning & Catalogue d'exercices**
- **#23** — Maquette écran **Historique & Statistiques**
- **#24** — Maquettes écrans **Authentification & Profil**
