import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/booksSlice";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    year: "",
    rating: "",
    description: "",
    cover: "",
  });

  // Update input values
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    const { title, author, category, year, rating, description, cover } =
      formData;

    if (
      !title ||
      !author ||
      !category ||
      !year ||
      !rating ||
      !description ||
      !cover
    ) {
      alert("Please fill all fields!");
      return;
    }

    // Add book to Redux store
    dispatch(
      addBook({
        id: Date.now(),
        title,
        author,
        category,
        year: Number(year),
        rating: Number(rating),
        description,
        cover,
      })
    );

    // Redirect to BrowseBooks page
    navigate("/books");
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add New Book</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          className="border p-2 w-full"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          className="border p-2 w-full"
          value={formData.author}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category (e.g., Fiction)"
          className="border p-2 w-full"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          type="number"
          name="year"
          placeholder="Year of Publication"
          className="border p-2 w-full"
          value={formData.year}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating (e.g., 4.5)"
          className="border p-2 w-full"
          value={formData.rating}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Book Description"
          className="border p-2 w-full"
          rows={4}
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="text"
          name="cover"
          placeholder="Image URL"
          className="border p-2 w-full"
          value={formData.cover}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
        >
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;
