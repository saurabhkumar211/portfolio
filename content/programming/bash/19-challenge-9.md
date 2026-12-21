---
tags:
  - Bash/Challenge-9
Description: "A Bash menu that groups system utilities, file checksums and user information in a case statement."
Time: 2026-11-06
---

# Challenge 9 · Command-line utility menu

```bash
#!/usr/bin/env bash
while true; do
  echo "==========================================="
  echo "    Simple Recon & Utility Toolkit         "
  echo "==========================================="
  echo "1) Ping a Targer Host"
  echo "2) Check File Hash (SHA-256)"
  echo "3) Show Current User & Host"
  echo "4) Exit"

  read -r -p "Select Option(1-4): " choice
  echo ""

  case "$choice" in 
    1)
      read -r -p "Enter IP or Domain to ping (eg:google.com): " target 
      echo "Pinging $target...."
      ping -c 3 "$target"
      ;;
    2)
      read -r -p "Enter filename or file path to check file Hash: " filename
      if [ -f "$filename" ]; then
      sha256sum "$filename"
      else
      echo "Error: File '$filename' dose not exist"
      fi
      ;;
    3)
      echo "Current User: $(whoami)"
      echo "System Hostname: $(hostname)"
      ;;
    4)
    echo "Exiting Toolkit. 🤡🤡🤡"
    break 
      ;;
    *)
    echo "Invalid Input 😭😭😭"
      ;;
  esac
echo ""
done
```
