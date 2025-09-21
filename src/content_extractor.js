const axios = require('axios');
const cheerio = require('cheerio');

async function extractContent(url) {
    try {
        const { data } = await axios.get(url);
        const $ = cheerio.load(data);
        // This is a simple extraction logic, can be improved
        const content = $('body').text();
        return content;
    } catch (error) {
        console.error(`Error extracting content from ${url}:`, error);
        return null;
    }
}

module.exports = { extractContent };