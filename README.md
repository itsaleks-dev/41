--React Suspense + use() + ErrorBoundary Demo

--Description of the project:

• use() to get data from Promise;
• Suspense to display the loading status;
• ErrorBoundary to handle errors;
• asynchronous data management via Success / Error buttons;
• styling using styled-components.

--Installation and launch
1. Clone the repository:
https://github.com/itsaleks-dev/41
cd my-react-app

2. Install dependencies:
npm install

3. Run the project:
npm run dev

4. Open in browser:
http://localhost:5173/

my-react-app/
├── src/
│   ├── components/
│   │   └── MessageComponent.jsx   # The main componentт
│   ├── utils/
│   │   └── fakeApi.js             # API emulation
│   ├── ErrorBoundary.jsx          # A class for handling errors
│   ├── App.jsx                    # The main component
│   ├── main.jsx                   # Entry point
│   └── index.css
├── package.json
└── README.md

• Click the Success button → a message with a Promise is displayed.
• Click the Error button → the ErrorBoundary is triggered and an error message is displayed.
• When waiting, the fallback Loading... is displayed.


• Project initialized via Vite
• Used use() + Suspense
• Added ErrorBoundary
• Components moved to separate files
• README with description and instructions
• Project deployed to Vercel: https://41-eta-five.vercel.app