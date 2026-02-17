import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  if (!apiKey) {
    return NextResponse.json({ ok: false, message: "GEMINI_API_KEY is required" }, { status: 500 });
  }

  const body = await req.json();
  const prompt = String(body?.prompt ?? "").trim();

  if (!prompt) {
    return NextResponse.json({ ok: false, message: "prompt is required" }, { status: 400 });
  }

  const client = new GoogleGenAI({ apiKey });
  const result = await client.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt
  });

  return NextResponse.json({
    ok: true,
    data: {
      comment: result.text ?? ""
    }
  });
}
