const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'clear',
    description: 'Bulk delete messages',
    async execute(message, args, client) {
        if (!message.member.permissions.has(PermissionFlagsBits.ManageMessages)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('You need `Manage Messages` permission.')] });
        }

        if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ManageMessages)) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('I need `Manage Messages` permission.')] });
        }

        if (!args[0]) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Usage: `.clear <amount>` (1-100)')] });
        }

        const amount = parseInt(args[0], 10);
        if (isNaN(amount) || amount < 1 || amount > 100) {
            return message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Please provide a number between 1 and 100.')] });
        }

        try {
            const deleted = await message.channel.bulkDelete(amount + 1, true);

            const reply = await message.channel.send({
                embeds: [new EmbedBuilder().setColor('#2b2d31').setDescription(`Deleted ${deleted.size - 1} messages.`)]
            });

            setTimeout(() => {
                reply.delete().catch(() => {});
            }, 3000);
        } catch (error) {
            console.error('Clear error:', error);
            await message.reply({ embeds: [new EmbedBuilder().setColor('#ff0000').setDescription('Failed to delete messages. Messages older than 14 days cannot be bulk deleted.')] });
        }
    }
};
