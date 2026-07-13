import { GoogleGenAI, Type } from "@google/genai";

/**
 * Shared Google Gemini client. The API key is read from the server-only
 * `GEMINI_API_KEY` environment variable and never reaches the browser.
 */
export const gemini = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

/** Model id, overridable via `GEMINI_MODEL`. `gemini-flash-lite-latest` is a
 *  stable free-tier alias that always resolves to the current flash-lite model. */
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";

/**
 * Response schema that constrains the model to the exact analysis shape,
 * so the returned JSON is reliable and needs no repair.
 */
export const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.INTEGER, description: "0-100 match score" },
    matchLevel: {
      type: Type.STRING,
      enum: ["Low", "Moderate", "Strong", "Excellent"],
    },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
    rewrittenSummary: { type: Type.STRING },
  },
  required: [
    "score",
    "matchLevel",
    "strengths",
    "missingKeywords",
    "improvements",
    "rewrittenSummary",
  ],
  propertyOrdering: [
    "score",
    "matchLevel",
    "strengths",
    "missingKeywords",
    "improvements",
    "rewrittenSummary",
  ],
};
