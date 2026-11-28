#!/usr/bin/env zsh
# Ber om ElevenLabs-nyckeln utan att visa den, testar den och sparar den i ~/.zshrc
# som ELEVENLABS_API_KEY. Nyckeln skapas på https://elevenlabs.io/app/settings/api-keys
read -s "k?Klistra in ElevenLabs-nyckeln och tryck Enter: "
echo
k="${k//[[:space:]]/}"
if [[ -z "$k" ]]; then
  echo "Inget inklistrat, ~/.zshrc orörd."
  exit 1
fi
svar=$(curl -s -m 15 -w '\n%{http_code}' -H "xi-api-key: $k" "https://api.elevenlabs.io/v1/user/subscription")
code="${svar##*$'\n'}"
if [[ "$code" != "200" ]] && grep -q "invalid_api_key" <<< "$svar"; then
  echo "ElevenLabs känner inte igen nyckeln (HTTP $code, ${#k} tecken). ~/.zshrc orörd."
  unset k svar
  exit 1
elif [[ "$code" != "200" ]]; then
  echo "Nyckeln finns men får inte läsa kontot (HTTP $code). Sparar ändå;"
  echo "ge den rättigheterna Text to Speech, Voices och User (read) om något stoppar."
else
  echo "Nyckeln fungerar (${#k} tecken)."
  python3 -c 'import json,sys; d=json.loads(sys.argv[1]); print(f"Plan: {d.get(\"tier\")}, tecken kvar: {d.get(\"character_limit\",0)-d.get(\"character_count\",0)} av {d.get(\"character_limit\")}")' "${svar%$'\n'*}" 2>/dev/null
fi
if grep -q "^export ELEVENLABS_API_KEY=" ~/.zshrc 2>/dev/null; then
  sed -i '' "s|^export ELEVENLABS_API_KEY=.*|export ELEVENLABS_API_KEY=$k|" ~/.zshrc
else
  printf '\nexport ELEVENLABS_API_KEY=%s\n' "$k" >> ~/.zshrc
fi
unset k svar
echo "Sparad som ELEVENLABS_API_KEY i ~/.zshrc. Du kan stänga fliken."
