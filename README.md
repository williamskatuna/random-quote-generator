# Random Quote Generator

A beautiful random quote generator that fetches funny jokes from an API with loading states and error handling.

## Features

- Fetches random jokes from API
- Loading state indicator
- Smooth animations and transitions
- Error handling with user feedback
- Responsive design
- Dark theme with glassmorphism

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Official Joke API

## Getting Started

1. Clone the repository
2. Run on a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server -p 8000
   ```
3. Open `http://localhost:8000` in your browser
4. Click "New Quote" to fetch jokes

## Why a Server?

The Fetch API requires a server to work due to CORS (Cross-Origin Resource Sharing) restrictions. You cannot run this directly from `file://` protocol.

## Usage

Click the "New Quote" button to fetch a random joke. The button shows a loading state while fetching.

## Error Handling

If the API is unavailable, you'll see an error message with a "Try Again" button.

## Author

Williams Katuna

## License

MIT
