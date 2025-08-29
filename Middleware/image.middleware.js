import multer from 'multer'

// const storage = multer.diskStorage({
//     destination : (req,file,cb)=>{
//         cb(null, 'public')
//     },
//     filename: (req,file,cb)=>{
//         const suffix = Date.now()
//         cb(null,suffix + "-" + file.originalname )
//     }
// })

const storage = multer.memoryStorage()

const  uploadImage = multer({storage})

export default uploadImage