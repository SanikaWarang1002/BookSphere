import Book from "../models/book.model";

export const createBook = async (req, res) =>{
    try{

        const{ title, description, author} = req.body;

        const book = await Book.create({
            title, description, author, 
            coverImage: req.file ? req.file.filename: null,
        });

        return res.status(201).json(book);
    }catch(err){
        res.status(400).json({ error: err.message });
    }
};


//Get all books

export const getAllBooks = async(req, res)=>{
    try{
        const books = await Book.find().populate("author", "name bio birthdate");
        return res.status(200).json(books);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Get book by id

export const getBookById = async(req, res) =>{
    try{
        const book = await Book.findById(req.params.id).populate("author", "name");

        if(!book)
            return res.status(404).json({message: "Book not found"});

        return res.status(200).json(book);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Update book

export const updateBook = async(req, res) =>{
    try{
        const updateData = {
            ...req.body
        };

        if(req.file){
            updateData.coverImage = req.file.filename;
        }

        const book = await Book.findByIdAndUpdate(req.params.id, updateData, {new: true});

        if(!book)
            return res.status(404).json({message: "Book not found"});

        return res.status(200).json(book);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Delete book

export const deleteBook = async(req, res) =>{
    try{
        const book = await Book.findByIdAndDelete(req.params.id);

        if(!book)
            return res.status(404).json({message: "Book not found"});

        return res.status(200).json({message: "Book deleted successfully"});
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};