#!/bin/bash

# BestOfYou Dashboard - System-Wide Uninstallation Script
# This script removes the system-wide service

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${RED}╔════════════════════════════════════════════════╗${NC}"
echo -e "${RED}║  BestOfYou Dashboard - System-Wide Uninstall  ║${NC}"
echo -e "${RED}╚════════════════════════════════════════════════╝${NC}"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo -e "${YELLOW}⚠️  This script needs sudo privileges${NC}"
    echo "Please enter your password when prompted..."
    echo ""
    
    # Re-run script with sudo
    exec sudo bash "$0" "$@"
fi

PLIST_FILE="com.bestofyou.dashboard.plist"
SYSTEM_PLIST="/Library/LaunchDaemons/$PLIST_FILE"

if [ ! -f "$SYSTEM_PLIST" ]; then
    echo -e "${YELLOW}⚠️  System-wide service not found${NC}"
    echo "Nothing to uninstall."
    exit 0
fi

echo -e "${BLUE}🛑 Stopping service...${NC}"
launchctl bootout system/"$PLIST_FILE" 2>/dev/null || launchctl unload "$SYSTEM_PLIST" 2>/dev/null || true
echo -e "  ${GREEN}✓${NC} Service stopped"

echo ""
echo -e "${BLUE}🗑️  Removing service file...${NC}"
rm -f "$SYSTEM_PLIST"
echo -e "  ${GREEN}✓${NC} Removed $SYSTEM_PLIST"

echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║          Uninstallation Complete! ✓           ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${BLUE}📝 Note:${NC}"
echo "   • Project files remain at /Users/bestofyou/Sites/bestofyou-start"
echo "   • User custom links (localStorage) are preserved"
echo "   • You can reinstall anytime with: sudo ./install-system-wide.sh"
echo ""

