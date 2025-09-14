const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY, 
});

async function generateCaption(base64ImageFile) {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: "Describe the image in a few words" },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
    config: { 
       systemInstruction : `
         You are an expret caption generator,
          You will be given an image,
          You genrate single caption for the image,
          The Caption must be Cool and up to the trend
            `
    }
  });

  return response.text;
}

module.exports = generateCaption;
