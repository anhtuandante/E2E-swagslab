import { test, expect } from '@playwright/test';
import { generateBugReport } from '../src/utils/bug_reporter';

test.describe('Visual Regression & Problem User', () => {
    test.use({ storageState: { cookies: [], origins: [] } }); // Clear auth

    test('visual comparison standard_user vs problem_user', async ({ page }, testInfo) => {
        // 1. Helper to login
        async function loginAs(user: string) {
            await page.goto('/');
            await page.fill('[data-test="username"]', user);
            await page.fill('[data-test="password"]', 'secret_sauce');
            await page.click('[data-test="login-button"]');
            await expect(page.locator('.inventory_list')).toBeVisible();
        }

        // Login Standard
        await loginAs('standard_user');
        const standardScreenshot = await page.screenshot();
        await page.context().clearCookies(); // Logout

        // Login Problem
        await loginAs('problem_user');
        const problemScreenshot = await page.screenshot();

        // 3. AI Diagnosis Logic (Simulated comparison)
        try {
            expect(standardScreenshot).toEqual(problemScreenshot);
        } catch (e) {
            console.log('Visual Regression Detected!');

            // "AI" analysis of the DOM to see WHY images are broken

            const images = await page.locator('.inventory_item_img img').all();
            let diagnosis = '';
            for (const img of images) {
                const src = await img.getAttribute('src');
                if (src?.includes('sl-404') || src?.includes('jpg')) {
                    const msg = `AI Diagnosis: Image source possibly broken or incorrect: ${src}`;
                    console.log(msg);
                    diagnosis += msg + '\n';
                }
            }
            console.log('AI Diagnosis: Mismatch confirms problem_user visual bugs.');

            // Generate Bug Report
            if (e instanceof Error) {
                await generateBugReport(testInfo, new Error(`Visual Regression Failed.\nAI Diagnosis:\n${diagnosis}\nOriginal Error: ${e.message}`));
            } else {
                await generateBugReport(testInfo, new Error(`Visual Regression Failed.\nAI Diagnosis:\n${diagnosis}`));
            }
        }
    });
});
