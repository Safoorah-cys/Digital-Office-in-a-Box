# Module 6 - Secure the Office - Evidence
**Student:** Laiba Maryam
**Date:** 21 Dec 2026

## 1. opsuser Created
Command:
net user opsuser * /add
Result: The command completed successfully.

Verification:
net localgroup Administrators
Result: Members = Administrator, INFINIX only. opsuser is NOT admin.

## 2. Password Policy
Before: Minimum password length: 0, Maximum password age: 42
Command:
net accounts /minpwlen:8 /maxpwage:90
After: Minimum password length: 8, Maximum password age: 90

## 3. Firewall - Block Suspicious IP
Blocked IP from Module 5: 203.0.113.45
Commands:
netsh advfirewall firewall add rule name="Block 203.0.113.45" dir=in action=block remoteip=203.0.113.45
netsh advfirewall firewall add rule name="Block Telnet 23" dir=in action=block protocol=TCP localport=23

Verification:
netsh advfirewall firewall show rule name="Block 203.0.113.45"
Result: Enabled: Yes, Action: Block, RemoteIP: 203.0.113.45/32

## 4. Shared Folder
Folder: C:\Users\INFINIX\Desktop\TechNova_Share
Command:
New-SmbShare -Name "TechNova_Share" -Path "C:\Users\INFINIX\Desktop\TechNova_Share" -ReadAccess opsuser -FullAccess Administrators

Verification:
net share
Result: TechNova_Share is listed.

## 5. Virus Scan
Command:
Start-MpScan -ScanType QuickScan
Verification:
Get-MpComputerStatus
Result: AntivirusEnabled: True, QuickScanAge: 0, QuickScanEndTime: 21 Dec 2026
