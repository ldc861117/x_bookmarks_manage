# X.com Bookmarks Scraper: Technical Overview

**Author:** @product-strategist
**Status:** Completed

## 1. Project Architecture

The `x_bookmarks_scraper` project has been refactored into a modular, orchestrated architecture designed for reliability, maintainability, and future extensibility. The core principle of this design is the separation of concerns, where each distinct function of the application is handled by a dedicated module.

The architecture consists of a central orchestrator script, `run_scraper.js`, which serves as the single entry point and coordinates the execution of the various modules in a predefined sequence.

The key components of the architecture are:

-   **Orchestrator (`run_scraper.js`):** The brain of the application, responsible for managing the overall workflow.
-   **Extractor (`src/extract_bookmarks.js`):** The data collection engine, responsible for scraping the raw bookmark data from X.com.
-   **Categorizer (`src/categorize_bookmarks.js`):** The data processing module, responsible for applying a categorization framework to the raw data.
-   **Exporter (`src/generate_csv.js`):** The output module, responsible for converting the processed data into a CSV file.
-   **Logger (`src/logger.js`):** A centralized logging utility for tracking the application's progress and errors.

## 2. Workflow

The application follows a linear, four-step workflow, managed by the `run_scraper.js` orchestrator:

1.  **Initialization:** The orchestrator initializes the logger to begin tracking the process.
2.  **Extraction:** The orchestrator calls the `extractBookmarks` function from the Extractor module. This module launches a Playwright browser instance, navigates to the X.com bookmarks page, and systematically scrolls and scrapes all bookmarks, ensuring a complete data set. The raw data is then returned to the orchestrator.
3.  **Categorization:** The orchestrator passes the raw bookmark data to the `categorizeBookmarks` function in the Categorizer module. This module applies a predefined categorization framework to each bookmark, adding a `categories` field to each record. The processed data is then returned to the orchestrator.
4.  **Export:** The orchestrator passes the categorized data to the `generateCsv` function in the Exporter module. This module converts the final data set into a CSV file and saves it to the `outputs` directory.

## 3. Module Breakdown

### 3.1. `run_scraper.js` (Orchestrator)

-   **Purpose:** To manage the end-to-end execution of the bookmark scraping process.
-   **Key Responsibilities:**
    -   Serve as the single entry point for the application.
    -   Import and coordinate the execution of the Extractor, Categorizer, and Exporter modules.
    -   Manage the flow of data between modules.
    -   Provide centralized logging for the entire process.

### 3.2. `src/extract_bookmarks.js` (Extractor)

-   **Purpose:** To scrape a complete list of bookmarks from X.com.
-   **Key Responsibilities:**
    -   Manage the Playwright browser instance and authentication state.
    -   Navigate to the bookmarks page and systematically scroll to load all content.
    -   Extract structured data from each bookmark article.
    -   Return an array of bookmark objects.

### 3.3. `src/categorize_bookmarks.js` (Categorizer)

-   **Purpose:** To apply a predefined categorization framework to the raw bookmark data.
-   **Key Responsibilities:**
    -   Load the categorization rules from `src/categorization_framework.yaml`.
    -   Process the array of bookmark objects and add a `categories` field to each.
    -   Return the enriched array of bookmark objects.

### 3.4. `src/generate_csv.js` (Exporter)

-   **Purpose:** To convert the final, processed data into a CSV file.
-   **Key Responsibilities:**
    -   Accept an array of categorized bookmark objects.
    -   Format the data into a CSV string.
    -   Save the final CSV file to the `outputs` directory.

## 4. Data Model

The application uses a consistent data model to ensure seamless data transfer between modules.

### 4.1. Raw Bookmark Object (from Extractor)

```json
{
  "authorName": "string",
  "authorHandle": "string",
  "timestamp": "string (ISO 8601)",
  "tweetText": "string",
  "tweetUrl": "string (URL)"
}
```

### 4.2. Categorized Bookmark Object (from Categorizer)

```json
{
  "authorName": "string",
  "authorHandle": "string",
  "timestamp": "string (ISO 8601)",
  "tweetText": "string",
  "tweetUrl": "string (URL)",
  "categories": ["string"]
}
```

This unified architecture and clear data model provide a solid foundation for future development and ensure that the `x_bookmarks_scraper` project is now a reliable and maintainable tool.