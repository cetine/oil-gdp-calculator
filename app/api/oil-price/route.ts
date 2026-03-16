import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.OILPRICE_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "OILPRICE_API_KEY not configured" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://api.oilpriceapi.com/v1/prices/latest?by_code=BRENT_CRUDE_USD",
      {
        headers: {
          Authorization: `Token ${apiKey}`,
          "Content-Type": "application/json",
        },
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      throw new Error(`OilPriceAPI responded with ${response.status}`);
    }

    const json = await response.json();

    if (json.status === "success" && json.data?.price) {
      return NextResponse.json({
        price: json.data.price,
        currency: json.data.currency || "USD",
        source: "OilPriceAPI (Brent Crude)",
        date: json.data.created_at
          ? json.data.created_at.split("T")[0]
          : new Date().toISOString().split("T")[0],
      });
    }

    return NextResponse.json(
      { error: "Unexpected API response format" },
      { status: 502 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch oil price";
    return NextResponse.json(
      { error: message },
      { status: 502 }
    );
  }
}
