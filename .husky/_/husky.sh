#!/bin/sh
if [ -z "$husky_skip_init" ]; then
  husky_skip_init=1
  export husky_skip_init
  sh -e "$0" "$@"
  exit_code="$?"
  if [ "$exit_code" != 0 ]; then
    echo "husky - hook exited with code $exit_code"
  fi
  exit $exit_code
fi
