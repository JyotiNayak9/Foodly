import { Link } from "react-router-dom";

const NotFoundError = () => {
  return (
    <div className="flex min-h-screen items-center justify-center ">
      <div className="bg-white px-10 py-14 rounded-2xl shadow-xl text-center">
        <h1 className="text-8xl font-extrabold text-red-700">404</h1>
        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          Page Not Found
        </h2>
        <p className="mt-2 text-gray-500">
  The page you’re looking for doesn’t exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 rounded-lg bg-yellow-600 px-6 py-3 font-semibold text-white transition hover:bg-yellow-500"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundError;
