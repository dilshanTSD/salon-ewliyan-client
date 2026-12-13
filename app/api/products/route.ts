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
