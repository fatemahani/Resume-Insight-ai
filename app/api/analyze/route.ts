import { NextResponse } from "next/server";
import { ANALYSIS_SCHEMA, GEMINI_MODEL, gemini } from "@/lib/gemini";
import { extractPdfText } from "@/lib/pdf";
import { buildUserPrompt, SYSTEM_PROMPT } from "@/lib/prompt";
import { parseAnalysis } from "@/lib/validate";
import { ACCEPTED_MIME_TYPE, MAX_FILE_SIZE } from "@/utils/constants";

// pdf-parse relies on Node APIs, so this route must run on the Node.js runtime.
export const runtime = "nodejs";

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (!process.env.GEMINI_API_KEY) {
    return error("Server is not configured with a Gemini API key.", 500);
  }

  // 1. Parse multipart form data.
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return error("Invalid form submission.", 400);
  }

  const file = form.get("resume");
  const jobDescription = (form.get("jobDescription") ?? "").toString().trim();

  // 2. Validate inputs.
  if (!(file instanceof File)) {
    return error("Please upload your resume as a PDF file.", 400);
  }
  if (file.type !== ACCEPTED_MIME_TYPE) {
    return error("Only PDF resumes are supported.", 400);
  }
  if (file.size === 0) {
    return error("The uploaded file is empty.", 400);
  }
  if (file.size > MAX_FILE_SIZE) {
    return error("The resume exceeds the 5MB size limit.", 400);
  }
  if (jobDescription.length < 30) {
    return error("Please paste a more complete job description.", 400);
  }

  // 3. Extract text from the PDF.
  let resumeText: string;
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    resumeText = await extractPdfText(buffer);
  } catch (err) {
    console.error("PDF extraction failed:", err);
    return error("We couldn't read that PDF. Try re-exporting it.", 422);
  }

  if (resumeText.length < 50) {
    return error(
      "We couldn't extract enough text from your resume. It may be image-based or scanned.",
      422,
    );
  }

  // 4. Ask the model for a structured analysis.
  let content: string | undefined;
  try {
    const response = await gemini.models.generateContent({
      model: GEMINI_MODEL,
      contents: buildUserPrompt(resumeText, jobDescription),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.3,
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
      },
    });
    content = response.text;
  } catch (err) {
    console.error("Gemini request failed:", err);
    return error("The AI service is temporarily unavailable. Please try again.", 502);
  }

  if (!content) {
    return error("The AI service returned an empty response.", 502);
  }

  // 5. Validate and return.
  try {
    const analysis = parseAnalysis(content);
    return NextResponse.json(analysis);
  } catch {
    return error("The AI response could not be processed. Please try again.", 502);
  }
}
