import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyA-7-1U3rYb5K96DZpAqwSpx-4cGYRmgE4");

async function listModels() {
  try {
    const models = await genAI.listModels();
    console.log("Available Models:");
    models.models.forEach((m) => {
      console.log(`- ${m.name} (Supports: ${m.supportedGenerationMethods.join(", ")})`);
    });
  } catch (err) {
    console.error("Error listing models:", err.message);
  }
}

listModels();
