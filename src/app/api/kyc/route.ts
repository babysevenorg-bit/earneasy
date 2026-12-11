import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("earneasy_auth")?.value;

  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json();
  const { idNumber, idDocumentUrl, selfieUrl } = body ?? {};

  if (!idNumber || idNumber.trim().length < 6) {
    return NextResponse.json({ error: "A valid ID number is required" }, { status: 400 });
  }

  if (!idDocumentUrl && !selfieUrl) {
    return NextResponse.json(
      { error: "Please upload an ID document and a selfie" },
      { status: 400 }
    );
  }

  // Simulate KYC review processing
  await new Promise((r) => setTimeout(r, 800));

  return NextResponse.json({
    success: true,
    userId,
    kycStatus: "pending",
    message: "KYC submitted successfully and is under review.",
  });
}
