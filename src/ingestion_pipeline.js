const fs = require('fs').promises;
const { Bookmark } = require('./data_model');

async function ingestBookmarks(source) {
    const data = await fs.readFile(source, 'utf8');
    const bookmarksData = JSON.parse(data);
    return bookmarksData.map(b => new Bookmark(
        b.id,
        b.url,
        b.title,
        b.description,
        b.tags,
        b.createdAt,
        b.updatedAt,
        b.content
    ));
}

module.exports = { ingestBookmarks };