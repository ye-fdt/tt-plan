---
id: integration
title: Test d'integration
---

## Introduction

La signification des tests d’intégration est assez simple: intégrez / combinez le module testé un par un et testez le comportement en tant qu’unité combinée.
Le test d’intégration est le processus de test de l’interface entre deux unités ou modules logiciels. Son objectif est de déterminer l’exactitude de l’interface. Le but des tests d’intégration est d’exposer les défauts dans l’interaction entre les unités intégrées. Une fois que tous les modules ont été testés unitairement, des tests d’intégration sont effectués. Ce test est utilisé généralement dans les applications ayant un nombre massif de composants composés. L’inconvénient de ces tests est qu’il est plus difficile de trouver quel composant a provoqué la rupture du test. Bien que les tests unitaires échoués indiquent un problème dans un composant particulier, un test d’intégration interrompu peut être causé par plusieurs composants.

## Test des créateurs d'actions

Lors du test avec Jest, le test fonctionne dans un environnement de ligne de commande, qui imite le navigateur. Cependant, ce faux environnement de navigateur ne nous permet pas d'interagir avec des API en dehors de celui-ci.

Puisque nous utilisons `axios` comme client `HTTP` pour appeler les appels d'API, moxios sera la solution.

Nous avons créé la fonction `mockApiResponse` sous `app/utils/automatisationTest` qui va se moquer de l'URL avec moxios.requests.mostRecent() puis on génère la réponse API fictive en donnant le status et les données souhaitées reçues comme paramètre.

:::info Information
`Moxios` n'intercepte pas un appel d'API immédiatement après que l'appel a été émis. Nous devons donc nous assurer qu'il n'y a pas d'intervalle de temps entre l'appel d'API et l'interception de l'appel d'API par moxios.

👉 Ceci peut être réalisé avec `moxios.wait()`.
:::

L'instance moxios appellera `install()` dans `beforeEach` et `uninstall()` dans `afterEach()`.

* ***moxios.install()***:  moxios va intercepter les requêtes faites par axios avant chaque test.
* ***moxios.uninstall()***:  moxios va être désinstallé après chaque test.

![Figure 1: Moxios](../../../static/img/architecture-template/moxiosinun.png)


Nous allons tester l'action `loadNotes` qui déclenche un appel API de type `get` pour récupérer la liste des notes. On prépare les données attendues de la réponse API `expectedResponse(note)` et on fait appel à la fonction `mockApiResponse`. Après avoir moqué la réponse API, nous avons dispatché le type d'action souhaité. nous récupérons notre state qui devrait être mis à jour avec `store getState()` et on termine par comparer les nouvelles données. 

![Figure 2: test load notes action creator](../../../static/img/architecture-template/testloadnotes.png)

## Lancement des tests
 
 Pour les tests d'intégration on passe par les mêmes procédures du test unitaire puisqu'on utilise le même framework `jest`. [Cliquez ici pour voir plus de details](http://localhost:3000/docs/tests/unit#lancement-des-tests)