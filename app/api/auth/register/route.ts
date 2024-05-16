// import { connectToDB } from "@/core/lib/helpers"
// import prisma from "@/prisma/client"
// import { NextResponse } from "next/server"
// import bcrypt from "bcrypt"
//  export const POST = async (req: Request) => {

//     const {name, email, password} = await req.json()
//     if(!name || !email || !password) {
//         return NextResponse.json({message: "Invalid Data"}, {status: 422})
//     }
    

//     try {
//             await connectToDB();
//             const hashedPassword = await bcrypt.hash(password, 10)
//             const user = await prisma.user.create({data:{name,email, password:hashedPassword},        
//         });
//         return NextResponse.json({
//             message: "user Successfully Created",
//             ...user,
//     }, 
//     {status: 201}
//     )
//     } catch (error: any) {
//         console.log(error)
//         return NextResponse.json({
//             message: "Server Error!",
//             ...error,
//     }, 
//     {status: 401}
//     )
//     } finally {
//         await prisma.$disconnect();
//     }
//  }