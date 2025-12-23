import { Link, useLocation } from "react-router-dom";

function NotFound() {
  const location = useLocation();
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p>{location.pathname}</p>
      <Link to="/" className="text-blue-500">Go Home</Link>
    </div>
  );
}

export default NotFound;
