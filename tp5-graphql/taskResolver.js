// taskResolver.js
let tasks = [
  {
    id: '1',
    title: 'Développement Front-end pour Site E-commerce',
    description: 'Créer une interface utilisateur réactive en utilisant React et Redux pour un site e-commerce.',
    completed: false,
    duration: 120,
  },
  {
    id: '2',
    title: 'Développement Back-end pour Authentification Utilisateur',
    description: "Implémenter un système d'authentification et d'autorisation pour une application web en utilisant Node.js, Express, et Passport.js",
    completed: false,
    duration: 90,
  },
  {
    id: '3',
    title: 'Tests et Assurance Qualité pour Application Web',
    description: 'Développer et exécuter des plans de test et des cas de test complets.',
    completed: false,
    duration: 60,
  },
];

const taskResolver = {
  Query: {
    // Étape 10 : récupérer toutes les tâches
    task: (_, { id }) => tasks.find((task) => task.id === id) || null,
    tasks: () => tasks,
  },
  Mutation: {
    // Étape 10 : ajouter une nouvelle tâche (avec duration - Étape 11)
    addTask: (_, { title, description, completed, duration }) => {
      const task = {
        id: String(tasks.length + 1),
        title,
        description,
        completed,
        duration: duration ?? null,
      };
      tasks.push(task);
      return task;
    },

    // Étape 10 : marquer une tâche comme terminée
    completeTask: (_, { id }) => {
      const taskIndex = tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        tasks[taskIndex].completed = true;
        return tasks[taskIndex];
      }
      return null;
    },

    // Étape 12 : changer la description
    changeDescription: (_, { id, description }) => {
      const taskIndex = tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        tasks[taskIndex].description = description;
        return tasks[taskIndex];
      }
      return null;
    },

    // Étape 13 : supprimer une tâche
    deleteTask: (_, { id }) => {
      const taskIndex = tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        return true;
      }
      return false;
    },
  },
};

module.exports = taskResolver;
