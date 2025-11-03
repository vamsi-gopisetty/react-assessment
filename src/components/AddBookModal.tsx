// src/components/AddBookModal.tsx

import React, { useRef, useState } from "react";
import "./AddBookModal.css";

interface AddBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (book: {
    title: string;
    description: string;
    imageUrl: string;
  }) => void;
}

const AddBookModal: React.FC<AddBookModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string>("");
  const [errors, setErrors] = useState<{
    title?: string;
    description?: string;
  }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleRemoveImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validateForm = () => {
    const newErrors: { title?: string; description?: string } = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    }

    // if (!description.trim()) {
    //   newErrors.description = "Description is required";
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    const newBook = {
      title: title.trim(),
      description: description.trim(),
      imageUrl: imagePreview || "",
    };

    onSave(newBook);
    handleCloseWithoutRevoke();
  };

  const handleClose = () => {
    setTitle("");
    setDescription("");
    handleRemoveImage();
    setErrors({});
    onClose();
  };

  const handleCloseWithoutRevoke = () => {
    setTitle("");
    setDescription("");
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setErrors({});
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-container">
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            Add New Book
          </h2>
          <button
            className="modal-close-button"
            onClick={handleClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label htmlFor="book-title" className="form-label">
              Book Title <span className="required">*</span>
            </label>
            <input
              id="book-title"
              type="text"
              className={`form-input ${errors.title ? "input-error" : ""}`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter book title"
              aria-required="true"
              aria-invalid={!!errors.title}
            />
            {errors.title && (
              <span className="error-message" role="alert">
                {errors.title}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="book-description" className="form-label">
              Book Description
              <span className="required hidden">*</span>
            </label>
            <textarea
              id="book-description"
              className={`form-textarea ${
                errors.description ? "input-error" : ""
              }`}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter book description"
              rows={4}
              aria-required="true"
              aria-invalid={!!errors.description}
            />
            {errors.description && (
              <span className="error-message" role="alert">
                {errors.description}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="book-image" className="form-label">
              Book Cover Image <span className="optional">(optional)</span>
            </label>
            <div className="image-upload-container">
              <input
                id="book-image"
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="file-input"
                aria-label="Upload book cover image"
              />
              <label htmlFor="book-image" className="file-input-label">
                Choose Image
              </label>
            </div>

            {imagePreview && (
              <div className="image-preview-container">
                <img
                  src={imagePreview}
                  alt="Preview of uploaded book cover"
                  className="image-preview"
                />
                <button
                  type="button"
                  className="remove-image-button"
                  onClick={handleRemoveImage}
                  aria-label="Remove uploaded image"
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="modal-button button-cancel"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="modal-button button-save"
            onClick={handleSave}
          >
            Save Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBookModal;
