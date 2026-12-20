# TrocLivres Campus

Application mobile de prêt et d'échange de livres entre étudiants d'un même établissement (manuels, romans, polycopiés), avec suivi des emprunts et des retours.

Projet de Développement Mobile avec React Native - 4IIR - EMSI

Enseignante : Pr. AZROUMAHLI Chaimae

## Membres
- SABAR Fatiha 
- ERRAMI Mohamed Taha

## Fonctionnalités
- Inscription, connexion et déconnexion (session conservée)
- Catalogue de démonstration (30 livres) avec recherche insensible aux accents, filtres par matière/disponibilité et favoris par compte
- Ajout, modification et suppression d'un livre
- Récupération des infos d'un livre par ISBN (API Open Library)
- Demandes d'emprunt, suivi des prêts et des retours
- Bonus prévus : scan du code-barres, mode sombre

## Technologies
React Native (Expo), JavaScript, React Navigation, AsyncStorage, API Open Library

## Installation
```
git clone https://github.com/Fatihasb/RN_Projet_TrocLivres.git
cd RN_Projet_TrocLivres
npm install
```

## Lancement
```
npx expo start
```
Scanner le QR code avec l'application Expo Go.

Pour lancer la version web :
```
npm run web
```

## Documentation
Le cahier des charges et les autres documents sont dans le dossier `docs/`.
