const { webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

const AUTH_FILE = path.join(__dirname, '..', 'auth', 'session.json');

const extractBookmarks = async () => {
  let browser;
  let context;

  if (fs.existsSync(AUTH_FILE)) {
    browser = await webkit.launch({ headless: true });
    const session = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8'));
    context = await browser.newContext({ storageState: session });
  } else {
    console.log('Authentication file not found. Please log in to your account.');
    browser = await webkit.launch({ headless: false });
    context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://x.com/login');

    console.log('Waiting for you to log in and navigate to the bookmarks page...');
    await page.waitForURL('https://x.com/i/bookmarks', { timeout: 300000 });

    const session = await context.storageState();
    fs.mkdirSync(path.dirname(AUTH_FILE), { recursive: true });
    fs.writeFileSync(AUTH_FILE, JSON.stringify(session, null, 2));
    console.log('Authentication state saved.');
  }

  const page = await context.newPage();
  await page.goto('https://x.com/i/bookmarks');
  await page.waitForSelector('article');

  const bookmarksMap = new Map();

  let previousHeight;
  while (true) {
    const articles = await page.$$('article');
    for (const article of articles) {
      try {
        const tweetUrl = await article.$eval('a[href*="/status/"]', el => el.href);
        if (!bookmarksMap.has(tweetUrl)) {
          const authorName = await article.$eval('[data-testid="User-Name"] a', el => el.textContent.trim());
          const authorHandle = await article.$eval('[data-testid="User-Name"] div[dir="ltr"]', el => el.textContent.trim());
          const timestamp = await article.$eval('time', el => el.getAttribute('datetime'));
          const tweetText = await article.$eval('[data-testid="tweetText"]', el => el.textContent.trim());

          bookmarksMap.set(tweetUrl, {
            authorName,
            authorHandle,
            timestamp,
            tweetText,
            tweetUrl,
          });
        }
      } catch (error) {
        // Ignore articles that can't be parsed
      }
    }

    const currentHeight = await page.evaluate('document.body.scrollHeight');
    if (currentHeight === previousHeight) {
      break;
    }
    previousHeight = currentHeight;
    await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
    await page.waitForTimeout(2000); // Wait for new content to load
  }

  await browser.close();
  return Array.from(bookmarksMap.values());
};

module.exports = { extractBookmarks };