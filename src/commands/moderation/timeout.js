const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');

const DURATION_REGEX = /^(\d+)(s|m|h|d)$/;

function parseDuration(str) {
    const match = str.match(DURATION_REGEX);
    if (!match) return null;

    const value = parseInt(match[1], 10);
    const unit = match[2];

    const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
    return value * multipliers[unit];
}

function formatDuration(ms) {
    const seconds = Math.floor(ms / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
}

module.exports = {
    name: 'timeout',
    description: 'Timeout a member',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Moderate Members` permission.')] });
        }

        if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I need `Moderate Members` permission.')] });
        }

        if (!args[0] || !args[1]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.timeout <@user|ID> <duration> [reason]`\nDuration formats: `30s`, `10m`, `2h`, `7d`')] });
        }

        const target = await resolveMember(message, args[0]);
        if (!target) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
        }

        if (target.id === message.author.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You cannot timeout yourself.')] });
        }

        if (target.id === client.user.id) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot timeout myself.')] });
        }

        if (target.id === message.guild.ownerId) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Cannot timeout the server owner.')] });
        }

        if (message.member.roles.highest.position <= target.roles.highest.position) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Your role must be higher than the target\'s role.')] });
        }

        if (!target.moderatable) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I cannot timeout this user.')] });
        }

        const durationMs = parseDuration(args[1]);
        if (durationMs === null) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Invalid duration. Use formats: `30s`, `10m`, `2h`, `7d` (max 28d).')] });
        }

        const maxDuration = 28 * 24 * 60 * 60 * 1000;
        if (durationMs > maxDuration) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Maximum timeout duration is 28 days.')] });
        }

        const reason = args.slice(2).join(' ') || 'No reason provided';

        try {
            await target.timeout(durationMs, reason);
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle('Member Timed Out')
                .addFields(
                    { name: 'User', value: `${target.user.tag} (${target.id})`, inline: true },
                    { name: 'Duration', value: formatDuration(durationMs), inline: true },
                    { name: 'Moderator', value: `${message.author.tag}`, inline: true },
                    { name: 'Reason', value: reason }
                )
                .setTimestamp();
            await message.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Timeout error:', error);
            await message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Failed to timeout the user.')] });
        }
    }
};
