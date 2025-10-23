const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('the user is on the home page', async function () {
  await browser.url('https://sdet.solutechlabs.com');
});

When('the user selects a tour and proceeds to book', async function () {
  await $('.tour-card').click();
  await $('#bookNowButton').click();
  await $('#confirmBookingButton').click();
});

Then('the booking should be successful', async function () {
  const confirmationMsg = await $('#bookingConfirmation').getText();
  expect(confirmationMsg).to.include('Booking confirmed');
});

Given('the admin is on the tour creation page', async function () {
  await browser.url('https://sdet.solutechlabs.com/admin/tours/create');
});

When('the admin enters tour details', async function () {
  await $('#tourName').setValue('Safari Adventure');
  await $('#slots').setValue('20');
  await $('#price').setValue('150');
  await $('#description').setValue('Experience the wild safari');
  await $('#destination').setValue('Maasai Mara');
  await $('#createTourButton').click();
});

Then('the tour should be added successfully', async function () {
  const successMsg = await $('#successMessage').getText();
  expect(successMsg).to.include('Tour added successfully');
});

Given('the admin is on the bookings page', async function () {
  await browser.url('https://sdet.solutechlabs.com/admin/bookings');
});

When('the admin views all bookings', async function () {
  // Assuming bookings are loaded automatically
});

Then('a list of all bookings should be displayed', async function () {
  const bookingsList = await $$('#bookingsTable .booking-row');
  expect(bookingsList.length).to.be.above(0);
});

Given('the admin is on the tickets page', async function () {
  await browser.url('https://sdet.solutechlabs.com/admin/tickets');
});

When('the admin views all tickets', async function () {
  // Assuming tickets are loaded automatically
});

Then('a list of all tickets should be displayed', async function () {
  const ticketsList = await $$('#ticketsTable .ticket-row');
  expect(ticketsList.length).to.be.above(0);
});
