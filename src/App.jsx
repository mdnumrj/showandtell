import { useState } from "react";
import "./App.css";

const cardCategories = {
  "Next.js and SEO(Search Engine Optimization)": [
    {
      term: "Next.js",
      definition:
        "An open-source React framework created by Vercel that supports server-side rendering, static generation, and routing.",
    },
    {
      term: "SSR",
      definition:
        "Server-Side Rendering means the page is generated on the server before it is sent to the browser.",
    },
    {
      term: "SSG",
      definition:
        "Static Site Generation means pages are pre-built before the user visits them, which can improve speed.",
    },
    {
      term: "Automatic Code Splitting",
      definition:
        "Next.js automatically splits JavaScript code so users only load what they need for each page.",
    },
    {
      term: "Client-Side Navigation",
      definition:
        "Next.js allows users to move between pages smoothly without a full page reload.",
    },
    {
      term: "SEO-Friendly Head Element",
      definition:
        "Next.js allows developers to manage page titles and meta descriptions, which can help with SEO.",
    },
  ],

  "Routing in Next.js": [
    {
      term: "Automatic Route Generation",
      definition: "Routes generated based on the App directory structure..",
    },
    {
      term: "Dynamic Routes",
      definition:
        "Easily define dynamic and parameterized URLs.",
    },
    {
      term: "Client-Side Navigation",
      definition:
        "Built-in Link component for smooth client-side navigation.",
    },
    {
      term: "Prefetching:",
      definition:
        "Automatic prefetching of linked pages for optimized performance.",
    },
    {
      term: "Named Routes",
      definition:
        "Assign names to routes for easier navigation.",
    },
    {
      term: "Route Masking",
      definition:
        "Create user-friendly URLs independent of server file structure.",
    },
    {
      term: "Route Parameters",
      definition:
        "Capture parameters in the URL with brackets for dynamic routes.",
    },
    {
      term: "Catch-All Routes",
      definition:
        "Support for handling multiple parameters or varying URL structures.",
    },
    {
      term: "Custom 404 Pages",
      definition:
        "Easily create custom 404 pages for better user experience.",
    },
    {
      term: "Nested Routes",
      definition:
        "Organize pages in a nested structure to reflect URL hierarchy.",
    },
    {
      term: "Shallow Routing",
      definition:
        "Support for URL changes without refetching data.",
    },
    {
      term: "API Routes",
      definition:
        "Integrate backend functionality seamlessly within the application.",
    },
  ],

  "User Authentication in Next.js": [
    {
      term: "SSR and SEO-Friendly Pages",
      definition:
        "Render authentication pages on the server for faster load times and SEO benefits.",
    },
    {
      term: "Secure Token Handling",
      definition:
        "Safely manage authentication tokens, enhancing security.",
    },
    {
      term: "Middleware Support",
      definition:
        "Implement global or per-page authentication logic with middleware.",
    },
    {
      term: "API Routes for Authentication",
      definition:
        "Use API routes for server-side authentication operations.",
    },
    {
      term: "Redirects and Private Routes",
      definition:
        "Easily implement redirects and private routes based on authentication status.",
    },
    {
      term: "Authentication Hooks",
      definition:
        "Utilize hooks like useEffect and useState for client-side authentication state.",
    },
    {
      term: "Incremental Adoption",
      definition:
        "Gradually adopt authentication strategies that fit your needs.",
    },
    {
      term: "Integration with Providers",
      definition:
        "Seamless integration with popular authentication providers.",
    },
    {
      term: "Session Management",
      definition:
        "Manage user sessions securely, supporting server-side storage or HTTP cookies.",
    },
    {
      term: "Community and Documentation",
      definition:
        "Tap into the Next.js community for resources and best practices.",
    },
  ],

  "Benefits of Next.js": [
    {
      term: "Efficient Development Workflow",
      definition:
        "Automatic code splitting, hot module replacement, and fast refresh.",
    },
    {
      term: "Built-in CSS Support",
      definition:
        "CSS modules, styled-components, and Tailwind CSS integration.",
    },
    {
      term: "Optimized Image Loading",
      definition:
        "Automatic image optimization and lazy loading.",
    },
    {
      term: "Serverless Deployment",
      definition:
        "Deploy as serverless functions on platforms like Vercel or AWS Lambda.",
    },
    {
      term: "Middleware Support",
      definition:
        "Custom server-side logic with middleware.",
    },
    {
      term: "API Routes",
      definition:
        "Easily create backend functionality within the app.",
    },
    {
      term: "TypeScript Support",
      definition:
        "Seamless integration with TypeScript.",
    },
    {
      term: "Out-of-the-Box Analytics",
      definition:
        "Easy integration with analytics tools.",
    },
    {
      term: "Dynamic Imports and Code Splitting",
      definition:
        "Efficient loading of necessary code for better performance.",
    },
    {
      term: "Excellent Documentation",
      definition:
        "Thorough documentation and active community support.",
    },
  ],

  "API handling in Next.js": [
    {
      term: "API handling in Next.js",
      definition:
        "Conventionally, your API schema should be placed in an api directory. Your API schema should be placed in a .js/.tx file.",
    },
    {
      term: "Benefits of Server-side API handling. API Key Protection",
      definition:
        "The API key is stored securely in the backend (via environment variables) and never exposed to the client. If you were to call the API directly from the frontend, the API key would be visible in the network tab of the browser’s developer tools, making it vulnerable to misuse.",
    },
    {
      term: "Field Exposure",
      definition:
        "Since you control the server-side response, you can limit the data sent back to the client. Even though you API may return a lot of fields, you can decide to expose only the necessary ones, preventing sensitive or excessive information from being shared with the frontend.",
    },
    {
      term: "Error Handling",
      definition:
        "The backend can handle errors (e.g., bad requests, failed API calls) before they reach the client, allowing for more controlled and user-friendly error messages"
    }
  ],

  "CSR, SSR, SSG, ISR": [
    {
      term: "Client-Side Rendering (CSR)",
      definition:
        "low SEO, fields exposed (not secure), fetched in the browser using React Hooks (useEffect, useSWR).",
    },
    {
      term: "Server-Side Rendering (SSR)",
      definition:
        "better SEO, more secure, better performance, fetched on the server using getServerSideProps.",
    },
    {
      term: "Static Site Generation (SSG)",
      definition:
        "best SEO, most secure, best performance, fetched and cached on the server at build time using getStaticProps.",
    },
    {
      term: "Incremental Static Regeneration (ISR)",
      definition:
        "near SSG SEO, as secure as SSG, near SSG performance, fetched-cached and updated on the server.",
    }
  ]
};

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);
  const [knownCards, setKnownCards] = useState([]);
  const [practiceCards, setPracticeCards] = useState([]);

  const studyCards = selectedCategory ? cardCategories[selectedCategory] : [];
  const currentCard = studyCards[currentIndex];
  const isFinished = selectedCategory && currentIndex >= studyCards.length;

  function chooseCategory(category) {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setShowDefinition(false);
    setKnownCards([]);
    setPracticeCards([]);
  }

  function handleChoice(choice) {
    if (!currentCard) return;

    if (choice === "known") {
      setKnownCards([...knownCards, currentCard]);
    } else {
      setPracticeCards([...practiceCards, currentCard]);
    }

    setShowDefinition(false);
    setCurrentIndex(currentIndex + 1);
  }

  function restartCategory() {
    setCurrentIndex(0);
    setShowDefinition(false);
    setKnownCards([]);
    setPracticeCards([]);
  }

  function backToCategories() {
    setSelectedCategory(null);
    setCurrentIndex(0);
    setShowDefinition(false);
    setKnownCards([]);
    setPracticeCards([]);
  }

  if (!selectedCategory) {
    return (
      <main className="app">
        <section className="container">
          <h1>Study progress cards</h1>

          <p className="subtitle">
            Choose a topic and review important terms.
          </p>

          <div className="category-grid">
            {Object.keys(cardCategories).map((category) => (
              <button
                key={category}
                className="category-card"
                onClick={() => chooseCategory(category)}
              >
                <span>{category}</span>
                <small>{cardCategories[category].length} cards</small>
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (isFinished) {
    return (
      <main className="app">
        <section className="result-card">
          <p className="tag">{selectedCategory}</p>
          <h1>Study Results</h1>

          <p className="score">
            You know <strong>{knownCards.length}</strong> out of{" "}
            <strong>{studyCards.length}</strong> terms.
          </p>

          <div className="result-grid">
            <div>
              <h2>I Know It</h2>
              {knownCards.length === 0 ? (
                <p className="empty">No cards yet.</p>
              ) : (
                <ul>
                  {knownCards.map((card) => (
                    <li key={card.term}>{card.term}</li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2>Need Practice</h2>
              {practiceCards.length === 0 ? (
                <p className="empty">Great job! No practice cards.</p>
              ) : (
                <ul>
                  {practiceCards.map((card) => (
                    <li key={card.term}>{card.term}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="buttons">
            <button className="restart-btn" onClick={restartCategory}>
              Restart Topic
            </button>

            <button className="secondary-btn" onClick={backToCategories}>
              Choose Another Topic
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app">
      <section className="container">
        <button className="back-btn" onClick={backToCategories}>
          ← Change topic
        </button>

        <p className="tag">{selectedCategory}</p>
        <h1>Study progress cards</h1>

        <p className="subtitle">
          Click the card to flip it, then choose how well you know the term.
        </p>

        <div className="progress">
          Card {currentIndex + 1} of {studyCards.length}
        </div>

        <div
          className={`flashcard ${showDefinition ? "flipped" : ""}`}
          onClick={() => setShowDefinition(!showDefinition)}
        >
          <p className="card-label">
            {showDefinition ? "Definition" : "Term"}
          </p>

          <h2>{showDefinition ? currentCard.definition : currentCard.term}</h2>

          <p className="hint">
            Click the card to{" "}
            {showDefinition ? "see the term" : "see the definition"}
          </p>
        </div>

        <div className="buttons">
          <button
            className="practice-btn"
            onClick={() => handleChoice("practice")}
          >
            Need Practice
          </button>

          <button className="known-btn" onClick={() => handleChoice("known")}>
            I Know It
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;