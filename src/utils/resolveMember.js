const { GuildMember } = require('discord.js');

/**
 * Resolve a member from mention string, user ID, or raw input.
 * @param {import('discord.js').Message} message
 * @param {string} input
 * @returns {Promise<import('discord.js').GuildMember|null>}
 */
async function resolveMember(message, input) {
    if (!input) return null;

    const mentionMatch = input.match(/^<@!?(\d+)>$/);
    const id = mentionMatch ? mentionMatch[1] : input;

    if (!/^\d{17,20}$/.test(id)) return null;

    try {
        const member = await message.guild.members.fetch(id);
        return member;
    } catch {
        return null;
    }
}

module.exports = { resolveMember };
