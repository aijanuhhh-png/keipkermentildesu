# -*- coding: utf-8 -*-
import re

with open('app.js', 'r', encoding='utf-8', errors='replace') as f:
    content = f.read()

# find headers (comments like // 1., // 2.)
headers = re.findall(r'//\s*(=+|\d+\..*?)\n', content)
print("Headers/Comments found:")
for h in headers:
    safe_h = h.strip().encode('ascii', 'backslashreplace').decode('ascii')
    print(safe_h)
