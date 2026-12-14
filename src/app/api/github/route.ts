import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/0xSatish?y=last",
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch GitHub contributions" },
        { status: response.status }
      );
    }

    return NextResponse.json(await response.json(), {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("GitHub contributions proxy error:", error);

    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions" },
      { status: 500 }
    );
  }
}
