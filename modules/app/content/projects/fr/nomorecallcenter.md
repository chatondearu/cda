---
slug: nomorecallcenter
locale: fr
order: 2
ref: PRJ-02
title: nomorecallcenter
visibility: public
tagline: "Bloqueur d'appels libre pour Android. La liste noire est partagée entre les membres d'une instance que vous hébergez."
status: beta
stack: [Kotlin, Compose, Nuxt, Nitro, Postgres, Drizzle]
license: AGPL-3.0
links:
  site: https://nmcc.neomatix.ltd
  repo: https://github.com/chatondearu/nomorecallcenter
---

### Le problème

Vous voulez que les numéros indésirables ne fassent plus sonner votre téléphone, sans confier ce tri à un service central.

### Ce que ça fait

- Les numéros bloqués sont rejetés en silence, sans les services Google.
- La liste commune part des données de l'ARCEP, et un administrateur valide les signalements.
- Aucun service central : l'application ne parle qu'au serveur que vous choisissez.

### Comment c'est construit

Une application Android en Kotlin (Compose) et un serveur Nuxt et Nitro, avec une base Postgres gérée par Drizzle.

### Où ça en est

Le projet est en bêta, sous licence AGPL-3.0. Il arrive bientôt sur Google Play.
