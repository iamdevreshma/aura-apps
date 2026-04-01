import mongoose from "mongoose";
 const connectDB = async()=>{


try {
    let conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`db connection success : ${conn.connection.name}`)
} catch (error) {
    console.log(`db connection failed :${error.message}`)
}

}
export default connectDB