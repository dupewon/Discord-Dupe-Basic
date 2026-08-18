const { EmbedBuilder, ChannelType } = require('discord.js');

module.exports = {
    name: 'categorys',
    description: 'List all category channels',
    async execute(message, args, client) {
        const categories = message.guild.channels.cache
            .filter(ch => ch.type === ChannelType.GuildCategory)
            .sort((a, b) => a.position - b.position);

        if (categories.size === 0) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#2b2d31').setDescription('No categories found.')] });
        }

        const maxLen = 1024;
        const chunks = [];
        let current = '';

        for (const [, category] of categories) {
            const line = `${category.name} (${category.id})\n`;
            if (current.length + line.length > maxLen) {
                chunks.push(current);
                current = '';
            }
            current += line;
        }
        if (current) chunks.push(current);

        const embeds = chunks.map((chunk, i) => {
            return new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle(i === 0 ? `Categories (${categories.size})` : 'Categories (continued)')
                .setDescription(chunk);
        });

        await message.reply({ embeds });
    }
};
