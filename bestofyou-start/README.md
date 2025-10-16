# BestOfYou Secretariat Dashboard

A beautiful, hybrid-storage dashboard for quick access to commonly used websites.

## 🎨 Features

- **Hardcoded default links** in `links.json` (safe, version-controlled)
- **User modifications** stored in localStorage (add/edit/delete)
- **Visual badges** - CUSTOM/EDITED tags to identify user changes
- **Categories and filters** - Organize by Main, Finance, Productivity, etc.
- **Search functionality** - Press `/` or Ctrl/Cmd+K to focus search
- **Export user links** - Only exports custom/edited links for manual migration
- **Import links** - Merge with existing links
- **Password management** - Bitwarden integration notice displayed prominently

## 🚀 Quick Start

### Access the Dashboard

**Local URL:** http://localhost:8000

The server runs system-wide and is accessible by all Mac users on this computer.

### 👥 Multi-User Setup (Recommended)

**Install system-wide service** (requires admin password):

```bash
cd /Users/bestofyou/Sites/bestofyou-start
sudo bash install-system-wide.sh
```

This will:
- ✅ Make the dashboard accessible to ALL Mac users
- ✅ Auto-start the server on system boot
- ✅ Run as a system service (LaunchDaemon)
- ✅ Each user maintains their own custom links

**Management Commands:**

```bash
# Stop the server (modern macOS) - NOTE: use full path
sudo launchctl bootout system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Start the server (modern macOS)
sudo launchctl bootstrap system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Alternative (older macOS)
sudo launchctl unload /Library/LaunchDaemons/com.bestofyou.dashboard.plist
sudo launchctl load /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Check if running
launchctl list | grep bestofyou

# Uninstall system-wide service
sudo bash uninstall-system-wide.sh
```

### 👤 Single-User Setup (Alternative)

If you only need the dashboard for ONE Mac user:

```bash
# Copy plist to your LaunchAgents folder
cp com.bestofyou.dashboard.plist ~/Library/LaunchAgents/

# Load the service
launchctl load ~/Library/LaunchAgents/com.bestofyou.dashboard.plist
```

**Management Commands (single-user):**

```bash
# Stop
launchctl unload ~/Library/LaunchAgents/com.bestofyou.dashboard.plist

# Start
launchctl load ~/Library/LaunchAgents/com.bestofyou.dashboard.plist

# Check status
launchctl list | grep bestofyou
```

### 🔧 Manual Start (No Auto-Start)

If you prefer to start the server manually when needed:

```bash
cd /Users/bestofyou/Sites/bestofyou-start
python3 -m http.server 8000
```

Then open: http://localhost:8000

**Note:** Project is located at `~/Sites/bestofyou-start` (moved from Desktop to avoid macOS permission issues)

## 🛠 Server Management

### 👥 Multi-User Installation

The recommended setup runs as a **system-wide service** (LaunchDaemon), making the dashboard accessible to all Mac users.

**Configuration file:** `/Library/LaunchDaemons/com.bestofyou.dashboard.plist`

**Management Commands:**

```bash
# Stop the server (modern macOS) - NOTE: use full path!
sudo launchctl bootout system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Start the server (modern macOS)
sudo launchctl bootstrap system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Restart the server (after making changes)
sudo launchctl bootout system /Library/LaunchDaemons/com.bestofyou.dashboard.plist && \
sudo launchctl bootstrap system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# For older macOS versions, use unload/load instead:
# sudo launchctl unload /Library/LaunchDaemons/com.bestofyou.dashboard.plist
# sudo launchctl load /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Check if server is running
launchctl list | grep bestofyou

# View server logs
tail -f /Users/bestofyou/Sites/bestofyou-start/server.log
tail -f /Users/bestofyou/Sites/bestofyou-start/server.error.log
```

### 👤 Single-User Installation

If you installed for a single user (LaunchAgent), use these commands instead:

```bash
# Stop
launchctl unload ~/Library/LaunchAgents/com.bestofyou.dashboard.plist

# Start
launchctl load ~/Library/LaunchAgents/com.bestofyou.dashboard.plist

# Check status
launchctl list | grep bestofyou
```

## 📝 How to Use

1. **Open the dashboard** at http://localhost:8000
2. **Browse default links** - All team links are pre-configured in `links.json`
3. **Add custom links** - Click `+ Add link` button
4. **Edit links** - Click "Edit" on any card (marks it as EDITED)
5. **Remove links** - Click "Remove" to hide/delete
6. **Export custom links** - Downloads only your custom/edited links for migration
7. **Search** - Type in search box or press `/` for quick access

## 🔐 Password Management

Use **Bitwarden** for all account passwords:
- URL: https://bitwarden.com
- Account: **bestofyou.aesthetic@gmail.com**
- Password: (handled by admin personally)

## 📂 File Structure

```
bestofyou-start/
├── index.html                        # Main dashboard page
├── app.js                            # Application logic
├── styles.css                        # Gold/black/white theme
├── links.json                        # Default hardcoded links (EDIT THIS)
├── com.bestofyou.dashboard.plist     # LaunchDaemon config
├── install-system-wide.sh            # System-wide installer
├── uninstall-system-wide.sh          # Uninstaller
├── server-control.sh                 # Easy server management script
├── start-server.sh                   # Manual server start script
├── server.log                        # Server output logs
├── server.error.log                  # Server error logs
└── README.md                         # This file
```

## 🔄 Hybrid Storage System

### Default Links (Safe)
- Stored in `links.json`
- Version controlled with git
- Never lost, even if cache is cleared
- **Shared across ALL Mac users**
- **Edit `links.json` to add/modify default links**

### User Links (Flexible)
- Stored in browser localStorage
- Can be added/edited/deleted via UI
- Marked with CUSTOM or EDITED badges
- **Separate for each Mac user** (each has their own custom links)
- **Export regularly to back up custom links**

### 👥 Multi-User Behavior

**What's Shared:**
- ✅ Default links from `links.json` - visible to all users
- ✅ Server access at http://localhost:8000

**What's Separate:**
- 🔒 Custom/edited links - each Mac user has their own localStorage
- 🔒 Browser history and cookies - per user account
- 🔒 Export/import data - stored per user

**Example:** If User A adds a custom link, User B won't see it. But both see the default links from `links.json`.

### Migration Workflow

1. Click **Export JSON** - downloads only custom/edited links
2. Links will have CUSTOM or EDITED badges to identify them
3. Manually add important custom links to `links.json` if needed
4. Restart server to reload updated defaults

## 🎨 Color Scheme

- **Gold** (#D4AF37) - Primary accent, buttons, borders
- **Black/Gray** (#0a0a0a - #252525) - Backgrounds
- **Milky White** (#fdfaf5) - Page background
- **White** (#ffffff) - Cards

## ⌨️ Keyboard Shortcuts

- `/` - Focus search
- `Cmd/Ctrl + K` - Focus search

## 🔧 Quick Command Reference

### Easy Way: Helper Script

The simplest way to manage the server:

```bash
cd /Users/bestofyou/Sites/bestofyou-start

# Start the server
sudo ./server-control.sh start

# Stop the server
sudo ./server-control.sh stop

# Restart the server
sudo ./server-control.sh restart

# Check status (no sudo needed)
./server-control.sh status

# Force kill if stuck (no sudo needed)
./server-control.sh kill
```

### System-Wide Service (Manual Commands)

Direct launchctl commands:

```bash
# Stop server (use FULL path!)
sudo launchctl bootout system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Start server
sudo launchctl bootstrap system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Check status
launchctl list | grep bestofyou

# View logs
tail -f /Users/bestofyou/Sites/bestofyou-start/server.log
```

### Manual Process Control

When you need to force stop:

```bash
# Find what's using port 8000
lsof -i :8000

# Kill by PID (replace PID with actual number from lsof)
kill [PID]

# Kill all processes on port 8000 (one-liner)
lsof -ti :8000 | xargs kill

# Verify nothing is running on port 8000
lsof -i :8000
```

## 🔧 Troubleshooting

### Server not responding
```bash
# Check if server is running
launchctl list | grep bestofyou

# Restart system-wide server (modern macOS) - use full path!
sudo launchctl bootout system /Library/LaunchDaemons/com.bestofyou.dashboard.plist && \
sudo launchctl bootstrap system /Library/LaunchDaemons/com.bestofyou.dashboard.plist

# Restart single-user server (if using LaunchAgent)
launchctl bootout gui/$(id -u)/com.bestofyou.dashboard.plist && \
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.bestofyou.dashboard.plist
```

### Force stop server manually

If launchctl commands don't work, you can force stop the server process:

```bash
# Step 1: Find what's running on port 8000
lsof -i :8000

# Example output:
# COMMAND  PID      USER   FD   TYPE DEVICE SIZE/OFF NODE NAME
# Python  5758 bestofyou    5u  IPv6   ...          TCP *:irdmi (LISTEN)

# Step 2: Kill the process by PID (replace 5758 with your actual PID)
kill 5758

# Or kill all Python HTTP servers on port 8000 (be careful!)
lsof -ti :8000 | xargs kill

# Step 3: Verify it's stopped
lsof -i :8000
# (should return nothing if stopped successfully)
```

**When to use this method:**
- ✅ launchctl commands aren't working
- ✅ Server was started manually (not via launchd)
- ✅ Process is stuck and won't respond to normal commands
- ⚠️ The service will restart automatically if KeepAlive is enabled in the plist

### Links not loading
- Make sure you're accessing via http://localhost:8000 (not file://)
- Check `server.error.log` for errors
- Verify `links.json` is valid JSON
- Ensure server is running: `launchctl list | grep bestofyou`

### Lost custom links after clearing cache
- Custom links are in localStorage (can be cleared)
- Use **Export JSON** regularly to back up custom links
- Default links in `links.json` are always safe

### Multi-user issues

**Other Mac users can't access the dashboard:**
- Verify system-wide installation: `ls -la /Library/LaunchDaemons/com.bestofyou.dashboard.plist`
- If not installed system-wide, run: `sudo bash install-system-wide.sh`
- Check server is running: `launchctl list | grep bestofyou`

**Permission denied errors:**
- System-wide installation requires sudo
- File permissions should be: `chmod 755 /Users/bestofyou/Sites/bestofyou-start`

**Different users see different links:**
- This is **expected behavior** - custom links are per-user (localStorage)
- To share links across users, add them to `links.json` as default links
- Then restart server to reload: `sudo launchctl bootout system /Library/LaunchDaemons/com.bestofyou.dashboard.plist && sudo launchctl bootstrap system /Library/LaunchDaemons/com.bestofyou.dashboard.plist`

## 📦 Default Links Included

- BestOfYou Website
- Shore Calendar
- Fastbill Login
- Finom
- PayPal
- IONOS Webmail
- IONOS DNS
- TimeTree Calendar
- Instagram
- Facebook

---

**Need help?** Contact the admin who manages the Bitwarden password vault.
