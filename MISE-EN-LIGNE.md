# Mettre le site en ligne — guide pas à pas

Le site est hébergé gratuitement sur **GitHub Pages**. L'administration se fait avec **Pages CMS**, qui est gratuit et s'utilise depuis un navigateur.

Il n'y a ni serveur ni base de données, et donc rien à mettre à jour. Le site reste en ligne même si vous n'y touchez pas pendant des mois.

Comptez environ 30 minutes, une seule fois.

---

## 1. Créer un compte GitHub (gratuit)

1. Allez sur https://github.com et cliquez sur **Sign up**.
2. Choisissez un nom d'utilisateur court, par exemple `pfortunato`.
   Ce nom fera partie de l'adresse de votre site : **https://pfortunato.github.io**

## 2. Créer le dépôt du site

1. En haut à droite, cliquez sur **+**, puis sur **New repository**.
2. Dans **Repository name**, tapez exactement `votre-nom.github.io`, par exemple `pfortunato.github.io`.
3. Choisissez **Public**, puis cliquez sur **Create repository**.

## 3. Envoyer les fichiers

1. Dans le dépôt, cliquez sur le lien **uploading an existing file** (ou sur **Add file**, puis **Upload files**).
2. Ouvrez le dossier `site-p-fortunato` sur votre ordinateur, sélectionnez **tout son contenu** (pas le dossier lui-même) et faites-le glisser dans la page.
   Le contenu comprend : `index.html`, `style.css`, `app.js`, et les dossiers `data`, `images` et `assets`.
3. Cliquez sur **Commit changes**.
4. **Le fichier de configuration de l'administration** : sur Mac et sur Windows, un fichier dont le nom commence par un point est caché, et il ne part pas toujours avec les autres. Pour le créer à la main :
   - cliquez sur **Add file**, puis **Create new file** ;
   - comme nom de fichier, tapez `.pages.yml` (avec le point au début) ;
   - copiez-collez tout le contenu du fichier `pages.yml.txt` fourni dans le dossier ;
   - cliquez sur **Commit changes**.

## 4. Activer le site

1. Dans le dépôt, allez dans **Settings**, puis **Pages** (menu de gauche).
2. Sous **Build and deployment**, réglez **Source** sur *Deploy from a branch*, la branche sur `main` et le dossier sur `/ (root)`, puis cliquez sur **Save**.
3. Attendez 2 à 5 minutes, puis ouvrez **https://votre-nom.github.io**. Le site est en ligne.

## 5. Brancher l'administration

1. Allez sur https://app.pagescms.org et connectez-vous avec votre compte GitHub.
2. Autorisez Pages CMS à accéder au dépôt `votre-nom.github.io`.
3. Ouvrez le dépôt. Deux rubriques apparaissent :
   - **Œuvres** : la liste de vos toiles. Pour chacune, vous pouvez modifier le titre, l'année, la série, les dimensions, la photo, le statut (Disponible, Réservé, Vendu…), le prix, l'affichage du prix, un texte facultatif et la visibilité sur le site.
   - **Textes du site** : la biographie, les textes des séries, la citation, l'image d'accueil, l'e-mail, le téléphone, Instagram et le dossier PDF.
4. Après chaque modification, cliquez sur **Save**. Le site se met à jour en 1 à 2 minutes.

**À faire tout de suite** : dans *Textes du site*, remplacez l'adresse `contact@exemple.fr` par votre vraie adresse e-mail.

### Version anglaise
Le site s'affiche en français ou en anglais : le visiteur choisit avec le bouton **FR / EN** en haut à droite. Au premier passage, la langue suit celle de son navigateur.
Chaque texte a son double anglais dans l'administration, avec des champs nommés « … en anglais ». Si un champ anglais est vide, le texte français s'affiche à la place.
Les titres des œuvres restent en français, qui est leur langue d'origine. La traduction anglaise apparaît en gris en dessous si vous remplissez « Titre en anglais ».

### Ajouter une nouvelle toile
Dans **Œuvres**, ajoutez un élément à la liste, envoyez la photo, remplissez les champs, puis cliquez sur **Save**.
L'ordre de la liste est celui du site. Pour réorganiser les toiles, faites-les glisser.

### Les prix
Par défaut, le site affiche « Prix sur demande », comme le font les galeries. Pour afficher un prix, cochez **Afficher le prix sur le site** sur l'œuvre concernée. Une œuvre marquée « Vendu » affiche « Vendu », et un point rouge apparaît dans la galerie.

### Les photos
Utilisez des JPEG d'environ 2000 pixels de large. Des fichiers trop lourds ralentissent le site.

---

## 6. (Facultatif) Votre propre nom de domaine

Une adresse comme `pfortunato.fr` fait plus professionnel auprès des galeries. C'est le **seul coût éventuel**, environ 10 à 15 € par an chez un registraire (OVH, Gandi, etc.).
Pour l'utiliser : dans GitHub, allez dans **Settings**, puis **Pages**, puis **Custom domain**. Suivez ensuite les instructions de GitHub pour régler le domaine chez votre registraire.

---

## Bon à savoir
- **Aucune maintenance** : le site n'est fait que de fichiers (HTML, CSS, JavaScript, JSON, images). Il n'y a ni extension ni logiciel serveur à mettre à jour.
- **Si un jour Pages CMS disparaissait**, votre site resterait en ligne. Vous pourriez toujours modifier `data/oeuvres.json` directement sur GitHub, avec le bouton crayon.
- GitHub garde l'historique de chaque modification. Une erreur peut donc toujours être annulée.

---

## Galerie virtuelle en 3D

Le bouton **Galerie virtuelle** de l'en-tête ouvre `galerie.html` : une visite en 3D où l'on se promène entre les toiles, avec un cartel à côté de chacune.

**Rien à faire pour la mettre à jour.** La galerie lit les mêmes données que le site (`data/oeuvres.json` et `data/site.json`) :
- une toile ajoutée dans **Œuvres** apparaît sur les murs ;
- une toile supprimée, ou dont la case **Visible sur le site** est décochée, disparaît ;
- l'ordre de la liste est l'ordre de la visite guidée, et les toiles se répartissent seules sur les murs ;
- le titre, la technique, les dimensions, le statut et le prix (s'il est affiché) suivent ce que vous saisissez ;
- le nom, l'accroche, la citation et le texte de la première série forment le texte mural de l'entrée.

Les murs des deux salles accueillent une quinzaine de grands formats (100 × 100 cm), davantage pour des petits formats.

Les images propres à la galerie (sol, vue sur la rue) sont dans `assets/galerie/`.
