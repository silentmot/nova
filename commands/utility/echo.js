const {
	SlashCommandBuilder,
	ChannelType,
	EmbedBuilder,
	MessageFlags,
} = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('echo')
		.setDescription('Replies with your input!')
		.addStringOption((option) =>
			option
				.setName('input')
				.setDescription('The input to echo back')
				.setMaxLength(2_000),
		)
		.addChannelOption((option) =>
			option
				.setName('channel')
				.setDescription('The channel to echo into')
				.addChannelTypes(ChannelType.GuildText),
		)
		.addBooleanOption((option) =>
			option
				.setName('embed')
				.setDescription('Whether or not the echo should be embedded'),
		),
	async execute(interaction) {
		const input = interaction.options.getString('input') ?? 'No input provided';
		const channel =
			interaction.options.getChannel('channel') ?? interaction.channel;
		const useEmbed = interaction.options.getBoolean('embed') ?? false;

		if (useEmbed) {
			const embed = new EmbedBuilder().setDescription(input);
			await channel.send({ embeds: [embed] });
		} else {
			await channel.send(input);
		}

		await interaction.reply({
			content:
				channel.id !== interaction.channelId
					? `Message sent to ${channel}.`
					: 'Done!',
			flags: MessageFlags.Ephemeral,
		});
	},
};
