const { testConnection, MODEL, URL } = require('./llm_connector');
const { readFile, saveFile } = require('./file_ops');

const SYSTEM_PROMPT = `
You are an expert SDET converting Selenium (Java) to Playwright (TypeScript).
Rules:
1. Translate 'driver.findElement' to 'page.locator' or 'page.getBy*'.
2. Use 'expect' for assertions.
3. Ensure all Playwright actions use 'await'.
4. Return ONLY the TypeScript code. No markdown formatting, no explanations.
`;

async function convertCode(javaCode) {
    if (!javaCode || javaCode.trim() === "") {
        throw new Error("Input code is empty");
    }

    const payload = {
        model: MODEL,
        system: SYSTEM_PROMPT, // Note: some ollama models support 'system', others append it to prompt
        prompt: `Convert this Java Selenium code to Playwright TypeScript:\n\n${javaCode}\n\nTypeScript Code:`,
        stream: false
    };

    try {
        const response = await fetch(URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error(`LLM API Error: ${response.status}`);

        const data = await response.json();
        return data.response;

    } catch (error) {
        console.error("Conversion failed:", error);
        throw error;
    }
}

async function convertFile(inputPath, outputPath) {
    console.log(`Reading from: ${inputPath}`);
    const inputCode = readFile(inputPath);

    console.log("Creating prompt and sending to LLM...");
    const tsCode = await convertCode(inputCode);

    console.log(`Writing to: ${outputPath}`);
    saveFile(outputPath, tsCode);
    console.log("Conversion Complete.");
    return outputPath;
}

// CLI usage: node tools/converter.js <input_file> <output_file>
if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length === 2) {
        convertFile(args[0], args[1]).catch(e => console.error(e));
    } else {
        console.log("Usage: node tools/converter.js <input_file> <output_file>");
        // Run a dummy test
        const sampleJava = `
        WebDriver driver = new ChromeDriver();
        driver.get("http://google.com");
        driver.findElement(By.name("q")).sendKeys("Playwright");
        driver.findElement(By.name("btnK")).click();
        `;
        console.log("Running self-test with sample code...");
        convertCode(sampleJava).then(res => console.log("\nResult:\n", res));
    }
}

module.exports = { convertCode, convertFile };
