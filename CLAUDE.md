# Project rules

- Playwright Test with JavaScript.
- Use the Page Object Model: locators and actions live in pages/, never in tests.
- Prefer getByRole, getByLabel, getByPlaceholder, getByTestId. Avoid XPath and long CSS chains.
- Never use page.waitForTimeout. Rely on auto-waiting and expect.
- Every test must assert something with expect. No if/else around assertions.
- Never put passwords or secrets in code. Read them from environment variables.
- Explain what you changed and why, in simple words.
