const { EmbedBuilder, ChannelType } = require('discord.js');

module.exports = {
    name: 'channels',
    description: 'List non-category channels',
    async execute(message, args, client) {
        const typeLabels = {
            [ChannelType.GuildText]: 'Text Channels',
            [ChannelType.GuildVoice]: 'Voice Channels',
            [ChannelType.GuildAnnouncement]: 'Announcement Channels',
            [ChannelType.GuildForum]: 'Forum Channels',
            [ChannelType.GuildStageVoice]: 'Stage Channels'
        };

        const grouped = {};

        const channels = message.guild.channels.cache
            .filter(ch => ch.type !== ChannelType.GuildCategory)
            .sort((a, b) => a.position - b.position);

        for (const [, channel] of channels) {
            const label = typeLabels[channel.type] || 'Other Channels';
            if (!grouped[label]) grouped[label] = [];
            grouped[label].push(`${channel.name} (${channel.id})`);
        }

        if (Object.keys(grouped).length === 0) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#2b2d31').setDescription('No channels found.')] });
        }

        const embeds = [];
        for (const [label, list] of Object.entries(grouped)) {
            const maxLen = 1024;
            const chunks = [];
            let current = '';

            for (const item of list) {
                const line = item + '\n';
                if (current.length + line.length > maxLen) {
                    chunks.push(current);
                    current = '';
                }
                current += line;
            }
            if (current) chunks.push(current);

            for (const chunk of chunks) {
                const embed = new EmbedBuilder()
                    .setColor('#2b2d31')
                    .setTitle(label)
                    .setDescription(chunk);
                embeds.push(embed);
            }
        }

        await message.reply({ embeds });
    }
};
