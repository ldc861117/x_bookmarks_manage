const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { Bookmark } = require('./data_model');
const logger = require('./logger');

const app = express();
app.use(express.json());

const bookmarksPath = path.join(__dirname, '..', 'data', 'bookmarks.json');

let bookmarks = [];

async function loadBookmarks() {
    try {
        const data = await fs.readFile(bookmarksPath, 'utf8');
        bookmarks = JSON.parse(data).map(b => new Bookmark(
            b.id, b.url, b.title, b.description, b.tags, b.createdAt, b.updatedAt, b.content
        ));
        logger.info('Bookmarks loaded successfully.');
    } catch (error) {
        logger.error('Error loading bookmarks:', error);
        bookmarks = [];
    }
}

async function saveBookmarks() {
    try {
        await fs.writeFile(bookmarksPath, JSON.stringify(bookmarks, null, 2));
        logger.info('Bookmarks saved successfully.');
    } catch (error) {
        logger.error('Error saving bookmarks:', error);
    }
}

app.get('/bookmarks', (req, res) => {
    logger.info('GET /bookmarks');
    res.json(bookmarks);
});

app.get('/bookmarks/:id', (req, res) => {
    logger.info(`GET /bookmarks/${req.params.id}`);
    const bookmark = bookmarks.find(b => b.id === req.params.id);
    if (bookmark) {
        res.json(bookmark);
    } else {
        logger.warn(`Bookmark not found: ${req.params.id}`);
        res.status(404).send('Bookmark not found');
    }
});

app.post('/bookmarks', async (req, res) => {
    logger.info('POST /bookmarks');
    const newBookmark = new Bookmark(
        Date.now().toString(),
        req.body.url,
        req.body.title,
        req.body.description,
        req.body.tags,
        new Date(),
        new Date(),
        req.body.content
    );
    bookmarks.push(newBookmark);
    await saveBookmarks();
    res.status(201).json(newBookmark);
});

app.put('/bookmarks/:id', async (req, res) => {
    logger.info(`PUT /bookmarks/${req.params.id}`);
    const index = bookmarks.findIndex(b => b.id === req.params.id);
    if (index !== -1) {
        const updatedBookmark = { ...bookmarks[index], ...req.body, updatedAt: new Date() };
        bookmarks[index] = updatedBookmark;
        await saveBookmarks();
        res.json(updatedBookmark);
    } else {
        logger.warn(`Bookmark not found for update: ${req.params.id}`);
        res.status(404).send('Bookmark not found');
    }
});

app.delete('/bookmarks/:id', async (req, res) => {
    logger.info(`DELETE /bookmarks/${req.params.id}`);
    const index = bookmarks.findIndex(b => b.id === req.params.id);
    if (index !== -1) {
        bookmarks.splice(index, 1);
        await saveBookmarks();
        res.status(204).send();
    } else {
        logger.warn(`Bookmark not found for deletion: ${req.params.id}`);
        res.status(404).send('Bookmark not found');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    await loadBookmarks();
    logger.info(`Server is running on port ${PORT}`);
});