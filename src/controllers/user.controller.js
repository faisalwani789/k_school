import pool from "../config/db.js"
import bcrypt from 'bcrypt'

export const addUser=async(req,res)=>{
    const{user,roles,teacher,parent,classes,students}=req.body
    console.log(parent)
    const{first_name,last_name,password,email}=user
    const conn=await pool.getConnection()
    try {
        await conn.beginTransaction()
        const hashedPassword= await bcrypt.hash(password,10)
            await conn.query('set @id=?',[user.id??null])
          await conn.execute('call insertUser(?,?,?,?,@id)',[first_name,last_name,email,hashedPassword])
          const [[mainUser]]=await conn.query('select @id as id')
          
            let parentEntity = null
            if (roles.isParent) {
                console.log(parent.id)
                    await conn.query('set @id=?',[parent.id??null])
                    await conn.execute('call addUserRole(?,?)',[mainUser.id,2])
                    await conn.execute('call addParent(@id,?,?)',[mainUser.id,parent.occupation])
                    const [[row]]=await conn.query('select @id as id')
                    console.log(row)
                    parentEntity=row
            //    return res.json(parentEntity)     
            }


            if (roles.isTeacher) {
                await conn.execute('call addUserRole(?,?)',[mainUser.id,3])
                 await conn.query('set @tid=?',[teacher.id??null])
                await conn.execute('call addTeacherClassSub(@tid,?,?,?)',[mainUser.id,classes,teacher])

            }

            if (roles.isParent && students.length > 0) {
                await conn.execute('call addChildren(?,?)',[students,parentEntity.id])
            }
            await conn.commit()
            res.send('user added successfully')
    } catch (error) {
        await conn.rollback()
        res.send(error.message)
    }
    finally{
       conn.release()
    }
}