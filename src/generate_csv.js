const { Parser } = require('json2csv');
const fs = require('fs');
const path = require('path');

const generateCsv = async (categorizedBookmarks) => {
  const csvFilePath = path.join(__dirname, '..', 'outputs', 'bookmarks.csv');
  const fields = ['authorName', 'authorHandle', 'timestamp', 'tweetText', 'tweetUrl', 'categories'];
  const opts = { fields };

  try {
    // Join categories array into a pipe-separated string
    const transformedData = categorizedBookmarks.map(item => ({
      ...item,
      categories: item.categories.join('|')
    }));

    const parser = new Parser(opts);
    const csv = parser.parse(transformedData);

    fs.mkdirSync(path.dirname(csvFilePath), { recursive: true });
    fs.writeFileSync(csvFilePath, csv);
    console.log(`CSV file has been saved to ${csvFilePath}`);
  } catch (err) {
    console.error('Error generating CSV:', err);
    throw err;
  }
};

module.exports = { generateCsv };