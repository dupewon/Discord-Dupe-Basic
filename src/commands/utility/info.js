const { EmbedBuilder } = require('discord.js');
const { buildUserInfoEmbed } = require('./userinfo');

module.exports = {
    name: 'info',
    description: 'Show user info by raw ID',
    async execute(message, args, client) {
        if (!args[0]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.info <USER_ID>`')] });
        }

        if (!/^\d{17,20}$/.test(args[0])) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Invalid user ID format.')] });
        }

        let member = null;
        let target = null;

        try {
            member = await message.guild.members.fetch(args[0]);
        } catch {
            try {
                target = await client.users.fetch(args[0]);
            } catch {
                return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
            }
        }

        const embed = buildUserInfoEmbed(member, target);
        await message.reply({ embeds: [embed] });
    }
};
