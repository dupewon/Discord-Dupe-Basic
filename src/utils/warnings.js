const fs = require('fs');
const path = require('path');

const WARNINGS_PATH = path.join(__dirname, '..', '..', 'data', 'warnings.json');

let writeQueue = Promise.resolve();

function readWarnings() {
    try {
        const data = fs.readFileSync(WARNINGS_PATH, 'utf8');
        return JSON.parse(data);
    } catch {
        return {};
    }
}

function writeWarningsSync(data) {
    try {
        const tmp = WARNINGS_PATH + '.tmp';
        fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
        fs.renameSync(tmp, WARNINGS_PATH);
    } catch (error) {
        console.error('Failed to write warnings:', error);
    }
}

function queueWrite(data) {
    writeQueue = writeQueue.then(() => {
        return new Promise((resolve) => {
            writeWarningsSync(data);
            resolve();
        });
    });
    return writeQueue;
}

function addWarning(guildId, userId, reason, moderatorId) {
    const warnings = readWarnings();
    if (!warnings[guildId]) warnings[guildId] = {};
    if (!warnings[guildId][userId]) warnings[guildId][userId] = [];

    const id = warnings[guildId][userId].length + 1;
    const warning = {
        id,
        reason,
        moderatorId,
        timestamp: Date.now()
    };

    warnings[guildId][userId].push(warning);
    queueWrite(warnings);
    return warning;
}

function getWarnings(guildId, userId) {
    const warnings = readWarnings();
    return warnings[guildId]?.[userId] || [];
}

module.exports = { addWarning, getWarnings };
