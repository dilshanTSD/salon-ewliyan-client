import { NextRequest, NextResponse } from "next/server";

export function GET() {
  console.log("GET request received");
  return NextResponse.json({ message: "GET request received in to /api" });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log(body);
    console.log("POST request received");
    return NextResponse.json({ message: "POST request received", body });
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }
}

export function DELETE() {
  console.log("DELETE request received");
  return NextResponse.json({ message: "DELETE request received" });
}
