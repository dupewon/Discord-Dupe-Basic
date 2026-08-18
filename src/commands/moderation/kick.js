const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');

module.exports = {
    name: 'kick',
    description: 'Kick a member',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.KickMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Kick Members` permission.')] });
        }

        if (!message.guild.members.me.permissions.has(PermissionFlagsBits.KickMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I need `Kick Members` permission.')] });
        }

        if (!args[0]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.kick <@user|ID> [reason]`')] });
        }

        const target = await resolveMember(message, args[0]);
        if (!target) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
        }

        if (target.id === message.author.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You cannot kick yourself.')] });
        }

        if (target.id === client.user.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot kick myself.')] });
        }

        if (target.id === message.guild.ownerId) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Cannot kick the server owner.')] });
        }

        if (message.member.roles.highest.position <= target.roles.highest.position) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Your role must be higher than the target\'s role.')] });
        }

        if (!target.kickable) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot kick this user.')] });
        }

        const reason = args.slice(1).join(' ') || 'No reason provided';

        try {
            await target.kick(reason);
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle('Member Kicked')
                .addFields(
                    { name: 'User', value: `${target.user.tag} (${target.id})`, inline: true },
                    { name: 'Moderator', value: `${message.author.tag}`, inline: true },
                    { name: 'Reason', value: reason }
                )
                .setTimestamp();
            await message.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Kick error:', error);
            await message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Failed to kick the user.')] });
        }
    }
};
