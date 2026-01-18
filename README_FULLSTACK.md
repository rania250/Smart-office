# Smart Office - Application Fullstack

Une application complète de gestion de salles de réunion avec backend Spring Boot et frontend React + Vite + Tailwind CSS.

## 📋 Architecture

- **Backend** : Spring Boot 4.0.1 (Port: 8082)
- **Frontend** : React 19 + Vite + Tailwind CSS (Port: 5173)
- **Base de données** : H2 (en mémoire)

## 🚀 Démarrage Rapide

### Étape 1 : Lancer le Backend Spring Boot

```bash
cd c:\Users\rania\OneDrive\Desktop\tout\Stage\AppSpring
mvn spring-boot:run
```

Ou avec le batch Windows :

```bash
.\mvnw.cmd spring-boot:run
```

**Attendez le message** : `Tomcat started on port 8082`

### Étape 2 : Lancer le Frontend React

Dans un **nouveau terminal** :

```bash
cd c:\Users\rania\OneDrive\Desktop\tout\Stage\AppSpring\smart-office-frontend
npm run dev
```

Le frontend sera disponible à : **http://localhost:5173**

## 📚 Fonctionnalités

### Gestion des Salles

- ✅ Voir toutes les salles disponibles
- ✅ Créer une nouvelle salle (nom, capacité, équipements)
- ✅ Supprimer une salle
- ✅ Affichage en cartes élégantes

### Gestion des Réservations

- ✅ Voir toutes les réservations
- ✅ Créer une nouvelle réservation (salle, utilisateur, début, fin)
- ✅ Détection automatique des conflits de réservation
- ✅ Annuler une réservation
- ✅ Rafraîchissement automatique après chaque action

## 🔌 APIs Backend

### Salles

```
GET    /api/rooms              → Liste toutes les salles
GET    /api/rooms/{id}         → Détails d'une salle
POST   /api/rooms              → Créer une nouvelle salle
PUT    /api/rooms/{id}         → Modifier une salle
DELETE /api/rooms/{id}         → Supprimer une salle
```

### Réservations

```
GET    /api/bookings           → Liste toutes les réservations
GET    /api/bookings/{id}      → Détails d'une réservation
POST   /api/bookings           → Créer une nouvelle réservation
DELETE /api/bookings/{id}      → Supprimer une réservation
```

## 🛠️ Console H2

Accédez à la base de données en direct :

```
http://localhost:8082/h2-console
```

- **JDBC URL** : `jdbc:h2:mem:smartoffice`
- **Username** : `sa`
- **Password** : (vide)

## 📁 Structure du Projet

```
AppSpring/
├── src/main/java/com/example/AppSpring/
│   ├── config/CorsConfig.java        (Configuration CORS)
│   ├── controller/                   (APIs REST)
│   ├── service/                      (Logique métier)
│   ├── repository/                   (Accès données)
│   ├── entity/                       (Modèles JPA)
│   └── AppSpringApplication.java
└── src/main/resources/

smart-office-frontend/
├── src/
│   ├── components/
│   │   ├── RoomList.jsx             (Liste des salles)
│   │   ├── AddRoomForm.jsx          (Formulaire création salle)
│   │   ├── BookingList.jsx          (Liste des réservations)
│   │   └── AddBookingForm.jsx       (Formulaire création réservation)
│   ├── App.jsx                      (Application principale)
│   └── index.css                    (Directives Tailwind)
├── vite.config.js
└── tailwind.config.js
```

## ✨ Fonctionnalités Bonus

- 🎨 Design moderne avec Tailwind CSS
- ⏳ États de chargement (spinners)
- ⚠️ Gestion complète des erreurs
- 🔄 Rafraîchissement automatique après ajout/suppression
- 📱 Interface responsive
- 🌐 CORS configuré pour la communication frontend-backend

## 🐛 Dépannage

### Le frontend ne se connecte pas au backend

1. Vérifiez que le backend est bien en cours d'exécution (port 8082)
2. Vérifiez la configuration CORS dans `CorsConfig.java`
3. Vérifiez les logs du navigateur (F12 → Console)

### La base de données est vide

C'est normal ! H2 fonctionne en mémoire et se réinitialise à chaque redémarrage. Créez des données via l'interface.

### Erreur de port

Si le port 5173 ou 8082 est occupé, modifier les fichiers de configuration.

## 👥 Auteur

Développé pour un entretien de stage Master 1 - Janvier 2026

---

**Bon entretien ! 🎉**
