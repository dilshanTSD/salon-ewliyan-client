import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name");
  const age = req.nextUrl.searchParams.get("age");

  console.log("GET request received");
  console.log("Name:", name);
  console.log("Age:", age);

  return NextResponse.json({
    message: "GET request received in to /api/products",
    name: name,
    age: age,
  });
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log(body);
    console.log("POST request received in to /api/products");
    return NextResponse.json({ message: "POST request received", body });
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }
}
