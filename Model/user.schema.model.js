import mongoose from 'mongoose'

const StudentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    photo:{
        type: String,
    }
},{timestamps: true})

const Student = mongoose.model("Student",StudentSchema)

export default Student