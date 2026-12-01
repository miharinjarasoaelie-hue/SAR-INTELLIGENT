# SAR INTELLIGENT — PLAN DE DÉVELOPPEMENT

## 1. Objectif
Développer une application Android permettant de surveiller le marché XAUUSD et de piloter un moteur de trading automatisé connecté à un compte Exness MT5 Raw Spread.

## 2. Configuration initiale
- Marché : XAUUSD (Gold)
- Timeframe : M1
- Broker : Exness
- Compte : Raw Spread
- Volume : lot fixe, valeur initiale envisagée 0.01
- Stratégie : Stop & Reverse (SAR)
- Gestion : Break-even puis trailing ATR
- Environnement initial : compte démo

## 3. Architecture
- android_app : application Android
- trading_engine : moteur d'analyse et de trading Python
- server : API sécurisée et communication
- database : stockage des données et historiques
- docs : documentation du projet

## 4. Phases de développement
1. Organisation du projet et documentation.
2. Analyse du marché en lecture seule : cotations et indicateurs.
3. Backtests et validation de la stratégie.
4. Connexion à MT5 et exécution en compte démo.
5. Tests de sécurité, robustesse et récupération après déconnexion.
6. Activation réelle uniquement après validation explicite.

## 5. Règles de sécurité
- Aucun ordre réel pendant les premières phases.
- Pas de martingale.
- Contrôle du risque avant chaque ordre.
- Protection contre les doubles ordres.
- Vérification des positions et ordres auprès du serveur MT5.
- Identifiants et mots de passe jamais stockés dans l'application Android.
- Arrêt d'urgence disponible.

## 6. Environnement technique
- Application : Kotlin et Jetpack Compose
- Moteur : Python
- Exécution continue : VPS Windows avec terminal MT5
- Communication : API sécurisée
- Versionnement : GitHub
