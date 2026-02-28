# Voice2Thread Bot 🎙️➡️🧵

Un bot Discord simple et efficace qui transforme automatiquement les messages vocaux natifs en fils de discussion (Threads) et garde vos salons propres en supprimant les messages textuels indésirables.

## Fonctionnalités

*   🎙️ **Détection Vocale** : Détecte les messages vocaux natifs de Discord et les fichiers audio (mp3, m4a, wav, etc.).
*   🧵 **Fils Automatiques** : Crée automatiquement un fil de discussion nommé "Discussion" sous chaque vocal.
*   🧹 **Nettoyage** : Supprime tout message texte envoyé dans le salon principal (hors fils) pour garder le canal dédié aux vocaux.
*   ⚙️ **Configuration Dynamique** : Gérez les salons surveillés directement depuis Discord via des commandes Slash.

## Prérequis

*   Node.js (v16.9.0 ou supérieur)
*   Un bot Discord avec les permissions adéquates.

## Installation

1.  Clonez le dépôt :
    ```bash
    git clone https://github.com/JimmyRamsamynaick/voice2thread.git
    cd voice2thread
    ```

2.  Installez les dépendances :
    ```bash
    npm install
    ```

3.  Configurez les variables d'environnement :
    *   Copiez le fichier `.env.example` en `.env`
    *   Remplissez votre `TOKEN` et `CLIENT_ID`

4.  Lancez le déploiement des commandes Slash :
    ```bash
    node deploy-commands.js
    ```

5.  Démarrez le bot :
    ```bash
    node index.js
    ```

## Utilisation

### Commandes Slash

*   `/monitor add [channel]` : Ajoute un salon à la liste de surveillance.
*   `/monitor remove [channel]` : Retire un salon de la liste.
*   `/monitor list` : Affiche les salons surveillés.
*   `/ping` : Vérifie si le bot répond.
*   `/help` : Affiche l'aide.

## Déploiement sur VPS (avec PM2)

Pour garder le bot actif 24/7 sur votre VPS, utilisez PM2.

1.  Installez PM2 globalement (si ce n'est pas déjà fait) :
    ```bash
    npm install pm2 -g
    ```

2.  Lancez le bot :
    ```bash
    pm2 start index.js --name "voice2thread"
    ```

3.  Sauvegardez la liste des processus pour le redémarrage automatique :
    ```bash
    pm2 save
    pm2 startup
    ```

## Auteur

Jimmy Ramsamynaick
