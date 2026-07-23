import { useState, useEffect } from "react";
import API from "./Utils/axios";

function AddBook(){
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [author, setAuthor] = useState("")
    const [image, setImage] = useState(null)
    const [authors, setAuthors] = useState([])

    useEffect(()=>{
        fetchAuthors()
    },[])

    const fetchAuthors = async ()=>{
        const res = await API.get("/authors")
        setAuthors(res.data)
    }

    const submit = async (e)=>{
        e.preventDefault()

        const formData = new FormData()

        formData.append("title", title)
        formData.append("description", description)
        formData.append("author", author)
        formData.append("coverImage", image)

        try{
            await API.post("/books",formData,{
                headers:{
                    "Content-Type":"multipart/form-data"
                }
            })

            alert("Book Added")
        }catch(err){
            console.log(err.response.data)
        }
    }

    return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-100 to-purple-100 flex items-center justify-center px-4 py-10">

    <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8">

      {/* Header */}

      <div className="text-center mb-8">

        <div className="w-20 h-20 mx-auto rounded-full bg-indigo-600 text-white flex items-center justify-center text-4xl shadow-lg">
          📚
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mt-5">
          Add New Book
        </h2>

        <p className="text-gray-500 mt-2">
          Fill in the book information.
        </p>

      </div>

      <form onSubmit={submit} className="space-y-6">

        {/* Book Title */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Book Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Description */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Description
          </label>

          <textarea
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write book description..."
            className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Author */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Select Author
          </label>

          <select
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Choose an author</option>

            {authors.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        {/* Cover Image */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Cover Image
          </label>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 rounded-xl p-6 cursor-pointer hover:bg-indigo-50 transition">

            <span className="text-4xl mb-2">📷</span>

            <span className="text-gray-600">
              {image ? image.name : "Click to upload cover image"}
            </span>

            <input
              type="file"
              className="hidden"
              onChange={(e) => setImage(e.target.files[0])}
            />

          </label>
        </div>

        {/* Submit */}

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg"
        >
          📖 Add Book
        </button>

      </form>

    </div>

  </div>
);
}

export default AddBook;