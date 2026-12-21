#!/bin/bash
echo "Date: $(date)"
echo "Hostname: $(hostname)"
echo "Disk Usage:"
df -h /
echo "Listing /srv/technova:"
ls -l /srv/technova
