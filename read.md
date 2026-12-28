# Playwright Testing

This project is a collection of Playwright tests written in TypeScript. It covers writing tests manually, recording browser interactions with Codegen, running tests in different browsers, debugging, and viewing reports.

## Installation

Create a new Playwright project with:

```sh
npm init playwright@latest
```

To set up this existing project after cloning it:

```sh
git clone https://github.com/meera-crypto/Playwright-demo.git
cd Playwright-demo
npm ci
npx playwright install
```

## Help commands

```sh
npx playwright --help
npx playwright test --help
npx playwright codegen --help
```

## Project structure

```text
.
├── .github/workflows/playwright.yml   # Runs tests automatically on GitHub Actions
├── playwright.config.ts               # Test and browser configuration
├── package.json                       # Project dependencies
└── tests/
    ├── example.spec.ts                # Playwright website title and navigation tests
    ├── my-test.spec.ts                # Helper function output and Google title test
    ├── record_demo.spec.ts            # First recorded Sauce Demo login and logout
    ├── demo_2.spec.ts                 # Second recorded Sauce Demo login and logout
    └── demo/
        └── hello.ts                   # Helper functions used by my-test.spec.ts
```

## Configuration

`playwright.config.ts` runs every test in `tests/` on three browsers: Chromium, Firefox, and WebKit.

- `fullyParallel: true` allows tests to run in parallel.
- The default reporter is `html`.
- Traces are collected on the first retry (`on-first-retry`).
- In CI, failed tests retry up to 2 times, one worker is used, and `test.only` fails the build.
- Mobile projects for Pixel 5 and iPhone 12 are present but commented out. Uncomment them to run the tests on emulated mobile devices.

## Tests in this project

| File | Test | What it does |
| --- | --- | --- |
| `tests/example.spec.ts` | `has title` | Opens the Playwright website and checks that the title contains "Playwright". |
| `tests/example.spec.ts` | `get started link` | Clicks **Get started** and checks that the **Installation** heading is visible. |
| `tests/example.spec.ts` | `has title again` | Repeats the Playwright website title check. |
| `tests/my-test.spec.ts` | `print f1` | Calls `f1()` from `tests/demo/hello.ts`, which prints `Hello World`. |
| `tests/my-test.spec.ts` | `My first test` | Opens Google and checks that the page title is `Google`. |
| `tests/record_demo.spec.ts` | `record demotest` | Records logging in to Sauce Demo with the **Login** button, then logging out through the menu. |
| `tests/demo_2.spec.ts` | `test` | Records logging in to Sauce Demo by pressing **Enter**, then logging out through the menu. |

The project has 7 tests. Running all of them on the 3 configured browsers produces 21 test executions.

### Writing a test

```ts
import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await expect(page).toHaveTitle(/Playwright/);
});
```

- `test()` defines a test case with a unique title.
- `page` is a browser page provided by Playwright.
- `await` waits for each browser action or assertion to finish.
- `expect()` checks that the page reached the expected state.

Use `import` to load Playwright in TypeScript tests so that TypeScript can infer the type of `page`.

## Running tests

Run commands from the project root.

```sh
# Run all tests on all configured browsers
npx playwright test

# Run tests in parallel with 2 workers
npx playwright test --workers 2

# Run one test file
npx playwright test tests/example.spec.ts

# Run multiple test files
npx playwright test tests/example.spec.ts tests/my-test.spec.ts

# Run files whose paths match "example"
npx playwright test example

# Run tests whose titles match "has title"
npx playwright test -g "has title"

# Run tests on a specific browser
npx playwright test --project=chromium

# Show the browser while tests run
npx playwright test --headed

# Print each test result in the console
npx playwright test tests/my-test.spec.ts --project=chromium --reporter=list

# List matching tests without running them
npx playwright test --list
```

Tests run headless by default, which saves time and memory. Use `--headed` to watch the browser perform the test. The `-g` option accepts a regular expression; quote titles that contain spaces.

## Debugging

```sh
# Debug all tests
npx playwright test --debug

# Debug the tests in one file
npx playwright test tests/example.spec.ts --debug

# Debug the test that starts on line 10
npx playwright test tests/example.spec.ts:10 --debug
```

Debug mode opens the browser and Playwright Inspector, where you can step through actions and inspect locators. Add a line number after the file name to select a specific test, preferably the line where that test starts. Use two regular hyphens for `--debug`.

## Reports

```sh
# Print results in the console and generate an HTML report
npx playwright test --reporter=list,html

# Open the most recent HTML report
npx playwright show-report
```

- `list` prints each test and its result in the terminal.
- `html` generates the report in `playwright-report/`.
- Passing `--reporter` overrides the reporter in `playwright.config.ts` for that run.

## Recording tests with Codegen

Codegen is Playwright's built-in tool for recording and generating tests. It opens two windows:

1. A browser window, Chromium by default, where you interact with the website.
2. Playwright Inspector, which shows the test code generated from your actions.

```sh
# Open a blank browser and enter a website address manually
npx playwright codegen

# Start recording on a specific website
npx playwright codegen https://www.saucedemo.com/

# Record in a specific browser: chromium, firefox, or webkit
npx playwright codegen --browser chromium

# Record and save the generated test to a file
npx playwright codegen --target playwright-test -o tests/demo_2.spec.ts

# Set a custom viewport size (width,height)
npx playwright codegen --viewport-size=400,300

# Emulate a mobile device
npx playwright codegen --device="iPhone 11"

# Emulate a preference for dark mode
npx playwright codegen --color-scheme=dark playwright.dev
```

You can copy the generated code from Playwright Inspector or use `-o` to save it directly. Saving to an existing file overwrites its recorded content, so use a new file name for a new recording.

On macOS and Linux, use forward slashes in paths, such as `tests/demo_2.spec.ts`. Use `--target playwright-test`, or omit `--target`, to save a TypeScript test. In this project's Playwright version, `--target typescript` leaves the output file empty.

Device emulation changes the screen size, touch behavior, and user agent, which helps you record and check mobile layouts. Use the exact device name, including spaces, such as `"iPhone 11"`. The dark color scheme takes effect on websites that support dark mode.

### Recorded Sauce Demo events

Both recorded tests use the public Sauce Demo account `standard_user`.

| Step | `tests/record_demo.spec.ts` | `tests/demo_2.spec.ts` |
| --- | --- | --- |
| Open the site | Clicks the initial page body, then opens Sauce Demo | Opens Sauce Demo |
| Enter username | Double-clicks the username field, enters partial text, clicks elsewhere, then enters `standard_user` | Clicks the username field and enters `standard_user` |
| Enter password | Clicks and fills the password field | Clicks and fills the password field |
| Log in | Clicks the **Login** button | Presses **Enter** in the password field |
| After login | Clicks a `div` containing "Swag Labs" once | Clicks a `div` containing "Swag Labs" twice |
| Log out | Clicks **Open Menu**, then **Logout** | Clicks **Open Menu**, then **Logout** |

The recorded tests use these Playwright actions:

| Code | Meaning |
| --- | --- |
| `page.goto()` | Opens a URL |
| `page.locator()` | Finds elements using a selector, such as `[data-test="username"]` |
| `page.getByRole()` | Finds an element by its role and accessible name |
| `.filter({ hasText: ... })` | Narrows a locator to elements containing specific text |
| `.nth(4)` | Selects the fifth matching element, since indexes start at 0 |
| `.click()`, `.dblclick()` | Clicks or double-clicks an element |
| `.fill()` | Replaces the text in an input field |
| `.press('Enter')` | Presses a keyboard key |

### Suggested improvements for recorded tests

Review generated code after recording and remove incidental clicks, such as the repeated clicks on "Swag Labs". Give each test a descriptive title. The two Sauce Demo recordings currently perform actions without assertions. Adding assertions verifies the outcome:

```ts
// After logging in
await expect(page).toHaveURL(/inventory\.html/);

// After logging out
await expect(page.locator('[data-test="login-button"]')).toBeVisible();
```

## Previous test results

These results were observed during earlier sessions on December 28, 2026.

| Run | Result |
| --- | --- |
| `npx playwright test --workers 2` | 6 passed in 5.6 seconds |
| `npx playwright test example.spec.ts` | 6 passed |
| `npx playwright test --project=chromium --headed` | 2 passed in 6.9 seconds |
| `npx playwright test tests/my-test.spec.ts --project=chromium --reporter=list` | Initial `print f1` test passed and printed `Hello World` |
| `tests/demo_2.spec.ts` on Chromium, Firefox, and WebKit | 3 passed: Chromium 2.1 seconds, Firefox 3.0 seconds, WebKit 2.4 seconds |

The earlier runs took place before all current tests were added.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| `No tests found.` | Check the file name and make sure the file contains at least one `test()` block. |
| Codegen output file is empty | Use `--target playwright-test` and a path with forward slashes. |
| `Device descriptor not found` | Use an exact device name from the list printed by Playwright, for example `--device="iPhone 11"`. |
| `unknown option` or usage message | Check the spelling of the option and use the browsers listed by `--help`. For Safari-like testing, use `webkit`. |
| `Cannot find module 'lis'` | Check the reporter spelling: `--reporter=list`. |
| `duplicate test title` | Give each test in the same scope a unique title. |
| `Binding element 'page' implicitly has an 'any' type.` | Import `test` and `expect` from `@playwright/test`. |
| Browser closed during a debug run | Keep the browser open until the test finishes, or close it through the Inspector when done. |

## Continuous integration

The workflow in `.github/workflows/playwright.yml` runs on pushes and pull requests to `main` and `master`. It installs dependencies and browsers, runs all Playwright tests, and uploads the HTML report as an artifact retained for 30 days.
