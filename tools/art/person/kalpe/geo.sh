cd /tmp/work/k3; P=/tmp/work/bvenv/bin/python
if [ "$1" = all ]; then timeout 500 $P dress.py nolook >log_d.txt 2>&1 || { tail -4 log_d.txt; exit 1; }; fi
if [ "$1" != paint ]; then timeout 500 $P sheet.py >log_s.txt 2>&1 || { tail -4 log_s.txt; exit 1; }; fi
$P paint.py >log_p.txt 2>&1 || { tail -4 log_p.txt; exit 1; }
[ "$1" != paint ] && $P export.py
python3 webp.py; tail -n 1 log_s.txt; tail -n 1 log_p.txt
