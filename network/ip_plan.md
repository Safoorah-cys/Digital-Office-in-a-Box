# TechNova - Module 2 - IP Plan - Ayesha Sajid

Base Network: 192.168.20.0/24
Total Devices: 85

## VLSM Table

| Group | Devices | Network | Mask | Gateway | First Host | Last Host | Broadcast |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Staff | 50 | 192.168.20.0 | 255.255.255.192 /26 | 192.168.20.1 | 192.168.20.2 | 192.168.20.62 | 192.168.20.63 |
| Developers | 25 | 192.168.20.64 | 255.255.255.224 /27 | 192.168.20.65 | 192.168.20.66 | 192.168.20.94 | 192.168.20.95 |
| Guests | 10 | 192.168.20.96 | 255.255.255.240 /28 | 192.168.20.97 | 192.168.20.98 | 192.168.20.110 | 192.168.20.111 |

## Developers Network - My Part

Topology: Star
Cable: Copper Straight-Through
Switch: 2960 - 1x

| Device | IP Address | Subnet Mask | Gateway |
| :--- | :--- | :--- | :--- |
| PC0 | 192.168.20.66 | 255.255.255.224 | 192.168.20.65 |
| PC1 | 192.168.20.67 | 255.255.255.224 | 192.168.20.65 |
| PC2 | 192.168.20.68 | 255.255.255.224 | 192.168.20.65 |
| Server | 192.168.20.69 | 255.255.255.224 | 192.168.20.65 |

Star Topology:
Advantage: If one PC fails, the rest of the network keeps working.
Disadvantage: If the switch fails, the whole network stops.
