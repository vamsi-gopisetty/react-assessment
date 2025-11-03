// src/App.tsx

// --- App2.tsx ---

import BookList from "./components/BookList";

/**
 * App2 Component
 * Main application component that renders the Deloitte Book Collection
 * This component integrates the BookList feature into the larger application
 */
const App = () => {
  return (
    <div className="App2-container">
      <BookList />
    </div>
  );
};

export default App;
