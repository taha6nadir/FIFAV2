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

### Connexion

![Page de connexion](docs/screenshots/01-login.png)

### Inscription

![Page d’inscription](docs/screenshots/02-register.png)

### Tableau de bord

![Tableau de bord](docs/screenshots/03-dashboard.png)

### Championnats

![Liste des championnats](docs/screenshots/04-leagues.png)

### Détail d’un championnat

![Détail du championnat](docs/screenshots/05-league-details.png)

### Clubs

![Liste des clubs](docs/screenshots/06-clubs.png)

### Détail d’un club

![Détail du club](docs/screenshots/07-club-details.png)

### Joueurs

![Liste des joueurs](docs/screenshots/08-players.png)

### Détail d’un joueur

![Détail du joueur](docs/screenshots/09-player-details.png)

### Matchs

![Liste des matchs](docs/screenshots/10-matchs.png)

### Détail d’un match

![Détail du match](docs/screenshots/11-match-details.png)

### À propos

![Page à propos](docs/screenshots/12-about.png)
