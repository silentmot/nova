const fs = require('node:fs');
const path = require('node:path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('reload')
		.setDescription('Reloads a command.')
		.addStringOption((option) =>
			option
				.setName('command')
				.setDescription('The command to reload.')
				.setRequired(true),
		),
	async execute(interaction) {
		const commandName = interaction.options
			.getString('command', true)
			.toLowerCase();
		const command = interaction.client.commands.get(commandName);

		if (!command) {
			return interaction.reply(
				`There is no command with name \`${commandName}\`!`,
			);
		}

		const foldersPath = path.join(__dirname, '..', '..');
		const commandsPath = path.join(foldersPath, 'commands');
		let commandFilePath = null;

		for (const folder of fs.readdirSync(commandsPath)) {
			const filePath = path.join(commandsPath, folder, `${commandName}.js`);
			if (fs.existsSync(filePath)) {
				commandFilePath = filePath;
				break;
			}
		}

		if (!commandFilePath) {
			return interaction.reply(
				`Could not find the file for command \`${commandName}\`!`,
			);
		}

		delete require.cache[require.resolve(commandFilePath)];
		const newCommand = require(commandFilePath);

		if (!('data' in newCommand) || !('execute' in newCommand)) {
			return interaction.reply(
				`The reloaded command is missing a required "data" or "execute" property.`,
			);
		}

		interaction.client.commands.set(newCommand.data.name, newCommand);
		await interaction.reply(
			`Command \`${newCommand.data.name}\` was reloaded!`,
		);
	},
};
