import Student from '../Model/user.schema.model.js'

const StudentData = async(req,res)=>{
    try {
        const {name,email,age,phone,address} = req.body // ye frontend se field aye gi
        const base64 =  req.file ? req.file.buffer.toString('base64') : null
        const NewStudent = new Student ({ // is ka instance database m save kRen ge 
            name,
            email,
            age,
            phone,
            address,
            photo : base64
        })
        await NewStudent.save()
        res.status(201)
            .json({message : "Student Created Successfully", student : NewStudent})

    } catch (error) {
        res.status(500)
            .json({message : "Student Not Created", error})
    }
}
export default StudentData