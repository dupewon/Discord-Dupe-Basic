const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'nuke',
    description: 'Nuke the current channel',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Manage Channels` permission.')] });
        }

        if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I need `Manage Channels` permission.')] });
        }

        const channel = message.channel;
        const guild = message.guild;

        try {
            const position = channel.position;

            const cloneOptions = {
                name: channel.name,
                topic: channel.topic,
                nsfw: channel.nsfw,
                rateLimitPerUser: channel.rateLimitPerUser,
                parent: channel.parent,
                position: channel.position,
                permissionOverwrites: channel.permissionOverwrites.cache.map(overwrite => ({
                    id: overwrite.id,
                    type: overwrite.type,
                    allow: overwrite.allow.bitfield,
                    deny: overwrite.deny.bitfield
                }))
            };

            const newChannel = await channel.clone(cloneOptions);

            await channel.delete();

            await newChannel.send({
                embeds: [new EmbedBuilder().setColor('#2b2d31').setDescription('Channel nuked.')]
            });
        } catch (error) {
            console.error('Nuke error:', error);
            try {
                await message.channel.send({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Failed to nuke the channel.')] });
            } catch {}
        }
    }
};
