import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import schema from "../schema";
import updatedSchema from "../updatedSchema";

// interface Props {
//     params: {id: number}
// }
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const vlan = await prisma.vlan.findUnique({
    where: { id: parseInt(params.id) },
  });

  if (!vlan)
    return NextResponse.json({ error: "vlan not found" }, { status: 400 });

  return NextResponse.json(vlan);
}

// ***************** PUT / UPDATE ****************************

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const validation = updatedSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json("Data is Invalid", {
      status: 400,
    });

  const vlan = await prisma.vlan.findUnique({
    where: { id: parseInt(params.id) },
  });

  if (!vlan)
    return NextResponse.json({ error: "vlan not found" }, { status: 400 });

  const updatedVlan = await prisma.vlan.update({
    where: { id: vlan.id },
    data: {
      vlanName: body.name,
      vlan: body.vlanId,
      description: body.description,
    },
  });
  return NextResponse.json(updatedVlan);
}

// ***************** DELETE ****************************

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const validation = updatedSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json("Data is Invalid", {
      status: 400,
    });

  const vlan = await prisma.vlan.findUnique({
    where: { id: parseInt(params.id) },
  });

  if (!vlan)
    return NextResponse.json({ error: "vlan not found" }, { status: 400 });

  const deletedVlan = await prisma.vlan.delete({
    where: { id: vlan.id },
  });
  return NextResponse.json(deletedVlan);
}
