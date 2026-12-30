---
slug: ai-dev-kit
locale: fr
order: 3
ref: PRJ-03
title: ai-dev-kit
visibility: public
tagline: "Ma configuration partagée pour agents de code : compétences, règles et un orchestrateur de sessions, installables sur n'importe quelle machine."
status: active
stack: [Shell, Nix, Rust]
links:
  repo: https://github.com/chatondearu/ai-dev-kit
related: [fluffmind]
---

### Le problème

Vous voulez les mêmes compétences et les mêmes règles pour vos agents de code, quels que soient l'outil et la machine.

### Ce que ça fait

- Un seul arbre de compétences (`SKILL.md`), relié à Cursor, Claude Code et opencode.
- Une mémoire de projet versionnée : décisions, exigences et plans.
- Un orchestrateur de sessions d'agents sur tmux.

### Comment c'est construit

Des scripts shell, Nix, et cdamux, l'orchestrateur de sessions écrit en Rust.

### Où ça en est

Le projet est actif. Ce site est maintenu avec lui.
