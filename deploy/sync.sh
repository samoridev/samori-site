#!/bin/sh
# Keeps /site equal to the "live" branch of the site repository (built by GitHub Actions).
# Runs in the sync container. The deploy key is read-only: it can read the repository, never write.
set -u
export GIT_DIR=/repo/.git GIT_WORK_TREE=/site
export GIT_SSH_COMMAND="ssh -i /deploy_key -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile=/repo/known_hosts"
mkdir -p /repo /site
if [ ! -d "$GIT_DIR" ]; then
  git init -q && git remote add origin "$REPO"
fi
last=""
while true; do
  if git fetch -q --depth 1 origin "$BRANCH" 2>/tmp/fetch.err; then
    head=$(git rev-parse FETCH_HEAD)
    if [ "$head" != "$last" ]; then
      git reset -q --hard FETCH_HEAD && git clean -q -f -d -x && last="$head" \
        && echo "$(date -u '+%F %T') site updated to $(echo "$head" | cut -c1-7)"
    fi
  else
    echo "$(date -u '+%F %T') fetch failed: $(tr '\n' ' ' </tmp/fetch.err | cut -c1-300)"
  fi
  sleep "${EVERY:-60}"
done
