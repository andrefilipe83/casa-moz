import { NextResponse } from "next/server";

export async function GET() {
  // TODO: Implement properties CRUD
  return NextResponse.json({ properties: [] });
}

export async function POST() {
  // TODO: Implement property creation
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
