import Author from "../models/author.model";
import Book from "../models/book.model";

//Create author

export const createAuthor = async(req, res) =>{
    try{
        const {name, bio, birthdate} = req.body;

        const author = await Author.create({name, bio, birthdate});

        return res.status(201).json(author);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Get all authors

export const getAllAuthors = async(req, res) =>{
    try{
        const authors = await Author.find();
        const data = await Promise.all(authors.map(async(author)=>{
            const books = await Book.find({
                author: author._id,
            }).select("title");

            return{
                ...author.toObject(),
                books,
            }
        }));
        res.json(data)
    }catch(err){
        res.status(500).json({message: err.message});
    }
};

//Get author by id

export const getauthorById = async(req, res) =>{
    try{
        const author = await Author.findById(req.params.id);
        if(!author)
            return res.status(404).json({message: "Author not found"});

        return res.status(200).json(author);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Update author

export const updateAuthor = async(req, res) =>{
    try{
        const author = await Author.findByIdAndUpdate(req.params.id, req.body, {new: true});

        if(!author)
            return res.status(404).json({message: "Author not found"});

        return res.status(200).json(author);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};


//Delete author

export const deleteAuthor = async(req, res) =>{
    try{
        const author = await Author.findByIdAndDelete(req.params.id);
        if(!author)
            return res.status(404).json({message: "Author not found"});

        return res.status(200).json({message: "Author deleted successfully"});
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};
