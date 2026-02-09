const fs = require('node:fs');
const path = require('node:path');

const configPath = path.join(__dirname, '../config.json');

// Fonction utilitaire pour lire la config
function loadConfig() {
    try {
        const data = fs.readFileSync(configPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Erreur lors de la lecture de la config :', error);
        return { monitoredChannels: [] };
    }
}

// Fonction utilitaire pour sauvegarder la config
function saveConfig(config) {
    try {
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Erreur lors de la sauvegarde de la config :', error);
        return false;
    }
}

module.exports = {
    // Vérifie si un salon est surveillé
    isMonitored(channelId) {
        const config = loadConfig();
        return config.monitoredChannels.includes(channelId);
    },

    // Ajoute un salon
    addChannel(channelId) {
        const config = loadConfig();
        if (!config.monitoredChannels.includes(channelId)) {
            config.monitoredChannels.push(channelId);
            return saveConfig(config);
        }
        return false; // Déjà présent
    },

    // Retire un salon
    removeChannel(channelId) {
        const config = loadConfig();
        const index = config.monitoredChannels.indexOf(channelId);
        if (index > -1) {
            config.monitoredChannels.splice(index, 1);
            return saveConfig(config);
        }
        return false; // Pas présent
    },

    // Retourne la liste des salons
    getMonitoredChannels() {
        return loadConfig().monitoredChannels;
    }
};
