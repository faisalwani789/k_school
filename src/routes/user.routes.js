import {Router} from 'express'
import { addUser,getUsers } from '../controllers/user.controller2.js'
const router=Router()
router.post('/',addUser)
router.get('/',getUsers)
export default router