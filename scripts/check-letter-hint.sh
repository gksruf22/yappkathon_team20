#!/usr/bin/env bash
# 사용: (Next 개발 서버 실행 중, GEMINI_API_KEY 없이) `bash scripts/check-letter-hint.sh`
# 키를 비운 채 폴백(200 + fallback:true)과 잘못된 id(400)를 확인한다.
URL=${URL:-http://localhost:3000/api/letter-hint}
post() { curl -s -o /tmp/lh.json -w '%{http_code}' -X POST "$URL" -H 'content-type: application/json' -d "$1"; }

code=$(post '{"giftPresetId":"no-self-blame"}')
[ "$code" = 200 ] && grep -q '"fallback":true' /tmp/lh.json && echo "ok  폴백 200" || { echo "FAIL 폴백: $code $(cat /tmp/lh.json)"; exit 1; }

code=$(post '{"giftPresetId":"custom"}')
[ "$code" = 400 ] && echo "ok  custom 400" || { echo "FAIL custom: $code"; exit 1; }

code=$(post '{"giftPresetId":"; drop table"}')
[ "$code" = 400 ] && echo "ok  잘못된 id 400" || { echo "FAIL 잘못된 id: $code"; exit 1; }
