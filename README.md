# Cockpit Running, version autonome

Ton cockpit de course à pied, sans Claude et sans abonnement : tes courses, tes plans d'entraînement, tes sorties Strava, un prédicteur de chrono, un calculateur d'allure, un générateur de plan et un guide. Tout tourne dans le navigateur, même hors connexion, et c'est gratuit.

Ce dossier contient deux choses :

| Dossier | Ce que c'est | Où ça vit |
|---|---|---|
| `app/` | L'appli elle même (pages, logique, tes données de départ) | GitHub Pages, gratuit |
| `worker/` | Ton petit serveur perso : synchro téléphone et ordi, et lien avec Strava | Cloudflare Workers, gratuit |

L'appli marche **sans le serveur** (tout reste alors sur un seul appareil). Le serveur ajoute la synchro et Strava.

Compte environ 30 minutes la première fois. Tu n'as besoin de rien installer sur ton ordi si tu suis la voie « tableau de bord ».

---

## Étape 1 : mettre l'appli en ligne (GitHub Pages)

1. Sur GitHub, crée un nouveau dépôt **public** nommé `cockpit-running`.
2. Clique sur **Add file**, puis **Upload files**, et glisse **tout le contenu du dossier `app/`** (pas le dossier lui même : les fichiers `index.html`, `app.js`, etc. doivent être à la racine du dépôt). Valide avec **Commit changes**.
3. Va dans **Settings**, puis **Pages**. Dans **Source**, choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Après une minute, ton appli est en ligne à l'adresse `https://TON-PSEUDO.github.io/cockpit-running/`. Note la : c'est ton **APP_URL**.

À ce stade, l'appli fonctionne déjà, avec tes 24 courses et ton plan EcoTrail préchargés.

---

## Étape 2 : créer ton serveur perso (Cloudflare)

1. Crée un compte gratuit sur [dash.cloudflare.com](https://dash.cloudflare.com).
2. **Stockage** : menu **Storage & Databases**, puis **KV**, puis **Create**. Nomme le `cockpit-running`.
3. **Le serveur** : menu **Workers & Pages**, puis **Create**, puis **Create Worker**. Nomme le `cockpit-running`, puis **Deploy**.
4. Clique sur **Edit code**, efface tout, colle le contenu de `worker/worker.js`, puis **Deploy**.
5. Note l'adresse du worker, du type `https://cockpit-running.TON-COMPTE.workers.dev`. C'est ton **adresse du serveur**.
6. Dans le worker, onglet **Settings** :
   * **Bindings**, puis **Add**, puis **KV namespace** : nom de variable `STORE`, et choisis le stockage `cockpit-running`.
   * **Variables and Secrets**, puis **Add** :
     * `APP_URL` (type Text) : l'adresse de l'étape 1, avec le `/` final.
     * `APP_TOKEN` (type Secret) : un long mot de passe que tu inventes, par exemple 30 caractères au hasard. C'est ton **code d'accès**, garde le dans ton gestionnaire de mots de passe.
   * Clique sur **Deploy** pour appliquer.

Variante pour les habitués du terminal : le fichier `worker/wrangler.toml` est prêt. `npx wrangler kv namespace create STORE`, colle l'id dans le fichier, puis `npx wrangler secret put APP_TOKEN` (et les deux secrets Strava de l'étape 3), puis `npx wrangler deploy`.

---

## Étape 3 : brancher Strava

1. Va sur [strava.com/settings/api](https://www.strava.com/settings/api) et crée une application :
   * **Application Name** : Cockpit Running
   * **Category** : Training
   * **Website** : ton APP_URL
   * **Authorization Callback Domain** : seulement le domaine du worker, sans `https://`, par exemple `cockpit-running.ton-compte.workers.dev`
2. Strava t'affiche un **Client ID** et un **Client Secret**.
3. Retourne dans les réglages du worker sur Cloudflare et ajoute deux secrets :
   * `STRAVA_CLIENT_ID` : le Client ID
   * `STRAVA_CLIENT_SECRET` : le Client Secret
4. **Deploy**.

Le Client Secret ne doit jamais être mis dans l'appli : il reste uniquement sur le serveur.

---

## Étape 4 : relier l'appli au serveur

1. Ouvre ton appli, onglet **Réglages**.
2. Renseigne l'**adresse du serveur** (étape 2) et ton **code d'accès** (`APP_TOKEN`), puis **Enregistrer et tester**.
3. Clique sur **Connecter Strava**, accepte sur la page Strava : tu reviens dans l'appli.
4. Clique sur **Mettre à jour mes sorties**. Tes 12 derniers mois de sorties arrivent.

Recommence l'étape 4 sur chaque appareil (téléphone et ordi) avec la même adresse et le même code : ils partagent alors les mêmes données.

---

## Étape 5 : l'installer sur ton téléphone

* **iPhone** : ouvre l'adresse dans Safari, bouton **Partager**, puis **Sur l'écran d'accueil**.
* **Android** : ouvre l'adresse dans Chrome, menu **⋮**, puis **Installer l'application**.

L'appli s'ouvre alors comme une vraie appli, et fonctionne hors connexion. Les changements faits sans réseau se synchronisent au retour de la connexion.

---

## Ce que fait l'appli

* **Courses** : compte à rebours, calendrier par mois, filtres (à venir, inscrit, à s'inscrire, idées, passées, abandonnées), fiche modifiable pour chaque course.
* **Plan** : la semaine en cours avec les kilomètres réellement courus, les 15 semaines du plan EcoTrail, chaque semaine dépliable et modifiable. Plusieurs plans possibles.
* **Strava** : kilomètres par semaine comparés au plan, dernières sorties, kilométrage des chaussures.
* **Outils** : prédicteur de chrono (formule de Riegel, avec corrections), calculateur d'allure avec temps de passage, générateur de plan (trail, marathon ou semi).
* **Guide** : séances types, règles du plan, renfo genou, nutrition, santé et récupération, trail et ultra, chaussures et tailles.
* **Réglages** : serveur, Strava, export et import d'une sauvegarde.

## Modifier le contenu

* **Le guide et les modèles de séances** sont dans `app/knowledge.js`, en français clair. Tu peux les modifier directement sur GitHub (icône crayon).
* Après une modification de fichier, ouvre `app/sw.js` et change `cr-v1` en `cr-v2` (puis `cr-v3`…) pour forcer les téléphones à prendre la nouvelle version.

## Coûts et limites

* GitHub Pages et Cloudflare Workers : **0 €** pour cet usage (Cloudflare offre 100 000 requêtes par jour, tu en feras quelques dizaines).
* Strava limite l'API à 100 appels par 15 minutes : largement suffisant.
* La synchro est simple : si deux appareils modifient en même temps, c'est la version arrivée la première sur le serveur qui gagne, et l'autre appareil est prévenu.
* Pense à **exporter une sauvegarde** de temps en temps (Réglages).


## Mise à jour automatique de Strava

Le serveur garde tout ton historique Strava (activités, meilleurs efforts, chaussures) dans son espace KV. Il se met à jour tout seul quand tu ouvres l'appli. Pour qu'il le fasse aussi appli fermée : Cloudflare, ton Worker, Settings, Triggers, Cron Triggers, ajoute `17 * * * *` (toutes les heures). Il reste sous les limites de Strava (100 appels par quart d'heure, 1 000 par jour) : le premier remplissage des records peut prendre quelques heures.
