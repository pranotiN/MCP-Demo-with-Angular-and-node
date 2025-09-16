# MCP Weather Demo Application

This is a full-stack weather application demonstrating the integration of a modern Angular frontend with a Node.js backend, featuring AI-powered natural language processing for weather queries.

## Features

*   **Current Weather:** Get real-time weather information for any city.
*   **Weather Forecast:** Obtain daily forecasts for upcoming days.
*   **AI-Powered Natural Language Queries:** Ask weather-related questions in plain English (e.g., "what is the weather in London tomorrow?").
*   **Modular Architecture:** Separated frontend and backend for better scalability and maintainability.
*   **External API Integration:** Utilizes Open-Meteo APIs for geocoding and weather data.

## Architecture

The application consists of two main components:

1.  **Angular Frontend (`mcp-weather-demo-angular`):
    *   A single-page application built with Angular.
    *   Provides the user interface for interacting with the weather service.
    *   Communicates with the Node.js backend.

2.  **Node.js Backend (`mcp-weather-demo-nodejs`):
    *   A lightweight server built with Node.js and Express.js.
    *   Acts as an intermediary between the Angular frontend and the external Open-Meteo APIs.
    *   Handles AI-powered natural language processing to extract city and date from user queries.
    *   Manages API key security and CORS policies.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

*   **Node.js and npm:** [Download & Install Node.js](https://nodejs.org/en/download/) (npm is included with Node.js)
*   **Angular CLI:** Install globally via npm:
    ```bash
    npm install -g @angular/cli
    ```
*   **Git:** [Download & Install Git](https://git-scm.com/downloads) (if you plan to commit and push changes)

## Setup Instructions

Follow these steps to set up and run the application on your local machine.

### 1. Clone the Repository (or ensure you have the project files)

If you are starting from scratch, you would typically clone the repository. Assuming you have the project files in your `MCP` directory:

```bash
# Navigate to your desired parent directory
cd /Users/pranotinandurkar/Desktop/MCP/
# If you were to clone, it would be:
# git clone <repository-url>
# cd mcp-weather-demo-angular # or mcp-weather-demo-nodejs
```

### 2. Install Backend Dependencies

Navigate to the Node.js backend directory and install its dependencies:

```bash
cd /Users/pranotinandurkar/Desktop/MCP/mcp-weather-demo-nodejs
npm install
```

### 3. Install Frontend Dependencies

Navigate to the Angular frontend directory and install its dependencies:

```bash
cd /Users/pranotinandurkar/Desktop/MCP/mcp-weather-demo-angular
npm install
```

## Running the Application

You need to run both the backend and the frontend simultaneously in separate terminal windows.

### 1. Start the Node.js Backend

Open a **new terminal window** and run the following commands:

```bash
cd /Users/pranotinandurkar/Desktop/MCP/mcp-weather-demo-nodejs
node server.js
```
You should see the message: `Node.js backend listening on port 8080`. Keep this terminal window open.

### 2. Start the Angular Frontend

Open **another new terminal window** and run the following commands:

```bash
cd /Users/pranotinandurkar/Desktop/MCP/mcp-weather-demo-angular
ng serve
```
The Angular CLI will compile the application. Once it's ready, you'll see messages indicating successful compilation. Keep this terminal window open.

### 3. Access the Application

Once both the backend and frontend servers are running, open your web browser and navigate to:

```
http://localhost:4200/
```

## Usage

You can interact with the weather application in two ways:

1.  **By City Name:**
    *   In the first text box (labeled "Enter city"), type a city name (e.g., `London`, `New York`, `Paris`).
    *   Click the "Get Weather" button.

2.  **By Asking a Question (AI-Powered):**
    *   In the second text box (labeled "Ask a question like 'what is the weather in London tomorrow?'"), type a natural language query.
    *   Examples:
        *   `what is the weather in Pune?`
        *   `forecast for Berlin tomorrow`
        *   `weather in Tokyo next 7 days`
        *   `what is the temperature in Sydney on 2025-10-26?`
    *   Click the "Ask" button.

## AI Capabilities Explained

The application incorporates AI capabilities primarily in its Node.js backend for natural language processing (NLP):

*   **Query Parsing:** When you ask a question, the backend uses a custom NLP function to extract key information like the **city name** and a **relative date** (e.g., "today", "tomorrow", "next 7 days", or a specific date).
*   **Dynamic API Calls:** Based on the extracted information, the backend dynamically decides whether to fetch current weather data or a multi-day forecast from the Open-Meteo API.

## Troubleshooting

*   **`HttpErrorResponse status: 0` or `404 Not Found`:**
    *   Ensure both your Node.js backend (`node server.js`) and Angular frontend (`ng serve`) are running in separate terminal windows.
    *   Verify that you are running the commands from the correct directories.
    *   Make sure you restart the Node.js backend (`Ctrl + C` then `node server.js`) after any changes to `server.js`.
*   **CORS Errors (`Access-Control-Allow-Origin` blocked):
    *   Ensure your Node.js backend is running. The backend is configured to handle CORS.
    *   If issues persist, double-check the `Access-Control-Allow-Origin` header in `server.js` matches your frontend's origin (`http://localhost:4200`).
*   **"City not found" or incorrect city extraction:**
    *   Try rephrasing your query. The NLP is simple and might not understand all variations.
    *   Check the Node.js backend terminal for `console.log` outputs from the `extractCityAndDate` function to see what it's extracting.

## Git Commands (for committing your changes)

To save your changes to a Git repository, follow these steps:

1.  **Initialize a Git repository** in your `MCP` directory (if you haven't already):
    ```bash
    cd /Users/pranotinandurkar/Desktop/MCP/
    git init
    ```

2.  **Add all project files to the staging area:**
    ```bash
    git add .
    ```

3.  **Commit your changes:**
    ```bash
    git commit -m "feat: Initial MCP Weather Demo with Angular and Node.js backend"
    ```

4.  **Link to a remote repository and push (if you have one):**
    *   If you have a remote repository (e.g., on GitHub, GitLab, Bitbucket), you would add it like this (replace `<your-remote-url>`):
        ```bash
        git remote add origin <your-remote-url>
        ```
    *   Then, push your changes:
        ```bash
        git push -u origin master # or main, depending on your branch name
        ```
