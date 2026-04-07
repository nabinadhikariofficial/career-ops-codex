#!/bin/sh
set -eu

input_tex="${1:-main.tex}"
output_pdf="${2:-output/main.pdf}"

mkdir -p "$(dirname "$output_pdf")"

tmpdir="$(mktemp -d)"
trap 'rm -rf "$tmpdir"' EXIT INT TERM

case "$input_tex" in
  *.json)
    if [ ! -f "$input_tex" ]; then
      echo "Input JSON file not found: $input_tex" >&2
      exit 1
    fi
    if [ "$input_tex" = "resume-data/default.json" ]; then
      node sync-cv-to-resume-data.mjs cv.md "$input_tex" >/dev/null
    fi
    rendered_tex="$tmpdir/generated-resume.tex"
    node generate-resume-tex.mjs "$input_tex" "$rendered_tex" >/dev/null
    compile_input="$rendered_tex"
    base_name="generated-resume"
    ;;
  *)
    if [ ! -f "$input_tex" ]; then
      echo "Input TeX file not found: $input_tex" >&2
      exit 1
    fi
    compile_input="$input_tex"
    base_name="$(basename "$input_tex" .tex)"
    ;;
esac

tectonic -o "$tmpdir" "$compile_input"
compiled_pdf="$tmpdir/$base_name.pdf"

if [ ! -f "$compiled_pdf" ]; then
  echo "Compiled PDF not found: $compiled_pdf" >&2
  exit 1
fi

cp "$compiled_pdf" "$output_pdf"
echo "$output_pdf"
