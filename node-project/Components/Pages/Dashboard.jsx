import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "./Utils/axios";
import { FaBook, FaUserEdit, FaPlusCircle, FaUsers, } from "react-icons/fa";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const bookRes = await API.get("/books");
    const authorRes = await API.get("/authors");

    setBooks(bookRes.data);
    setAuthors(authorRes.data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center text-indigo-700">
        📚 BookSphere Dashboard
      </h1>

      <p className="text-center text-gray-500 mt-2 mb-10">
        Manage your digital library with ease.
      </p>

      {/* Stats */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <FaBook className="text-5xl text-indigo-600 mx-auto mb-3" />
          <h2 className="text-3xl font-bold">
            {books.length}
          </h2>
          <p>Total Books</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <FaUsers className="text-5xl text-green-600 mx-auto mb-3" />
          <h2 className="text-3xl font-bold">
            {authors.length}
          </h2>
          <p>Total Authors</p>
        </div>

        <Link
          to="/add-book"
          className="bg-indigo-600 text-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition"
        >
          <FaPlusCircle className="text-5xl mx-auto mb-3" />
          <h2 className="text-xl font-bold">
            Add Book
          </h2>
        </Link>

        <Link
          to="/add-author"
          className="bg-green-600 text-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition"
        >
          <FaUserEdit className="text-5xl mx-auto mb-3" />
          <h2 className="text-xl font-bold">
            Add Author
          </h2>
        </Link>

      </div>

      {/* Recent Books */}

      <div className="mt-12 bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-5">
          📖 Recently Added Books
        </h2>

        <div className="space-y-4">

          {books.slice(-5).reverse().map((book) => (

            <div
              key={book._id}
              className="flex items-center gap-4 border-b pb-3"
            >

              <img
                src={`http://localhost:8000/uploads/${book.coverImage}`}
                className="w-14 h-20 object-cover rounded"
              />

              <div>

                <h3 className="font-semibold">
                  {book.title}
                </h3>

                <p className="text-gray-500">
                  {book.author?.name}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Authors */}

      <div className="mt-10 bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-5">
          ✍ Authors
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {authors.map((author) => (

            <div
              key={author._id}
              className="border rounded-xl p-5 hover:shadow-lg transition"
            >

              <h3 className="font-bold text-lg">
                {author.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Books Written:
                {" "}
                {author.books?.length || 0}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;