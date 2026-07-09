const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function mapCSVWithAI(csvData) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an AI CRM assistant.

Convert the following CSV data into JSON.

Map every row into this format:

[
  {
    "firstName": "",
    "lastName": "",
    "email": "",
    "phone": "",
    "company": ""
  }
]

Rules:
- If only one name is provided, keep it in "firstName" and leave "lastName" empty.
- If a field is missing, leave it as an empty string.
- Return ONLY valid JSON.
- Do not include \`\`\`json or \`\`\` in the response.

CSV Data:

${JSON.stringify(csvData, null, 2)}
`;

    const result = await model.generateContent(prompt);

    let output = result.response.text();

    // Remove markdown code blocks if Gemini returns them
    output = output
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return output;

  } catch (error) {
    console.error("Gemini Error:", error);

    return JSON.stringify({
      success: false,
      message: "Failed to generate AI mapping.",
      error: error.message,
    });
  }
}

module.exports = {
  mapCSVWithAI,
};