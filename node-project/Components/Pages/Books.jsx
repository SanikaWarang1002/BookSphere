import { useEffect,useState } from "react";
import API from "./Utils/axios";
import { FaTrash, FaEdit } from "react-icons/fa";

function Books(){

    const [books,setBooks] = useState([])

    const [editData, setEditData] = useState(null);

    const [selectedBook, setSelectedBook] = useState(null);

    const [deleteBookId, setDeleteBookId] = useState(null);
    // const [openBookIds, setOpenBookIds] = useState([]);

    // const openBook = (id) => {
    //     setOpenBookIds(prev => prev.includes(id) ? prev : [...prev, id]);
    // };

    useEffect(()=>{

        const token = localStorage.getItem("token")

        API.get("/books",{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
        .then(res=>{
            console.log("BOOKS:",res.data)
            setBooks(res.data)
        })
        .catch(err=>console.log(err))

    },[]);

    const deleteBook = async () => {
        try {
            await API.delete(`/books/${deleteBookId}`);
            
            
            setBooks(prev => 
                prev.filter(book => book._id !== deleteBookId));

            setDeleteBookId(null);

            alert("Book deleted successfully!");
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = (book) => {
        setEditData(book); // store selected book
    };

    const updateBook = async (e) => {
        e.preventDefault();

        try{

            const res = await API.put(`/books/${editData._id}`, editData);
        
            setBooks(prev =>
                prev.map(book =>
                    book._id === editData._id ? res.data : book
                )
            );
    
            setEditData(null);

        }catch(error){
            console.log("Update error:", error)
        }
        
        
    };

    return (
  <div className="min-h-screen bg-gray-100 py-10 px-6">
    <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
      📚 Book Collection
    </h1>

    {/* Edit Form */}
    {editData && (
      <div className="max-w-3xl mx-auto mb-10">
        <form
          onSubmit={updateBook}
          className="bg-white p-6 rounded-xl shadow-lg flex gap-4"
        >
          <input
            type="text"
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
            className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg transition"
          >
            Update
          </button>
        </form>
      </div>
    )}

    {/* Books Grid */}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

      {books.map((b) => (
        <div
          key={b._id}
          className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
        >
          {/* Image */}

          <div className="relative overflow-hidden h-90">
            <img
              src={`http://localhost:8000/uploads/${b.coverImage}`}
              alt={b.title}
              className="w-full h-full object-contain m-2 hover:scale-110 transition duration-500"
            />

            <div className="absolute top-3 right-3 flex gap-2">

              <button
                onClick={() => handleEdit(b)}
                className="bg-white p-2 rounded-full shadow hover:bg-blue-500 hover:text-white transition"
              >
                <FaEdit />
              </button>

              <button
                onClick={() => setDeleteBookId(b._id)}
                className="bg-white p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition"
              >
                <FaTrash />
              </button>

            </div>
          </div>

          {/* Content */}

          <div className="p-5">

            <h2 className="text-xl font-bold text-gray-800 text-center truncate">
              {b.title}
            </h2>

            <button
              onClick={() => setSelectedBook(b)}
              className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
            >
              View Details
            </button>

            {selectedBook && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

    <div className="bg-white rounded-3xl shadow-2xl w-[95%] max-w-lg overflow-hidden animate-fade">

      {/* Cover Image */}
      <div className="flex flex-col md:flex-row">
      <div className="md:w-3/5 bg-gray-100 flex justify-center items-center p-6">

        <img
          src={`http://localhost:8000/uploads/${selectedBook.coverImage}`}
          alt={selectedBook.title}
          className="h-96 object-contain rounded-lg shadow-lg"
        />

        {/* <button
          onClick={() => setSelectedBook(null)}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow text-xl hover:bg-red-500 hover:text-white transition"
        >
          ✕
        </button> */}

      </div>
    

      {/* Details */}

      <div className="md:w-3/5 p-6">

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          {selectedBook.title}
        </h2>

        <div className="space-y-5">

          <div>
            <h3 className="font-semibold text-indigo-600 text-lg">
              📖 Description
            </h3>

            <p className="text-gray-600 mt-2 leading-7">
              {selectedBook.description}
            </p>
          </div>

          <hr />

          <div>
            <h3 className="font-semibold text-indigo-600 text-lg">
              ✍ Author
            </h3>

            <div className="mt-3 space-y-2">

              <p>
                <span className="font-semibold">
                  Name:
                </span>{" "}
                {selectedBook.author?.name}
              </p>

              <p>
                <span className="font-semibold">
                  Biography:
                </span>{" "}
                {selectedBook.author?.bio}
              </p>

              <p>
                <span className="font-semibold">
                  Birthdate:
                </span>{" "}
                {selectedBook.author?.birthdate &&
                  new Date(
                    selectedBook.author.birthdate
                  ).toLocaleDateString()}
              </p>

            </div>
          </div>

        </div>

        <button
          onClick={() => setSelectedBook(null)}
          className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Close
        </button>

      </div>

      </div>

    </div>

  </div>
)}

          </div>

        </div>
      ))}
    </div>
    {deleteBookId && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

    <div className="bg-white rounded-3xl shadow-2xl w-[90%] max-w-md p-8 animate-fade">

      <div className="text-center">

        <div className="text-6xl mb-4">
          📚
        </div>

        <h2 className="text-2xl font-bold text-gray-800">
          Delete Book?
        </h2>

        <p className="text-gray-500 mt-3">
          Are you sure you want to delete this book?
          <br />
          <span className="text-red-500 font-medium">
            This action cannot be undone.
          </span>
        </p>

        <div className="flex gap-4 mt-8">

          <button
            onClick={() => setDeleteBookId(null)}
            className="flex-1 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
          >
            Cancel
          </button>

          <button
            onClick={deleteBook}
            className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white transition"
          >
            Delete
          </button>

        </div>

      </div>

    </div>

  </div>
)}
  </div>
);
}

export default Books;