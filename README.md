# Online Library System 📚
React Assignment 2 (100 Marks)

## 📌 Project Description
The Online Library System is a React-based web application developed using Vite.  
The application allows users to browse books by category, search books by title or author, view detailed book information, and add new books to the library.

React Router is used for navigation and dynamic routing, while Redux Toolkit is used to manage the global state of the book collection.  
The project also includes form validation, a custom 404 page, and a clean, user-friendly interface.

---

## 🛠️ Technologies Used
- React (Vite)
- React Router DOM
- Redux Toolkit
- JavaScript (ES6+)
- CSS / Tailwind CSS

---

## ✨ Features

### Home Page
- Welcome message
- Book categories (Fiction, Non-Fiction, Sci-Fi, etc.)
- Popular books displayed as cards
- Navigation bar with Home, Browse Books, and Add Book links

### Browse Books Page
- Displays list of books using dummy data
- Filter books by category using dynamic routing (`/books/:category`)
- Search books by title or author
- View Details link for each book

### Book Details Page
- Dynamic route for selected book
- Displays book title, author, description, and rating
- Back to Browse Books option

### Add Book Page
- Form to add a new book
- Redux used for state management
- Newly added book displayed at the top of the list
- Form validation for all input fields

### 404 Page
- Handles undefined routes
- Displays invalid route URL
- Does not include Header component
- Link back to Home page

---

## ▶️ How to Run the Application

1. Clone the repository:
   ```bash
   git clone https://github.com/Nive3110/Online-library.git
2. cd online-library
3. npm i
4. npm run dev
   
