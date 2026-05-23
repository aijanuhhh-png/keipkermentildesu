# -*- coding: utf-8 -*-
import sys

with open('app.js', 'r', encoding='utf-8', errors='replace') as f:
    lines = f.readlines()

print(f"Total lines: {len(lines)}")

# Let's inspect around line 1100 to 1250
out_lines = []
for i in range(1080, min(1280, len(lines))):
    line_str = f"{i+1}: {lines[i]}"
    out_lines.append(line_str)

with open('inspect_out.txt', 'w', encoding='utf-8') as out_f:
    out_f.writelines(out_lines)

print("Inspection output written to inspect_out.txt")
