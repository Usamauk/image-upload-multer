import express from 'express'
import StudentData from '../Controller/student.controller.js'
import uploadImage from '../Middleware/image.middleware.js'
const router = express.Router()


router.post('/Create' , uploadImage.single('photo') , StudentData)


export default router