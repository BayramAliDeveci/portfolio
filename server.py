"""
Bayram Ali Deveci — önizleme sunucusu
- preview/ klasörünü statik olarak sunar
- /api/leaderboard ile ortak (herkesin gördüğü) F1 sıralama tablosunu tutar

Çalıştırma:  py server.py   ->  http://127.0.0.1:8765
"""
import json
import re
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs

ROOT = Path(__file__).resolve().parent
STATIC_DIR = ROOT / "preview"
DATA_FILE = ROOT / "data" / "leaderboard.json"
HOST, PORT = "127.0.0.1", 8765

GAMES = {
    # game: (min_score, max_score, higher_is_better)
    "reaction": (80, 3000, False),  # milisaniye, düşük = iyi
    "clicks": (1, 120, True),       # 5 saniyedeki tık sayısı, yüksek = iyi
}
NAME_RE = re.compile(r"^[0-9A-Za-zÇĞİÖŞÜçğıöşü_.\- ]{2,16}$")
TOP_N = 10
LOCK = threading.Lock()


def load():
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except Exception:
        return {g: [] for g in GAMES}


def save(data):
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = DATA_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(DATA_FILE)


def top(data, game):
    _, _, higher = GAMES[game]
    rows = sorted(data.get(game, []), key=lambda r: r["score"], reverse=higher)
    return rows[:TOP_N]


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(STATIC_DIR), **kwargs)

    def _json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/api/leaderboard":
            game = parse_qs(url.query).get("game", [""])[0]
            if game not in GAMES:
                return self._json(400, {"error": "geçersiz oyun"})
            with LOCK:
                return self._json(200, top(load(), game))
        return super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != "/api/leaderboard":
            return self._json(404, {"error": "bulunamadı"})
        try:
            length = min(int(self.headers.get("Content-Length", 0)), 2048)
            payload = json.loads(self.rfile.read(length) or b"{}")
            game = payload.get("game")
            name = str(payload.get("name", "")).strip()
            score = payload.get("score")
            lo, hi, higher = GAMES[game]
            if not NAME_RE.match(name):
                raise ValueError("geçersiz kullanıcı adı")
            if not isinstance(score, (int, float)) or not (lo <= score <= hi):
                raise ValueError("geçersiz skor")
            score = int(round(score))
        except Exception as exc:  # noqa: BLE001
            return self._json(400, {"error": str(exc) or "geçersiz istek"})

        with LOCK:
            data = load()
            rows = data.setdefault(game, [])
            key = name.casefold()
            existing = next((r for r in rows if r["name"].casefold() == key), None)
            if existing is None:
                rows.append({"name": name, "score": score})
            else:
                better = score > existing["score"] if higher else score < existing["score"]
                if better:
                    existing["score"] = score
                    existing["name"] = name
            save(data)
            return self._json(200, top(data, game))

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    print(f"Sunucu: http://{HOST}:{PORT}")
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
