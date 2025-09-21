const { extractBookmarks } = require('./src/extract_bookmarks');
const { categorizeBookmarks } = require('./src/categorize_bookmarks');
const { generateCsv } = require('./src/generate_csv');
const logger = require('./src/logger');

const main = async () => {
  try {
    logger.info('Starting bookmark scraping process...');
    const bookmarks = await extractBookmarks();
    logger.info(`Successfully extracted ${bookmarks.length} bookmarks.`);

    logger.info('Categorizing bookmarks...');
    const categorizedBookmarks = await categorizeBookmarks(bookmarks);
    logger.info('Successfully categorized bookmarks.');

    logger.info('Generating CSV...');
    await generateCsv(categorizedBookmarks);
    logger.info('Successfully generated CSV file.');

    logger.info('Bookmark scraping process completed successfully.');
  } catch (error) {
    logger.error('An error occurred during the scraping process:', error);
    process.exit(1);
  }
};

main();