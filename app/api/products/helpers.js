import { auth } from "@/auth";

export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) {
    return { userId: null, res: new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 }) };
  }
  return { userId: Number(session.user.id) };
}