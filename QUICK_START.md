# 🚀 DÉMARRAGE RAPIDE - SMART OFFICE

## Pour l'entretien de stage - Janvier 2026

### Terminal 1 : Lancer le Backend Spring Boot

```bash
cd "c:\Users\rania\OneDrive\Desktop\tout\Stage\AppSpring"
mvn spring-boot:run
```

Attendez jusqu'à voir : **`Tomcat started on port 8082`**

---

### Terminal 2 : Lancer le Frontend React

```bash
cd "c:\Users\rania\OneDrive\Desktop\tout\Stage\AppSpring\smart-office-frontend"
npm run dev
```

Attendez jusqu'à voir : **`VITE vX.X.X ready in ...ms`**
Le frontend démarrera sur http://localhost:5173 ou http://localhost:5174

---

## ✅ Accéder à l'Application

### Frontend

```
http://localhost:5173
(ou http://localhost:5174 si le port est occupé)
```

### Console H2 (Base de données)

```
http://localhost:8082/h2-console
- JDBC URL: jdbc:h2:mem:smartoffice
- Username: sa
- Password: (vide)
```

---

## 📝 Scénario de Test Complet

1. **Créer une salle** :
   - Allez dans l'onglet "Salles"
   - Cliquez sur "Ajouter une Salle"
   - Remplissez : Nom, Capacité, Équipements
   - Cliquez "Créer la salle"

2. **Voir les salles** :
   - Les salles s'affichent en cartes sous le formulaire

3. **Créer une réservation** :
   - Allez dans l'onglet "Réservations"
   - Cliquez sur "Ajouter une Réservation"
   - Sélectionnez une salle
   - Remplissez : Nom du réservateur, Début, Fin
   - Cliquez "Créer la réservation"

4. **Voir les réservations** :
   - Les réservations s'affichent en cartes

5. **Supprimer** :
   - Bouton "Supprimer" sur chaque carte

---

## 🛠️ Architecture Présentable

### Backend

- ✅ Architecture en couches (Controller → Service → Repository)
- ✅ JPA + Hibernate pour la persistence
- ✅ H2 Database pour la démo
- ✅ APIs REST complètes
- ✅ Gestion des conflits de réservation (requête SQL avancée)
- ✅ CORS configuré pour le frontend

### Frontend

- ✅ React avec Hooks (useState, useEffect)
- ✅ Vite pour le build rapide
- ✅ Tailwind CSS pour le design moderne
- ✅ Design Dashboard professionnel
- ✅ Gestion d'erreurs complète
- ✅ États de chargement (Loading...)
- ✅ Rafraîchissement automatique après actions

---

## 📊 Points Clés à Mentionner en Entretien

1. **Fullstack** : J'ai créé une application complète du backend au frontend
2. **Modernité** : Utilisation de technologies actuelles (React 19, Spring Boot 4, Vite, Tailwind CSS)
3. **Qualité** : Code bien structuré avec gestion d'erreurs et états de chargement
4. **Détection de conflits** : Implémentation d'une logique métier avancée (vérification des chevauchements)
5. **User Experience** : Interface intuitive et responsive

---

## 🐛 En cas de problème

**Le frontend ne charge pas les salles ?**

- Vérifiez que le backend est en cours d'exécution (port 8082)
- Ouvrez F12 → Console pour voir les erreurs
- Vérifiez qu'il n'y a pas d'erreur de CORS

**H2-Console ?**
Accessible depuis http://localhost:8082/h2-console

**Port déjà utilisé ?**

- Modifiez `application.properties` pour le backend (changer port 8082)
- Modifiez `vite.config.js` pour le frontend (changer port 5173)

---

## 💾 Fichiers Importants

Backend:

- `/src/main/java/com/example/AppSpring/controller/` → APIs
- `/src/main/java/com/example/AppSpring/service/` → Logique
- `/src/main/resources/application.properties` → Configuration

Frontend:

- `/smart-office-frontend/src/App.jsx` → Composant principal
- `/smart-office-frontend/src/components/` → Composants
- `/smart-office-frontend/tailwind.config.js` → Styles

---

**Prêt pour l'entretien ! 🎉**
