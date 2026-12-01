# Week 3 – AI Review of My Own Test

## 1. Test Selected

**Test:** `homepage displays the correct title`

**File:** `tests/homepage.spec.ts`

**Original test:**

```typescript
test('homepage displays the correct title', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  await expect(page).toHaveTitle('Practice Software Testing - Toolshop - v5.0');
});
```

I selected this test because it was one of the simplest tests in my Week 2 repository and I wanted to evaluate whether it provided sufficient confidence that the homepage was functioning correctly.

## 2. My Independent Review

### Weaknesses identified

1. **Hardcoded exact title:** The test checks the exact browser title. If the branding or version changes intentionally, the test could fail even if the homepage is functioning correctly.
2. **No URL verification:** The test does not verify that the browser landed on the expected homepage.
3. **Limited verification of rendered content:** A correct browser title alone does not prove that the homepage content has loaded and is visible.

### Proposed improvements

- Verify the expected homepage URL.
- Verify that an important homepage element, such as the Toolshop logo, is visible.
- Retain the title assertion because it is the original test objective.

## 3. AI Review

### Prompt used

I asked AI to act as a senior QA engineer with Playwright and TypeScript experience and review the test against test coverage, reliability, Playwright best practices, maintainability, and whether the homepage had actually loaded.

I specifically instructed it to explain the weakness, practical risk, and improvement for each finding, and not to rewrite the test yet.

### Findings from AI

- The title assertion alone does not provide enough confidence that the homepage rendered correctly.
- The test does not verify the expected URL.
- An exact title assertion could be brittle if branding or version details change.
- The test does not check the HTTP response from navigation.
- A visible homepage element should be checked to provide evidence that the page rendered.
- Using a configured `baseURL` could improve maintainability in a larger suite.

AI also recommended avoiding unnecessary waits, excessive assertions, checking every homepage element, or introducing a Page Object for such a small test.

## 4. Comparison of My Review and AI Review

### A useful finding I initially missed

AI identified the need to check the HTTP navigation response.

The `page.goto()` call can navigate to a page that returns an unsuccessful HTTP response. Checking the response provides additional confidence that the homepage request was successful.

### An AI recommendation I considered unnecessary

AI highlighted having only one assertion as a weakness.

I disagree with this as a general rule. The number of assertions does not determine test quality. One assertion can adequately verify a test objective. The important consideration is whether the assertions provide meaningful evidence of the expected behavior.

I added checks because they verify different aspects of the homepage, not simply to increase the assertion count.

## 5. Changes Implemented

I updated the test to verify:

1. The navigation response is successful.
2. The browser is on the expected homepage URL.
3. The expected browser title is displayed.
4. The Toolshop logo SVG is visible.

I used the SVG's existing ID (`Layer_1`) as the locator.

## 6. Test Execution

**Command:**

```bash
npx playwright test tests/homepage.spec.ts
```

**Result:** 3 tests passed, 0 failed.

The updated homepage test passed, as did the existing product search and invalid login tests in the same file.

## 7. Reflection

AI helped identify an additional verification point that I had overlooked: the HTTP navigation response.

However, I did not blindly accept every recommendation. I evaluated the suggestions against the purpose and scope of the test and rejected the idea that having only one assertion is inherently a weakness.

This exercise reinforced that AI can support test reviews, but the QA engineer must evaluate whether its recommendations are relevant, proportionate, and justified.
