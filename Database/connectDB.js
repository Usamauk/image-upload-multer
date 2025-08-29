import mongoose from 'mongoose'

const Connect = async ()=>{
    try {
        await mongoose.connect(process.env.MANGO_URL)
        console.log("Database Connected");
        
    } catch (error) {
        console.log("Database Not Connected",error);
    }
}

export default Connect