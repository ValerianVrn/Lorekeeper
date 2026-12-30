#!/usr/bin/env bash
# Installs the test browsers named after the command, or all of them, on the GitHub machine. A download there sometimes hangs, or takes up to
# eight minutes instead of one: each part gets four minutes, and is tried three times.
# Packages already downloaded are kept, so the next attempt goes on from there.
set -u
limit="${LIMIT:-240}"
[ "$#" -gt 0 ] || set -- chromium webkit
browsers=("$@")

try() {
  local name="$1"
  shift
  for attempt in 1 2 3; do
    echo "$name, attempt $attempt"
    # -k: a process that ignores the first signal is stopped ten seconds later
    if "$@"; then return 0; fi
    echo "::warning::$name failed or took more than $limit seconds (attempt $attempt)"
    # An installation cut in the middle has to be finished before the next one
    [ "$attempt" -lt 3 ] && [ "$name" = 'System packages' ] && sudo dpkg --configure -a
  done
  echo "::error::$name could not be installed"
  return 1
}

# As root, so that the time limit can also stop apt
try 'System packages' \
  sudo env "PATH=$PATH" timeout -k 10 "$limit" npx playwright install-deps "${browsers[@]}" || exit 1
try 'Browsers' \
  timeout -k 10 "$limit" npx playwright install "${browsers[@]}" || exit 1
