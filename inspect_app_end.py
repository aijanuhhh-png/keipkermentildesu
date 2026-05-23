# -*- coding: utf-8 -*-
with open('app.js', 'r', encoding='utf-8', errors='replace') as f:
    lines = f.readlines()

print(f"Total lines: {len(lines)}")

# Let's inspect from line 1270 to the end
out_lines = []
for i in range(1270, len(lines)):
    line_str = f"{i+1}: {lines[i]}"
    out_lines.append(line_str)

with open('inspect_out_end.txt', 'w', encoding='utf-8') as out_f:
    out_f.writelines(out_lines)

print("End of app.js written to inspect_out_end.txt")
