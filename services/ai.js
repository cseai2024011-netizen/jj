const axios = require("axios");

async function generateAIReport(metrics) {
  const prompt = `
You are a fairness auditor AI.

Here are the fairness results:
${JSON.stringify(metrics, null, 2)}

Explain:
1. What bias exists
2. Why it is harmful
3. Suggest 2 simple fixes

Keep it short and easy to understand.
`;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "FairLens",
        },
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    console.error("AI ERROR:", error.response?.data || error.message);
    return "AI report failed. Check API key or model.";
  }
}

module.exports = { generateAIReport };