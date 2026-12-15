#!/usr/bin/env bash
# Build saxjax.dk and upload it to one.com over SFTP.
# Run it yourself from the repo root:  ./deploy-site.sh
#
# - Password comes from the macOS keychain (ssh.saxjax.dk / saxjax.dk).
#   First run: asks you to paste it from the Passwords app, then saves it.
# - Overwrites files only. NEVER deletes anything on the server (/learn is safe).
# - Host key must match ~/.ssh/known_hosts (no auto-accept).
set -euo pipefail

HOST=ssh.saxjax.dk
USER_NAME=saxjax.dk
REMOTE_DIR=/customers/5/e/9/saxjax.dk/httpd.www
LIVE_URL=https://saxjax.dk/saxjaxtuner

cd "$(dirname "$0")"

# 1. Build
if [[ ! -d node_modules ]]; then
  pnpm install --frozen-lockfile || [[ -x node_modules/.bin/ng ]]
fi
pnpm exec ng build --configuration production
[[ -f dist/browser/index.html ]] || { echo "Build output missing: dist/browser"; exit 1; }

# 2. Host key must already be trusted
if ! ssh-keygen -F "$HOST" >/dev/null; then
  echo "No trusted host key for $HOST in ~/.ssh/known_hosts. Verify it first; not auto-accepting."
  exit 1
fi

# 3. Password from keychain (or ask once and save)
pw="$(security find-internet-password -s "$HOST" -a "$USER_NAME" -w 2>/dev/null \
  || security find-generic-password -s "$HOST" -a "$USER_NAME" -w 2>/dev/null || true)"
if [[ -z "$pw" ]]; then
  echo "Paste the one.com SFTP password from the Passwords app (input hidden):"
  read -rs pw; echo
  [[ -n "$pw" ]] || { echo "No password given."; exit 1; }
  security add-internet-password -s "$HOST" -a "$USER_NAME" -r sftp -w "$pw" -U
  echo "Saved to keychain."
fi

# 4. Upload (overwrite only, no delete)
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
cat > "$tmp/askpass" <<'ASK'
#!/bin/sh
printf '%s\n' "$SAXJAX_SFTP_PW"
ASK
chmod 700 "$tmp/askpass"
printf 'cd %s\nput -r dist/browser/* .\nbye\n' "$REMOTE_DIR" > "$tmp/batch"

echo "Uploading dist/browser → $HOST:$REMOTE_DIR …"
SAXJAX_SFTP_PW="$pw" SSH_ASKPASS="$tmp/askpass" SSH_ASKPASS_REQUIRE=force DISPLAY=:0 \
  sftp -o StrictHostKeyChecking=yes -o PubkeyAuthentication=no \
       -o PreferredAuthentications=password,keyboard-interactive -o NumberOfPasswordPrompts=1 \
       -b "$tmp/batch" "$USER_NAME@$HOST" </dev/null \
  || { echo "Upload failed. Wrong password? Fix it in the Passwords app/keychain (entry: $HOST) and rerun."; exit 1; }
unset pw

# 5. Check live site
code="$(curl -s -o /dev/null -w '%{http_code}' "$LIVE_URL")"
echo "$LIVE_URL → HTTP $code"
[[ "$code" == 200 ]] && echo "Deploy done." || { echo "Site check failed."; exit 1; }
