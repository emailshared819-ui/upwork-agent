#!/usr/bin/env bash
# Prépare les fichiers de travail et signale les outils manquants.
set -e
cd "$(dirname "$0")"

command -v python3 >/dev/null || { echo "Installe Python 3, puis relance ce script."; exit 1; }
python3 code/workspace.py

[ -f .env ] || { cp .env.example .env; echo "Fichier .env créé à partir du modèle."; }

env_has() {
  python3 - "$1" <<'PY'
import os
import pathlib
import sys
sys.path.insert(0, 'code')
from env_file import load_dotenv

env = dict(os.environ)
load_dotenv(pathlib.Path('.env'), env)
load_dotenv(pathlib.Path.home() / '.config' / 'credentials.env', env)
raise SystemExit(0 if str(env.get(sys.argv[1]) or '').strip() else 1)
PY
}

missing=0
note() { echo "  · $1"; missing=$((missing + 1)); }

echo
echo "Outils à vérifier"

command -v node >/dev/null || note "Node.js est nécessaire au tableau de bord. https://nodejs.org"

if ! python3 -c "import PIL" >/dev/null 2>&1; then
  note "Pour les images de /proposal, installe Pillow avec 'python3 -m pip install -r requirements.txt'. Si ton système gère Python, crée d’abord un environnement virtuel avec 'python3 -m venv .venv', puis active-le avec 'source .venv/bin/activate'."
fi

if ! command -v google-chrome >/dev/null && ! command -v chromium >/dev/null \
   && [ ! -d "/Applications/Google Chrome.app" ] && ! env_has CHROME_BIN; then
  note "Google Chrome sert à générer les PDF. Installe-le depuis google.com/chrome ou renseigne le chemin dans CHROME_BIN."
fi

if [ ! -d website/node_modules ] && command -v npm >/dev/null; then
  note "Le tableau de bord installera ses dépendances au premier démarrage. Pour l’anticiper, lance 'npm --prefix website ci'."
fi

[ ! -f .claude/commands/sales-call-proposal.md ] || env_has KIE_AI_API_KEY || note "Pour générer des illustrations depuis le terminal, renseigne KIE_AI_API_KEY dans .env. Tu peux aussi utiliser un autre outil et placer l'image dans jobs/<id>/proposal-sketch.png."

[ "$missing" -eq 0 ] && echo "  Tout est prêt. Le script vérifie la présence des clés."

echo
echo "Tes fichiers de contexte, de suivi et de mission sont prêts."
echo "Démarre Claude Code avec 'claude', connecte Upwork depuis /mcp puis lance /about-me."
