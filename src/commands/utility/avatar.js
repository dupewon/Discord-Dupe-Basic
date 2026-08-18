const { EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');

module.exports = {
    name: 'av',
    aliases: ['avatar'],
    description: 'Show user avatar',
    async execute(message, args, client) {
        let member;

        if (args[0]) {
            member = await resolveMember(message, args[0]);
        } else {
            member = message.member;
        }

        if (!member) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
        }

        const avatarURL = member.user.displayAvatarURL({ extension: 'png', size: 4096, dynamic: true });

        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setTitle(`${member.user.tag}'s Avatar`)
            .setImage(avatarURL)
            .setTimestamp();

        await message.reply({ embeds: [embed] });
    }
};
