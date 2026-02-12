# 🚀 Deployment Guide: Push to GitHub & Enable CI/CD

Follow these steps to deploy your code to GitHub and activate the CI/CD pipeline.

---

## Step 1: Initialize Git (if not already done)

```bash
cd "e:\Automation Test\MCP-Shopee"
git init
```

---

## Step 2: Configure Git (first time only)

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

---

## Step 3: Add Remote Repository

```bash
git remote add origin https://github.com/anhtuandante/E2E-swagslab.git
```

If you already added the remote before, update it:
```bash
git remote set-url origin https://github.com/anhtuandante/E2E-swagslab.git
```

---

## Step 4: Stage All Files

```bash
git add .
```

Files being added:
- ✅ GitHub Actions workflows (`.github/workflows/*.yml`)
- ✅ Secrets setup guide (`.github/SECRETS_SETUP.md`)
- ✅ Updated `package.json` with CI scripts
- ✅ Updated `README.md` with badges
- ✅ Test files and Page Objects
- ✅ Excel test cases documentation
- ✅ `.gitignore` file

---

## Step 5: Create Initial Commit

```bash
git commit -m "feat: Add Ultra-Hard Playwright Framework with CI/CD

- Implement Self-Healing Selectors
- Add API Interception & Network Mocking
- Integrate Visual AI Diagnosis
- Implement Autonomous Bug Reporting
- Add GitHub Actions CI/CD pipeline
- Include comprehensive test case documentation"
```

---

## Step 6: Push to GitHub

For first-time push:
```bash
git branch -M main
git push -u origin main
```

For subsequent pushes:
```bash
git push
```

---

## Step 7: Verify CI/CD Pipeline

1. Go to https://github.com/anhtuandante/E2E-swagslab
2. Click on **Actions** tab
3. You should see the "Playwright Tests" workflow running
4. Wait for it to complete (≈2-3 minutes)

---

## Step 8: Configure Notifications (Optional)

### Option A: Slack
1. Follow instructions in `.github/SECRETS_SETUP.md`
2. Add `SLACK_WEBHOOK_URL` secret in repository settings
3. Next workflow run will send Slack notifications

### Option B: Telegram
1. Follow instructions in `.github/SECRETS_SETUP.md`
2. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` secrets
3. Next workflow run will send Telegram notifications

---

## Step 9: Test the Workflow

### Trigger Manually:
1. Go to **Actions** → **Playwright Tests**
2. Click **Run workflow** → **Run workflow**

### Trigger via Push:
```bash
# Make a small change
echo "# Test" >> README.md
git add README.md
git commit -m "test: Trigger CI/CD"
git push
```

### Trigger via Pull Request:
1. Create a new branch
2. Make changes
3. Push and open PR
4. CI will run automatically

---

## Expected Results

✅ **Workflow runs successfully**
✅ **Tests execute on both Chrome-Desktop and Mobile-Safari-Slow3G**
✅ **Artifacts uploaded** (HTML reports, screenshots, bug reports)
✅ **Status badges show passing** (may take 1-2 minutes to update)
✅ **Notifications sent** (if configured)

---

## Troubleshooting

### If workflow fails:
1. Check the **Actions** tab for error logs
2. Common issues:
   - Node version mismatch → Fixed in workflow (uses Node 18)
   - Playwright install failed → Workflow includes `--with-deps`
   - Test failures → Review test logs in artifacts

### If badges don't show:
- GitHub caches badges, wait 2-3 minutes
- Clear browser cache
- Badge URL format: `https://github.com/anhtuandante/E2E-swagslab/workflows/Playwright%20Tests/badge.svg`

---

## Next Steps

1. ✅ Set up branch protection rules (require CI to pass before merge)
2. ✅ Configure scheduled runs (currently set to daily at 2 AM UTC)
3. ✅ Add more test scenarios
4. ✅ Integrate with project management tools (Jira, etc.)
