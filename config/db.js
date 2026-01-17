const mongoose=require("mongoose")
const connectDb= async() =>{
    try{
        await mongoose.connect("mongodb://localhost:27017/expense-tracker")
        console.log("MongoDB is connected successfully")
    }
    catch (error) {
        console.log("MongoDb connection failed!")
        process.exit(1)
    }
}
module.exports=connectDb
