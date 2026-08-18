const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');
const { addWarning } = require('../../utils/warnings');

module.exports = {
    name: 'warn',
    description: 'Warn a member',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Moderate Members` permission.')] });
        }

        if (!args[0] || !args[1]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.warn <@user|ID> <reason>`')] });
        }

        const target = await resolveMember(message, args[0]);
        if (!target) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
        }

        if (target.id === message.author.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You cannot warn yourself.')] });
        }

        if (target.id === client.user.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot warn myself.')] });
        }

        const reason = args.slice(1).join(' ');

        const warning = addWarning(message.guild.id, target.id, reason, message.author.id);

        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setTitle('Member Warned')
            .addFields(
                { name: 'User', value: `${target.user.tag} (${target.id})`, inline: true },
                { name: 'Warning #', value: `${warning.id}`, inline: true },
                { name: 'Moderator', value: `${message.author.tag}`, inline: true },
                { name: 'Reason', value: reason }
            )
            .setTimestamp();
        await message.reply({ embeds: [embed] });
    }
};
