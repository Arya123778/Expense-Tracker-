const mongoose=require("mongoose")
const expenseSchema=new mongoose.Schema({
    title: String,
    amount: Number,
    category: String,
    date: Date,
    userId: String,
})
const Expense=mongoose.model("Expense",expenseSchema)
module.exports=Expense