import prisma from "@/lib/prisma";
import { requireUser } from "../helpers";

export async function GET(_req, { params }) {
  const { userId, res } = await requireUser();
  if (!userId) return res;
  const item = await prisma.product.findFirst({ where: { id: Number(params.id), userId } });
  if (!item) return Response.json({ message: "Not found" }, { status: 404 });
  return Response.json(item);
}

export async function PUT(req, { params }) {
  const { userId, res } = await requireUser();
  if (!userId) return res;
  try {
    const body = await req.json();
    await prisma.product.update({
      where: { id: Number(params.id) },
      data: { ...body },
    });
    const item = await prisma.product.findFirst({ where: { id: Number(params.id), userId } });
    return Response.json(item);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  const { userId, res } = await requireUser();
  if (!userId) return res;
  try {
    // ensure ownership
    const owned = await prisma.product.findFirst({ where: { id: Number(params.id), userId } });
    if (!owned) return Response.json({ message: "Not found" }, { status: 404 });
    await prisma.product.delete({ where: { id: Number(params.id) } });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}