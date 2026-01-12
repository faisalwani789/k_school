import bcrypt from 'bcrypt'

export const getHashed = async (body) => {
    const { password } = body
    const hash = await bcrypt.hash(password, 10)
    return {
        ...body,
        password: hash
    }
}
const body = {
    "id": null,
    "first_name": "aprentS4",
    "last_name": "gammaStudent",
    "email": "parent223@gmail.com",
    "password": "2b1user",
    "address": "j&k"

}
const call = async () => {
    const res = await getHashed(body)
    console.log(res)
}
// call()

const body2 = [
    {
        "id": null,
        "first_name": "student2!",
        "last_name": "gammaLast",
        "email": "studeyah@gmail.com",
        "password": "2b1user",
        "address": "j&k",
        "class_id": 2,
        "roll_no": 109
    },
    {
        "id": null,
        "first_name": "student2!",
        "last_name": "gammaLast",
        "email": "studeyah@gmail.com",
        "password": "2b1user",
        "address": "j&k",
        "class_id": 2,
        "roll_no": 109
    }
]
export const multiHash = async (body) => {
    const arr=[]
    for (const x of body) {    
        arr.push(await getHashed(x))
    }
    return arr
}

