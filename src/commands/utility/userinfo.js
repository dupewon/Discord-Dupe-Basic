const { EmbedBuilder } = require('discord.js');
const { resolveMember } = require('../../utils/resolveMember');

function buildUserInfoEmbed(member, target) {
    const user = member ? member.user : target;

    const embed = new EmbedBuilder()
        .setColor('#2b2d31')
        .setTitle(user.tag)
        .setThumbnail(user.displayAvatarURL({ extension: 'png', size: 4096, dynamic: true }))
        .setTimestamp();

    embed.addFields(
        { name: 'Username', value: user.username, inline: true },
        { name: 'Display Name', value: member ? (member.nickname || user.username) : user.username, inline: true },
        { name: 'User ID', value: user.id, inline: true },
        { name: 'Bot', value: user.bot ? 'Yes' : 'No', inline: true }
    );

    const createdTimestamp = BigInt(user.id) >> 22n;
    const createdDate = new Date(Number(createdTimestamp) + 1420070400000);
    embed.addFields({ name: 'Account Created', value: `<t:${Math.floor(createdDate.getTime() / 1000)}:R>`, inline: true });

    if (member) {
        embed.addFields({ name: 'Joined Server', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true });

        if (member.roles.highest) {
            embed.addFields({ name: 'Highest Role', value: member.roles.highest.id === member.guild.id ? 'None' : member.roles.highest.toString(), inline: true });
        }

        const roles = member.roles.cache
            .filter(r => r.id !== member.guild.id)
            .sort((a, b) => b.position - a.position)
            .map(r => r.toString());

        if (roles.length > 0) {
            const roleList = roles.length > 20 ? roles.slice(0, 20).join(', ') + ` +${roles.length - 20} more` : roles.join(', ');
            embed.addFields({ name: `Roles (${roles.length})`, value: roleList });
        }

        if (member.isCommunicationDisabled()) {
            const endsAt = Math.floor(member.communicationDisabledUntilTimestamp / 1000);
            embed.addFields({ name: 'Timed Out Until', value: `<t:${endsAt}:R>`, inline: true });
        }
    }

    return embed;
}

module.exports = {
    name: 'userinfo',
    description: 'Show user info',
    async execute(message, args, client) {
        let member = null;
        let target = null;

        if (args[0]) {
            member = await resolveMember(message, args[0]);
            if (!member) {
                try {
                    target = await client.users.fetch(args[0]);
                } catch {
                    return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('User not found.')] });
                }
            }
        } else {
            member = message.member;
        }

        const embed = buildUserInfoEmbed(member, target);
        await message.reply({ embeds: [embed] });
    }
};

module.exports.buildUserInfoEmbed = buildUserInfoEmbed;
