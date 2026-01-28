
const URL = "http://localhost:11434/api/generate";
const MODEL = "codellama";

async function testConnection() {
  console.log(`📡 Connecting to Local LLM (${MODEL})...`);
  
  try {
    const start = Date.now();
    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: "Return strictly the string 'CONNECTION_SUCCESS'. Do not say anything else.",
        stream: false
      }),
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    const duration = Date.now() - start;
    
    console.log(`✅ Connection Successful! (${duration}ms)`);
    console.log(`📝 Response: ${data.response.trim()}`);
    return true;
    
  } catch (error) {
    console.error(`❌ Connection Failed:`, error.message);
    if (error.cause) console.error(error.cause);
    return false;
  }
}

// Allow running directly
if (require.main === module) {
    testConnection();
}

module.exports = { testConnection, MODEL, URL };
