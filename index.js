const fs = require('node:fs');
const path = require('node:path');
// Importation des classes nécessaires de discord.js
const { Client, Collection, Events, GatewayIntentBits, MessageFlags } = require('discord.js');
// Chargement du gestionnaire de configuration
const configManager = require('./utils/configManager');
// Chargement des variables d'environnement (Token)
require('dotenv').config();

// Création de l'instance du client Discord avec les Intents nécessaires
// Guilds: Pour le fonctionnement général et les commandes slash
// GuildMessages: Pour recevoir les événements de messages dans les serveurs
// MessageContent: Nécessaire pour lire le contenu des messages (même si on détecte surtout les drapeaux ici, c'est une bonne pratique pour la modération)
const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent 
    ] 
});

// Collection pour stocker les commandes
client.commands = new Collection();

// Chargement des commandes depuis le dossier 'commands'
const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
			client.commands.set(command.data.name, command);
		} else {
			console.log(`[ATTENTION] La commande à ${filePath} manque "data" ou "execute".`);
		}
	}
}

// Événement : Le bot est prêt
client.once(Events.ClientReady, readyClient => {
	console.log(`Prêt ! Connecté en tant que ${readyClient.user.tag}`);
});

// Événement : Gestion des commandes Slash
client.on(Events.InteractionCreate, async interaction => {
	if (!interaction.isChatInputCommand()) return;

	const command = client.commands.get(interaction.commandName);

	if (!command) return;

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		if (interaction.replied || interaction.deferred) {
			await interaction.followUp({ content: 'Une erreur est survenue lors de l\'exécution de cette commande !', ephemeral: true });
		} else {
			await interaction.reply({ content: 'Une erreur est survenue lors de l\'exécution de cette commande !', ephemeral: true });
		}
	}
});

// Événement PRINCIPAL : Gestion des messages (MessageCreate)
client.on(Events.MessageCreate, async message => {
    // 1. Ignorer les messages du bot lui-même (pour éviter les boucles)
    if (message.author.bot) return;

    // 2. Vérifier si le message est dans un salon surveillé
    const isMonitored = configManager.isMonitored(message.channel.id);
    
    if (!isMonitored) return;

    // 3. Détection : Est-ce un message vocal natif ?
    // On utilise les flags du message. IsVoiceMessage (bit 13) indique un message vocal.
    const isVoiceMessage = message.flags.has(MessageFlags.IsVoiceMessage);

    // 4. Détection : Est-ce un fichier audio joint ?
    const audioExtensions = ['mp3', 'wav', 'm4a', 'ogg', 'flac', 'aac', 'wma'];
    const hasAudioAttachment = message.attachments.some(attachment => {
        const fileExtension = attachment.name ? attachment.name.split('.').pop().toLowerCase() : '';
        const isAudioExt = audioExtensions.includes(fileExtension);
        const isAudioMime = attachment.contentType && attachment.contentType.startsWith('audio/');
        
        console.log(`[DEBUG] Attachment trouvé: ${attachment.name} | Ext: ${fileExtension} | MIME: ${attachment.contentType} | IsAudioExt: ${isAudioExt} | IsAudioMime: ${isAudioMime}`);
        
        return isAudioExt || isAudioMime;
    });

    console.log(`[DEBUG] Message de ${message.author.tag}: IsVoiceMessage=${isVoiceMessage}, HasAudioAttachment=${hasAudioAttachment}`);

    if (isVoiceMessage || hasAudioAttachment) {
        // C'EST UN MESSAGE VOCAL OU UN FICHIER AUDIO
        try {
            // Création du nom du fil
            const threadName = "Discussion";

            // Création du fil rattaché au message
            await message.startThread({
                name: threadName,
                autoArchiveDuration: 60, // Archivage après 1h d'inactivité
                reason: 'Fil de discussion pour message vocal ou audio',
            });
            console.log(`Fil créé pour le message audio de ${message.author.tag}`);
            
        } catch (error) {
            console.error('Erreur lors de la création du fil :', error);
        }
    } else {
        // CE N'EST PAS UN MESSAGE VOCAL NI UN FICHIER AUDIO
        // Si on est ici, c'est qu'on est dans le salon surveillé (pas dans un fil) et que ce n'est pas un vocal.
        // Action : Supprimer le message.
        try {
            await message.delete();
            // Optionnel : On pourrait envoyer un message éphémère ou un DM, mais pour rester discret et simple, on supprime juste.
            console.log(`Message texte supprimé de ${message.author.tag} dans le salon vocal uniquement.`);
        } catch (error) {
            console.error('Erreur lors de la suppression du message (vérifiez les permissions) :', error);
        }
    }
});

// Connexion du bot
client.login(process.env.TOKEN);
