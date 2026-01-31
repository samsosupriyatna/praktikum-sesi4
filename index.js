import 'dotenv/config';

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = "models/gemini-2.5-pro"; // ← GANTI SESUAI HASIL list-models
const URL =
  `https://generativelanguage.googleapis.com/v1/${MODEL}:generateContent?key=${API_KEY}`;

async function run() {
  const response = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: "Jelaskan AI untuk pemula" }]
        }
      ]
    })
  });

  const data = await response.json();
  console.log("RAW RESPONSE:", JSON.stringify(data, null, 2));

  if (data.candidates?.length) {
    console.log("\n✅ HASIL AI:\n");
    console.log(data.candidates[0].content.parts[0].text);
  } else {
    console.error("\n❌ TIDAK ADA OUTPUT AI");
    console.error(data);
  }
}

run();