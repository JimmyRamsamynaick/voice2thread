const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const configManager = require('../../utils/configManager');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('monitor')
		.setDescription('Gère les salons surveillés pour les messages vocaux.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels) // Seuls ceux qui peuvent gérer les salons peuvent utiliser cette commande
        .addSubcommand(subcommand =>
            subcommand
                .setName('add')
                .setDescription('Ajoute un salon à la liste de surveillance')
                .addChannelOption(option => 
                    option.setName('channel')
                    .setDescription('Le salon à surveiller (par défaut : salon actuel)')
                    .setRequired(false)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('remove')
                .setDescription('Retire un salon de la liste de surveillance')
                .addChannelOption(option => 
                    option.setName('channel')
                    .setDescription('Le salon à retirer (par défaut : salon actuel)')
                    .setRequired(false)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('Affiche la liste des salons surveillés')),
	async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();
        // Récupère le salon spécifié ou le salon actuel
        const channel = interaction.options.getChannel('channel') || interaction.channel;

        if (subcommand === 'add') {
            if (configManager.addChannel(channel.id)) {
                await interaction.reply(`✅ Le salon ${channel} a été ajouté à la liste de surveillance.`);
            } else {
                await interaction.reply(`ℹ️ Le salon ${channel} est déjà surveillé.`);
            }
        } else if (subcommand === 'remove') {
            if (configManager.removeChannel(channel.id)) {
                await interaction.reply(`🗑️ Le salon ${channel} a été retiré de la surveillance.`);
            } else {
                await interaction.reply(`ℹ️ Le salon ${channel} n'était pas dans la liste.`);
            }
        } else if (subcommand === 'list') {
            const channels = configManager.getMonitoredChannels();
            if (channels.length === 0) {
                await interaction.reply('Aucun salon n\'est actuellement surveillé.');
            } else {
                // Formatte la liste en mentions de salons <#ID>
                const channelMentions = channels.map(id => `<#${id}>`).join(', ');
                await interaction.reply(`📋 Salons surveillés : ${channelMentions}`);
            }
        }
	},
};
