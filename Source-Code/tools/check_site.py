"""Check generated HTML, static resources, anchors, search entries and source data.
Run python3 Source-Code/tools/check_site.py from a complete checkout."""
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

SRC = Path(__file__).resolve().parents[1]
ROOT = SRC.parent
class Document(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.counts = Counter()
        doc = page.read_text()
        assert "@@/" not in doc and "<merror" not in doc
        self.feed(doc)
        self.close()
        assert self.counts["h1"] == self.counts["main"] == self.counts["aside"] == 1, page
        assert "main" in self.ids
    def handle_starttag(self, tag, attrs):
        self.counts[tag] += 1
        for name, value in attrs:
            if name=="id":
                assert value not in self.ids, ("duplicate id",value)
                self.ids.add(value)
            if name in ("href", "src", "action"):
                self.urls.append(value)

paths = [ROOT/"index.html",ROOT/"Ambipolar/index.html",*sorted(SRC.glob("*.html"))]
docs = {path:Document(path) for path in paths}
def check(origin, url):
    parts=urlsplit(url)
    if parts.scheme:
        assert parts.scheme=="https"
        return
    path=(origin.parent/unquote(parts.path)).resolve() if parts.path else origin
    if path.is_dir():
        path=path/"index.html"
    assert path.is_relative_to(ROOT) and path.is_file(), (origin,url)
    assert not parts.fragment or parts.fragment in docs[path].ids, (origin,url)
for page,doc in docs.items():
    for url in doc.urls:
        check(page,url)
for path in re.findall(r'url\("([^"]+)"\)',(SRC/"styles.css").read_text()):
    check(SRC/"styles.css",path)
index=json.loads((SRC/"search-index.js").read_text().split(" = ",1)[1].strip().rstrip(";"))
for entry in index:
    check(SRC/"search.html",entry["url"])
for dataset,key in [("inputs","parameters"),("outputs","outputs")]:
    rows=json.loads((SRC/f"data/{dataset}.json").read_text())
    count=sum(i.startswith("field-") for i in docs[SRC/f"{key}.html"].ids)
    assert len(rows)==count
    for row in rows:
        path=SRC/"SFINCS-lyh/fortran/version3"/row["source"]
        assert path.is_file() and 0<row["line"]<=len(path.read_text().splitlines())
    print(key,count)
print("Pages",len(docs),"links",sum(len(d.urls) for d in docs.values()),"search entries",len(index))

