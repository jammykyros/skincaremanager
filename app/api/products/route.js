import prisma from "@/lib/prisma";
import { requireUser } from "./helpers";

export async function GET() {
  const { userId, res } = await requireUser();
  if (!userId) return res;
  const rows = await prisma.product.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return Response.json(rows);
}

export async function POST(request) {
  const { userId, res } = await requireUser();
  if (!userId) return res;
  try {
    const body = await request.json();
    const { name, brand, category, actives, notes } = body;
    const created = await prisma.product.create({
      data: { name, brand, category, actives, notes, userId },
    });
    return Response.json(created, { status: 201 });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}