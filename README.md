# 🎨 TP 9 - Client React pour API REST Bancaire

## 📖 Vue d'ensemble du projet

Application web moderne et élégante développée avec React pour interagir avec l'API REST de gestion de comptes bancaires. Cette interface utilisateur offre une expérience visuelle premium avec des animations fluides, des effets de glassmorphism et un design responsive optimisé.

## ✨ Fonctionnalités principales

- 🎯 **Interface CRUD complète** : Créer, lire, modifier et supprimer des comptes bancaires
- 🎨 **Design moderne** : Gradients colorés, animations fluides et effets visuels avancés
- 📱 **Responsive** : Interface adaptative pour tous les types d'écrans
- 🔍 **Recherche en temps réel** : Filtrage des comptes par ID
- ⚡ **Performance optimisée** : Chargement rapide et transitions fluides
- 🎭 **Glassmorphism** : Effets de verre et backdrop blur modernes
- 💫 **Animations** : Transitions et animations CSS personnalisées
- 🔄 **Mise à jour en temps réel** : Synchronisation automatique avec le backend

## 🛠️ Stack technologique

| Technologie | Version | Usage |
|-------------|---------|-------|
| **React** | 19.2.0 | Framework frontend |
| **React DOM** | 19.2.0 | Rendu React |
| **Axios** | 1.13.1 | Client HTTP |
| **Bootstrap** | 5.3.8 | Framework CSS |
| **Bootstrap Icons** | 1.11.3 | Bibliothèque d'icônes |
| **Tailwind CSS** | 3.x | Utilitaires CSS |
| **Google Fonts (Inter)** | Latest | Typographie moderne |

## 🚀 Démarrage rapide

### Prérequis
- Node.js 16+ et npm/yarn
- Backend Spring Boot en cours d'exécution sur le port 8082

### Installation

```bash
# Cloner le projet
git clone <repository-url>

# Naviguer vers le dossier
cd "TP 9  Client React pour API REST"

# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm start
```

L'application sera accessible sur `http://localhost:3000`

### Scripts disponibles

```bash
npm start      # Lance le serveur de développement
npm build      # Crée une version de production
npm test       # Lance les tests unitaires
npm eject      # Éjecte la configuration (irréversible)
```

## 🔗 Intégration avec le Backend

### Configuration API

Le fichier `src/config.js` contient l'URL de base de l'API :

```javascript
const API_BASE_URL = "http://localhost:8082/banque";
```

### Endpoints utilisés

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/comptes` | Récupère tous les comptes |
| `POST` | `/comptes` | Crée un nouveau compte |
| `PUT` | `/comptes/{id}` | Met à jour un compte existant |
| `DELETE` | `/comptes/{id}` | Supprime un compte |

## 🎨 Caractéristiques du design

### 1. **Palette de couleurs**
- Gradients violet/rose/bleu pour le fond
- Dégradés personnalisés pour les boutons et cartes
- Couleurs sémantiques pour les états (succès, erreur, etc.)

### 2. **Composants UI**

#### Navbar
- Design glassmorphism avec backdrop blur
- Logo animé avec gradient
- Affichage de la date actuelle
- Effet de transparence et bordures subtiles

#### Formulaire de création
- Inputs modernes avec focus states
- Validation en temps réel
- Icônes contextuelles (💰, 📅, 💳)
- Bouton avec effet de gradient et hover

#### Liste des comptes
- Table responsive avec design moderne
- En-tête avec gradient violet-bleu
- Badges colorés pour les types de comptes
- Animations d'apparition séquencées
- Boutons d'action avec effets hover

#### Modal d'édition
- Overlay avec backdrop blur
- Design arrondi moderne
- Fermeture par clic externe
- Animations d'entrée/sortie

### 3. **Animations CSS**

```css
- fadeInUp      : Animation d'apparition en fondu
- slideInLeft   : Glissement depuis la gauche
- bounceIn      : Effet de rebond
- pulse         : Pulsation continue
- blob          : Animation de blobs flottants
- shimmer       : Effet de brillance
```

### 4. **Effets visuels**

- **Glassmorphism** : Transparence avec flou d'arrière-plan
- **Hover effects** : Transformations et ombres au survol
- **Gradient text** : Textes avec dégradés de couleurs
- **Animated background** : Blobs animés en arrière-plan
- **Custom scrollbar** : Barre de défilement stylisée

## 📂 Structure du projet

```
src/
├── App.js                      # Composant principal
├── App.css                     # Styles globaux et animations
├── index.js                    # Point d'entrée React
├── index.css                   # Styles de base et utilitaires
├── config.js                   # Configuration API
├── components/
│   ├── CompteForm.js          # Formulaire de création
│   └── CompteList.js          # Liste et édition des comptes
└── public/
    ├── index.html             # Template HTML
    ├── manifest.json          # Métadonnées PWA
    └── robots.txt             # Configuration SEO
```

## 🎯 Composants détaillés

### CompteForm
Formulaire de création de compte bancaire avec :
- Input pour le solde (€)
- Sélecteur de date
- Menu déroulant pour le type de compte
- Validation des champs
- Feedback visuel pendant la soumission

### CompteList
Tableau de gestion des comptes avec :
- Barre de recherche par ID
- Affichage paginé et responsive
- Actions d'édition et suppression
- Modal d'édition intégré
- États de chargement et vide

## 🔧 Fonctionnalités techniques

### Gestion d'état
- `useState` pour l'état local des composants
- `useEffect` pour les effets de bord
- `useCallback` pour l'optimisation des fonctions

### Communication API
```javascript
// Exemple de création de compte
axios.post(`${API_BASE_URL}/comptes`, compte)
    .then(response => {
        // Succès
    })
    .catch(error => {
        // Gestion d'erreur
    });
```

### Responsive Design
- Grid CSS pour la mise en page
- Breakpoints Tailwind (sm, md, lg, xl)
- Composants adaptatifs mobile-first

## 🎨 Personnalisation

### Modifier les couleurs

Dans `src/index.css` et `src/App.css`, vous pouvez ajuster les gradients :

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Changer l'URL de l'API

Dans `src/config.js` :

```javascript
const API_BASE_URL = "http://votre-serveur:port/banque";
```

## 🐛 Résolution de problèmes

### Le frontend ne peut pas se connecter au backend
1. Vérifiez que le backend est en cours d'exécution sur `http://localhost:8082`
2. Vérifiez la configuration CORS dans le backend
3. Consultez la console du navigateur pour les erreurs

### Erreurs de compilation
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 déjà utilisé
```bash
# Utiliser un autre port
PORT=3001 npm start
```

## 📸 Captures d'écran

### Interface principale
*Design moderne avec gradient de fond et cartes glassmorphism*

### Formulaire de création
*Interface intuitive avec validation en temps réel*

### Liste des comptes
*Table responsive avec actions rapides*

### Modal d'édition
*Édition en place avec overlay élégant*

## 🌐 Compatibilité navigateurs

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📝 Notes de développement

### Améliorations futures possibles
- [ ] Pagination côté serveur
- [ ] Filtres avancés (par type, montant, date)
- [ ] Export des données (CSV, PDF)
- [ ] Graphiques de statistiques
- [ ] Mode sombre/clair
- [ ] Authentification utilisateur
- [ ] Historique des transactions

## 🔒 Sécurité

- Validation des entrées côté client
- Sanitization des données avant envoi
- Gestion sécurisée des erreurs
- Protection CSRF via configuration backend

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est développé dans un cadre éducatif.

## 👨‍💻 Auteur

Développé avec ❤️ pour le TP 9 - Client React pour API REST

## 🔗 Liens utiles

- [Documentation React](https://react.dev/)
- [Documentation Axios](https://axios-http.com/)
- [Documentation Bootstrap](https://getbootstrap.com/)
- [Documentation Tailwind CSS](https://tailwindcss.com/)
- [Backend Spring Boot - TP 8](../TP%208%20%20Spring%20@RestController)
## Vedio


https://github.com/user-attachments/assets/1137a41f-7c3e-4076-ac23-8a96a0f07b0a



---

⭐ Si vous aimez ce projet, n'hésitez pas à lui donner une étoile !
