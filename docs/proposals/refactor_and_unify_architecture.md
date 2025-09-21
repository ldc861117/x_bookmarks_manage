# Technical Specification: Refactor and Unify Architecture

**Author:** @product-strategist
**Status:** Proposed

## 1. Overview

This document outlines the technical strategy to refactor the `x_bookmarks_scraper` project into a robust, reliable, and maintainable application. The current implementation is fragmented, with conflicting entry points and a critical flaw in the scraping logic that prevents the collection of all bookmarks.

This refactoring will unify the project under a single, coherent architecture, delegate responsibilities to appropriate modules, and ensure the core requirement of complete bookmark extraction is met.

## 2. Core Problems to Address

1.  **Incomplete Scraping:** The current `src/extract_bookmarks.js` script does not scroll the page, leading to an incomplete list of bookmarks.
2.  **Architectural Fragmentation:** The project has two competing entry points (`run_toolkit.js` and `src/extract_bookmarks.js`) and a collection of disconnected modules, creating confusion and preventing a coherent workflow.
3.  **Lack of Centralized Orchestration:** There is no single script that reliably manages the end-to-end process of extraction, categorization, and exporting.

## 3. Proposed Architecture

We will adopt a modular, orchestrated architecture with a single, clear entry point.

### 3.1. New Unified Entry Point: `run_scraper.js`

A new file, `run_scraper.js`, will be created in the root directory. This script will be the sole entry point for the application and will be responsible for orchestrating the entire workflow.

**Responsibilities:**
- Initialize the logger.
- Call the refactored `extractBookmarks` module to collect the raw data.
- Pass the extracted data to the `categorize_bookmarks.js` module.
- Pass the categorized data to the `generate_csv.js` module.
- Handle errors and log progress throughout the entire process.

### 3.2. Refactoring `src/extract_bookmarks.js`

This file will be converted from a self-executing script into a modular function that can be called by the orchestrator.

**Key Changes:**
- **Implement Scrolling Logic:** The script MUST be modified to repeatedly scroll down the bookmarks page until no new content is loaded, ensuring all bookmarks are captured. A `Map` should be used to store unique bookmarks by their URL to prevent duplicates.
- **Modularize the Function:** The entire logic will be wrapped in an `async` function, `extractBookmarks`, which will be exported.
- **Return Data:** Instead of writing directly to a file, the function will return the array of scraped bookmark objects.

### 3.3. Updating `package.json`

The `scripts` section of `package.json` will be updated to use the new `run_scraper.js` as the primary entry point for the `start` and `scrape` commands.

## 4. Implementation Plan

This task will be delegated to the `@technical-maestro`.

1.  **Create `run_scraper.js`:** Implement the new orchestration script as defined in section 3.1.
2.  **Refactor `src/extract_bookmarks.js`:** Apply the changes outlined in section 3.2.
3.  **Refactor `src/categorize_bookmarks.js` and `src/generate_csv.js`:** Modify these scripts to accept data as function arguments instead of reading from files directly.
4.  **Update `package.json`:** Change the `start` and `scrape` scripts to execute `node run_scraper.js`.
5.  **Delete `run_toolkit.js`:** This file is now redundant and should be removed.
