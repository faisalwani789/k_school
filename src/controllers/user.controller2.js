import pool from "../config/db.js"
import bcrypt from 'bcrypt'
import { getHashed, multiHash } from "../helpers/password.hash.js"

export const addUser = async (req, res) => {
    const { user:rawUser, roles, teacher, parent, classes, students:wihoutHash } = req.body
    const user =await getHashed(rawUser)
    const students= await multiHash(wihoutHash)
    
    const conn = await pool.getConnection()
    try {
        await conn.beginTransaction()
        await conn.execute('call addUser(?,?,?,?,?,?)', [user, roles, parent, teacher, classes, students])

        await conn.commit()
        res.send('user added successfully')
    } catch (error) {
        await conn.rollback()
        res.status(500).json({ message: error.message, success: false })
    }
    finally {
        conn.release()
    }
}

export const getUsers = async (req, res) => {
    const conn = await pool.getConnection()

    try {
        await conn.query('set @id=?', [req.body.id ?? null])
        const [[users]] = await conn.query('call getUsers(@id,?,?)', [10, 0])
        res.status(200).json({ users: users, success: true })

    } catch (error) {
        await conn.rollback()
        console.log(error)
        res.status(500).json({ message: error.message, success: false })
    }
    finally {
        conn.release()
    }
}