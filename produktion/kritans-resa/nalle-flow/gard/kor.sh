#!/bin/bash
R="$(cd "$(dirname "$0")/../../../.." && pwd)"; V=$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib
DYLD_LIBRARY_PATH="$(cd "$(dirname "$0")" && pwd)/ut":$R/target-rust/release/deps:$R/target-rust/release:$V exec "$(dirname "$0")/ut/kresa-gard" "$@"
