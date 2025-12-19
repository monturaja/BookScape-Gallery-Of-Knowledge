import Book from "../models/bookModel.js";

export const addBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getAllBook = async (req, res) => {
    try {
        const book = await Book.find();
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteBook = async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
