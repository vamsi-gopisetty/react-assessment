// --- BookList.tsx ---

import React, { useState } from "react";
import BookItem, { BookProps } from "./BookItem";
import AddBookModal from "./AddBookModal";
import "./BookList.css";

/**
 * Extended Book interface with unique ID for React keys
 */
interface Book extends BookProps {
  id: number;
}

/**
 * BookList Component
 * Main parent component that manages the collection of books
 * Provides functionality to display books and add new ones
 */
const BookList: React.FC = () => {
  // Initialize book collection with local images
  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      title: "React for Beginners",
      description: "A gentle introduction to React.js and modern front-end development.",
      imageUrl: "/book-images/book1.svg",
    },
    {
      id: 2,
      title: "Advanced React Patterns",
      description: "Understand complex component patterns for scalable applications.",
      imageUrl: "/book-images/book2.svg",
    },
    {
      id: 3,
      title: "TypeScript Deep Dive",
      description: "Master TypeScript fundamentals and advanced type systems.",
      imageUrl: "/book-images/book3.svg",
    },
    {
      id: 4,
      title: "Modern Web Development",
      description: "Comprehensive guide to building modern, responsive web applications.",
      imageUrl: "/book-images/book4.svg",
    },
  ]);

  // Counter for generating unique IDs for new books
  const [nextId, setNextId] = useState(5);

  // State for modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Open the add book modal
   */
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  /**
   * Close the add book modal
   */
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  /**
   * Add a new book to the collection from modal
   */
  const handleSaveBook = (bookData: { title: string; description: string; imageUrl: string }) => {
    const newBook: Book = {
      id: nextId,
      title: bookData.title,
      description: bookData.description,
      imageUrl: bookData.imageUrl,
    };

    setBooks((prevBooks) => [...prevBooks, newBook]);
    setNextId((prevId) => prevId + 1);
  };

  return (
    <div className="book-list-container">
      {/* Header Section */}
      <header className="book-list-header">
        <h1 className="main-title">Deloitte Book Collection</h1>
        <p className="subtitle">
          Explore our curated collection of software engineering books
        </p>
      </header>

      {/* Add New Book Button */}
      <div className="action-bar">
        <button
          className="add-book-button"
          onClick={handleOpenModal}
          aria-label="Add a new book to the collection"
        >
          + Add New Book
        </button>
        <span className="book-count" aria-live="polite">
          Total Books: {books.length}
        </span>
      </div>

      {/* Books Grid */}
      <main className="books-grid" role="main">
        {books.length === 0 ? (
          <div className="empty-state" role="status">
            <p>No books available. Click "Add New Book" to get started!</p>
          </div>
        ) : (
          books.map((book) => (
            <BookItem
              key={book.id}
              title={book.title}
              description={book.description}
              imageUrl={book.imageUrl}
            />
          ))
        )}
      </main>

      {/* Footer */}
      <footer className="book-list-footer">
        <p>Built with React + TypeScript </p>
      </footer>

      {/* Add Book Modal */}
      <AddBookModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveBook}
      />
    </div>
  );
};

export default BookList;
