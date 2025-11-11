# Blue Lock Website

This project is a web application dedicated to the Blue Lock anime, providing information about characters, episodes, and more.

## Project Structure

```
blue-lock-website
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── main.tsx           # Entry point for the React application
│   ├── App.tsx            # Main App component with routing
│   ├── pages
│   │   ├── Home.tsx       # Homepage component
│   │   ├── Characters.tsx  # Characters information component
│   │   └── Episodes.tsx    # Episodes listing component
│   ├── components
│   │   ├── Header.tsx      # Navigation bar component
│   │   ├── Footer.tsx      # Footer component
│   │   └── CharacterCard.tsx # Individual character card component
│   ├── styles
│   │   └── globals.css     # Global CSS styles
│   └── types
│       └── index.ts        # TypeScript interfaces and types
├── assets
│   └── fonts               # Custom font files
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
├── vite.config.ts          # Vite configuration file
├── .gitignore              # Git ignore file
└── README.md               # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd blue-lock-website
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Features

- **Homepage**: Overview of the Blue Lock anime.
- **Characters**: Detailed information about the characters.
- **Episodes**: List of episodes with summaries.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.