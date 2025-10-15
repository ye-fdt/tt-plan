---
id: unit
title: Test unitaire
---

## Introduction
Les tests unitaires permettent de vérifier que l’unité de code individuelle (principalement des fonctions) fonctionne comme prévu. Cette approche examine chaque petit morceau du code. On peut le considérer comme le test de composants primitifs dans leur cycle de vie. C’est souvent l’option de test la plus simple. Les tests unitaires sont une partie essentielle de l’ingénierie logicielle. Les tests fournissent une documentation vivante des comportements attendus, empêchent les régressions et facilitent la refactorisation. Les applications Web bénéficient des tests autant que tout autre type de logiciel car la complexité des applications web ayant augmenté en flèche ces dernières années, il est devenu impensable de ne plus tester unitairement le code JavaScript.

:::tip Jest 
Jest est le framework de test utilisé par Facebook pour tester les composants. La communauté React recommande Jest comme le framework de test React de choix.
Jest basé sur le framework de test Jasmine en ajoutant quelques fonctionnalités utiles. Nous aptons Jest comme framework de test pour notre produit.
:::

Pour appliquer les tests unitaires aux composants de l'application, nous avons besoin d'une bibliothéque pour rendre leur contenu, trouver des éléments et s'intéragir avec eux. Pour ce fait nous utilisons `Enzyme`.

:::tip Enzyme 
Enzyme est un framework utilitaire de test JavaScript développé à l’origine par Airbnb, conçu pour aider les développeurs à tester facilement les composants React. Enzyme facilite l’affirmation, la manipulation et le parcours de la sortie des composants React.
:::

## Test des composants

### Adaptateur Enzyme React
 
Nous devons tout d'abord installer enzyme avec un adaptateur correspondant à la version React que nous utilisons. L'API de l'enzyme est la même quelle que soit la version de React qu'on utilise, mais la façon dont react restitue et interagit avec ce qui est rendu change en fonction de la version de React.

![Figure 2: Adaptateur enzyme react](../../../static/img/architecture-template/adapter.png)

### Le rendu du composant

Pour rendre le contenu du composant, nous avons créé la fonction ***setup dans laquelle on spécifie le `composant` et ses `props` en utilisant `shallow` d'enzymes`.

![Figure 3: Rendu superficiel des composants](../../../static/img/architecture-template/setUp.png)

:::info Information  
Il existe des méthodes pour rendre un composant `react` avec enzyme:

1-`shallow(Rendu peu profond)`: c'est un rendu superficiel ne rend que le composant et non ses enfants.

2-`mount(Rendu complet)`: Rendu complet, y compris les composants enfants.
:::

:::tip shallow
Nous préférons le rendu superficiel `shallow` au montage du composant car il permet de tester un composant en tant qu'unité plutôt que d'affirmer le comportement des composants à l'intérieur d'un composant d'unité.
:::

### Test: L'existance du composant


La figure ci-dessous illustre comment on peut tester l'existence du composant après son rendu:
![Figure 4: Tester l'existance du composant](../../../static/img/architecture-template/exist.png)

* ***describe(name, fn)***: Crée un bloc qui regroupe plusieurs tests associés en donnant une description. Ce n'est pas obligatoire, on peut écrire les `test` blocs directement au niveau supérieur. Mais c'est pratique puisqu'on préfére que nos tests soient organisés.

* ***beforeEach(fn, timeout)***: Exécute une fonction avant l'exécution de chacun des tests de ce fichier. Si `beforeEach` se trouve à l'intérieur du bloc describe(comme notre cas), il s'exécute avant chaque test du bloc describe. Ceci est souvent utile pour réinitialiser un état global qui sera utilisé par de nombreux tests. On peut fournir un timeout(en millisecondes) pour spécifier le temps d'attente avant l'abandon(par défaut 5 secondes).

* ***it(name, fn, timeout)***: Le premier argument est le nom du test qui doit etre significatif, le deuxième argument est une fonction qui contient les attentes à tester(on veut tester l'existance du composant)) et le troisième argument (facultatif) est le timeout(en millisecondes) pour spécifier le temps d'attente avant d'abandonner(par défaut 5 secondes).

* ***expect***: Est une fonction utilisée lorsqu'on souhaite tester une valeur. On utilise `expect` avec une fonction `matcher` pour affirmer quelque chose sur la valeur. La méthode `.exists` effectué sur un composant retourne la valeur booléenne `true` en cas d'existance du composant pour tester son retour on utilise  la fonction matcher `toBe` avec le paramétre `true`. Si la fonction `.exists` retourne `false` une erreur va se lancer dans ce bloc de test. 

:::info Information
👉 Il existe de nombreuses fonctions `matcher` à utiliser selon notre besoin. Par exemple dans notre cas on peut remplacer `toBe(true)` par `toBeTruthy()`. 

[Cliquez ici pour consulter la liste des matchers](https://jestjs.io/docs/en/using-matchers)
:::

### Test: Les élements du composant (sans props)

Après avoir testé l'existence du composant, on peut passer par le test des éléments de ce composant s'ils sont rendus correctement. Dans notre composant nous avons un test sur la `props notes`. Si `notes` existe, on va afficher la liste des notes sinon le bouton de loading `disappearedLoading` va être affiché.

![Figure 5: Tester l'existance des élements](../../../static/img/architecture-template/noteListContent.png)

Nous avons donc appelé la fonction `setup` qui rend le contenu du composant avec et sans `props` et dans chaque cas on teste le résultat retourné.

:::info Information 
Pour chercher un élément dans le rendu du composant, nous avons créé une fonction `findByTestAtrr` sous `app/utils/automatisationTest`:

 ![Figure 6: Fonction 'findByTestAtrr'](../../../static/img/architecture-template/findByAttr.png)

Cette fonction reçoit en paramètre le `composant` et `l'attribut` que l'on veut tester.
Dans notre composant on ajoute dans les balises `JSX`, le paramètre `data-test` comme identifiant des éléments. On peut utiliser les classes et les id mais le principe c'est de fixer un paramètre inutilisable qui ne peut pas être modifié par le développeur.
:::


 ![Figure 7: Test du composant sans props](../../../static/img/architecture-template/haveNoProps.png)

La `console.log` du composant sans l'envoi des `props` nous a donné ce résultat.

 ![Figure 8: Debugger le composant](../../../static/img/architecture-template/console.png)

### Test: Les éléments du composant (avec props)

Maintenant nous avons appellé la fonction `setup` en envoyant comme paramètre `expectedProps` qui contient la liste des `notes`.

 ![Figure 9: Test du composant avec props](../../../static/img/architecture-template/haveProps.png)

La `console.log` du composant avec l'envoi des `props` nous a donné ce résultat

 ![Figure 10: Debugger le composant](../../../static/img/architecture-template/consoleprops.png)

### Test: Call back functions

 ![Figure 11: Test du callback function](../../../static/img/architecture-template/callback.png)

Si le `props note` existé, un bouton `load more notes` va être affiché. Suite au click à ce bouton se lance un callback function. Nous avons simulé le click du bouton et tester si le callback est emit.

* ***jest.fn()***: Créer une fonction fictive.
* ***.simulate("click")*** : Utilisée pour simuler un clic de souris sur un élément. Il déclenche l'événement click de l'élément sur lequel il est appelé. 
* ***mockFunc.mock.calls.length*** : Toutes les fonctions simulées ont cette `.mock` propriété spéciale, qui est l'endroit où les données sur la façon dont la fonction a été appelée et ce que la fonction retournée sont conservées. `.calls`: Un tableau contenant les arguments d'appel de tous les appels qui ont été effectués à cette fonction fictive. Chaque élément du tableau est un tableau d'arguments qui ont été transmis lors de l'appel.

### Test: Prop types

:::tip prop-types
Vérification du type d'exécution pour les `props` React.
On peut utiliser les prop-types pour documenter les types de propriétés prévus passés aux composants. 
:::

Nous avons testé les types des propriétés des composants React à l'aide de la bibliothèque check-prop-types.

:::tip check-prop-types
Vérifiez les types de propriétés compatibles avec les PropTypes dans les tests unitaires, en retournant les erreurs.
:::

Dans notre composant, on définit les types des propriétés.

![Figure 12: prop-types](../../../static/img/architecture-template/proptypes.png)

:::info Information
Nous avons créé une fonction `checkProps` sous `app/utils/automatisationTest` qui vérifie les propriétés envoyées au composant avec les types des propriétés déclarées et définies dans le composant en utilisant la méthode `checkPropTypes` qui prend en paramètre les prop-types du composant, les propriétés attendues et le nom du composant.

![Figure 13: checkProps](../../../static/img/architecture-template/checkprops.png)
:::

Puis on teste le retour, s'il est indéfinit c'est que tout se passe bien. 💪💪

![Figure 14: checkPropTypes](../../../static/img/architecture-template/checkproptypes.png)

## Test des reducteurs

Il est important de tester les réducteurs. C'est là où le logique métier doit se produire et où le nouvel état de l'application est formé en fonction d'une réponse externe (API) ou interne.

Avoir des tests unitaires pour tous les réducteurs évitera tout problème lié à l'état global de l'application. C'est particulièrement utile s'il y a beaucoup d'appels d'API différents et que chaque appel modifie un état. Il est facile de briser tout l'état de l'application avec une petite refactorisation sans s'en rendre compte.


Notre réducteur se compose de l'état initial et d'une instruction switch pour gérer chaque action.

 ![Figure 15: notes reducer](../../../static/img/architecture-template/notesreducer.png)

Nous commençons tout d'abord par tester l'état initial et puis chaque `switch/case` du réducteur pour voir si `action.payload` produira le `store` attendu.

Le but c'est de tester le rendu par défaut du réducteur si aucune action n'est émise.

 ![Figure 16: Test initial state](../../../static/img/architecture-template/testinitialstate.png)

Maintenant on envoit le type d'actions et le payload si on a besoin. Si le réducteur reçoit le type il devrait retourner le nouvel État.

 ![Figure 15: Test store update ](../../../static/img/architecture-template/reducertestaction.png)


## Lancement des tests

Pour lancer les tests avec jest, il faut tout simplement exécuter la ligne de commande ci-dessous :

     yarn run test

Si tous les tests sont passés correctement, Jest imprimera ce message:

![Figure 18: Lancer les tests ](../../../static/img/architecture-template/runtest.png)

S'il détecte une erreur, jest spécifie le test échoué:

:::info Information
👉 Nous allons modifier la valeur du `loading` pour créer une erreur.

![Figure 19: success les tests ](../../../static/img/architecture-template/successTest.png)

![Figure 20: Error test ](../../../static/img/architecture-template/errorTest.png)         
:::

Dans la figure ci-dessous, nous remarquons qu'il affiche le nombre des tests échoués:

![Figure 21: Error test ](../../../static/img/architecture-template/errorcount.png)         

Dans la figure ci-dessous, nous remarquons qu'il affiche les détails de l'erreur:

![Figure 22: Error test ](../../../static/img/architecture-template/errorDetails.png) 
    

Nous avons installé l'extension `jest` dans `Vs code`, Cette extension a pour but d'avoir une expérience complète lors de l'utilisation de jest dans notre projet
 - Commentaires utiles basés sur l'IDE.
 - Surveillance des tests basés sur la session.
 - Afficher les échecs / réussites individuels en ligne.
 - Ajoute la coloration syntaxique aux fichiers d'instantanés.
 - Afficher les informations de couverture dans les fichiers testés.
 - Aide au débogage des tests de jest dans vscode.

Avec l'extension `jest`, nous trouvons aussi les détails de l'erreur dans l'inspecteur de problèmes

![Figure 23: Error test ](../../../static/img/architecture-template/problem.png).

Si le code échoue, nous remarquons la coloration syntaxique et l'affichage de l'échec du test:

![Figure 24: Error test ](../../../static/img/architecture-template/debug.png).

Si le code est correct, nous remarquons que le test ait coché par le symbole de réussite ".":

![Figure 24: Error test ](../../../static/img/architecture-template/successtest.png).