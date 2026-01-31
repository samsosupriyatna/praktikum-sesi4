import 'dotenv/config';

const API_KEY = process.env.GEMINI_API_KEY;
const URL = `https:///generativelanguage.googleapis.com/v1/models?key=${API_KEY}`;

async function listModels() {
    const res = await fetch(URL);
    const data = await res.json();

    console.log("Response");
    
}
