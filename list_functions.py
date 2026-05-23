# -*- coding: utf-8 -*-
import re

with open('app.js', 'r', encoding='utf-8', errors='replace') as f:
    content = f.read()

# find functions
func_decls = re.findall(r'(function\s+\w+\s*\(.*?\)|const\s+\w+\s*=\s*\(.*?\)\s*=>|const\s+\w+\s*=\s*function)', content)
print("Function declarations:")
for decl in func_decls:
    print(decl)

# find headers (comments like // 1., // 2.)
headers = re.findall(r'//\s*(=+|\d+\..*?)\n', content)
print("\nHeaders/Comments found:")
for h in headers:
    print(h.strip())
