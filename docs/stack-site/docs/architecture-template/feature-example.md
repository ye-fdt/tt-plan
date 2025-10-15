---
id: feature-example
title: Scenario 
---

## Introduction

Dans cette partie nous allons présenter le scénario d'ajout d'une nouvelle fonctionnalité pour mieux comprendre la structure du code, flux de données redux et les appels api. Nous prenons le cas de `listing des notes`. nous allons toucher seulement trois répertoires (pages, state, services).

## Vue
1- Ajouter le dossier `notes-list` sous le module pages/note. 
:::note Noté bien
Si le module `note` n'existe pas, il faut créer le dossier sous `app/pages`
:::

  ![Figure 1: Ajout du dossier notes-list](../../../static/img/architecture-template/notes-list.png)

2-Dans ce dossier nous devons créer:   
 - **Le conteneur :** NotesListContainer.js
 - **Le fichier de configuration :** notesListConfig.js
 - **Le dossier le traduction :** i18next
 - **Le dossier des composants :** components

 ![Figure 2: Ajout des fichier sous  notes-list](../../../static/img/architecture-template/notes-list-details.png)

 :::info Information 
 Avant d'ajouter les composants, il faut analyser la page, son contenu et faire une segmentation optimisée. Dans notre cas l'interface contient uniquement le `Header` et le `listing des notes` comme contenu. Donc nous allons ajouter seulement deux composants.
 :::

 :::note Noté bien
 Si la page contient un formulaire, il faut ajouter un autre composant nommé  `form.js` qui doit contenir uniquement le code JSX du formulaire. Tous les composants doivent avoir des noms significatifs à leurs contenus.
 :::

 3- Sous notes-list/components on ajoute les deux composants `HeaderComponent.jsx` et `ContentComponent.jsx`.

 ![Figure 2: Ajout des fichier sous  notes-list/components](../../../static/img/architecture-template/notes-list-component.png)

 4- Préparer le contenu du conteneur, les méthodes a utilisé dans les composants, l'initialisation des styles et des `props` nécessaires et puis appelé les composants en envoyant les `props` spécifiques pour chaque composant. 

:::tip Initialisation des données 
 ![Figure 3: Exemple d'initalisation des données](../../../static/img/architecture-template/methods.png)
:::

:::tip Appel des composants avec l'envoie des `props`

 ![Figure 4: Exemple d'appel au composant](../../../static/img/architecture-template/callComponents.png)
:::
 5- Dans les composants, on doit initialiser les `props` reçus, préparer le contenu JSX du composant et utiliser les props là où il faut.

:::tip Initialisation des `props` dans les composants

 ![Figure 5: Initialisation des props](../../../static/img/architecture-template/props.png)
:::

:::tip Contenu `JSX` du composant 

 ![Figure 6: Contenu JSX](../../../static/img/architecture-template/jsx.png)
:::

6- Dans le fichier `notesListConfig.js`, il faut définir la route de la page, les paramètres du templating `fuse` et le `authGuard` de la page.

 ![Figure 7: notes list configuration](../../../static/img/architecture-template/notesConfig.png)

7- Dans le dossier `i18next`, il faut créer les deux fichiers (`en.js`, `fr.js`) et le fichier d'indexation `index.js`:

:::info Information
 `fr.js`: Définir et exporter une constante contenant la traduction des textes de la page en français.

  ❗ La constante doit avoir le même nom de la page, commence par minuscule et termine par `FrenshVersion`
  
  ![Figure 8: traduction des textes en français](../../../static/img/architecture-template/fr.png)

 `en.js`: Définir et exporter une constante contenant la traduction des textes de la page en anglais.

  ❗ La constante doit avoir le même nom de la page, commence par minuscule et termine par `EnglishVersion`

  ![Figure 9: traduction des textes en anglais](../../../static/img/architecture-template/en.png)

  `index.js` Exporter les deux constantes. Après cette étape on peut accéder aux constantes directement sous `notes-list/i18next`.

  ![Figure 10: le ficher d'indexation ](../../../static/img/architecture-template/index.png)

:::

Maintenant, on doit concaténer ces objets dans l'objet général de traduction. Sous `src/locales` on importe `noteListFrenshVersion` et `noteListEnglishVersion` respectivement dans `src/locales/fr.js` et `src/locales/en.js`
Ci-joint un exemple: 
  
  ![Figure 11: le ficher src/locales/fr.js ](../../../static/img/architecture-template/locales.png)

:::note Noté bien
Même démarche pour la version anglaise.
:::

Enfin, il faut tout simplement récupérer la fonction `t` à travers l'utilisation du hook `useTranslation`  dans le composant fonctionnel pour pouvoir traduire le contenu. la fonction `t` prend la clé du texte.

  ![Figure 12: la fonction de traduction ](../../../static/img/architecture-template/t-function.png)

💪 Parfait, l'interface peut être traduite maintenant par la langue préférée.

## Redux et invocation des web-services

1- Sous app/services/noteService.js, On ajoute l'appel API à travers notre client HTTP axios.

  ![Figure 13: getNotes services ](../../../static/img/architecture-template/serviceNotes.png)
:::tip Promise
Une promesse est un objet JavaScript spécial qui relie `«l'exécuteur»` et `«le consommateur»`.

 Les arguments `resolve` et `reject` sont des rappels fournis par JavaScript. Lorsque l'exécuteur obtient le résultat, que ce soit tôt ou tard, réussit ou quelque chose va très mal il sera quand même averti et il doit appeler l'un de ces rappels:

✅**resolve(value)** : si le travail s'est terminé avec succès, retourne le résultat value.

✖️**reject(error)** : si une erreur s'est produite, error est l'objet d'erreur qu'il va retourner.
:::

:::info Information
Dans notre cas `«l'exécuteur»` est notre service qui va exécuter l'appel Api et `«le consommateur» ` c'est la fonction de créateur d'action qui fait appel au service et reste en attente du résultat.
:::

2-Sous le répertoire `state/note`, ouvrir le fichier `note.actions.js`.

:::note Noté bien 
Si le module `note` n'existe pas, il faut l'ajouter sous `app/state`
:::

Dans ce fichier, On va trouver les `actions types` et les `action creators`. Il faut tout d'abord ajouter les types d'actions (Start, Success et Failure).

  ![Figure 14: la déclaration des types d'actions ](../../../static/img/architecture-template/types.png)

Ses actions seront `Dispatcher` dans la fonction de `action creator`. Ces fonctions créent un objet action contenant le `type` et le `payload` si on a besoin d'envoyer des données au réducteur. 

  ![Figure 14: action creator ](../../../static/img/architecture-template/actionCreator.png)

3- Passons maintenant au `reducer`, ouvrir le fichier `state/note.reducer.js`.

:::tip Initial state
Le state initial est la définition du state par défaut de notre reducer. 
:::

On initialise le state avec un objet  `notes` vide. La première fois que nous allons appeler notre reducer, le state sera null et donc initialisé avec la valeur de `l'initialState `. 

  ![Figure 14: initial state ](../../../static/img/architecture-template/initstate.png)

À présent, nous allons gérer les types d'action. Le `reducer` reste en écoute à ses types d'actions, une fois une action d'entre eux est émise, il va mettre à jour le state selon les données reçu comme `payload` avec l'action ou statiquement dans le réducteur.

  ![Figure 15: Reducer ](../../../static/img/architecture-template/reducteur.png)

4- Ensuite dans le fichier `state/hooks.js`, on ajoute la méthode qui déclenche la fonction de `l'action creator` en utilisant `useDispatch()`. cette méthode sera consommée dans notre composant. Et on utilise le `useSelector` pour récupérer le state `notes` à partir du `store redux`

:::tip useDispatch()
Ce hook renvoie une référence à la fonction `dispatch` depuis le magasin Redux. On l'utilise pour envoyer des actions au besoin.
:::

  ![Figure 16: Hooks ](../../../static/img/architecture-template/hook.png)

:::tip useSelector()
Ce hook permet d'extraire des données de l'état du magasin Redux, à l'aide d'une fonction de sélection.
:::
  ![Figure 17: selector ](../../../static/img/architecture-template/statenotes.png)



5- L'action sera déclenchée suite à une clique sur le bouton ou dans l'initialisation du composant. Dans `notesListContainer.js` on déclenche l'appel de la méthode ajoutée dans `hook.js`.

  ![Figure 18: selector ](../../../static/img/architecture-template/useeffect.png)

💪💪💪 Voilà, on vient de voir tout le fonctionnement de Redux et tout le scénario d'ajout d'une nouvelle fonctionnalité.