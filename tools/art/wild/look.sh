#!/bin/bash
# look.sh x z half out k spp
cd /home/claude/parcs-moba/tools/art/wild; OUT=$4 K=$5 timeout 170 /tmp/work/bvenv/bin/python scene.py $1 $2 $3 $6 > /tmp/work/w/$4.log 2>&1; grep -v CUEW /tmp/work/w/$4.log | tail -4
