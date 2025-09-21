function searchBookmarks(query, bookmarks) {
    const lowercasedQuery = query.toLowerCase();
    return bookmarks.filter(bookmark => {
        const searchableContent = [
            bookmark.title,
            bookmark.description,
            ...(bookmark.tags || []),
            bookmark.content
        ].join(' ').toLowerCase();
        return searchableContent.includes(lowercasedQuery);
    });
}

module.exports = { searchBookmarks };