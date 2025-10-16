#!/bin/bash

# BestOfYou Dashboard - Server Control Script
# Simple wrapper for common server management tasks

BLUE='\033[0;34m'
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PLIST_PATH="/Library/LaunchDaemons/com.bestofyou.dashboard.plist"

show_usage() {
    echo -e "${BLUE}BestOfYou Dashboard - Server Control${NC}"
    echo ""
    echo "Usage: $0 {start|stop|restart|status|kill}"
    echo ""
    echo "Commands:"
    echo "  start    - Start the system-wide server"
    echo "  stop     - Stop the system-wide server"
    echo "  restart  - Restart the server"
    echo "  status   - Check if server is running"
    echo "  kill     - Force kill any process on port 8000"
    echo ""
}

check_sudo() {
    if [ "$EUID" -ne 0 ]; then 
        echo -e "${YELLOW}This command requires sudo privileges${NC}"
        exec sudo bash "$0" "$@"
    fi
}

start_server() {
    check_sudo "$@"
    echo -e "${BLUE}Starting server...${NC}"
    launchctl bootstrap system "$PLIST_PATH" 2>/dev/null || launchctl load "$PLIST_PATH"
    sleep 1
    check_status
}

stop_server() {
    check_sudo "$@"
    echo -e "${BLUE}Stopping server...${NC}"
    launchctl bootout system "$PLIST_PATH" 2>/dev/null || launchctl unload "$PLIST_PATH" 2>/dev/null || true
    sleep 1
    check_status
}

restart_server() {
    stop_server
    sleep 1
    start_server
}

check_status() {
    echo ""
    echo -e "${BLUE}Checking status...${NC}"
    
    # Check launchd
    if launchctl list | grep -q "com.bestofyou.dashboard"; then
        echo -e "  ${GREEN}✓${NC} LaunchDaemon is loaded"
    else
        echo -e "  ${RED}✗${NC} LaunchDaemon is not loaded"
    fi
    
    # Check port 8000
    if lsof -i :8000 >/dev/null 2>&1; then
        echo -e "  ${GREEN}✓${NC} Server is running on port 8000"
        echo ""
        echo "Process details:"
        lsof -i :8000 | head -2
        echo ""
        echo -e "${GREEN}Dashboard accessible at: http://localhost:8000${NC}"
    else
        echo -e "  ${RED}✗${NC} Nothing is running on port 8000"
    fi
}

force_kill() {
    echo -e "${YELLOW}Force killing any process on port 8000...${NC}"
    
    PID=$(lsof -ti :8000)
    if [ -z "$PID" ]; then
        echo -e "${GREEN}No process found on port 8000${NC}"
    else
        kill $PID 2>/dev/null || kill -9 $PID 2>/dev/null
        echo -e "${GREEN}✓${NC} Killed process(es): $PID"
        sleep 1
        
        # Check if it's still running
        if lsof -i :8000 >/dev/null 2>&1; then
            echo -e "${RED}⚠️  Process restarted automatically (KeepAlive enabled)${NC}"
            echo "To permanently stop, run: $0 stop"
        else
            echo -e "${GREEN}✓${NC} Port 8000 is now free"
        fi
    fi
}

case "$1" in
    start)
        start_server "$@"
        ;;
    stop)
        stop_server "$@"
        ;;
    restart)
        restart_server "$@"
        ;;
    status)
        check_status
        ;;
    kill)
        force_kill
        ;;
    *)
        show_usage
        exit 1
        ;;
esac

