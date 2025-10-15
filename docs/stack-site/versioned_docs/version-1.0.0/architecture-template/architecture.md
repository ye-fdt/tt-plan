---
id: architecture
title: Architecture de l’application
---

## Introduction

Structurer le code permet d’organiser les fichiers selon une logique qui est définie et claire pour toute l'équipe. Cela permettra de faire grossir sereinement l’application, gagner du temps et avoir un code propre et efficace . Le but est simplement de rendre la navigation dans le code simple, rapide et scalable.

React n'applique aucune structure de projet particulière et ne fournit aucune directive dans la structuration du code, il laisse la liberté sur la façon d’architecturer les dossiers. Cela nous permet de créer une structure adaptée à nos besoins mais la structure parfaite n’existe pas, ce n'est pas possible de trouver une structure idéale qui fonctionnerait pour chaque projet. Pour un développeur react, trouver une structure est un sujet très controversé.

:::info Information
👉 En général, les structures de projet ``React`` évoluent souvent de manière itérative parallèlement à la portée et à la complexité du projet. Lorsque de nouvelles bibliothèques sont ajoutées, telles que Redux et React Router, la structure initiale doit être refactorisée pour s'adapter à la complexité supplémentaire. Notre choix est basé sur la taille, la portée, la complexité et les aspects futurs du projet. Nous orientons notre choix vers une structure initiale correcte afin que le refactoring futur soit minimal.
:::

Dans ce guide nous essayons de:

- Présenter les normes que nous avons suivies pour mettre en place le projet.
- Définissons dans un premier lieu les standards à respecter dans une application react js.
- Exposons son architecture et définir les bonnes pratiques et les outils utilisés pour la réalisation de l’application.

Nous passons par la suite à la façon et l’intérêt d’utiliser le gestionnaire d’état Redux. Enfin nous présentons un scénario global d'ajout d'une nouvelle fonctionnalité dans l'application et nous illustrons l'implémentation de l'API dans notre code.

## Architecture

En général une application react js se compose fondamentalement de:

- Les fichiers de configuration.
- Le dossier de dépendances `node modules`
- Le dossier `public`.
- Dossier de ressources `Src`.

![Figure 1: Structure react-app](../../../static/img/architecture-template/structure-globale.png)

Même si on n’y touchera certainement pas tous les fichiers mais il est toujours intéressant de savoir à quoi sert chacun d’entre eux.

- **.gitignore :** fichier gitignore est déjà configuré pour exclure certains fichiers de nos repos.

:::info Information
Le fichier gitignore peut être édité et validé à la main lorsque vous avez de nouveaux fichiers que vous souhaitez ignorer.
:::

- **les fichiers de verrouillage :** Les fichiers de verrouillage sont destinés à épingler ou verrouiller toutes les versions de l’arborescence de dépendances entière. Sans fichier de verrouillage de package, un gestionnaire de package tel que Yarn ou npm résoudra la version la plus récente d’un package en temps réel lors de l’installation des dépendances d’un package. Il existe deux fichiers de verrouillage de package qui peuvent être identifiés dans notre application:

  - **yarn.lock :** Le fichier de verrouillage de package de yarn est généré automatiquement et devrait être manipulé par Yarn uniquement. Lorsque vous ajoutez/mettez à jour/supprimez des dépendances avec le CLI de Yarn, cela va automatiquement mettre à jour ce fichier.
  - **package.json :** Le fichier de verrouillage de package de NPM introduit dans un projet lorsqu’une nouvelle installation de dépendances est effectuée qui spécifie la version exacte des dépendances à installer. La configuration globale du projet react est décrite dans ce fichier.

- **node modules :** 
Nous pouvons voir toutes les "dépendances" et "devDependencies" requises par notre application React dans node_modules. Ces dépendances sont spécifiées dans notre fichier ``package.json``.  Ce répertoire est ajouté à .gitignore afin qu'il ne soit pas téléchargé / publié à cause de sa taille. Après de cloner le projet, il faut exécuter la ligne de commande ci-dessus pour créer ce répertoire de nouveau :
  
     yarn start
- **public :** Contient les fichiers statiques (images, font...)

- **src :** C'est notre dossier de ressources  qui contient tous les composants dynamiques: 

![Figure 2: Structure ”src”](../../../static/img/architecture-template/src-structure.png)

``src/index.js:``On y trouve le point d’entrée de l’application.

``src/@fuse:``Contient les dépendances du templating fuse.

:::tip fuse
👉 ``Fuse React`` est un modèle d'administration React complet qui suit les directives de conception matérielle de ``Google``. Le modèle d'administration ``Fuse React`` utilise l'interface utilisateur matérielle comme bibliothèque d'interface utilisateur principale tout en utilisant ``Redux Toolkit`` pour la gestion de l'état.
:::

``src/locales:``Contient les fichiers d'internationalisation qui rassemble tous les données de traduction par langue (dans notre cas la langue française ou anglaise).

``src/app:``Contient le code de l'application. Ce dossier est structuré selon la méthode la mieux adaptée au projet. Structurer notre base de code React + Redux au début est une tâche déroutante. Étant donné que React ne fournit pas de directives strictes, nous sommes obligés d'utiliser des méthodes basées sur des essais et des erreurs pour minimiser considérablement les efforts de refactorisation à l'avenir.
:::info Information
 Plusieurs structures de répertoires utilisées dans les applications de production:

   ✅``The flat structure (La structure plate)``     
   
   ✔️``The View-State Split (La division vue-état)``     
   
   ✅``The Application Feature Split (La division des fonctionnalités de l'application)``
:::

Nous optons pour la deuxième structure, la division entre la vue-état et les regroupements des dossiers de l'état.

:::tip The View-State Split(La division vue-état)
👉 La division vue-état améliore la structure plate pour donner une meilleure organisation à l'État. cette structure sépare la vue et les composants lourds de logique du composant d'état, mais introduit une structuration supplémentaire dans l'état.
:::

En utilisant cette architecture, L'ajout des nouvelles fonctionnalités et la maintenance des fonctionnalités actuelles sont faciles. De plus 
l'état est bien organisé, aucune confusion sur le placement. Tout le ``code Redux`` est concentré en un seul endroit, le refactoring est donc facile. Cette structure peut être adaptée à la majorité des cas d'utilisation de projet.
 

- **App.js :** Ce fichier va être exécuté lors du lancement de l’application et c’est aussi ici qu’on va réaliser nos premiers pas de développements en React.

:::info Information
Si vous êtes développeur `web`, c’est votre `index.html`.
Si vous êtes développeur mobile `iOS/Android`, c’est votre `AppDelegate/ MainActivity`.
:::

![Figure 3: Structure ”app”](../../../static/img/architecture-template/app.png)

  - **app/common :** Contient les fichiers partagés de l’application qui n'appartiennent directement à aucune page. Ces fichiers doivent être génériques dans le sens où ils ne sont pas configurés avec un format de données très spécifique.

    :::info Information 
    Nous avons fractionné les ``composants`` entre ``conteneurs`` et ``composants de présentation``. Les conteneurs font appel aux composants (représentant le contenu ``JSX``) en envoyant les méthodes nécessaires.
    :::
    ![Figure 4: Structure common](../../../static/img/architecture-template/common.png)

    :::tip Règles de nomenclature
    1- Le ``conteneur`` et son ``composant`` doivent avoir le même nom de fichier et doivent commencer par une lettre en majuscules.

    2- Les conteneurs doivent terminer par ``Container`` et Les composants doivent terminer par ``component``.

    3-❗ Si le nom de fichier est un mot composé, la première lettre doit commencer par majuscule.

    👉 Exemple: `WelcomeComponent.js` => `WelcomeContainer.js`
    :::

  - **app/config :**  Contient la configuration de l’application (routes, themes...)
    
    ![Figure 5: Structure ”config”](../../../static/img/architecture-template/config.png)

    :::tip Règles de nomenclature    
    Les fichiers doivent commencer par une lettre en minuscule et terminent par le mot `Config`. Si le nom de fichier est un mot composé, la première lettre doit commencer par majuscule.
    
    👉 Exemple: `routesConfig.js`
    :::


  - **app/pages :** Répertoire qui organise les interfaces de présentation par module. Chaque module contient une ou plusieurs pages dans l'application regroupé en sous dossier. Chaque fonctionnalité contient le conteneur, le(s) composant(s), la configuration (theme, routes) et les textes de traduction fr-en sous i18next. 
    ![Figure 6: Structure ”pages”](../../../static/img/architecture-template/pages.png)

    :::tip Règles de nomenclature
    1- Les dossiers commencent par minuscule et doivent obligatoirement être significatif à la fonctionnalité/module.

    ❗ Si le nom du module est un mot composé, il faut séparer entre les mots par un tiret `-`.

    2- Le fichier de configuration du module commence par minuscule en prenant le nom du module, termine par le mot `Config`. :

    👉 Exemple: `noteConfig.js

    3- Le fichier de configuration spécifique à une seule page commence par minuscule en prenant le nom du page et termine par le mot `Config`. 

    ❗ Si le nom de fichier est un mot composé, la première lettre doit commencer par majuscule. 

    👉 Exemple: `noteEditConfig.js

    4- Le `conteneur` commence par une lettre en majuscules en prenant le nom du page et termine par le mot `Container`.

    ❗ Si le nom de fichier est un mot composé, la première lettre doit commencer par majuscule. 

    👉 Exemple: `noteEditContainer.js

    5- Les `composants` commencent par majuscule (il faut donner un nom explicite) et terminent par  `Component`.
 
    ❗ Si le nom de fichier est un mot composé, la première lettre doit commencer par majuscule. 
 
    👉 Exemple: `HeaderComponent.jsx`
    :::

  - **app/services :** Façades d’abstraction pour API externe. Les services sont organisés par module.
    ![Figure 7: Structure `services`](../../../static/img/architecture-template/services.png)

    :::tip Règles de nomenclature
    Les fichiers doivent commencer par une lettre en minuscule en prenant le nom du module et terminent par le mot `Service`.

    👉 Exemple: `noteService.js`
    :::

  - **app/state :** L'état est imbriqué avec un niveau supplémentaire où les actions, les réducteurs et les hooks d'une fonctionnalité d'application particulière sont regroupés.
    :::info Information:
    -  **hooks.js :** Ce fichier fonctionne d'une part comme un sélecteur qui retourne les states du store, d'autre part on trouve la définition des méthodes générales pour lancer le `dispatch` des `actions creators` du module et initialise les states locaux avec leurs `setters`.  Le principe de ce fichier est de se comporter comme intermédiaire entre les `actions créators`, le `store` et les` containers` du module. Le but est de minimiser le code dans les conteneurs et organiser les appels des méthodes redux dans un autre fichier. 
    :::
    ![Figure 8: Structure `state`](../../../static/img/architecture-template/state.png)

    :::tip Règles de nomenclature
     1- **Les actions :** Les `actions` commencent par une lettre en minuscule et terminent par `actions`, la séparation entre les mots se fait par l'ajout d'un point. Ce fichier contient les `actions créators` et les` action types`.

    👉 Exemple: `note.actions.js`

    2- **Les reducteurs :** Les `reducers` commencent par une lettre en minuscule et terminent par `reducer`, la séparation entre les mots se fait par l'ajout d'un point. Le réducteur reste en écoute sur les `actions dispatchées` pour mettre à jour le `state`.

    👉 Exemple: `note.reducer.js`
    :::

    - **app/styles :** Répertoire contenant les styles utilisés dans l'application.

    :::note Noté bien
    
    Tous les styles de l'application doivent être définis dans le fichier `app/Styles.js`. Il est interdit de définir un style en dehors de ce fichier ou dans les composants direct !
    :::

    :::tip Règles de nomenclature
    Les fichiers doivent commencer par une lettre en minuscule et terminent par `style`. La séparation entre les mots se fait par l'ajout du point.

    👉 Exemple: `materialCard.style.js`
    :::

    - **app/utils :** Autres codes logiques qui ne sont pas spécifiques à React. Par exemple, `Auth.js` aurait des fonctions pour traiter le jeton JWT de l'API pour déterminer les portés utilisateurs.

    :::tip Règles de nomenclature
    Les architectures fichiers doivent commencer par une lettre en majuscules.

    👉 Exemple: `Autorisation.js`
    :::