const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('the user navigates to the login page', async function () {
  await browser.url('https://sdet.solutechlabs.com/login');
});

When('the user enters invalid credentials', async function () {
  await $('#username').setValue('invalidUser');
  await $('#password').setValue('wrongPassword');
  await $('#loginButton').click();
});

Then('an error message should be displayed', async function () {
  const errorMsg = await $('#errorMessage').getText();
  expect(errorMsg).to.include('Invalid username or password');
});
