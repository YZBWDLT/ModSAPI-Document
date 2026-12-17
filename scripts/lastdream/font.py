"""Build the display font from a local Noto Serif SC variable font using fontTools."""
import json
import re
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

folder = Path(__file__).resolve().parents[2] / "static" / "last-dream"
read = lambda filename: (folder / filename).read_text(encoding="utf-8")
data = json.loads(read("catalog.js").split("=", 1)[1].rstrip(";\n\r"))
text = read('index.html') + read('app.js') + ' '.join(g[1] for g in data["groups"])
text += ''.join(e['title'] for e in data['entries'])
for group in data["taskGroups"]:
    text += group["title"]
    text += "".join(item["title"] for item in group["items"])
for chapter in data["chapters"]:
    text += chapter["label"] + chapter["name"]
    text += "".join(page["title"] for page in chapter["pages"])
for entry in data["entries"]:
    text += "".join(re.findall(r"<h[234]>(.+?)</h[234]>", entry["html"]))
font = TTFont(sys.argv[1])
if font["name"].getDebugName(1) != "Noto Serif SC":
    raise ValueError("Expected Noto Serif SC")
options = subset.Options()
options.name_IDs += [13, 14]
s = subset.Subsetter(options)
s.populate(text=text)
s.subset(font)
font.flavor = "woff"
font.save(folder / "title.woff")
print(len(set(text)), "source characters")
