const fs = require('fs').promises;
const yaml = require('js-yaml');
const { Bookmark } = require('./data_model');

async function categorizeBookmark(bookmark) {
    const framework = await fs.readFile('x_bookmarks_scraper/src/categorization_framework.yaml', 'utf8');
    const config = yaml.load(framework);
    const tags = new Set(bookmark.tags || []);

    const content = (bookmark.title + ' ' + bookmark.description + ' ' + bookmark.content).toLowerCase();

    for (const category of config.categories) {
        for (const keyword of category.keywords) {
            if (content.includes(keyword.toLowerCase())) {
                tags.add(category.name);
                break; 
            }
        }
    }

    return Array.from(tags);
}

module.exports = { categorizeBookmark };