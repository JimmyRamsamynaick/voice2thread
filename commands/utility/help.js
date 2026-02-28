const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('help')
		.setDescription('Affiche la liste des commandes et le fonctionnement du bot.'),
	async execute(interaction) {
        const helpEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('Aide - Voice2Thread')
            .setDescription('Ce bot transforme les messages vocaux et fichiers audio en fils de discussion et supprime les messages texte dans les salons surveillés.')
            .addFields(
                { name: '🎙️ Fonctionnement', value: 'Envoyez un message vocal ou un fichier audio (mp3, m4a, wav...) dans un salon surveillé pour créer automatiquement un fil de discussion nommé "Discussion".\nTout message texte envoyé hors des fils sera supprimé.' },
                { name: '/monitor add [salon]', value: 'Ajoute un salon à la liste de surveillance (Permission requise : Gérer les salons).' },
                { name: '/monitor remove [salon]', value: 'Retire un salon de la liste de surveillance.' },
                { name: '/monitor list', value: 'Affiche la liste des salons surveillés.' },
                { name: '/ping', value: 'Vérifie si le bot est en ligne.' },
            )
            .setFooter({ text: 'Voice2Thread Bot' });

		await interaction.reply({ embeds: [helpEmbed], ephemeral: true });
	},
};
