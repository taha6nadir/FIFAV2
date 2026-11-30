# FIFA Manager

Application web de gestion des compétitions de football : championnats, clubs, joueurs et matchs. Le projet est réalisé dans le cadre du TP9 **React / Redux / FIFA**.

Les données initiales sont récupérées depuis l’API publique [worldcup26.ir](https://worldcup26.ir/) et stockées dans le store Redux. Les ajouts, modifications et suppressions restent locaux côté client.

## Fonctionnalités

- Authentification : connexion, inscription et déconnexion.
- Tableau de bord avec statistiques et liste des 5 prochains matchs.
- Gestion des championnats : liste, détails, ajout et modification.
- Gestion des clubs : liste, détails, ajout et modification.
- Gestion des joueurs : liste, détails, ajout et modification.
- Gestion des matchs : liste, détails, ajout et modification.
- Recherche, filtres et tri sur les pages de liste.
- Filtre des clubs par championnat et par nombre de joueurs.
- Middlewares Redux : **Redux Thunk** et `loggerMiddleware` personnalisé.
- Routage React Router et composants connectés avec `useSelector` / `useDispatch`.

## Technologies

- React
- Redux
- Redux Thunk
- React Router
- CSS

## Démarrage

```bash
npm install
npm start
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

Pour générer la version de production :

```bash
npm run build
```

## Connexion

Le compte administrateur fourni par défaut est :

```text
Nom d’utilisateur : admin
Mot de passe      : admin123
```

Il est aussi possible de créer un nouveau compte depuis la page d’inscription.

## API utilisée

Les données proviennent de :

```text
https://worldcup26.ir/
```

Les championnats suivis sont :

| Slug | Championnat | Pays |
| --- | --- | --- |
| `eng.1` | Premier League | Angleterre |
| `esp.1` | LALIGA | Espagne |
| `fra.1` | Ligue 1 | France |
| `ita.1` | Serie A | Italie |

## Routes principales

| Route | Page |
| --- | --- |
| `/` | Tableau de bord |
| `/about` | À propos |
| `/login` | Connexion |
| `/register` | Inscription |
| `/logout` | Déconnexion |
| `/leagues` | Liste des championnats |
| `/leagues/:id` | Détail d’un championnat |
| `/clubs` | Liste des clubs |
| `/clubs/:id` | Détail d’un club |
| `/players` | Liste des joueurs |
| `/players/:id` | Détail d’un joueur |
| `/matchs` | Liste des matchs |
| `/matchs/:id` | Détail d’un match |

Les routes d’ajout et de modification utilisent les suffixes `/ajouter` et `/:id/modifier`.

## Captures d’écran

Les images ci-dessous sont affichées directement dans le README.

### Authentification

<p align="center">
  <img src="docs/screenshots/01-login.png" alt="Page de connexion" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/02-register.png" alt="Page d’inscription" width="800">
</p>

### Tableau de bord

<p align="center">
  <img src="docs/screenshots/03-dashboard.png" alt="Tableau de bord" width="800">
</p>

### Championnats

<p align="center">
  <img src="docs/screenshots/04-leagues.png" alt="Liste des championnats" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/05-league-details.png" alt="Détail d’un championnat" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/13-add-league.png" alt="Formulaire d’ajout d’un championnat" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/14-edit-league.png" alt="Formulaire de modification d’un championnat" width="800">
</p>

### Clubs

<p align="center">
  <img src="docs/screenshots/06-clubs.png" alt="Liste des clubs" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/07-club-details.png" alt="Détail d’un club" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/15-add-club.png" alt="Formulaire d’ajout d’un club" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/16-edit-club.png" alt="Formulaire de modification d’un club" width="800">
</p>

### Joueurs

<p align="center">
  <img src="docs/screenshots/08-players.png" alt="Liste des joueurs" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/09-player-details.png" alt="Détail d’un joueur" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/17-add-player.png" alt="Formulaire d’ajout d’un joueur" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/18-edit-player.png" alt="Formulaire de modification d’un joueur" width="800">
</p>

### Matchs

<p align="center">
  <img src="docs/screenshots/10-matchs.png" alt="Liste des matchs" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/11-match-details.png" alt="Détail d’un match" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/19-add-match.png" alt="Formulaire d’ajout d’un match" width="800">
</p>

<p align="center">
  <img src="docs/screenshots/20-edit-match.png" alt="Formulaire de modification d’un match" width="800">
</p>

### À propos

<p align="center">
  <img src="docs/screenshots/12-about.png" alt="Page à propos" width="800">
</p>
