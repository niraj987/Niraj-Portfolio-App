import { NextRequest, NextResponse } from "next/server";
import { processAgentQuery } from "@/lib/agentEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const query = body?.query || "";
    
    if (!query) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const response = processAgentQuery(query);
    return NextResponse.json(response);
  } catch (err: any) {
    return NextResponse.json(
      { error: "Failed to process agent query", details: err?.message },
      { status: 500 }
    );
  }
}

