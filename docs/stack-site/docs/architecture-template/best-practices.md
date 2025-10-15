---
id: best-practices
title: Best practices
---
## Traduction 
De plus en plus d'applications sont conçues pour le marché mondial, ce qui signifie que notre application devra fonctionner pour un public utilisant plusieurs langues et dialectes. React fournit des outils de translation permettant de rendre une application disponible avec plusieurs langages. Pour cela nous avons choisi d'internationaliser notre application à l'aide du framework i18next.
  
:::info Information 
i18next est un framework i18n écrit en et pour Javascript. i18next nous donne la possibilité d'utiliser les `hooks` pour les traductions dans le composant.
:::

Notre choix consiste à définir les textes de traduction pour chaque interface de l'application. Nous trouvons partout dans le code un dossier nommé i18next. Ce dossier contient deux fichiers `fr.js` et `en.js`. Ces fichiers définissent le même objet avec un contenu différent selon la langue. 

## Templating

L’utilisation des bibliothèques de composants de l’interface utilisateur nous aide à accélérer le temps de développement et à utiliser les meilleures pratiques suivies par divers développeurs du monde entier.

Le stack est développé sur la base du projet [FUSE react](http://react-material.fusetheme.com/apps/dashboards/analytics), un projet développé à base de react et react material. Il offre des différents layouts configurables et des composants riches et avancés. Il a des modèles de page intégrés, des fonctionnalités de routage et d'authentification. Il comprend également des exemples d'applications et de nombreux composants de réaction réutilisables. 

Ce projet est bien documenté et il fournit des pages de démonstration et une version « skeleton » pour faciliter l’étape d’intégration.
Pour le rendu des composants on utilise la syntaxe JSX. L’avantage principal de ce dernier est qu’il permet de combiner du javascript avec du HTML de même pour les styles css  (JSS) ce qui offre un avantage au niveau sécurité.
Le framework Ui « material ui » utilise des composants HOC (higher order component) pour surcharger les styles du thème avec la fonction `makeStyles`. De plus ce framework offre une variété des composants graphiques qui donne une grande flexibilité dans le développement. 


## Routing

Nous utilisons la bibliothèque « react router dom » pour la configuration des routes de l’application. Chaque route est définie avec le « path » et le composant associé. 

:::info Information
`React` nous donne, via `React.lazy()`, la possibilité de déclarer un composant qui sera importé dynamiquement. La fonction prend en paramètre un callback contenant notre import conditionnel.
Le `lazy-loading` est l’action de loader un module seulement quand l’utilisateur en a besoin. Que ce soit lorsque l’utilisateur clique sur un bouton ou via une action de navigation. Ces actions vont déclencher une requête qui ira récupérer le bundle en question.
:::

![Figure 1: Exemple lazy loading](../../../static/img/architecture-template/lazy.png)

## Traitement des formulaires et validation

On utilise `« react formsy »` pour la validation des formulaires. Cette bibliothèque permet de construire tout type d’élément et de lui ajouter des règles de validation avec une simple syntaxe. Elle permet aussi de gérer les différents états du formulaire (exemple : onSubmit, onInvalid, onValid…).

Il est possible aussi de passer les erreurs retournées depuis l’API et de les afficher sur les éléments du formulaire.

![Figure 2: Exemple formsy](../../../static/img/architecture-template/formsy.png)

## Convention et bonnes pratiques

Le formatage du code et le respect des guides de style peuvent être une tâche fastidieuse et méticuleuse.
React n’élabore pas un style guidé officiel dans sa documentation. Nous avons choisi `prettier` comme guide de style de notre application.

:::tip Prettier
`Prettier` est un formateur de code avisé . Il prend en charge de nombreux langages et s'intègre à la plupart des éditeurs de code. Nous pouvons également définir nos préférences dans les options. Certaines des options incluent la largeur de tabulation, les virgules de fin, l'espacement des crochets, etc. 
:::

:::note Noté bien
 Pour éviter les conflits en cas de travail en équipe, nous avons choisi d'utiliser `Prettier` avec un outil de pré-commit `husky`. Cela peut reformater nos fichiers qui sont marqués comme «mis en scène» via `git add` avant de nous engager.
:::

![Figure 3: Implimentation d'un outil de formatage pré-commit husky + prettier ](../../../static/img/architecture-template/husky.png)

## Axios: Le client HTTP Utilisé

Notre application utilise et affiche des données provenant d’une API. Une approche très populaire consiste à utiliser axios.

C’est est une bibliothèque JavaScript fonctionnant comme un client HTTP. Elle permet de communiquer avec des API en utilisant des requêtes. Axios donne la possibilité de définir une configuration globale par exemple (Base URL de l’API), maintient une meilleure gestion des erreurs et traite  les cas spécifiques à travers `Axios.interceptors.response.use()`.

![Figure 4: Exemple d'intercepteur <axios> ](../../../static/img/architecture-template/interceptor.png)


:::tip Axios
Axios est un client HTTP basé sur les promesses `.then ()` et interceptera également les erreurs correctement lorsque nous recevons des états d’erreur avec la fonction `.catch ()`.
:::
![Figure 4: Exemple Axios  ](../../../static/img/architecture-template/getNotes.png)
