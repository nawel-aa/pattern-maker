# Pattern Maker 🧶

**Un générateur de patrons de pull raglan, sur mesure.**
On choisit la forme de son pull, sa laine et ses points. L'application calcule le patron correspondant et le prépare en PDF, prêt à tricoter.

> 🚧 Projet en cours de développement. Voir [l'onglet projet](https://github.com/users/nawel-aa/projects/3).

---

## Pourquoi ce projet ?

Pour créer un patron de tricot à sa taille, sa laine ou ses envies, il faut souvent faire tous les calculs à la main : nombre de mailles, diminutions, longueurs… Pattern Maker automatise ces calculs à partir de quelques choix simples.

C'est aussi un **projet personnel d'apprentissage**. Je m'en sers pour progresser en **TypeScript** et en **React** sur un cas concret, avec une vraie logique métier, des maquettes réalisées en amont et une attention particulière portée à l'accessibilité.

## Fonctionnalités prévues

Le parcours se déroule en trois étapes, avec un aperçu du pull qui se met à jour en direct :

1. **Forme** : taille (du XS au 5XL, ou à partir de ses propres mesures), aisance, longueur du corps et des manches, forme des manches, col et bordures.
2. **Échantillon** : laine, aiguilles et échantillon (nombre de mailles et de rangs), qui servent de base aux calculs.
3. **Points** : choix du point pour le corps et pour les manches (jersey, point de riz, côtes, point mousse…), avec leur diagramme.

À la fin du parcours, un **récapitulatif** affiche le niveau de difficulté et les chiffres clés. On peut alors **télécharger le patron en PDF**.

L'interface est pensée pour le grand écran comme pour le mobile.

## Stack technique

- [Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Vitest](https://vitest.dev) (mode navigateur, avec Playwright) pour les tests
- Déployé sur [Vercel](https://vercel.com)

## Méthode de travail

- **Maquettes d'abord** : chaque écran et chaque composant a été conçu avant d'être développé, avec une charte graphique dédiée.
- **Une branche par fonctionnalité**, intégrée par pull request.
- **Commits structurés**, préfixés par leur type et le numéro de la fonctionnalité, par exemple `[feat] (4): Create button component`.
- **Tests** : les composants sont testés dans un vrai navigateur, et les calculs du patron le seront aussi, pour garantir des patrons justes et éviter les régressions.
- **Accessibilité** : HTML sémantique, navigation au clavier, focus visible, attributs ARIA et contrastes suffisants.

## Autrice

Nawel Aammar · [LinkedIn](https://www.linkedin.com/in/nawel-aammar/)

## Licence

Ce projet est distribué sous licence [GNU Affero General Public License v3](LICENSE), version 3 uniquement (`AGPL-3.0-only`).
