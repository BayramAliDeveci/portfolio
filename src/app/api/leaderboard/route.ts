import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";

type GameKey = "reaction" | "clicks";

interface LeaderboardEntry {
  name: string;
  score: number;
}

type LeaderboardData = Record<GameKey, LeaderboardEntry[]>;

const DATA_FILE = process.env.VERCEL
  ? path.join(os.tmpdir(), "leaderboard.json")
  : path.join(process.cwd(), "data", "leaderboard.json");
const NAME_RE = /^[0-9A-Za-zÇĞİÖŞÜçğıöşü_.\- ]{2,16}$/;
const TOP_N = 10;

const GAMES: Record<GameKey, { min: number; max: number; higher: boolean }> = {
  reaction: { min: 80, max: 3000, higher: false },
  clicks: { min: 1, max: 120, higher: true },
};

async function loadData(): Promise<LeaderboardData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LeaderboardData>;
    return {
      reaction: Array.isArray(parsed.reaction) ? parsed.reaction : [],
      clicks: Array.isArray(parsed.clicks) ? parsed.clicks : [],
    };
  } catch {
    return { reaction: [], clicks: [] };
  }
}

async function saveData(data: LeaderboardData): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

function getTop(data: LeaderboardData, game: GameKey): LeaderboardEntry[] {
  const { higher } = GAMES[game];
  return [...data[game]]
    .sort((a, b) => (higher ? b.score - a.score : a.score - b.score))
    .slice(0, TOP_N);
}

export async function GET(request: NextRequest) {
  const game = request.nextUrl.searchParams.get("game") as GameKey | null;
  if (!game || !(game in GAMES)) {
    return NextResponse.json({ error: "geçersiz oyun" }, { status: 400 });
  }
  const data = await loadData();
  return NextResponse.json(getTop(data, game), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      game?: GameKey;
      name?: string;
      score?: number;
    };
    const game = body.game;
    const name = String(body.name ?? "").trim();
    const score = body.score;

    if (!game || !(game in GAMES)) {
      return NextResponse.json({ error: "geçersiz oyun" }, { status: 400 });
    }
    const rules = GAMES[game];
    if (!NAME_RE.test(name)) {
      return NextResponse.json({ error: "geçersiz kullanıcı adı" }, { status: 400 });
    }
    if (typeof score !== "number" || score < rules.min || score > rules.max) {
      return NextResponse.json({ error: "geçersiz skor" }, { status: 400 });
    }

    const rounded = Math.round(score);
    const data = await loadData();
    const rows = data[game];
    const key = name.toLocaleLowerCase("tr");
    const existing = rows.find((r) => r.name.toLocaleLowerCase("tr") === key);

    if (!existing) {
      rows.push({ name, score: rounded });
    } else {
      const better = rules.higher ? rounded > existing.score : rounded < existing.score;
      if (better) {
        existing.score = rounded;
        existing.name = name;
      }
    }

    await saveData(data);
    return NextResponse.json(getTop(data, game), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "geçersiz istek" }, { status: 400 });
  }
}
