# Manual Login Instructions for the Automated Bookmark Management Toolkit

## Why You Need to Manually Log In Once

To ensure the security of your X (formerly Twitter) bookmarks, our new authentication system requires a one-time manual login. This process creates a secure, persistent session that allows the Automated Bookmark Management Toolkit to access your bookmarks without needing to store your password.

This initial setup is crucial for the toolkit to function correctly. Without a valid session, the tool cannot access your bookmarks, which will result in an empty CSV file.

## Step-by-Step Guide to Create Your Session

Please follow these steps carefully to create your persistent login session.

### Step 1: Run the Authentication Setup

You will need to run a command in your terminal to begin the authentication process. This will open a new browser window where you can log in to your X account.

*   **Open your terminal or command prompt.**
*   **Navigate to the `x_bookmarks_scraper` directory.**
*   **Run the following command:**

```bash
node src/extract_bookmarks.js --manual-login
```

### Step 2: Log In to Your X Account

After running the command, a browser window will open, prompting you to log in to X.

1.  **Enter your X username and password** in the login form.
2.  **Complete any two-factor authentication** steps if prompted.
3.  Once you have successfully logged in, you will see your X home feed.

### Step 3: Verify Session Creation

Once you have logged in, the toolkit will automatically save the necessary session information. You can verify that the session was created successfully by looking for a `session.json` file in the `x_bookmarks_scraper/auth/` directory.

### Step 4: Run the Toolkit as Usual

After the `session.json` file has been created, you can now run the toolkit normally to extract and manage your bookmarks. You will not need to perform the manual login again unless the session expires or becomes invalid.

To run the toolkit, use the standard command:

```bash
node run_toolkit.js
```

---

If you encounter any issues or the CSV file is still empty after following these steps, please refer to the troubleshooting section in the main `README.md` file or contact support.