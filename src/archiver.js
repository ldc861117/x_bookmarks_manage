const fs = require('fs').promises;
const path = require('path');

async function archiveBookmark(bookmark) {
    const archiveDir = path.join(__dirname, '..', 'outputs', 'archived');
    try {
        await fs.mkdir(archiveDir, { recursive: true });
        const filePath = path.join(archiveDir, `${bookmark.id}.txt`);
        await fs.writeFile(filePath, bookmark.content || '');
        console.log(`Archived bookmark ${bookmark.id} to ${filePath}`);
    } catch (error) {
        console.error(`Error archiving bookmark ${bookmark.id}:`, error);
    }
}

module.exports = { archiveBookmark };