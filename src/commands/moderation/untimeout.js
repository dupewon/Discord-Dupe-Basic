const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');

module.exports = {
    name: 'untimeout',
    description: 'Remove timeout from a member',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Moderate Members` permission.')] });
        }

        if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I need `Moderate Members` permission.')] });
        }

        if (!args[0]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.untimeout <@user|ID> [reason]`')] });
        }

        const target = await resolveMember(message, args[0]);
        if (!target) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
        }

        if (target.id === message.author.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You cannot remove your own timeout.')] });
        }

        if (target.id === client.user.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot untimeout myself.')] });
        }

        if (target.id === message.guild.ownerId) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('The server owner cannot be timed out.')] });
        }

        if (message.member.roles.highest.position <= target.roles.highest.position) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Your role must be higher than the target\'s role.')] });
        }

        if (!target.moderatable) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot modify this user\'s timeout.')] });
        }

        if (!target.isCommunicationDisabled()) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('This user is not timed out.')] });
        }

        const reason = args.slice(1).join(' ') || 'No reason provided';

        try {
            await target.timeout(null, reason);
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle('Timeout Removed')
                .addFields(
                    { name: 'User', value: `${target.user.tag} (${target.id})`, inline: true },
                    { name: 'Moderator', value: `${message.author.tag}`, inline: true },
                    { name: 'Reason', value: reason }
                )
                .setTimestamp();
            await message.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Untimeout error:', error);
            await message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Failed to remove timeout.')] });
        }
    }
};
