# Project Constitution (Gemini)

## 1. Data Schemas

### Core Payload
- **Input:**
  - `source_code`: String (Java Selenium Code including TestNG annotations)
  - `target_language`: String ("Javascript" | "Typescript")
- **Output:**
  - `converted_code`: String (Playwright JS/TS Code)
  - `conversion_status`: Boolean
  - `logs`: Array<String> (Conversion notes/warnings)

### File Operations
- **Input Directory:** N/A (Direct Text Input via UI)
- **Output Directory:** `./converted_tests/` (Timestamped or named based on class)

## 2. Behavioral Rules
- **Conversion Strategy:** Prioritize readability over strict 1:1 mapping.
- **Pattern Matching:** Convert TestNG assertions to Playwright `expect` assertions.
- **Handling:** Refactor code to suit Playwright's async/await pattern.
- **UI:** User enters code -> Click Convert -> View Result & Save to file.

## 3. Architectural Invariants
- **Layer 1**: Architecture SOPs in `architecture/`.
- **Layer 2**: Navigation (LLM decision making).
- **Layer 3**: Tools in `tools/` (Node.js/TypeScript scripts).
- **Golden Rule**: Update SOPs before code if logic changes.
- **Data-First**: Define schema before coding.
