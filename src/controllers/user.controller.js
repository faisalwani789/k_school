import pool from "../config/db.js"
import bcrypt from 'bcrypt'

export const addUser=async(req,res)=>{
    const{user,roles,teacher,parent}=req.body
    console.log(parent)
    const{first_name,last_name,password,email}=user
    const conn=await pool.getConnection()
    try {
        await conn.beginTransaction()
        const hashedPassword= await bcrypt.hash(password,10)
          await conn.execute('call insertUser(?,?,?,?,@id)',[first_name,last_name,email,hashedPassword])
          const [[mainUser]]=await conn.query('select @id as id')
          
            let parentEntity = null
            if (roles.isParent) {
                    await conn.query('set @id=?',[parent.id??null])
                    await conn.execute('call addUserRole(?,?)',[mainUser.id,2])
                    await conn.execute('call addParent(@id,?,?)',[mainUser.id,parent.occupation])
                    const [[row]]=await conn.query('select @id as id')
                    console.log(row)
            }


            // if (roles.isTeacher) {
            //     await pool.query('addUserRole()')
            //     await pool.query('add')

            // }

            // if (roles.isParent && children.length > 0) {
            //     //add children with parent
            // }
            await conn.commit()
            res.send('added')
    } catch (error) {
        await conn.rollback()
        res.send(error.message)
    }
    finally{
       conn.release()
    }
}