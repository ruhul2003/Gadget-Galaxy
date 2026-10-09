import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized. Please log in to analyze farm data." }, { status: 401 });
    }

    const body = await request.json();
    const { dataContent, fileName } = body;

    if (!dataContent) {
      return NextResponse.json({ error: "Data content is required for AI analysis." }, { status: 400 });
    }

    if (!GEMINI_API_KEY) {
      // Fallback demo mock report for Gadget Galaxy when API Key is missing
      return NextResponse.json({
        summary: "Based on the submitted report, your gadget sales are showing strong growth in smartphones and wearables, but smart home devices and accessories indicate a seasonal deficit.",
        metrics: [
          { name: "Total Units Sold", value: "480 pcs", status: "Optimal", advice: "Maintain current marketing strategy." },
          { name: "Average Revenue per Unit", value: "12,000 BDT", status: "Normal", advice: "Typical range for premium tech items." },
          { name: "Total Estimated Revenue", value: "5,760,000 BDT", status: "Normal", advice: "Slightly higher than last month's averages." },
          { name: "Stock Turnover Rate", value: "78%", status: "Underperforming", advice: "Consider discount campaigns on slow-moving stock." }
        ],
        risks: [
          "High inventory level of older smartphone models.",
          "Estimated market price drop for accessory items due to competition."
        ],
        actionItems: [
          "Offer bundle discounts to clear out older smartphone stock.",
          "Promote premium smart home devices with targeted campaigns.",
          "Log your daily stock updates using the Gadget Galaxy seller dashboard."
        ],
        recommendedCategory: "smartphones"
      });
    }

    const systemInstruction = `You are a professional tech sales consultant and marketplace analyst for Gadget Galaxy.
Analyze the user's uploaded sales logs, expense sheets, inventory logs, or gadget specs.
Your response MUST be a JSON object with the following fields:
- summary: A concise, insightful summary paragraph explaining the inventory status or sales efficiency based on the data.
- metrics: An array of objects, each representing an analyzed metric. Each object must have fields:
  - name: string (e.g. "Total Units Sold", "Average Margin")
  - value: string (e.g. "124 Units", "BDT 18,500")
  - status: string ("Optimal", "Normal", "Underperforming", "Deficit")
  - advice: string (short advice for this metric)
- risks: An array of strings representing potential risks or warnings (e.g. "Inventory depreciation", "Supply chain delay").
- actionItems: An array of 3-5 strings listing concrete retail or inventory optimization steps.
- recommendedCategory: A string containing the category slug matching the most relevant marketplace category: "smartphones", "laptops", "wearables", "audio", "accessories", or "smart-home".`;

    const prompt = `File Name: ${fileName || "inventory_sales_report.txt"}
Raw Gadget/Sales Data Content:
${dataContent}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        systemInstruction: { parts: [{ text: systemInstruction }] },
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              summary: { type: "STRING" },
              metrics: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    name: { type: "STRING" },
                    value: { type: "STRING" },
                    status: { type: "STRING" },
                    advice: { type: "STRING" }
                  },
                  required: ["name", "value", "status", "advice"]
                }
              },
              risks: {
                type: "ARRAY",
                items: { type: "STRING" }
              },
              actionItems: {
                type: "ARRAY",
                items: { type: "STRING" }
              },
              recommendedCategory: { type: "STRING" }
            },
            required: ["summary", "metrics", "risks", "actionItems", "recommendedCategory"]
          }
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini Data Analysis failed:", errorText);
      return NextResponse.json({ error: "Failed to compile AI data analysis report." }, { status: 500 });
    }

    const data = await response.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!resultText) {
      throw new Error("No text returned from Gemini API");
    }

    const parsedResult = JSON.parse(resultText);
    return NextResponse.json(parsedResult);

  } catch (error: any) {
    console.error("AI Data Analyze Error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
