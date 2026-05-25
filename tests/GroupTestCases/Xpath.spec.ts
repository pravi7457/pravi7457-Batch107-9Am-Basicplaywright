import { test, expect } from '@playwright/test';

test.only('open orangehrm page', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');


  await page.locator("//input[@name='username']").fill('Admin');

  await page.locator("//input[@name='password']").fill('admin123');

  await page.locator("//button[@type='submit']").click();
  await page.locator(".oxd-topbar-header-breadcrumb").isVisible();
console.log("test case related to css selector executed successfully");

});