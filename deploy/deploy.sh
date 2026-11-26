#!/usr/bin/env bash
# ------------------------------------------------------------------
# Deploy the portfolio with Docker and publish it through an
# existing, CLI-managed Cloudflare Tunnel (cloudflared + systemd).
#
# Usage (run from the repo root on the server):
#   ./deploy/deploy.sh                                # defaults below
#   ./deploy/deploy.sh portfolio.minhnguyendev.io.vn  # custom hostname
#   HOSTNAME_PUBLIC=me.migor.site PORT=8090 ./deploy/deploy.sh
#
# What it does:
#   1. git pull (if the folder is a git checkout)
#   2. docker compose up -d --build  (container on 127.0.0.1:PORT)
#   3. adds "hostname -> http://localhost:PORT" to the tunnel's
#      config.yml, just above the catch-all rule (backup kept)
#   4. cloudflared tunnel route dns <tunnel> <hostname>
#   5. validates the ingress rules and restarts cloudflared
# Safe to run again: steps that are already done are skipped.
# ------------------------------------------------------------------
set -euo pipefail

HOSTNAME_PUBLIC="${1:-${HOSTNAME_PUBLIC:-portfolio.minhnguyendev.io.vn}}"
PORT="${PORT:-8088}"
TUNNEL_NAME="${TUNNEL_NAME:-home}"
CF_SERVICE="${CF_SERVICE:-cloudflared}"
SKIP_PULL="${SKIP_PULL:-0}"

c_ok()   { printf '\033[32m✔ %s\033[0m\n' "$*"; }
c_info() { printf '\033[36m➜ %s\033[0m\n' "$*"; }
c_warn() { printf '\033[33m! %s\033[0m\n' "$*"; }
die()    { printf '\033[31m✘ %s\033[0m\n' "$*" >&2; exit 1; }

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

# ---------- 0. Pre-flight ----------
command -v docker >/dev/null      || die "docker is not installed"
docker compose version >/dev/null 2>&1 || die "docker compose plugin is missing (apt install docker-compose-plugin)"
command -v cloudflared >/dev/null || die "cloudflared is not installed"
command -v python3 >/dev/null     || die "python3 is required to edit the tunnel config"

SUDO=""
[ "$(id -u)" -ne 0 ] && SUDO="sudo"

# Find the tunnel config: CF_CONFIG overrides, otherwise the systemd copy, then the user copy
if [ -z "${CF_CONFIG:-}" ]; then
  for f in /etc/cloudflared/config.yml "$HOME/.cloudflared/config.yml"; do
    if [ -f "$f" ]; then CF_CONFIG="$f"; break; fi
  done
fi
[ -n "${CF_CONFIG:-}" ] && [ -f "$CF_CONFIG" ] || die "cloudflared config.yml not found (set CF_CONFIG=/path/to/config.yml)"

c_info "Hostname : $HOSTNAME_PUBLIC"
c_info "Port     : 127.0.0.1:$PORT"
c_info "Tunnel   : $TUNNEL_NAME"
c_info "Config   : $CF_CONFIG"

# ---------- 1. Update code ----------
if [ "$SKIP_PULL" != "1" ] && [ -d .git ]; then
  c_info "Pulling latest code"
  git pull --ff-only || c_warn "git pull failed, deploying the current checkout"
fi

# ---------- 2. Build & run container ----------
c_info "Building and starting the container"
VERSION="$(git rev-parse --short HEAD 2>/dev/null || date +%s)"
c_info "Version  : $VERSION"
VERSION="$VERSION" PORT="$PORT" docker compose up -d --build --remove-orphans

for i in $(seq 1 20); do
  if curl -fsS "http://127.0.0.1:$PORT/healthz" >/dev/null 2>&1; then c_ok "Container is healthy on 127.0.0.1:$PORT"; break; fi
  [ "$i" -eq 20 ] && die "Container did not answer on 127.0.0.1:$PORT/healthz"
  sleep 1
done

# ---------- 3. Add ingress rule ----------
BACKUP="$CF_CONFIG.bak.$(date +%Y%m%d%H%M%S)"
RESULT="$($SUDO python3 - "$CF_CONFIG" "$HOSTNAME_PUBLIC" "http://localhost:$PORT" "$BACKUP" <<'PY'
import re, shutil, sys
path, host, service, backup = sys.argv[1:5]
lines = open(path, encoding="utf-8").read().splitlines()

# Already present?  Update its service line if the port changed.
for i, line in enumerate(lines):
    if re.match(r"^\s*-\s*hostname:\s*['\"]?%s['\"]?\s*$" % re.escape(host), line):
        for j in range(i + 1, min(i + 4, len(lines))):
            m = re.match(r"^(\s*)service:\s*(\S+)", lines[j])
            if m:
                if m.group(2) == service:
                    print("unchanged"); sys.exit(0)
                shutil.copy2(path, backup)
                lines[j] = f"{m.group(1)}service: {service}"
                open(path, "w", encoding="utf-8").write("\n".join(lines) + "\n")
                print("updated"); sys.exit(0)
        sys.exit("hostname found but no service line under it")

# Insert just above the catch-all rule (a "- service:" item with no hostname)
catch = None
for i, line in enumerate(lines):
    if re.match(r"^\s*-\s*service:\s*\S+", line):
        catch = i
if catch is None:
    sys.exit("no catch-all rule (e.g. '- service: http_status:404') found under ingress:")
indent = re.match(r"^(\s*)-", lines[catch]).group(1)
shutil.copy2(path, backup)
lines[catch:catch] = [f"{indent}- hostname: {host}", f"{indent}  service: {service}"]
open(path, "w", encoding="utf-8").write("\n".join(lines) + "\n")
print("added")
PY
)" || die "Could not update $CF_CONFIG"

case "$RESULT" in
  added)     c_ok "Ingress rule added (backup: $BACKUP)";;
  updated)   c_ok "Ingress rule updated to port $PORT (backup: $BACKUP)";;
  unchanged) c_ok "Ingress rule already in place";;
esac

# ---------- 4. DNS route ----------
c_info "Routing DNS $HOSTNAME_PUBLIC → tunnel $TUNNEL_NAME"
out="$(cloudflared tunnel route dns "$TUNNEL_NAME" "$HOSTNAME_PUBLIC" 2>&1)" && rc=0 || rc=$?
echo "$out" | sed 's/^/    /'
# cloudflared creates the record in the zone of ~/.cloudflared/cert.pem.
# For a hostname on another zone it silently appends that zone
# (e.g. portfolio.minhnguyendev.io.vn.migor.site), so check what it really made.
made="$(echo "$out" | grep -oE '[A-Za-z0-9._-]+\.[A-Za-z]{2,}' | grep -F "$HOSTNAME_PUBLIC" | grep -v "cfargotunnel" | head -n1 || true)"
TUNNEL_ID="$(awk -F': *' '/^tunnel:/{print $2; exit}' "$CF_CONFIG" 2>/dev/null || true)"
if [ -n "$made" ] && [ "$made" != "$HOSTNAME_PUBLIC" ]; then
  c_warn "cloudflared created '$made' instead of '$HOSTNAME_PUBLIC':"
  c_warn "your cert.pem belongs to a different Cloudflare zone."
  echo "    Fix: in the Cloudflare dashboard, zone of $HOSTNAME_PUBLIC → DNS → Add record:"
  echo "         Type CNAME · Name ${HOSTNAME_PUBLIC%%.*} · Target ${TUNNEL_ID:-<TUNNEL_ID>}.cfargotunnel.com · Proxied ON"
  echo "    (and delete the wrong record '$made')"
elif [ "$rc" -eq 0 ]; then
  c_ok "DNS record ready"
elif echo "$out" | grep -qi "already exists"; then
  c_ok "DNS record already exists"
else
  c_warn "DNS route failed. If the record points elsewhere, delete it in the Cloudflare dashboard and run again."
fi

# ---------- 5. Validate & restart ----------
c_info "Validating ingress rules"
if ! $SUDO cloudflared tunnel --config "$CF_CONFIG" ingress validate; then
  [ -f "$BACKUP" ] && $SUDO cp "$BACKUP" "$CF_CONFIG" && c_warn "Invalid config, restored $BACKUP"
  die "Ingress validation failed"
fi

# Find how cloudflared runs: system unit, user unit, or a bare process.
# (No "cmd | grep -q": under pipefail that can fail with SIGPIPE.)
find_unit() {  # $1 = "" for system units, "--user" for user units
  local names
  names="$(systemctl $1 list-units --type=service --all --no-legend --plain 2>/dev/null | awk '{print $1}')" || true
  printf '%s\n' "$names" | grep -E "^${CF_SERVICE}(@[^.]*)?\.service$" | head -n1 || true
  printf '%s\n' "$names" | grep -i 'cloudflared' | head -n1 || true
}
UNIT="$(find_unit "" | head -n1)"; SCOPE=""
if [ -z "$UNIT" ]; then UNIT="$(find_unit --user | head -n1)"; [ -n "$UNIT" ] && SCOPE="--user"; fi

if [ -n "$UNIT" ]; then
  SYSCTL="systemctl $SCOPE"; [ -z "$SCOPE" ] && SYSCTL="$SUDO systemctl"
  c_ok "Found cloudflared unit: $UNIT ${SCOPE:+(user)}"
  # Restart when the rule changed, when FORCE_RESTART=1, or when the service
  # started before the config was last edited (it is still on the old rules).
  cfg_ts="$(stat -c %Y "$CF_CONFIG")"
  started="$(systemctl $SCOPE show -p ActiveEnterTimestamp --value "$UNIT" 2>/dev/null || true)"
  started_ts="$( [ -n "$started" ] && date -d "$started" +%s 2>/dev/null || echo 0)"
  if [ "$RESULT" != "unchanged" ] || [ "${FORCE_RESTART:-0}" = "1" ] || [ "$started_ts" -lt "$cfg_ts" ]; then
    $SYSCTL restart "$UNIT"; sleep 2; c_ok "Restarted $UNIT"
  else
    c_ok "$UNIT already runs the current config"
  fi
  systemctl $SCOPE is-active --quiet "$UNIT" || die "$UNIT is not running: journalctl ${SCOPE} -u $UNIT -n 50"
else
  c_warn "No systemd unit for cloudflared was found. Running cloudflared processes:"
  pgrep -af cloudflared || echo "  (none: the tunnel is not running at all)"
  c_warn "Restart that process so it loads the new rule, or install it as a service:"
  echo "    sudo cloudflared --config $CF_CONFIG service install && sudo systemctl enable --now cloudflared"
fi

$SUDO cloudflared tunnel --config "$CF_CONFIG" ingress rule "https://$HOSTNAME_PUBLIC" || true

echo
c_ok "Done → https://$HOSTNAME_PUBLIC  (DNS can take a minute to propagate)"
