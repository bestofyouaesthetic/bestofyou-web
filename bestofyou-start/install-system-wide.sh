#!/bin/bash

# BestOfYou Dashboard - System-Wide Installation Script
# This script installs the dashboard as a system-wide service accessible by all Mac users

set -e

BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  BestOfYou Dashboard - System-Wide Install    ║${NC}"
echo -e "${BLUE}╔════════════════════════════════════════════════╗${NC}"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo -e "${YELLOW}⚠️  This script needs sudo privileges to install system-wide${NC}"
    echo "Please enter your password when prompted..."
    echo ""
    
    # Re-run script with sudo
    exec sudo bash "$0" "$@"
fi

PROJECT_DIR="/Users/bestofyou/Sites/bestofyou-start"
PLIST_FILE="com.bestofyou.dashboard.plist"
SYSTEM_PLIST="/Library/LaunchDaemons/$PLIST_FILE"
USER_PLIST="$HOME/Library/LaunchAgents/$PLIST_FILE"

echo -e "${BLUE}📋 Step 1: Checking for existing installation...${NC}"

# Stop and unload user-specific LaunchAgent if it exists
if [ -f "$USER_PLIST" ]; then
    echo "  Found user-specific installation, removing..."
    sudo -u "$SUDO_USER" launchctl bootout gui/$(id -u "$SUDO_USER")/"$PLIST_FILE" 2>/dev/null || true
    sudo -u "$SUDO_USER" launchctl unload "$USER_PLIST" 2>/dev/null || true
    rm -f "$USER_PLIST"
    echo -e "  ${GREEN}✓${NC} Removed old user-specific service"
else
    echo "  No previous user installation found"
fi

# Stop existing system-wide service if running
if [ -f "$SYSTEM_PLIST" ]; then
    echo "  Stopping existing system service..."
    launchctl bootout system/"$PLIST_FILE" 2>/dev/null || true
    launchctl unload "$SYSTEM_PLIST" 2>/dev/null || true
    echo -e "  ${GREEN}✓${NC} Stopped existing service"
fi

echo ""
echo -e "${BLUE}📂 Step 2: Setting file permissions...${NC}"

# Ensure project directory is readable by all users
chmod 755 "$PROJECT_DIR"
chmod 644 "$PROJECT_DIR"/*.{html,css,js,json} 2>/dev/null || true
chmod 644 "$PROJECT_DIR"/*.md 2>/dev/null || true
echo -e "  ${GREEN}✓${NC} Set project files to be readable by all users"

# Ensure log files are writable
touch "$PROJECT_DIR/server.log" "$PROJECT_DIR/server.error.log"
chmod 644 "$PROJECT_DIR/server.log" "$PROJECT_DIR/server.error.log"
chown bestofyou:staff "$PROJECT_DIR/server.log" "$PROJECT_DIR/server.error.log"
echo -e "  ${GREEN}✓${NC} Set up log files"

echo ""
echo -e "${BLUE}📦 Step 3: Installing system service...${NC}"

# Copy plist to LaunchDaemons
cp "$PROJECT_DIR/$PLIST_FILE" "$SYSTEM_PLIST"
chmod 644 "$SYSTEM_PLIST"
chown root:wheel "$SYSTEM_PLIST"
echo -e "  ${GREEN}✓${NC} Installed $SYSTEM_PLIST"

echo ""
echo -e "${BLUE}🚀 Step 4: Starting service...${NC}"

# Load the service using bootstrap (modern macOS)
launchctl bootstrap system "$SYSTEM_PLIST" 2>/dev/null || launchctl load "$SYSTEM_PLIST"
sleep 2

# Check if service is running
if launchctl list | grep -q "com.bestofyou.dashboard"; then
    echo -e "  ${GREEN}✓${NC} Service started successfully!"
else
    echo -e "  ${RED}✗${NC} Service failed to start. Check logs:"
    echo "    tail -f $PROJECT_DIR/server.error.log"
    exit 1
fi

echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║            Installation Complete! ✓            ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${BLUE}📱 Access the dashboard:${NC}"
echo "   http://localhost:8000"
echo ""
echo -e "${BLUE}👥 Multi-User Support:${NC}"
echo "   • All Mac users can now access the dashboard"
echo "   • Server auto-starts on system boot"
echo "   • Each user has their own custom links (localStorage)"
echo ""
echo -e "${BLUE}🛠️  Management commands:${NC}"
echo "   sudo launchctl bootout system $SYSTEM_PLIST   # Stop (use full path!)"
echo "   sudo launchctl bootstrap system $SYSTEM_PLIST # Start"
echo "   launchctl list | grep bestofyou                # Check status"
echo ""
echo -e "${BLUE}📝 View logs:${NC}"
echo "   tail -f $PROJECT_DIR/server.log"
echo "   tail -f $PROJECT_DIR/server.error.log"
echo ""
echo -e "${YELLOW}💡 Tip: Default links are shared, but custom links are per-user${NC}"
echo ""

