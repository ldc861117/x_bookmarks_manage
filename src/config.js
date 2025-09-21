const fs = require('fs').promises;
const path = require('path');

async function loadConfig() {
    const configPath = path.join(__dirname, '..', 'config.json');
    try {
        const data = await fs.readFile(configPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error loading config file, using defaults:', error);
        return {
            logLevel: 'info',
            port: 3000
        };
    }
}

module.exports = { loadConfig };