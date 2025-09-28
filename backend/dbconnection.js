import mongoose from "mongoose"
const dbconnection = async() => {
    try {
        const db = await mongoose.connect(`${process.env.MONGODB_URI}/AUTHENTICATION`)
        console.log("db connected successfully")
    } catch (error) {
        console.log("database connection error : ",error)
    }
}

export default dbconnection