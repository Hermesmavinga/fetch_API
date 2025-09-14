# 📘 Documentation de l’API JSON Server – Ressource `users`

## 🔗 http://localhost:3000/users


---

## 📂 Structure des données

Chaque utilisateur est représenté par un objet avec les champs suivants :

| Champ     | Type     | Description                          |
|-----------|----------|--------------------------------------|
| `id`      | Integer  | Identifiant unique de l’utilisateur  |
| `name`    | String   | Nom complet                          |
| `email`   | String   | Adresse email                        |
| `role`    | String   | Rôle dans le système (`admin`, `editor`, `viewer`) |
| `active`  | Boolean  | Statut d’activité (`true` ou `false`) |

---

## 🔍 Endpoints disponibles

### 1. `GET /users`
Récupère tous les utilisateurs.

### 2. `GET /users/:id`
Récupère un utilisateur par son ID.

**Exemple :**



### 3. `POST /users`
Crée un nouvel utilisateur.

**Exemple :**
```json
POST /users
Content-Type: application/json

{
  "name": "Nadia",
  "email": "nadia@example.com",
  "role": "editor",
  "active": true
}


PUT /users/3
Content-Type: application/json

{
  "id": 3,
  "name": "Jean-Paul",
  "email": "jeanpaul@example.com",
  "role": "editor",
  "active": true
}




## commande pour lancer le serveur : json-server --watch db.json


