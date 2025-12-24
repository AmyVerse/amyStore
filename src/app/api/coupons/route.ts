import { auth } from "@/auth";
import { NextRequest } from "next/server";

export const runtime = "edge";
export const revalidate = 0;

export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
}
