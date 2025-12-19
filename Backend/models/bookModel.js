import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    ratings: {
        type: Number,
        default: 0
    },
    publishDate: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
