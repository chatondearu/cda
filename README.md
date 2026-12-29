# chatondearu workspace

Monorepo pnpm pour les modules `@chatondearu/*` (app Nuxt + futurs packages).

## Prérequis

- **Mise** (recommandé): versions de Node et pnpm fixées dans `mise.toml`
- En secours: **Nix** (`nix develop`), à lancer manuellement

## Setup (Mise)

1. Approuver la configuration du projet:

```bash
mise trust
```

2. Installer les outils:

```bash
mise install
```

3. Activer Mise dans le shell (à ajouter à la configuration du shell; exemple pour zsh, adapter pour bash ou fish). Cette activation charge aussi `.env` et `.env.local`:

```bash
eval "$(mise activate zsh)"
```

4. Installer les dépendances du workspace:

```bash
mise exec -- pnpm install
```

Si Mise ne fonctionne pas, préfixer les commandes par `nix develop -c` (ex. `nix develop -c pnpm install`).

## Dev (app principale)

```bash
mise exec -- pnpm dev
```

Le serveur tourne sur `http://localhost:3000` (`modules/app`).

## Commandes utiles (workspace)

```bash
mise exec -- pnpm build
mise exec -- pnpm --filter @chatondearu/app preview
```

## Déploiement

- Build via **Dockerfile** multi-stage (remplace nixpacks), migrations DB appliquées au démarrage.
- Guide complet: [`doc/deployment-coolify.md`](doc/deployment-coolify.md).

```bash
docker build -t cda-app:local .
docker run --rm -p 3000:3000 cda-app:local   # http://localhost:3000
```

## Notes

- **Nix env**: le devshell est défini dans `flake.nix` et verrouillé par `flake.lock`.
- **Monorepo**: les packages sont déclarés dans `pnpm-workspace.yaml` via `modules/`*.
- **Version pinning**: Node `24.x` et pnpm `10.33.x` sont alignés entre Nix et `package.json`.
- **pnpm**: si tu vois un warning “Ignored build scripts”, tu peux autoriser les builds nécessaires via:

```bash
mise exec -- pnpm approve-builds
```

