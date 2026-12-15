# FitProgress — Design System (MVP v1)

Direction artistique **Dark Mode + Vert Lime Néon**, conçue pour une lisibilité maximale sur smartphone (375px–430px) en salle de sport.

## 1. Palette de couleurs (Tokens CSS)

| Token | Valeur | Usage |
|---|---|---|
| `--bg-app` | `#0B0F17` | Fond principal de l'application |
| `--bg-card` | `#141A24` | Surface des cartes (KPI, prochaine séance, graphique) |
| `--bg-card-elevated` | `#1B2332` | Bouton central bottom bar, éléments surélevés |
| `--border-subtle` | `#242D3D` | Bordures fines des cartes et séparateurs |
| `--text-primary` | `#F8FAFC` | Titres, valeurs KPI, texte principal |
| `--text-secondary` | `#94A3B8` | Sous-titres, dates, labels secondaires |
| `--text-muted` | `#64748B` | Mentions tertiaires, axes de graphique |
| `--accent-lime` | `#A3E635` | CTA principal, état actif, icône PR, courbe de volume |
| `--accent-lime-hover` | `#BEF264` | État hover / focus du CTA |
| `--accent-lime-soft` | `rgba(163, 230, 53, 0.14)` | Fond des badges PR, progressions positives |
| `--accent-lime-glow` | `0 0 24px rgba(163, 230, 53, 0.28)` | Halo subtil sur le bouton CTA principal |
| `--danger` | `#F87171` | Erreurs, suppression, déconnexion |

## 2. Typographie

- **Police :** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `sans-serif`
- **Chiffres tabulaires :** `font-variant-numeric: tabular-nums` pour les poids, reps, chronos et KPIs.
- **Échelle :**
  - Logo / H1 : `22px` — `700`
  - Valeur KPI : `24px` — `700`
  - Titre de carte : `16px–18px` — `600`
  - Corps de texte : `13px–14px` — `400/500`
  - Labels / Micro-copy : `11px–12px` — `500/600` (majuscules espacées pour les sections)

## 3. Rayons & Espacements

- **Cartes principales :** `16px` (`--radius-lg`)
- **Bouton CTA principal :** `12px` (`--radius-md`)
- **Badges / Pills :** `9999px` (`--radius-full`) ou `8px` (`--radius-sm`)
- **Padding horizontal de page :** `16px`
- **Espacement vertical entre sections :** `14px–16px`

## 4. Navigation principale (Bottom Bar — 5 onglets)

Barre fixe en bas d'écran avec 5 entrées :
1. **Dashboard** — Vue d'ensemble, prochaine séance, KPIs, volume mensuel
2. **Planning** — Calendrier hebdomadaire, routines types, catalogue d'exercices
3. **Saisie** *(bouton central mis en avant)* — Démarrer ou poursuivre la séance en cours
4. **Historique** — Séances passées, détail et courbes de progression / PR
5. **Profil** — Informations utilisateur, objectifs mensuels, unité `kg`/`lb`
