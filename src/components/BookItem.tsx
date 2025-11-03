// src/components/BookItem.tsx

import React, { useState } from "react";

/**
 * Props interface for the BookItem component
 * Defines the structure of data passed to each book card
 */
export interface BookProps {
  title: string;
  description?: string;
  imageUrl?: string;
}

/**
 * BookItem Component
 * Displays a single book card with toggle functionality for description
 * Handles missing/invalid images gracefully with fallback UI
 */
const BookItem: React.FC<BookProps> = ({ title, description, imageUrl }) => {
  // State to manage visibility of book description
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  // State to track if image has errored (prevents infinite error loop)
  const [hasImageErrored, setHasImageErrored] = useState(false);

  /**
   * Toggle description visibility
   */
  const handleToggleDescription = () => {
    setIsDescriptionVisible((prev) => !prev);
  };

  /**
   * Determine the image source to display
   * Returns placeholder for invalid/missing images
   */
  const getImageSource = () => {
    if (!imageUrl || imageUrl.trim() === "") {
      return "https://placehold.co/600x400?text=Default+Image";
    }
    return imageUrl;
  };

  /**
   * Handle image load errors by replacing with error placeholder
   * Only runs once to prevent flickering/infinite loops
   */
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (!hasImageErrored) {
      setHasImageErrored(true);
      e.currentTarget.src =
        "https://placehold.co/600x400?text=ERROR+Loading+Image";
      e.currentTarget.alt = "Invalid Image";
    }
  };

  /**
   * Get appropriate alt text for image
   */
  const getImageAltText = () => {
    if (!imageUrl || imageUrl.trim() === "") {
      return "No Image Available";
    }
    return `Cover image for ${title}`;
  };

  return (
    <article
      className="book-item"
      role="article"
      aria-labelledby={`book-title-${title}`}
    >
      {/* Book Image */}
      <div className="book-image-container">
        <img
          src={getImageSource()}
          alt={getImageAltText()}
          className="book-image"
          onError={handleImageError}
          loading="lazy"
        />
      </div>

      {/* Book Content */}
      <div className="book-content">
        {/* Book Title */}
        <h3 id={`book-title-${title}`} className="book-title">
          {title}
        </h3>

        {/* Toggle Description Button - Only show if description exists */}
        {description && (
          <button
            className="toggle-button"
            onClick={handleToggleDescription}
            aria-expanded={isDescriptionVisible}
            aria-controls={`description-${title}`}
          >
            {isDescriptionVisible ? "Hide Description" : "Show Description"}
          </button>
        )}

        {/* Book Description - Conditionally rendered */}
        {description && isDescriptionVisible && (
          <p
            id={`description-${title}`}
            className="book-description"
            role="region"
            aria-live="polite"
          >
            {description}
          </p>
        )}

        {/* No Description Available Message */}
        {!description && (
          <p
            className="book-description no-description"
            aria-label="No description available"
          >
            No description available
          </p>
        )}
      </div>
    </article>
  );
};

export default BookItem;
