---
id: rules
title: Les régles de migrations typescript
---

## Introduction

Avant de commencer, revoyons comment React et TypeScript fonctionnent ensemble. React est une «bibliothèque JavaScript pour la création d'interfaces utilisateur», tandis que TypeScript est un «sur-ensemble typé de JavaScript qui se compile en JavaScript brut». En les utilisant ensemble, nous construisons essentiellement nos interfaces utilisateur en utilisant une version typée de JavaScript.

La raison pour laquelle nous faisons cette migration serait pour obtenir les avantages d'un langage à typage statique (TypeScript) pour notre application. Cela signifie plus de sécurité et moins de bogues expédiés à l'avant.

## Stratégies de migration

La migration à grande échelle est une tâche complexe, et nous avons exploré quelques options pour passer de JavaScript à TypeScript:
 
 **1-Stratégie de migration hybride**: Migrez partiellement fichier par fichier, corrigez les erreurs de type et répétez jusqu'à ce que le projet complet soit migré. L' option de configuration `allowJS` nous permet de faire coexister les fichiers TypeScript et JavaScript dans le projet côte à côte, ce qui rend cette approche possible!
 Dans la stratégie de migration hybride, nous n'avons pas à interrompre le développement et pouvons migrer progressivement fichier par fichier. Cependant, à grande échelle, ce processus peut prendre beaucoup de temps. De plus, il sera nécessaire de former et d'intégrer des ingénieurs de différentes parties de l'organisation.

 **2-Migration tout-en-un**: Convertissez notre projet JavaScript complètement à l'aide de la bibliothéque `ts-migrate`. Cette bibliothéque remplace tous les fichiers .js/.jsx par .ts/.tsx et  ajoute des `anytypes` et des `@ts-ignore commentaires` pour que le projet se compile sans erreur, mais avec le temps, nous pourrons les remplacer par des types plus descriptifs.

 Une migration globale garantira que l'état de chaque fichier est le même, et les ingénieurs n'auront pas besoin de se souvenir où ils peuvent utiliser les fonctionnalités TypeScript. Mais le processus de migration totale d'une base de code volumineux et mature est un problème lourd et complexe.

## Stratégie de migration tout-en-un

ts-migrate est un outil de migration d'application frontale vers TypeScript. ts-migrate est conçu autour de projets Airbnb. À utiliser à vos risques et périls. ts-migrate est très utile. Cela rendra une base de code légitime et réduira un peu le coût de la migration.

### Installation
 
      yarn add --D ts-migrate

ou bien:

      npm install --save-dev ts-migrate

### Exécution ts-migrate
 
      npx ts-migrate-full folder

### Installer les fichiers typescript et @types

Nous devons installer typescript et @types fichiers. S'il n'y a pas de fichier @type, Nous devons créer global.d.ts pour les packages qui ne prennent pas en charge le typographie.

      yarn add -D typescript
      
### Supprimer ts-error, FIXME 

ts-migrate à mis ts-error et FIXME pour éviter les erreurs. La plupart des cas seront résolus en installant des fichiers @types pour les packages npm, donc ce que nous devons faire est de supprimer les commentaires.

### Mettre à jour le script npm

 ajouter .ts et en .tsx tant que fichier cible comme ci-dessous.

      "scripts": {
        ...
        "lint": "eslint 'src/**/*.{ts,tsx}'",
        "lint:prettier": "prettier --check './src/**/*.{js,ts,tsx}'"
      }

### Spécification des types

ts-migrates utilise `any` pour toutes les variables, ce qui n'est pas bon, mais cela a tout à fait du sens en tant que comportement d'un outil de migration car ts-migrate ne connaît pas notre projet. Donc il faut remplacer le typage par défaut de ts-migrate par les types des variables appropriées

## Stratégie de migration hybride

Pour rendre ce processus moins intimidant, nous allons le décomposer en étapes afin que nous puissons exécuter la migration par blocs individuels. Je trouve toujours cela utile pour entreprendre une tâche importante. Le choix de la stratégie de migration varie selon la complexité du projet et les modules à migrer. Pour ce là nous avons choisi la stratégie hybride.Voici toutes les étapes que nous prendrons pour migrer notre projet:

  **-1-**Ajouter TypeScript.

  **-2-**Ajouter `tsconfig.json`.

  **-3-**Commencez simplement.

  **-4-**Convertir tous les fichiers.

  **-6-**Déclaration des types des modules.

  **-7-**Augmenter la rigueur.

  **-8-**Nettoyer les raccourcis.

### Ajouter TypeScript au projet

Tout d'abord, nous devons ajouter TypeScript à notre projet

  
       yarn add typescript @types/node @types/react @types/react-dom @types/jest

Ou avec npm:

       npm install --save typescript @types/node @types/react @types/react-dom @types/jest

### Ajouter le tsconfig.json

Avant de pouvoir profiter de TypeScript, nous devons le configurer via le tsconfig.json. Nous devons supprimer `jsconfig` et générer `tsconfig`. Le moyen le plus simple pour nous de commencer est d'en créer un à l'aide de cette commande:

       npx tsc --init

Cela nous donne quelques notions de base.
Le compilateur TypeScript prend en charge un mélange de fichiers JavaScript et TypeScript si nous utilisons l'option du compilateur --allowJs
Nous n'avons pas encore interagi avec TypeScript. Nous avons pris les mesures nécessaires que pour préparer l'environnement. 

![Figure 1: ts-config](../../../static/img/architecture-template/tsconfig.png)

Le compilateur TypeScript prend en charge un mélange de fichiers JavaScript et TypeScript si nous utilisons l'option du compilateur --allowJs:

  - Les fichiers TypeScript sont compilés.

  - Les fichiers JavaScript sont simplement copiés dans le répertoire de sortie (après quelques vérifications de type simples).

Au début, il n'y a que des fichiers JavaScript. Ensuite, un par un, nous basculons les fichiers vers TypeScript. Pendant que nous le faisons, notre base de code continue d'être compilée.

![Figure 2: ts-config](../../../static/img/architecture-template/tsupdate.png)


### Commencez avec un composant simple

La beauté de TypeScript est que vous pouvez l'adopter progressivement. Nous pouvons commencer par  un composant simple pour notre première partie de cette migration. Pour convertir correctement cela, nous devons faire deux choses:

   **1:** Remplacez l'extension de fichier par `.tsx`.

![Figure 2: jsx name](../../../static/img/architecture-template/filenameJsx.png) 
                             
![Figure 4: tsx name](../../../static/img/architecture-template/filenameTsx.png)


   **2:** Ajouter l'annotation de type.

Le composant avant la migration:

   ![Figure 5: js component](../../../static/img/architecture-template/componentJs.png) 

Le composant après la migration (l'ajout de l'annotation de type)

   ![Figure 6: tsx component](../../../static/img/architecture-template/componentTs.png) 

Voici quelques autres notions à garder à l'esprit pendant la migration:

  **1-** Supprimez les erreurs TypeScript en ajoutant // @ts-ignore sur la ligne avant l'erreur.

  **2-** Si un fichier utilise jsx (ie <App />), l'extension de fichier doit être .tsx au lieu de.ts.

react-scripts détectera automatiquement les nouveaux changements et modifiera notre tsconfig.json. Et si tout va bien, notre projet restera en état de marche. 

### Convertir tous les fichiers

L'étape suivante consiste à faire ce que nous avons fait pour l'étape 3, mais pour tous les fichiers du projet. Si notre projet est plutôt volumineux, je suggère de le faire sur plusieurs itérations. Sinon, nous risquons de nous fatiguer.

Nous avons ajouté des fichiers de types sous `app/types`. Pour chaque module, nous initialisons les types nécessaires.

   ![Figure 7: app/types](../../../static/img/architecture-template/apptypes.png) 

Nous allons montrer un exemple pour le module note:

   ![Figure 8: note types](../../../static/img/architecture-template/notetypes.png)  


 -**Les services**: La migration des services consiste à modifier l'extension du fichier `.js` à `.ts` et ajouter le typage des fonctions.

   ![Figure 8: migration service](../../../static/img/architecture-template/migrationservice.png)

-**Les reducers**: La migration des reducers consiste à modifier l'extension du fichier `.js` à `.ts` et ajouter le typage des states initiaux, l'action ...

   ![Figure 9: migration reducer](../../../static/img/architecture-template/migrationreducer.png)  

-**Les actions**: La migration des actions consiste à modifier l'extension du fichier `.js` à `.ts` et ajouter le typage des fonctions.

   ![Figure 10: migration actions](../../../static/img/architecture-template/migrationactions.png) 

-**Les hooks**: La migration des hooks consiste à modifier l'extension du fichier `.js` à `.ts` et ajouter le typage des fonctions.
 
   ![Figure 11: migration actions](../../../static/img/architecture-template/migrationhooks.png) 


### Déclaration des types des modules

Lorsque nous utilisons une librairie/framework javascript non écrit en TypeScript, il nous faut le fichier .d.ts associé afin de pouvoir utiliser la pleine puissance de TypeScript : auto-completion, static type check, … Pour ajouter les types en tant que fichier devDependency, il faut lancer cette commande:

      yarn add -D @types/library_name
      
Alors que certaines bibliothèques JavaScript existantes ont des fichiers de définition de type , beaucoup ne le font pas. Donc c'est à nous de déclarer ces modules en ajoutant le fichier `global.d.ts`

   ![Figure 12: migration actions](../../../static/img/architecture-template/globaldts.png) 

:::info Information
Un fichier de définition (.d.ts) décrit du code écrit en javascript et décrit donc les objets, fonctions, … que le module expose.
:::
Nous devons maintenant supprimer les ts-ignore (à ce stade les ts-ignore semblent être résolu) et corriger les erreurs de types des modules.

Après avoir terminé cette étape, le plus dur est fait! Notre projet sera en TypeScript, mais nous devrons augmenter la rigueur pour profiter des avantages.

### Augmenter la rigueur du tsconfig.json

Nous sommes maintenant prêts à augmenter la rigueur en autorisant des règles plus strictes dans notre tsconfig.json. Heureusement, react-scripts nous informera de toutes erreurs de type lors de l'exécution de notre projet localement. Nous suivrons le processus comme ceci:

   **1-** Activer la règle.

   **2-** Démarrer le projet localement.

   **3-** Corriger les erreurs.

Une fois que nous avons fixé les types, dans le fichier tsConfig.json nous pouvons ajouter des régles plus strictes :

   ![Figure 13: migration actions](../../../static/img/architecture-template/tsconfigfinal.png) 

### Nettoyer les raccourcis

Si nous avons déja quelques @ts-ignore ou les types "any", le moment est venu de revenir en arrière pour corriger ces erreurs et minimiser les types `any`. Nous n'avons pas à faire tout cela en même temps, ni jamais, mais ce serait la dernière étape pour assurer une sécurité maximale du type dans notre projet.
