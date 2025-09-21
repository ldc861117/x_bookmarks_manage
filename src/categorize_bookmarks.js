const fs = require('fs');
const yaml = require('js-yaml');
const path = require('path');

const framework = yaml.load(fs.readFileSync(path.join(__dirname, 'categorization_framework.yaml'), 'utf8'));

const categorizeBookmarks = async (bookmarks) => {
  const categorizedBookmarks = bookmarks.map(bookmark => {
    const categories = [];
    const tweetText = bookmark.tweetText.toLowerCase();

    framework.categories.forEach(category => {
      const hasKeyword = category.keywords.some(keyword => tweetText.includes(keyword.toLowerCase()));
      if (hasKeyword) {
        categories.push({ name: category.name, priority: category.priority });
      }
    });

    const priorityOrder = { high: 0, medium: 1, low: 2 };
    categories.sort((a, b) => {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    const finalCategories = categories.slice(0, framework.quality.max_categories_per_thread).map(c => c.name);

    return {
      ...bookmark,
      categories: finalCategories
    };
  });

  return categorizedBookmarks;
};

module.exports = { categorizeBookmarks };