import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h2 className="sm:text-xl font-bold">Online Library</h2>
      <div className="flex gap-6 text-[11px] md:text-lg">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/books" className="hover:text-blue-400">Browse Books</Link>
        <Link to="/add-book" className="hover:text-blue-400">Add Book</Link>
      </div>
    </nav>
  );
}

export default Navbar;
