// src/tests/BookList.test.tsx

import { fireEvent, render, screen } from "@testing-library/react";
import BookItem from "../components/BookItem";
import BookList from "../components/BookList";

/**
 * Test Suite for BookList Component
 * Tests core functionality including description toggle and rendering
 */
describe("BookList Component", () => {
  /**
   * Test: BookItem description toggle functionality
   * Verifies that clicking the toggle button shows/hides the description
   */
  it("should toggle description visibility when toggle button is clicked", () => {
    // Arrange: Setup test data
    const mockBook = {
      title: "Test Book",
      description: "This is a test description for the book.",
      imageUrl: "https://via.placeholder.com/150",
    };

    // Act: Render the component
    render(
      <BookItem
        title={mockBook.title}
        description={mockBook.description}
        imageUrl={mockBook.imageUrl}
      />
    );

    // Assert: Description should be hidden initially
    expect(screen.queryByText(mockBook.description)).not.toBeInTheDocument();

    // Act: Find and click the toggle button
    const toggleButton = screen.getByRole("button", {
      name: /show description/i,
    });
    fireEvent.click(toggleButton);

    // Assert: Description should now be visible
    expect(screen.getByText(mockBook.description)).toBeInTheDocument();

    // Act: Click the toggle button again
    const hideButton = screen.getByRole("button", {
      name: /hide description/i,
    });
    fireEvent.click(hideButton);

    // Assert: Description should be hidden again
    expect(screen.queryByText(mockBook.description)).not.toBeInTheDocument();
  });

  /**
   * Test: BookItem renders without description
   * Verifies graceful handling of missing description
   */
  it("should display 'No description available' when description is not provided", () => {
    // Arrange: Setup test data without description
    const mockBook = {
      title: "Test Book Without Description",
      imageUrl: "https://via.placeholder.com/150",
    };

    // Act: Render the component
    render(<BookItem title={mockBook.title} imageUrl={mockBook.imageUrl} />);

    // Assert: Should show no description message
    expect(screen.getByText(/no description available/i)).toBeInTheDocument();

    // Assert: Toggle button should not be present
    expect(
      screen.queryByRole("button", { name: /show description/i })
    ).not.toBeInTheDocument();
  });

  /**
   * Test: BookItem renders with proper accessibility attributes
   * Verifies ARIA attributes are correctly applied
   */
  it("should have proper accessibility attributes", () => {
    // Arrange: Setup test data
    const mockBook = {
      title: "Accessible Book",
      description: "This book has proper accessibility features.",
      imageUrl: "https://via.placeholder.com/150",
    };

    // Act: Render the component
    render(
      <BookItem
        title={mockBook.title}
        description={mockBook.description}
        imageUrl={mockBook.imageUrl}
      />
    );

    // Assert: Check for article role
    const article = screen.getByRole("article");
    expect(article).toBeInTheDocument();

    // Assert: Check toggle button accessibility
    const toggleButton = screen.getByRole("button", {
      name: /show description/i,
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    // Act: Click to expand
    fireEvent.click(toggleButton);

    // Assert: Check aria-expanded is updated
    const hideButton = screen.getByRole("button", {
      name: /hide description/i,
    });
    expect(hideButton).toHaveAttribute("aria-expanded", "true");
  });

  /**
   * Test: BookList renders initial books
   * Verifies that the BookList component displays all initial books
   */
  it("should render all initial books from mock data", () => {
    // Act: Render the BookList component
    render(<BookList />);

    // Assert: Check if initial books are rendered
    expect(screen.getByText("React for Beginners")).toBeInTheDocument();
    expect(screen.getByText("Advanced React Patterns")).toBeInTheDocument();
    expect(screen.getByText("TypeScript Deep Dive")).toBeInTheDocument();
    expect(screen.getByText("Modern Web Development")).toBeInTheDocument();
  });

  /**
   * Test: Add new book functionality
   * Verifies that clicking "Add New Book" adds a new book to the list
   */
  it("should add a new book when 'Add New Book' button is clicked", () => {
    // Act: Render the BookList component
    render(<BookList />);

    // Assert: Check initial book count
    expect(screen.getByText("Total Books: 4")).toBeInTheDocument();

    // Act: Click the "Add New Book" button to open the modal
    const addButton = screen.getByRole("button", { name: /add a new book/i });
    fireEvent.click(addButton);

    // Modal should render - fill the form fields
    const titleInput = screen.getByLabelText(/book title/i) as HTMLInputElement;
    const descriptionInput = screen.getByLabelText(
      /book description/i
    ) as HTMLTextAreaElement;

    fireEvent.change(titleInput, { target: { value: "New Book 5" } });
    fireEvent.change(descriptionInput, {
      target: { value: "A newly added book" },
    });

    // Act: Click the Save button
    const saveButton = screen.getByRole("button", { name: /save book/i });
    fireEvent.click(saveButton);

    // Assert: Book count should increase and new book should appear
    expect(screen.getByText("Total Books: 5")).toBeInTheDocument();
    expect(screen.getByText("New Book 5")).toBeInTheDocument();
  });

  /**
   * Test: Image error handling
   * Verifies that invalid images are handled gracefully
   */
  it("should handle image errors gracefully", () => {
    // Arrange: Setup test data with invalid image
    const mockBook = {
      title: "Book with Invalid Image",
      description: "This book has an invalid image URL.",
      imageUrl: "https://invalid-url.com/image.jpg",
    };

    // Act: Render the component
    render(
      <BookItem
        title={mockBook.title}
        description={mockBook.description}
        imageUrl={mockBook.imageUrl}
      />
    );

    // Assert: Image should be present
    const image = screen.getByRole("img");
    expect(image).toBeInTheDocument();

    // Act: Trigger error event
    fireEvent.error(image);

    // Assert: Image src should be updated to placeholder
    expect(image).toHaveAttribute(
      "src",
      "https://placehold.co/600x400?text=ERROR+Loading+Image"
    );
  });

  /**
   * Test: Empty image URL handling
   * Verifies that empty imageUrl shows "No Image" placeholder
   */
  it("should display 'No Image' placeholder when imageUrl is empty", () => {
    // Arrange: Setup test data with empty imageUrl
    const mockBook = {
      title: "Book with No Image",
      description: "This book has no image.",
      imageUrl: "",
    };

    // Act: Render the component
    render(
      <BookItem
        title={mockBook.title}
        description={mockBook.description}
        imageUrl={mockBook.imageUrl}
      />
    );

    // Assert: Image should have "No Image" placeholder
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute(
      "src",
      "https://placehold.co/600x400?text=Default+Image"
    );
    expect(image).toHaveAttribute("alt", "No Image Available");
  });
});
