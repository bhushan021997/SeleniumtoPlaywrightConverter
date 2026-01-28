# Selenium to Playwright Converter (Local LLM)

🔄 **Sel2Play** - An AI-powered tool to convert legacy Selenium (Java) test code to modern Playwright (TypeScript) using a local LLM.

## 🌟 Features

- **Local LLM Integration**: Uses Ollama with CodeLlama model for offline conversion
- **Premium UI**: Modern dark mode interface with glassmorphism effects
- **Split-Screen Editor**: Side-by-side view of input and output code
- **Real-time Conversion**: Instant feedback from your local AI model
- **No Cloud Dependencies**: Everything runs locally on your machine

## 🚀 Quick Start

### Prerequisites

- **Node.js** v20+ installed
- **Ollama** installed and running
- **CodeLlama** model pulled in Ollama

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Selenium2PlaywrightLocalLLM
```

2. Install dependencies:
```bash
npm install
```

3. Ensure Ollama is running with CodeLlama:
```bash
ollama list  # Verify codellama is installed
ollama run codellama  # Start the model if needed
```

4. Start the application:
```bash
node server.js
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
├── architecture/           # Layer 1: SOPs and conversion rules
│   └── conversion_sop.md  # Selenium to Playwright mapping guide
├── tools/                 # Layer 3: Core logic scripts
│   ├── llm_connector.js   # Ollama API integration
│   ├── converter.js       # Main conversion logic
│   └── file_ops.js        # File I/O utilities
├── public/                # Frontend assets
│   ├── index.html         # Main UI
│   ├── style.css          # Premium styling
│   └── script.js          # Frontend logic
├── server.js              # Express backend
├── gemini.md              # Project constitution
├── task_plan.md           # Development phases
├── progress.md            # Development log
└── BLAST.MD               # System prompt & methodology

```

## 🎯 Usage

1. **Paste** your Selenium Java code in the left panel
2. **Click** the "Generic Convert" button
3. **Wait** for the AI to process (may take 10-20 seconds)
4. **Copy** the generated Playwright TypeScript code from the right panel

### Example

**Input (Selenium Java):**
```java
WebDriver driver = new ChromeDriver();
driver.get("http://google.com");
driver.findElement(By.name("q")).sendKeys("Playwright");
driver.findElement(By.name("btnK")).click();
```

**Output (Playwright TypeScript):**
```typescript
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://google.com');
await page.locator('[name="q"]').fill('Playwright');
await page.locator('[name="btnK"]').click();
```

## 🏗️ Architecture

This project follows the **B.L.A.S.T.** methodology:
- **B**lueprint: Vision and logic defined in `architecture/`
- **L**ink: Connectivity verified with Ollama
- **A**rchitect: 3-layer architecture (SOPs, Navigation, Tools)
- **S**tylize: Premium UI with modern aesthetics
- **T**rigger: Local deployment ready

## 🛠️ Technology Stack

- **Backend**: Node.js, Express
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **AI**: Ollama (CodeLlama model)
- **Architecture**: 3-Layer A.N.T. pattern

## 📝 Development

The project uses a structured development approach:
- `gemini.md` - Project constitution (schemas, rules, invariants)
- `task_plan.md` - Phase-by-phase development plan
- `progress.md` - Development log and milestones
- `findings.md` - Research and discoveries

## 🤝 Contributing

This is a personal project, but suggestions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

ISC

## 🙏 Acknowledgments

- Built with **Antigravity** AI coding assistant
- Powered by **Ollama** and **CodeLlama**
- Inspired by the need for automated test migration

---

**Made with ❤️ for the testing community**
