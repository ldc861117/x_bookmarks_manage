const axios = require('axios');

async function checkLinkStatus(url) {
    try {
        const response = await axios.head(url);
        return response.status;
    } catch (error) {
        if (error.response) {
            return error.response.status;
        }
        console.error(`Error checking link status for ${url}:`, error.message);
        return null;
    }
}

module.exports = { checkLinkStatus };