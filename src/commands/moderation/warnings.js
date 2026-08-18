const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');
const { getWarnings } = require('../../utils/warnings');

module.exports = {
    name: 'warnings',
    description: 'View warnings for a member',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Moderate Members` permission.')] });
        }

        if (!args[0]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.warnings <@user|ID>`')] });
        }

        const target = await resolveMember(message, args[0]);
        if (!target) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
        }

        const warnings = getWarnings(message.guild.id, target.id);

        if (warnings.length === 0) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#2b2d31').setDescription(`No warnings found for ${target.user.tag}.`)] });
        }

        const maxFields = 25;
        const shown = warnings.slice(0, maxFields);

        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setTitle(`Warnings for ${target.user.tag}`)
            .setDescription(`Total warnings: ${warnings.length}`)
            .setTimestamp();

        for (const warn of shown) {
            const date = new Date(warn.timestamp).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            embed.addFields({
                name: `#${warn.id}`,
                value: `**Reason:** ${warn.reason}\n**Moderator:** <@${warn.moderatorId}>\n**Date:** ${date}`
            });
        }

        if (warnings.length > maxFields) {
            embed.setFooter({ text: `Showing ${maxFields} of ${warnings.length} warnings` });
        }

        await message.reply({ embeds: [embed] });
    }
};
