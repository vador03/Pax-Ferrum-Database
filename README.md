# Pax Ferrum Database

Ce dossier est le **modèle local du dépôt indépendant** [vador03/Pax-Ferrum-Database](https://github.com/vador03/Pax-Ferrum-Database). Il contient six véhicules officiels, les nations FIB et FRCA, et les constructeurs SPRI et SAB. Aucun véhicule de démonstration n'est publié ici. Les cinq fiches ajoutées après SPR-BT sont proposées sur la branche `codex/fib-frca-vehicles` en attendant leur intégration à `main`.

## Format à utiliser

Un fichier JSON UTF-8 par entrée : `vehicles/<id>.json`, `nations/<id>.json`, `manufacturers/<id>.json`. L'`id` ne change jamais, utilise des minuscules, chiffres, `_` ou `-`. Les listes de chemins sont dans `manifest.json`. Pour ajouter un fichier, ajoute son chemin à la liste correspondante et augmente `version`. Les médias sont placés dans `assets/` et listés dans `manifest.assets`.

Commence par les nations et constructeurs, puis les véhicules qui les référencent. Exemple minimal de nation :

```json
{"id":"fib","name":"Federación Industrial Peninsular","short_name":"FIB","flag":"assets/flags/FIB.png","color":"#7B3FB5","description":null}
```

Constructeur :

```json
{"id":"spri","name":"SPRI","nation_id":"fib","description":null,"logo":null}
```

Véhicule :

```json
{
  "id":"conqueror_2",
  "name":"Conqueror 2",
  "era":"earlywar",
  "category":null,
  "manufacturer_id":"spri",
  "base_cost":15430,
  "production_status":null,
  "access":[{"nation_id":"fib","type":"unspecified"}],
  "rpg_stats":{"hp":52,"armor":33,"mobility":39,"damage":5,"penetration":47,"accuracy":354,"vision":214,"concealment":45,"evasion":17},
  "technical":{"weight_tons":10.94,"dimensions":{"length_m":4.32,"width_m":2.51,"height_m":1.89},"armament":{"name":"75x328mm Cannon","caliber_mm":75,"muzzle_velocity_ms":580,"kinetic_energy_mj":1.2,"penetration_mm":91},"powertrain":{"horsepower":364,"power_to_weight":33.3,"max_speed_kmh":57},"crew":5,"fuel_capacity_l":126,"ground_pressure_kg_cm2":2.66,"armor_mass_tons":6.02},
  "image":null,
  "gif":null,
  "description":null
}
```

Cet exemple reprend les statistiques du bot et le rattachement FIB/SPRI fourni ensuite par l’utilisateur. La catégorie et le statut de production restent inconnus : garde-les à `null`. Si le type de relation nationale n’est pas précisé, utilise `unspecified` sans inventer un statut de production locale.

Époques acceptées : `ww1`, `interwar`, `earlywar`, `midwar`, `latewar`, `postwar`. Statuts acceptés pour l'équilibrage initial : `prototype`, `preseries`, `limited`, `standard`, `mass`, `reserve`. Les champs inconnus restent `null`. Les statistiques du bot restent telles quelles, sans conversion en pourcentages. Place les données techniques originales dans `technical`; le jeu calcule ses valeurs de combat séparément.

`manifest.json` ressemble à ceci :

```json
{"version":"1.0.0","schemaVersion":"1.0.0","vehicles":["vehicles/conqueror_2.json"],"nations":["nations/fib.json"],"manufacturers":["manufacturers/nova.json"],"eras":["eras/eras.json"],"balance":["balance/default.json"],"assets":["assets/flags/fib.png"]}
```

## Ajouter des fiches au dépôt existant

Ajoute les fichiers JSON et médias vérifiés dans un clone du dépôt de données, puis référence-les dans `manifest.json`. Ne copie jamais `data/fixtures` ni les fiches `demo_*` du jeu. La validation tourne dans GitHub Actions. Le jeu prend `CATALOG_GITHUB_REPO=vador03/Pax-Ferrum-Database` dans son `.env`. Pour un dépôt privé, ajoute `GITHUB_TOKEN` **côté serveur uniquement** avec un accès en lecture au dépôt. L'application conserve une version SQLite locale et continue avec celle-ci si GitHub est indisponible.

## Validation locale

Depuis la racine du jeu : `node Pax-Ferrum-Database/scripts/validate.mjs`. Le workflow GitHub Actions exécute la même validation dans le dépôt de données.

## Propositions depuis le jeu

Après le premier commit du dépôt, l’administrateur peut valider une fiche communautaire dans le Database Editor puis créer une pull request en brouillon. Le serveur lit le manifeste et les références du dépôt GitHub, valide la fiche, ajoute son fichier JSON, les nouveaux médias qu’elle référence et augmente la version du manifeste sur une branche `codex/catalog-*`. L’éditeur permet d’importer des images PNG, WebP, JPEG ou GIF de 8 Mo maximum dans le catalogue local ; le chemin retourné peut être inscrit dans la fiche. La fusion se fait sur GitHub après revue. Cette fonction exige `GITHUB_TOKEN` côté serveur avec **Contents: Read and write** et **Pull requests: Read and write** pour ce seul dépôt. Le token n’est jamais envoyé au navigateur.
