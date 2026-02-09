const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Répond avec Pong! Vérifie que le bot est en ligne.'),
	async execute(interaction) {
		await interaction.reply('Pong! 🏓 Le bot est opérationnel.');
	},
};
