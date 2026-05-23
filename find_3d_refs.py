# -*- coding: utf-8 -*-
with open('app.js', 'r', encoding='utf-8', errors='replace') as f:
    content = f.read()

import re
matches = [m.start() for m in re.finditer(r'santiago3D|setupSantiagoScene|init3DCharacterModels', content)]
for m in matches:
    start = max(0, m - 50)
    end = min(len(content), m + 100)
    print(f"Context: {repr(content[start:end])}\n")
