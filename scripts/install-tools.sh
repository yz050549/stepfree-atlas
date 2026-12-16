#!/usr/bin/env bash
set -euo pipefail
ROOT="$HOME/workspace/tools/aws-cli"
mkdir -p "$ROOT"
if [ ! -x "$ROOT/v2/current/bin/aws" ]; then
  cd /tmp && curl -fsSL "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o awscliv2.zip && unzip -oq awscliv2.zip && ./aws/install -i "$ROOT" -b "$ROOT/bin" --update
fi
export PATH="$ROOT/bin:$PATH"
aws --version
aws amplifygen3 app list 2>&1 | head -5 || true  # recognized subcommand; help needs groff locally
# Amplify skill from official Agent Toolkit (proof of install for hackathon)
SKILL_DIR="$HOME/workspace/competitions/aws-amplify/.agent-skills"
mkdir -p "$SKILL_DIR"
if [ ! -d "$SKILL_DIR/agent-toolkit-for-aws/.git" ]; then
  git clone --depth 1 https://github.com/aws/agent-toolkit-for-aws "$SKILL_DIR/agent-toolkit-for-aws" || echo "WARN skill clone failed (network), retry later"
fi
ls "$SKILL_DIR/agent-toolkit-for-aws/skills" 2>/dev/null | head -20 || true
node -v; npm -v; git --version
