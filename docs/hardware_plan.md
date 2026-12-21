# Module 1: Hardware Plan

## 1. Lab PC Specifications

| Component | Detail |
|---|---|
| System | Lenovo ThinkPad X380 Yoga |
| CPU | Intel Core i5-8250U, 4 cores, 8 threads, 1.60 GHz base, 1.80 GHz boost |
| RAM | 8.00 GB |
| Storage | 256 GB SSD, partitioned as C: 120 GB and D: 116 GB |
| Motherboard | Lenovo 20LJA01UUK |
| Operating System | Microsoft Windows 11 Pro |

## 2. Staff Workstation, Budget PKR 120,000

| Component | Model | Price (PKR) | Why this choice |
|---|---|---|---|
| CPU | Intel Core i3-12100 | 32,000 | Fast enough for office work, browsing and documents |
| Motherboard | ASUS Prime H610M | 28,000 | Supports the CPU and has room for future RAM upgrade |
| RAM | 16 GB DDR4 3200 MHz | 12,000 | Smooth multitasking with many browser tabs and Office apps |
| Storage | 512 GB NVMe SSD | 11,000 | Fast boot and file loading, enough space for staff work |
| Case and PSU | ATX case with 450W PSU | 12,000 | Reliable power supply with room for an extra drive later |
| **Total** | | **95,000** | **Within the PKR 120,000 budget** |

## 3. Small Server, Budget PKR 300,000

| Component | Model | Price (PKR) | Why this choice |
|---|---|---|---|
| CPU | AMD Ryzen 7 5700X, 8 cores | 52,000 | Handles file sharing, website hosting and multiple users |
| Motherboard | MSI B550M Mortar | 35,000 | Stable board with two M.2 slots for RAID |
| RAM | 32 GB DDR4 3200 MHz | 24,000 | Enough memory for server services and virtual machines |
| Storage | 2 x 1 TB NVMe SSD in RAID 1 | 36,000 | Mirrored drives, data stays safe if one drive fails |
| Case and PSU | Tower case with 650W 80+ Bronze PSU | 25,000 | Good airflow and stable power for 24/7 running |
| **Total** | | **172,000** | **Within the PKR 300,000 budget** |

## 4. OS Plan for Developers

Developers will use Windows 11 Pro as the main operating system because the company tools and Office software run best on it. Ubuntu Linux will run inside a virtual machine for testing the website and server work, so both systems are available on one machine. The main risk is that the virtual machine will be slower than a real Linux installation and will share the RAM, so developer machines should have at least 16 GB RAM. Dual boot was not chosen because restarting to switch systems wastes time and a wrong partition setup can damage the Windows installation.
