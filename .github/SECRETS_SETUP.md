# GitHub Actions Secrets Setup Guide

This guide explains how to configure secrets for CI/CD notifications.

## Required Secrets (Optional)

### Slack Notifications

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add the following secret:

**SLACK_WEBHOOK_URL**
- Name: `SLACK_WEBHOOK_URL`
- Value: Your Slack webhook URL (e.g., `https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXX`)

#### How to get Slack Webhook URL:
1. Go to https://api.slack.com/apps
2. Create a new app or select existing
3. Enable "Incoming Webhooks"
4. Add webhook to workspace
5. Copy the Webhook URL

---

### Telegram Notifications

Add two secrets for Telegram:

**TELEGRAM_BOT_TOKEN**
- Name: `TELEGRAM_BOT_TOKEN`
- Value: Your bot token from @BotFather (e.g., `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`)

**TELEGRAM_CHAT_ID**
- Name: `TELEGRAM_CHAT_ID`
- Value: Your chat/group ID (e.g., `-1001234567890`)

#### How to get Telegram credentials:
1. Message @BotFather on Telegram
2. Send `/newbot` and follow instructions
3. Copy the bot token
4. Add bot to your group/channel
5. Get chat ID by sending a message and visiting:
   `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`

---

## Notes

- Notifications are **optional** - workflows will run without them
- If secrets are not configured, notification steps will be skipped
- You can enable one, both, or neither notification system
- Test notifications by triggering a workflow run manually
