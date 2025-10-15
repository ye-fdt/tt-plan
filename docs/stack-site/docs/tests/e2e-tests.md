---
id: e2e
title: Test end to end
---

## Introduction

Le test de bout en bout est une technique utilisé pour vérifier si une application(site internet, application web /mobile...) se comporte comme prévu du début à la fin. Le testeur doit se mettre dans la place d’un utilisateur et dérouler les tests comme s’il utilisait véritablement l’outil mis à la disposition. Cette technique permet de valider le fonctionnement du front. Mais aussi de vérifier son intégration avec le back-office et les autres webservices. Avec le test end-to-end on peut simuler des scénarios réels comme l’interaction entre le matériel, les réseaux et les bases de données. Il n’est pas nécessaire de bricoler les activités internes des composants, il faut juste écrire des tests plus propres et plus précis. Les utilisateurs finaux ne sont pas intéressés par les détaisent internes des composants, mais ils sont intéressés par ce qu’ils voient.

:::info Information
👉 Pour lancer nos tests de bout en bout, nous utilisons le framework `Cypress`.
:::

:::tip Cypress
Cypress est un framework de test JavaScript de bout en bout qui facilite la configuration, l’écriture, l’exécution et le débogage des tests dans le navigateur. Il est livré avec son propre tableau de bord qui permet de contrôler l’état des tests.
:::


## Configuration

Après l'installation du `Cypress` dans notre projet, le dossier `cypress` et le fichier `cypress.json` sont ajoutés directement sous le projet `react-app`.
Dans chaque test, `cypress` devra visiter une page de notre application.

Cypress fournit une option de configuration, dans le fichier de configuration `cypress.json` on ajoute notre `baseUrl`. Cela va automatiquement préfixer la commande `cy.visit()` avec cette `baseUrl`. (Nous allons voir plus de détails sur cette commande).

![Figure 1: Tester l'existance des élements](../../../static/img/architecture-template/baseUrl.png)

:::info Information
Chaque fois qu'on modifie le fichier de configuration, Cypress se redémarrera automatiquement et tuera tous les navigateurs ouverts.
:::

Pour ajouter un nouveau fichier de test il suffit d'exécuter la commande ci-dessous, le fichier va être ajouté sous `cypress/integration` ou bien le créer manuellement:

      touch cypress/integration/new_test.spec.js

## Exemples de code

Pour visiter la page d'accueil de notre application, là où les tests vont commencer, partons par le même principe que jest, nous ajoutons `cy.visit()` dans notre `beforeEach()`.

Nous avons créé un nouveau fichier sous `cypress/utils/index.js` dans lequel nous ajoutons les deux fonctions du `login` et `logout` ses fonctions sera utilisé dans la plupart de nos tests. 

![Figure 2: Visiter la page d'accueil](../../../static/img/architecture-template/cy.visit.png)

- ***cy.visit()*** : Permets de visiter une page web(Par défaut c'est la `baseurl` fixée dans le fichier de configuration).

Nous ajoutons la propriété "data-test" dans nos composant(peut être déjà ajouté dans les tests précédents).

![Figure 3: Visiter la page d'accueil](../../../static/img/architecture-template/linktopage.png)

Pour accéder aux élement de la page visités, on utilise `cy Get()`:

* ***cy.get()***: sélectionner un élément basé sur:
   - une classe CSS
   - id
   - autre propriéte comme `data-test` (exemple)

:::info Information
👉 Pour trouver un élément par son contenu, nous utilisons `cy.contains()`
:::

* ***cy.wait()***: Attendre une durée en millisecondes ou attendre une ressource spécifique à résoudre avant de passer à la commande suivante.
* ***cy.request()***: pour faire des requêtes HTTP.
* ***cy.exec()***: pour faire des requêtes HTTP.
Le remplissage des formulaires se fait comme ceci:

![Figure 4: Les forms](../../../static/img/architecture-template/cy.form.png)

* ***cy.type()***: Le texte passé à .type() sera saisi dans le DOM..
* ***cy.clear()***: Effacer le texte saisit.
* ***delay***: Délai après chaque pression de touche.
* ***cy.screenshot()***: Prendre une capture d'écran sur la page courante(les captures se trouvent sous `cypress/screenshots`)
## Lancement des tests

### Mode navigateur

Pour lancer les tests en mode navigation, il suffit juste d'exécuter cette ligne de commande:

     yarn run e2e

Cette commande lance le `cypress test runner` dans lequel on trouve la liste de nos fichiers de tests sous `cypress/integration`:

![Figure 5: Cypress runner](../../../static/img/architecture-template/cypressrunner.png)

Lorsque Cypress est initialement exécutée à partir du test Runner, nous pouvons choisir d'exécuter Cypress dans un certain nombre de navigateurs.:::info Information
`👉Cypress` détecte automatiquement les navigateurs disponibles sur notre système d'exploitation. nous pouvons changer de navigateur dans le `Test Runner` en utilisant le menu déroulant dans le coin supérieur droit:

![Figure 6: Navigator menu](../../../static/img/architecture-template/navigatormenu.png)
:::

Après de fixer le navigateur souhaité, un simple click sur l'un des tests dans le `test runner`, cypress ouvre le test dans le navigateur souhaité.

![Figure 7: Lancemet du navigateur](../../../static/img/architecture-template/cy.page.png)

Si cypress détecte une erreur, il imprimera le message dans le compilateur gauche de la page.

![Figure 8: Lancemet du navigateur avec erreur](../../../static/img/architecture-template/cy.error.png)

### Mode terminal

Pour lancer les tests en mode terminal, il suffit juste d'exécuter cette ligne de commande:

     yarn cypress run

Cette commande permet d'exécuter tous les tests un par un sans parcourir l'application dans le navigateur et affiche un tableau récapitulatif.

Si cypress détecte une erreur, il spécifie le test échoué: 

![Figure 9: Detecter une erreur](../../../static/img/architecture-template/cy.test.png)

Si un test passe correctement, cypress imprimera ce message:

![Figure 10: Test correcte](../../../static/img/architecture-template/cy.testsuccess.png)

La sortie standard comprend des détails et des résumés de nos tests pour chaque fichier, nous pouvons voir également un résumé en bas indiquant les tests échoués et réussis.
![Figure 11: Tableau récaputilatif](../../../static/img/architecture-template/cy.finish.png)

Toutes les captures d'écran prises pendant le test lors d'échecs se trouvent sous `cypress/screenshots`. Un dossier sera créé prenant le nom du fichier de test dans lequel on trouve la capture de l'erreur.

![Figure 12: Screenshots](../../../static/img/architecture-template/screenshots.png)

Les vidéos enregistrées des tests échoués et réussis se trouvent sous `cypress/videos`.

![Figure 13: Videos](../../../static/img/architecture-template/videos.png)

Voici un exemple de vidéo capturé.
<iframe width="675" height="380" src="../../../static/video/note_add.spec.js.mp4" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
