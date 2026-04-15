const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('dog')
		.setNameLocalizations({
			pl: 'pies',
			de: 'hund',
		})
		.setDescription('Get a cute picture of a dog!')
		.setDescriptionLocalizations({
			pl: 'Słodkie zdjęcie pieska!',
			de: 'Poste ein niedliches Hundebild!',
		})
		.addStringOption((option) =>
			option
				.setName('breed')
				.setDescription('Breed of dog')
				.setNameLocalizations({
					pl: 'rasa',
					de: 'rasse',
				})
				.setDescriptionLocalizations({
					pl: 'Rasa psa',
					de: 'Hunderasse',
				}),
		),
	async execute(interaction) {
		const breed = interaction.options.getString('breed');
		const url = breed
			? `https://dog.ceo/api/breed/${breed}/images/random`
			: 'https://dog.ceo/api/breeds/image/random';

		await interaction.deferReply();

		try {
			const response = await fetch(url);
			const data = await response.json();
			if (data.status !== 'success') {
				await interaction.editReply('Could not find a dog with that breed!');
				return;
			}
			await interaction.editReply(data.message);
		} catch (error) {
			console.error(error);
			await interaction.editReply('There was an error fetching a dog image!');
		}
	},
};
