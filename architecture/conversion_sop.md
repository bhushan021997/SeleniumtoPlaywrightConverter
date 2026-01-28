# Conversion SOP: Selenium Java -> Playwright TypeScript

## Goal
Translate legacy Selenium (Java) test code into modern, reliable Playwright (TypeScript) code.

## Input Format
- **Source**: Java Code Snippet or Class file.
- **Context**: Usually `WebDriver` based interactions.

## Output Format
- **Target**: TypeScript Code using `@playwright/test`.
- **Style**: Async/Await, strict typing where possible.

## Directives

### 1. Locators
| Selenium (Java) | Playwright (TS) | Preference |
| :--- | :--- | :--- |
| `driver.findElement(By.id("foo"))` | `page.locator('#foo')` | 🟡 Neutral |
| `driver.findElement(By.xpath("//div"))` | `page.locator('//div')` | 🟡 Neutral |
| `driver.findElement(By.css(".btn"))` | `page.locator('.btn')` | 🟢 Good |
| *Semantic Search* | `page.getByRole('button', { name: 'Submit' })` | 🌟 Best (If inferable) |

### 2. Actions
- **Click**: `element.click()` -> `await locator.click()`
- **Type**: `element.sendKeys("txt")` -> `await locator.fill("txt")`
- **Wait**: `wait.until(ExpectedConditions...)` -> *Auto-waiting* in Playwright (mostly removed, or use `await expect(locator).toBeVisible()`).

### 3. Assertions
- `Assert.assertEquals(a, b)` -> `expect(a).toBe(b)`
- `Assert.assertTrue(e.isDisplayed())` -> `await expect(locator).toBeVisible()`

## LLM System Prompt Template (Draft)
```text
You are an expert SDET. Convert the following Selenium Java code to Playwright TypeScript.
- STRICTLY use `await` for all async actions.
- Use `page.locator` or `getBy*` strategies.
- Do not explain. Return ONLY the code block.
```
