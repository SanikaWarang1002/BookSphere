import { useState } from "react";
import API from "./Utils/axios";

function AddAuthor(){
    const [author, setAuthor] = useState({
        name:"",
        bio:"",
        birthdate:""
    })
    const submit = async(e) =>{
        e.preventDefault()

        console.log(author)

        try{
            await API.post("/authors", author)

            alert ("Author Added")
        }catch(err){
            console.log(err.response.data)
        }
    }
    return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 flex items-center justify-center px-4 py-10">

    <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 hover:shadow-indigo-300 transition duration-300">

      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto flex items-center justify-center text-white text-4xl shadow-lg">
          ✍️
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mt-5">
          Add New Author
        </h2>

        <p className="text-gray-500 mt-2">
          Fill in the author's details below.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-6">

        {/* Name */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Author Name
          </label>

          <input
            type="text"
            placeholder="Enter author name"
            value={author.name}
            onChange={(e) =>
              setAuthor({ ...author, name: e.target.value })
            }
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        {/* Bio */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Biography
          </label>

          <textarea
            rows="4"
            placeholder="Write a short biography..."
            value={author.bio}
            onChange={(e) =>
              setAuthor({ ...author, bio: e.target.value })
            }
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        {/* Birthdate */}

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Birth Date
          </label>

          <input
            type="date"
            value={author.birthdate}
            onChange={(e) =>
              setAuthor({ ...author, birthdate: e.target.value })
            }
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        {/* Button */}

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-300 hover:scale-[1.02] active:scale-95 shadow-lg"
        >
          ➕ Add Author
        </button>

      </form>

    </div>

  </div>
);
}
export default AddAuthor;