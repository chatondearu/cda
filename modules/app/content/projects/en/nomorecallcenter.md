---
slug: nomorecallcenter
locale: en
order: 2
ref: PRJ-02
title: nomorecallcenter
visibility: public
tagline: "A free and open source call blocker for Android. The block list is shared between the members of an instance that you host."
status: beta
stack: [Kotlin, Compose, Nuxt, Nitro, Postgres, Drizzle]
license: AGPL-3.0
links:
  site: https://nmcc.neomatix.ltd
  repo: https://github.com/chatondearu/nomorecallcenter
---

### The problem

You want unwanted numbers to stop ringing your phone, without handing that filtering to a central service.

### What it does

- Blocked numbers are rejected silently, without Google services.
- The common list is seeded with data from ARCEP, the French telecom regulator, and an administrator validates submissions.
- No central service: the app only talks to the server you choose.

### How it is built

An Android app in Kotlin (Compose) and a Nuxt and Nitro server, with a Postgres database managed through Drizzle.

### Where it stands

The project is in beta, under the AGPL-3.0 licence. It is coming soon to Google Play.
