---
id: redux
title: Gestion d’état avec Redux
---

## Redux

Redux permet une gestion de `states globale`, il s’est imposé comme l’une des références pour la gestion d’état partagé pour une application JavaScript.

Redux permet de pallier les faiblesses des props qui ne sont accessibles qu’en lecture seule ou des states qui sont liés à un unique composant. Redux permet donc de faciliter le développement de toute application dès que celle-ci implique l’existence de composants dépendants les uns des autres.

L’implémentation de redux avec React se résume dans cette architecture.

## Les concepts de base

Redux sont composées des quatre parties suivantes dont chacune joue un rôle différent dans la mutation de l’état de l’application.

### Action creators
Les `action creators` sont des fonctions qui distribuent une `action`.

:::tip Action
Une `action` est l'élément déclencheur de toute l'architecture Redux. C'est elle qui va lancer la boucle de notre architecture et permettre à notre application de modifier son state global. Des charges utiles d'informations qui envoient des données de notre application à notre `store`. 
:::

Lorsqu’un utilisateur exécute une action sur l’interface (par exemple clique sur un bouton), la fonction d'`action creator` sera émise en créant un ou plusieurs objet(s) Action. Les actions représentent les transporteurs des informations envoyées au Store à partir de l’application et sont généralement déclenchées par l’interaction de l’utilisateur. Une action est composée d’un type et d’un payload.

Les actions sont réparties généralement en trois étapes:

- **Start Action :** Déclenchement de l’action.
- **Success Action :** Les modifications à effectuer si la demande réussit
- **Success Failure :** Les modifications à effectuer si la demande échoue


  ![Figure 1: Exemple Action](../../../static/img/architecture-template/loadNote.png)

:::info Dispatch
Le `Dispatch` event envoie une action. C’est le seul moyen de déclencher un changement d’état.
:::

### Reducer

C’est la dernière étape du processus. Après que l’action est envoyée, le réducteur peut maintenant générer un nouvel état basé sur ce que l’action veut qu’il fasse.

L’état ne change jamais réellement dans Redux, mais le reducer fait la mis à jour de l’état qui est une sorte de copie de l’ancien état, avec une sorte de modification. Le reducer prend en input deux arguments: l’état précédent et une action, et renvoie le nouvel état.

Chaque reducer dispose d’un ensemble de types d’actions qui définissent la façon dont l’état doit être changé.
![Figure 2: Exemple Reducer](../../../static/img/architecture-template/reducer.png)

**Combiner les Reducers :** Dans notre application nous utilisons à les `best practices` de Redux:
Utiliser un store pour toute l’application qui permet d’éviter d’avoir du gros code. La fonction `combineReducers` permet de combiner nos reducers, elle prend un objet contenant des reducers, et les transformer en un seul reducer qui va retourner un objet de la même forme. Nous trouvons cette fonction dans le fichier `index.js` sous `app/state`.

![Figure 3: Exemple CombineReducers](../../../static/img/architecture-template/combineReducer.png)

### Store

Le store combine l’ensemble des états de l’application en une seule entité, agissant comme une base de données pour l’application front. Le store est décomposé en différents états, qui représentent différents types de données dans l’application.

:::tip Store
Le store Redux est l’objet javascript qui contient l’état immuable d’une application.
:::

Toute modification du store doit passer par un reducer qui va générer un nouvel état.

**createStore :** Crée le store en prenant en paramètre notre `createReducer`.

### Middleware

Avec un Store Redux simple, nous ne pouvons effectuer que des mises à jour synchrones simples en envoyant une action. Le middleware étend les capacités du Store et nous permet d’écrire une logique asynchrone qui interagit avec le Store.

La tâche d’exécution principale est la fonction de répartition du store. La fonction de répartition est chargée d’envoyer des actions à une ou plusieurs fonctions de Reducer pour les changements d’état.

Il permet d’exécuter un callback à chaque fois que le dispatch() d’actions est exécuté. Dans notre application nous utilisons le Middelware le plus populaire `thunk`.

![Figure 3: Création du store avec l’implémentions de thunk middleware](../../../static/img/architecture-template/createReducer.png)

## Flux de données

![Figure 4: Architecture Redux Thunk Middleware](../../../static/img/architecture-template/flux.png)

Redux est une implémentation de l’architecture Flux, un modèle pour transmettre des données dans une application React.

1. L’action est déclenchée dans la `View` envoyée avec un payload qui contient des données si on a besoin.
2. Le middelware `thunk` et le Reducer interceptent cette action selon son type:

   le Reducer produit le nouvel État soit avec les données transmises, soit par la définition statique de l’état dans le reducer. le middleware envoie une demande HTTP au fur et à mesure.
3. Si la demande retourne un résultat avec succès, le middleware `thunk` déclenche le `Action Success` et passe la réponse API dans le payload de l’action. Si cette demande retourne une erreur, le middleware thunk déclenché
   `Action Failure` et passe le contenu de l’erreur dans le payload de l’action.
4. Le reducer reste en écoute (Success or Failure) et change l’état du store avec les nouveaux donnés du payload.
