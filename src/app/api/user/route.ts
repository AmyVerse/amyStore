import { auth } from "@/auth";
import { db } from "@/db";
import { user } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userData = await db
      .select()
      .from(user)
      .where(eq(user.email, session.user.email))
      .limit(1);

    if (userData.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Return user data (Better Auth users don't have passwordHash)
    const userInfo = userData[0];

    return NextResponse.json({
      success: true,
      user: userInfo,
    });
  } catch (error) {
    console.error("GET /api/user error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST - Create or update user data
export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      country,
      postalCode,
    } = body;

    // Check if user exists
    const existingUser = await db
      .select()
      .from(user)
      .where(eq(user.email, session.user.email))
      .limit(1);

    let userData;

    if (existingUser.length === 0) {
      return NextResponse.json(
        { error: "User not found. Please log in again." },
        { status: 404 }
      );
    } else {
      // Update existing user - Better Auth users table only has basic fields
      userData = await db
        .update(user)
        .set({
          name: name || session.user.name,
          updatedAt: new Date(),
        })
        .where(eq(user.email, session.user.email))
        .returning();
    }

    const userInfo = userData[0];

    return NextResponse.json({
      success: true,
      user: userInfo,
      message: "User updated successfully",
    });
  } catch (error) {
    console.error("POST /api/user error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
