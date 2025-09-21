class Bookmark {
    constructor(id, url, title, description, tags, createdAt, updatedAt, content) {
        this.id = id;
        this.url = url;
        this.title = title;
        this.description = description;
        this.tags = tags;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.content = content;
    }
}

module.exports = { Bookmark };