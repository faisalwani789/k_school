import pool from "../config/db.js"
import bcrypt from 'bcrypt'

export const addUser = async (req, res) => {
    const { user, roles, teacher, parent, classes, students } = req.body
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
        const [[users]] = await conn.query('call getUsers(@id,?,?)', [2, 0])
        res.status(200).json({ users: users, success: true })

    } catch (error) {
        await conn.rollback()
        res.status(500).json({ message: error.message, success: false })
    }
    finally {
        conn.release()
    }
}