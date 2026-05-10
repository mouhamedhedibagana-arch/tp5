# TP5 - Système de gestion de tâches avec GraphQL

**Matière :** SoA et Microservices | **Enseignant :** Dr. Salah Gontara | **Classe :** 4Info

## Objectifs
- Configurer et utiliser GraphQL avec Node.js et Express
- Créer un schéma GraphQL et des résolveurs pour gérer les tâches

## Installation

```bash
npm install
node index.js
# Ouvrir http://localhost:5000/graphql (Apollo Sandbox)
```

## Requêtes GraphQL

### Récupérer toutes les tâches
```graphql
{ tasks { id title description completed duration } }
```

### Ajouter une tâche
```graphql
mutation {
  addTask(title: "Nouvelle tâche", description: "Description", completed: false, duration: 30) {
    id title duration
  }
}
```

### Marquer comme terminée
```graphql
mutation { completeTask(id: "1") { id title completed } }
```

### Changer la description
```graphql
mutation { changeDescription(id: "1", description: "Nouvelle description") { id description } }
```

### Supprimer une tâche
```graphql
mutation { deleteTask(id: "1") }
```

## Structure

```
tp5-graphql/
├── index.js           # Serveur Apollo + Express
├── taskSchema.gql     # Schéma GraphQL (avec duration)
├── taskSchema.js      # Chargement du schéma
├── taskResolver.js    # Resolvers (Query + Mutations)
└── package.json
```
