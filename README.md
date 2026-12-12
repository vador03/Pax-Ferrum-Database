# Pax Ferrum Database

Ce dossier est le **modèle local du dépôt indépendant** [vador03/Pax-Ferrum-Database](https://github.com/vador03/Pax-Ferrum-Database). Le dépôt distant était vide lors de la mise en place. Aucun véhicule de démonstration n'est publié ici.

## Format à utiliser

Un fichier JSON UTF-8 par entrée : `vehicles/<id>.json`, `nations/<id>.json`, `manufacturers/<id>.json`. L'`id` ne change jamais, utilise des minuscules, chiffres, `_` ou `-`. Les listes de chemins sont dans `manifest.json`. Pour ajouter un fichier, ajoute son chemin à la liste correspondante et augmente `version`. Les médias sont placés dans `assets/` et listés dans `manifest.assets`.

Commence par les nations et constructeurs, puis les véhicules qui les référencent. Exemple minimal de nation :

```json
{"id":"fib","name":"Nom officiel de la nation","short_name":"FIB","flag":"assets/flags/fib.png","color":"#758b78","description":null}
```

Constructeur :

```json
{"id":"nova","name":"NOVA","nation_id":"fib","description":null,"logo":null}
```

Véhicule :

```json
{
  "id":"conqueror_2",
  "name":"Conqueror 2",
  "era":"earlywar",
  "category":null,
  "manufacturer_id":null,
  "base_cost":15430,
  "production_status":null,
  "access":[],
  "rpg_stats":{"hp":52,"armor":33,"mobility":39,"damage":5,"penetration":47,"accuracy":354,"vision":214,"concealment":45,"evasion":17},
  "technical":{"weight_tons":10.94,"dimensions":{"length_m":4.32,"width_m":2.51,"height_m":1.89},"armament":{"name":"75x328mm Cannon","caliber_mm":75,"muzzle_velocity_ms":580,"kinetic_energy_mj":1.2,"penetration_mm":91},"powertrain":{"horsepower":364,"power_to_weight":33.3,"max_speed_kmh":57},"crew":5,"fuel_capacity_l":126,"ground_pressure_kg_cm2":2.66,"armor_mass_tons":6.02},
  "image":null,
  "gif":null,
  "description":null
}
```

Cet exemple reprend **uniquement** les données du brief. Sa nation, son constructeur, sa catégorie et son statut ne sont pas connus : laisse-les à `null` ou `[]`. Pour accorder l'accès après vérification du lore, ajoute une relation explicite, par exemple `{"nation_id":"fib","type":"domestic","cost_multiplier":1,"availability_multiplier":1}`. Ne crée pas la relation sur une simple supposition.

Époques acceptées : `ww1`, `interwar`, `earlywar`, `midwar`, `latewar`, `postwar`. Statuts acceptés pour l'équilibrage initial : `prototype`, `preseries`, `limited`, `standard`, `mass`, `reserve`. Les champs inconnus restent `null`. Les statistiques du bot restent telles quelles, sans conversion en pourcentages. Place les données techniques originales dans `technical`; le jeu calcule ses valeurs de combat séparément.

`manifest.json` ressemble à ceci :

```json
{"version":"1.0.0","schemaVersion":"1.0.0","vehicles":["vehicles/conqueror_2.json"],"nations":["nations/fib.json"],"manufacturers":["manufacturers/nova.json"],"eras":["eras/eras.json"],"balance":["balance/default.json"],"assets":["assets/flags/fib.png"]}
```

## Publier le dépôt existant

Copie le contenu de ce dossier dans le dépôt GitHub vide, sans copier `data/fixtures` du jeu. Depuis un clone du dépôt de données : `git add .`, `git commit -m "Initial catalogue structure"`, `git push origin main`. La validation tourne dans GitHub Actions. Le jeu prend `CATALOG_GITHUB_REPO=vador03/Pax-Ferrum-Database` dans son `.env`. Pour un dépôt privé, ajoute `GITHUB_TOKEN` **côté serveur uniquement** avec un accès en lecture au dépôt. L'application conserve une version SQLite locale et continue avec celle-ci si GitHub est indisponible.

## Validation locale

Depuis la racine du jeu : `node Pax-Ferrum-Database/scripts/validate.mjs`. Le workflow GitHub Actions exécute la même validation dans le dépôt de données.
