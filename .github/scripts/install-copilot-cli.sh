#!/usr/bin/env bash
# Install the GitHub Copilot CLI for a curation run, and try again when the install comes up broken.
#
# `npm install -g @github/copilot` fetches a small main package plus a platform package for the runner as an
# optional dependency. During a CLI release the two are published a few minutes apart, and an install that lands
# in the gap gets the main package alone: run 181 (27 Nov 2026) did, `copilot --version` printed "no platform
# package found", the step failed and the whole run was lost. So every install is proved with `copilot --version`,
# and a broken or failed one is removed and tried again after a pause, three times in all. The workflow runs this
# with continue-on-error: when every attempt fails, the writer or verifier step reports the missing CLI in plain
# English and the run still lints, builds, commits and chains.
#
# COPILOT_INSTALL_ATTEMPTS (default 3) and COPILOT_INSTALL_WAIT (seconds before the second attempt, doubled for
# the third; default 45) are the only settings.
set -u
attempts=${COPILOT_INSTALL_ATTEMPTS:-3}
wait=${COPILOT_INSTALL_WAIT:-45}

works() { command -v copilot >/dev/null 2>&1 && copilot --version; }

if works; then
  echo "Copilot CLI already installed."
  exit 0
fi

for i in $(seq 1 "$attempts"); do
  if [ "$i" -gt 1 ]; then
    echo "Install attempt $((i - 1)) of $attempts failed; removing what it left and trying again in ${wait}s."
    sleep "$wait"
    wait=$((wait * 2))
    npm uninstall -g @github/copilot >/dev/null 2>&1 || true
  fi
  if npm install -g @github/copilot && works; then
    [ "$i" -gt 1 ] && echo "Copilot CLI installed on attempt $i of $attempts."
    exit 0
  fi
done

echo "::error title=Copilot CLI::npm could not install a working @github/copilot in $attempts attempts (a release in progress, or the npm registry unavailable). The step that needs it will say what it could not do; the rest of the run carries on."
if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
  echo "Copilot CLI: no working install after $attempts attempts; the writer or verifier could not run this time." >> "$GITHUB_STEP_SUMMARY"
fi
exit 1
