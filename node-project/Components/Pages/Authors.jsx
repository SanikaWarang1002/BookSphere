import { useEffect, useState } from "react";
import API from "./Utils/axios";
import { FaTrash, FaEdit } from "react-icons/fa";

function Authors(){
    const [ authors, setAuthors ] = useState([])

    const [editData, setEditData] = useState(null);

    const [selectedAuthor, setSelectedAuthor] = useState(null);

    const [deleteAuthorId, setDeleteAuthorId] = useState(null);

    // const [openIds, setOpenIds] = useState([]);

    // const openCard = (id) => {
    //     setOpenIds(prev => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
    // };

    const getAuthors = async () => {
        try {
            const res = await API.get("/authors");
            setAuthors(res.data);
    
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(()=>{
        getAuthors();
    },[]);

    const deleteAuthor = async () => {
        try {
            await API.delete(`/authors/${deleteAuthorId}`);
            
            setAuthors(prev => 
                prev.filter(author => author._id !== deleteAuthorId)
            );

            setDeleteAuthorId(null);

            alert("Author deleted successfully!");
        } catch (error) {
            console.error(error);
        }
    };

    const handleEdit = (author) => {
        setEditData(author); 
    };

    const updateAuthor = async (e) => {
        e.preventDefault();
        
        const res = await API.put(`/authors/${editData._id}`, editData);
        
        setAuthors(prev =>
            prev.map(author =>
                author._id === editData._id ? res.data : author
            )
        );

        setEditData(null);
    };

    // const toggleAccordion = (id) => {
    //     setSelectedId(prev => (prev === id ? null : id));
    // };
    const authorToDelete = authors.find(
  (author) => author._id === deleteAuthorId);

    return (
        <>
  <div className="min-h-screen bg-gray-100 py-10 px-6">

    <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
      ✍️ Authors
    </h1>

    {editData && (
      <div className="max-w-2xl mx-auto mb-8">
        <form
          onSubmit={updateAuthor}
          className="bg-white shadow-lg rounded-xl p-5 flex gap-3"
        >
          <input
            type="text"
            value={editData.name}
            onChange={(e) =>
              setEditData({
                ...editData,
                name: e.target.value,
              })
            }
            className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <textarea
            type="text"
            value={editData.bio}
            onChange={(e) =>
              setEditData({
                ...editData,
                bio: e.target.value,
              })
            }
            className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="date"
            value={editData.birthdate?.slice(0,10)}
            onChange={(e) =>
              setEditData({
                ...editData,
                birthdate: e.target.value,
              })
            }
            className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 transition"
          >
            Update
          </button>
        </form>
      </div>
    )}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

      {authors.map((author) => (
        <div
          key={author._id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
        >

          {/* Card Header */}

          <div
            onClick={() => setSelectedAuthor(author)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 cursor-pointer relative"
          >

            {/* Avatar */}

            <div className="w-20 h-20 mx-auto rounded-full bg-white text-blue-600 flex items-center justify-center text-3xl font-bold shadow-lg">
              {author.name.charAt(0).toUpperCase()}
            </div>

            <h2 className="text-center mt-4 text-xl font-bold">
              {author.name}
            </h2>

            {/* Action Buttons */}

            <div className="absolute top-3 right-3 flex gap-2">

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(author);
                }}
                className="bg-white text-blue-600 p-2 rounded-full hover:bg-blue-100 transition"
              >
                <FaEdit />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteAuthorId(author._id);
                }}
                className="bg-white text-red-500 p-2 rounded-full hover:bg-red-100 transition"
              >
                <FaTrash />
              </button>

            </div>
            

          </div>

          {/* Card Body */}

          <div className="p-5">

            <button
              onClick={() => setSelectedAuthor(author)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition"
            >
              View Details
            </button> 
            
                    
            </div>

        </div>
      ))}

      {selectedAuthor && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-md p-6 relative animate-fade">

      {/* Close Button */}

      {/* <button
        onClick={() => setSelectedAuthor(null)}
        className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-red-500"
      >
        ✕
      </button> */}

      {/* Avatar */}

      <div className="flex justify-center mb-5">
        <div className="w-24 h-24 rounded-full bg-indigo-600 text-white flex items-center justify-center text-4xl font-bold">
          {selectedAuthor.name.charAt(0)}
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center mb-6">
        {selectedAuthor.name}
      </h2>

      <div className="space-y-4">

        <div>
          <h3 className="font-semibold text-gray-700">
            Biography
          </h3>

          <p className="text-gray-600">
            {selectedAuthor.bio}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700">
            Birth Date
          </h3>

          <p className="text-gray-600">
            {new Date(
              selectedAuthor.birthdate
            ).toLocaleDateString()}
          </p>
        </div>

        <div>
          <h3 className="font-semibold mt-4">📚 Books Written</h3>

          {selectedAuthor.books?.length ? (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedAuthor.books.map((book) => (
                <span
                  key={book._id}
                  className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm"
                >
                  {book.title}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 mt-2">
              No books available.
            </p>
          )}
        </div>

      </div>

      <button
        onClick={() => setSelectedAuthor(null)}
        className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg"
      >
        Close
      </button>

    </div>

  </div>
            )} 
      

    </div>

  </div>
  {deleteAuthorId && (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">

        <div className="bg-white rounded-3xl shadow-2xl p-8 w-[90%] max-w-md animate-fade">

          <div className="text-center">

            <div className="text-6xl mb-4">
              🗑️
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              Delete "{authorToDelete?.name}"?
            </h2>

            <p className="text-gray-500 mt-3">
              Are you sure you want to delete this author?
              <br />
              <span className="text-red-500 font-semibold">
                {" "}{authorToDelete?.name}
              </span>
            </p>

            <div className="flex gap-4 mt-8">

              <button
                onClick={() => setDeleteAuthorId(null)}
                className="flex-1 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>

              <button
                onClick={deleteAuthor}
                className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white transition"
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      </div>
    )}


  </>
);
}

export default Authors;