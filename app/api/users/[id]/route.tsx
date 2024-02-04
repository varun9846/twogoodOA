import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import schema from "../schema";
import updatedSchema from "../updatedSchema";


// interface Props {
//     params: {id: number}
// }
export async function GET(
    request: NextRequest, 
    {params}: {params: {id: string}}){
    
    const user = await prisma.user.findUnique({
        where: { id: parseInt(params.id)}
    })

    if (!user) 
        return NextResponse.json({ error: "User not found"}, {status: 400})

    return NextResponse.json(user)
}


// ***************** PUT / UPDATE ****************************

export async function PUT(request: NextRequest, {params}: {params:{id:string}}) {
    const body = await request.json()
    const validation = updatedSchema.safeParse(body);
    if(!validation.success)
    return NextResponse.json("Data is Invalid", {
        status: 400,
    });

    const user = await prisma.user.findUnique({
        where:{id: parseInt(params.id)}
    })

    if (!user)
        return NextResponse.json({error: "User not found"}, { status: 400})
    
    const updatedUser = await prisma.user.update({
        where: {id: user.id},
        data: {
            name: body.name,
            email: body.email,
            // password: hashedPassword,
            role: body.role

        }
    })
    return NextResponse.json(updatedUser)
}


// ***************** DELETE ****************************

export async function DELETE(request: NextRequest, {params}: {params:{id:string}}) {
    const body = await request.json()
    const validation = updatedSchema.safeParse(body);
    if(!validation.success)
    return NextResponse.json("Data is Invalid", {
        status: 400,
    });

    const user = await prisma.user.findUnique({
        where:{id: parseInt(params.id)}
    })

    if (!user)
        return NextResponse.json({error: "User not found"}, { status: 400})
    
    const deletedUser = await prisma.user.delete({
        where: {id: user.id}
        
    })
    return NextResponse.json(deletedUser)
}
