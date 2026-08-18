const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'roles',
    description: 'List all server roles',
    async execute(message, args, client) {
        const roles = message.guild.roles.cache
            .filter(role => role.id !== message.guild.id)
            .sort((a, b) => b.position - a.position);

        if (roles.size === 0) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#2b2d31').setDescription('No roles found.')] });
        }

        const roleChunks = [];
        let current = '';
        const maxLen = 1024;

        for (const [, role] of roles) {
            const line = `${role.name} (${role.id})\n`;
            if (current.length + line.length > maxLen) {
                roleChunks.push(current);
                current = '';
            }
            current += line;
        }
        if (current) roleChunks.push(current);

        const embeds = roleChunks.map((chunk, i) => {
            const embed = new EmbedBuilder()
                .setColor('#2b2d31')
                .setTitle(i === 0 ? `Roles (${roles.size})` : `Roles (continued)`)
                .setDescription(chunk);
            return embed;
        });

        await message.reply({ embeds });
    }
};
