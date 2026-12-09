
# Split & Share – Expense Sharing System

## Project Overview

Split & Share is a web-based application that helps friends, 
students and groups divide shared expenses and calculate 
individual balances easily.

## Features

- Add participants and expenses.
- Split expenses equally among selected participants.
- Calculate individual balances automatically.
- View recent expenses and expense summaries.
- Delete expenses.
- Save data using browser local storage.
- Share expense information.
- Navigate between Dashboard, Expenses and Summary.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Browser Local Storage

## System Requirements

- Node.js
- npm
- Modern web browser
- Visual Studio Code (optional)

## Installation and Execution

Open a terminal inside the project folder.

1. Install dependencies:
   npm ci

2. Start the development server:
   npm run dev

3. Open http://localhost:5173

## Run the Existing Demonstration Build

npx serve -s dist -l 4173

Open http://localhost:4173

## Testing Results

- Expense splitting: Passed
- Balance calculation: Passed
- Source code linting: Passed
- Existing demonstration build: Passed
- Dependency audit: Zero reported vulnerabilities at testing time

## Known Limitation

A fresh production build was blocked by Windows Application
Control while loading the native Rollup dependency.
The previously generated demonstration build is included.
It predates the latest dependency updates.

## Future Enhancements

- User authentication
- Cloud database integration
- Custom expense splitting
- PDF expense reports
- Online payment integration

## Conclusion

Split & Share simplifies group expense management and reduces
manual calculation errors.

## Acknowledgements

The project was adapted from starter source code shared by a
friend, with additional modifications, configuration and testing
performed by Provat Mahato with AI assistance.
