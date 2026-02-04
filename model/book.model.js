import mongoose from "mongoose";

const bookSchema=mongoose.Schema({
    name: String,
    price: Number,
    Category: String,
    image: String
})
const Book= mongoose.model("Book",bookSchema)

export default Book