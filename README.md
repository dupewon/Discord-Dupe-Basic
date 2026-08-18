<div align="center">

# 🛡️ DUPE BOT

### A fast, clean and modular Discord moderation bot built with Node.js & discord.js v14.

<p>
  <img src="https://img.shields.io/badge/Node.js-24%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ES2026-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" />
</p>

<p>
  <b>Moderation. Utilities. Server management.</b><br>
  Everything you need, without unnecessary complexity.
</p>

---

[Features](#-features) •
[Installation](#-installation) •
[Configuration](#-configuration) •
[Commands](#-commands) •
[Permissions](#-permissions) •
[Project Structure](#-project-structure)

</div>

<br>

## ✨ Features

Dupe Bot is designed as a lightweight Discord moderation system focused on simplicity, speed and practical server-management commands.

```text
⚡ Fast command handling
🛡️ Moderation tools
⚠️ Warning system
⏱️ Member timeouts
🧹 Bulk message deletion
💥 Channel nuking
👤 User information lookup
🎭 Role inspection
📁 Channel & category listing
🖼️ High-resolution avatar lookup
```

> Built on **discord.js v14** with a simple prefix-based command system.

---

## 🚀 Installation

### Requirements

Before starting, make sure you have:

* **Node.js 24 LTS or newer**
* **npm**
* A Discord application with a bot account
* Required Discord Gateway Intents enabled

Check your versions:

```bash
node --version
npm --version
```

### Clone

```bash
git clone https://github.com/YOUR_USERNAME/dupe-bot.git
cd dupe-bot
```

### Install dependencies

```bash
npm install
```

---

## ⚙️ Configuration

Copy the environment template:

```bash
cp .env.example .env
```

Open `.env` and add your Discord bot token:

```env
DISCORD_TOKEN=YOUR_BOT_TOKEN_HERE
```

> [!CAUTION]
> Never commit your `.env` file or Discord bot token to GitHub.

Your `.gitignore` should contain:

```gitignore
node_modules/
.env
```

---

## 🔑 Discord Gateway Intents

Open the **Discord Developer Portal**:

**Applications → Your Application → Bot → Privileged Gateway Intents**

Enable:

```text
✅ Server Members Intent
✅ Message Content Intent
```

These intents are required for member-related moderation commands and prefix command parsing.

---

## ▶️ Start

Start Dupe Bot with:

```bash
npm start
```

When the bot successfully connects, it will begin listening for commands.

Default prefix:

```text
.
```

Example:

```text
.ban @user Spam
```

---

## 📚 Commands

### 🛡️ Moderation

| Command     | Usage                                      | Description                      |
| :---------- | :----------------------------------------- | :------------------------------- |
| `ban`       | `.ban <@user\|ID> [reason]`                | Permanently bans a member        |
| `kick`      | `.kick <@user\|ID> [reason]`               | Removes a member from the server |
| `timeout`   | `.timeout <@user\|ID> <duration> [reason]` | Temporarily restricts a member   |
| `untimeout` | `.untimeout <@user\|ID> [reason]`          | Removes an active timeout        |
| `warn`      | `.warn <@user\|ID> <reason>`               | Adds a warning to a member       |
| `warnings`  | `.warnings <@user\|ID>`                    | Displays a member's warnings     |
| `clear`     | `.clear <amount>`                          | Bulk deletes `1-100` messages    |
| `nuke`      | `.nuke`                                    | Recreates the current channel    |

### ⏱️ Timeout Durations

Examples:

```text
.timeout @user 30s Spam
.timeout @user 10m Flood
.timeout @user 2h Toxicity
.timeout @user 7d Repeated rule violations
```

Supported duration formats include:

```text
30s
10m
2h
7d
```

---

### 👤 User Utilities

| Command    | Usage              | Description                            |
| :--------- | :----------------- | :------------------------------------- |
| `av`       | `.av [user]`       | Displays the target user's avatar      |
| `avatar`   | `.avatar [user]`   | Alias / full avatar command            |
| `userinfo` | `.userinfo [user]` | Displays Discord user information      |
| `info`     | `.info <USER_ID>`  | Looks up a user using a raw Discord ID |

Example:

```text
.avatar @Dupe
```

or:

```text
.info 123456789012345678
```

---

### 🗂️ Server Utilities

| Command     | Usage        | Description                     |
| :---------- | :----------- | :------------------------------ |
| `roles`     | `.roles`     | Lists server roles              |
| `channels`  | `.channels`  | Lists all non-category channels |
| `categorys` | `.categorys` | Lists server categories         |

---

## 🔐 Permissions

Some commands require Discord permissions.

| Feature         | Recommended Permission |
| :-------------- | :--------------------- |
| Ban             | `Ban Members`          |
| Kick            | `Kick Members`         |
| Timeout         | `Moderate Members`     |
| Clear           | `Manage Messages`      |
| Nuke            | `Manage Channels`      |
| Role inspection | `View Channels`        |
| User lookup     | `View Channels`        |

> [!IMPORTANT]
> Discord's role hierarchy still applies.
> The bot cannot moderate users whose highest role is equal to or higher than the bot's highest role.

A recommended hierarchy is:

```text
Owner
│
├── Administrators
├── Dupe Bot
├── Moderators
├── Members
└── @everyone
```

---

## 📁 Project Structure

A typical Dupe Bot installation can look like:

```text
dupe-bot/
│
├── src/
│   ├── commands/
│   ├── events/
│   ├── utils/
│   └── index.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

> The exact structure may differ depending on your implementation.

---

## 🧪 Example Usage

```text
.warn @user Advertising
```

```text
.warnings @user
```

```text
.timeout @user 10m Flooding chat
```

```text
.clear 50
```

```text
.userinfo @user
```

```text
.roles
```

---

## 🧠 Command Overview

```text
Dupe Bot
├── Moderation
│   ├── ban
│   ├── kick
│   ├── timeout
│   ├── untimeout
│   ├── warn
│   ├── warnings
│   ├── clear
│   └── nuke
│
├── Users
│   ├── av
│   ├── avatar
│   ├── userinfo
│   └── info
│
└── Server
    ├── roles
    ├── channels
    └── categorys
```

---

## 🛠️ Development

Install dependencies:

```bash
npm install
```

Run the bot:

```bash
npm start
```

When adding new commands, keep moderation permission checks and error handling consistent with the existing command architecture.

---

## 🔒 Security

Keep the following files private:

```text
.env
```

Never expose:

```text
Discord bot tokens
API keys
Database credentials
Private configuration values
```

If a Discord bot token is accidentally exposed, **reset it immediately from the Discord Developer Portal**.

---

## 📌 Roadmap

Potential future additions:

* [ ] Slash command support
* [ ] Moderation logs
* [ ] Persistent warning database
* [ ] AutoMod
* [ ] Anti-spam
* [ ] Anti-link
* [ ] Anti-raid protection
* [ ] Custom server configuration
* [ ] Dashboard
* [ ] Docker support
* [ ] Localization
* [ ] Advanced audit logging

---

## 🤝 Contributing

Contributions, bug reports and feature requests are welcome.

```bash
git checkout -b feature/my-feature
git commit -m "feat: add my feature"
git push origin feature/my-feature
```

Then open a Pull Request.

---

## 📄 License

Add your preferred license to the repository.

For open-source projects, common options include:

```text
MIT
Apache-2.0
GPL-3.0
```

---

<div align="center">

### 🛡️ DUPE BOT

**Simple moderation. Powerful control.**

Built with `Node.js` + `discord.js`

<br>

<sub>If you find this project useful, consider leaving a ⭐ on the repository.</sub>

</div>
