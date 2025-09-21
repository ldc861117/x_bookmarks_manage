# X.com Bookmarks Scraper Project

## Project Overview
This project aims to systematically scrape, categorize, and document all bookmarked threads from X.com (formerly Twitter) using Playwright MCP for browser automation.

Refer to technical overview for detailed description.[Tech_Overview](docs/technical_overview.md)

## Objectives
- Navigate to x.com and wait for user authentication
- Access and scrape all bookmarked threads
- Categorize content by topic/type (tech, news, tutorials, etc.)
- Generate structured documentation and CSV export
- Support multi-session progress tracking

## Project Structure
```
x_bookmarks_scraper/
├── README.md              # This file
├── docs/
│   ├── progress.md       # Progress tracking across sessions
│   └── proposals/        # Design proposals and decisions
├── src/
│   ├── scraper.py        # Main scraping logic
│   └── categorizer.py    # Content categorization logic
├── data/
│   ├── threads.csv       # Exported thread data
│   └── threads.json      # Raw scraped data
└── outputs/
    ├── summary.md        # Human-readable summary
    └── categorized/      # Category-specific documentation
```

## Technology Stack
- Playwright MCP: Browser automation and web scraping
- Python: Data processing and analysis
- CSV/JSON: Data export formats
- Markdown: Documentation format

## Authentication
This project uses a persistent session to interact with X.com. A one-time manual login is required to create the session file. For detailed instructions, please see the [Manual Login Instructions](docs/MANUAL_LOGIN_INSTRUCTIONS.md).

## Status
- Planning Phase: In Progress
- Environment Setup: In Progress
- Implementation: Pending
- Testing: Pending
- Documentation: Pending

## Session Progress Tracking
This project may span multiple sessions. Progress will be tracked in `docs/progress.md`.

## Dependencies
- Playwright MCP server
- Python 3.8+
- Required Python packages (to be determined)

## Getting Started
1. Environment setup and Playwright MCP verification
2. User authentication on x.com
3. Bookmarks access and data extraction
4. Content categorization and analysis
5. Documentation and export generation