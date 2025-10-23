# Install dependencies
npm install

# Run Cucumber tests with Playwright
npx cucumber-js --require e2e/step_definitions/**/*.js e2e/features
