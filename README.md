# E-Banking Playwright Automation (POM)

A starter Playwright + TypeScript project for testing the E-Banking admin login page:

`https://sureshitacademy.in/EBanking_build1/admin.php`

## Included

- Page Object Model (`BasePage`, `LoginPage`)
- Custom fixture that supplies the page object to tests
- Environment-based URL and credentials
- Positive and negative login scenarios
- HTML report, screenshots, video and trace on failures
- TypeScript type-check command

> Important: The login page's visible placeholders were identified as `Enter Username` and `Enter Password`. The exact submit-button selector, successful-login destination and error-message wording must be confirmed against the live application. The project uses a submit-control fallback and deliberately avoids inventing exact error text.

## 1. Prerequisites

Install:
- Node.js LTS (18 or newer recommended)
- Visual Studio Code

Check installation in VS Code terminal:

```bash
node --version
npm --version
```

## 2. Open the project

Extract the ZIP file, then open the `EBanking-Playwright` folder in VS Code.

## 3. Configure environment

Copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

The example contains the credentials supplied for this exercise. Keep `.env` private and never commit it.

## 4. Install dependencies and browser

```bash
npm install
npx playwright install chromium
```

## 5. Run the tests

Run all tests:

```bash
npm test
```

Run with browser visible (already configured as headed):

```bash
npm run test:headed
```

Run only login tests:

```bash
npm run test:login
```

Run TypeScript validation:

```bash
npm run typecheck
```

Open HTML report after execution:

```bash
npm run report
```

## 6. Test scenarios

The test suite includes:
1. Login page loads and expected fields are visible.
2. Valid admin credentials.
3. Invalid username + valid password.
4. Valid username + invalid password.
5. Invalid username + invalid password.
6. Empty username + valid password.
7. Valid username + empty password.
8. Both fields empty.
9. Whitespace-only credentials.
10. SQL-injection-like input (basic authentication-bypass regression check).
11. Long username and password.
12. Password field is masked.
13. Username and password placeholders.

Some negative scenarios may be rejected by browser-native required-field validation before the request is submitted. The tests verify that the user remains on the login form; adapt them if the application uses a different documented response.

## 7. If the login button locator fails

Open the login page in Chrome, press F12, use the element inspector, and inspect the submit control inside the login form.

Update `submitButton` in `pages/LoginPage.ts` using the actual accessible role/name or stable selector, for example:

```ts
page.getByRole('button', { name: 'Login', exact: true })
```

Prefer accessible locators (`getByRole`, `getByLabel`, `getByPlaceholder`) over brittle CSS selectors.

## 8. If the valid-login test fails

The positive test currently checks that the login form is no longer visible after submitting valid credentials. If the application redirects to a known dashboard URL or displays a known dashboard heading, update `assertLoginSucceeded()` in `pages/LoginPage.ts` to assert that exact behaviour.

Do not weaken the assertion just to make the test pass. Confirm the expected result with the application's requirements.

## 9. Security and responsible testing

- Run tests only against systems you are authorized to test.
- Use dedicated test accounts.
- Never print passwords, tokens or session cookies in logs.
- Keep `.env` and authentication-state files out of source control.
- Lockout and repeated-failure tests are not included because the application's lockout policy is not known. Confirm the permitted attempt threshold before testing it.
