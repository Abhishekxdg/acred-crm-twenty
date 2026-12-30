#!/bin/sh
# Installs changes to ACRED CRM: the model, its screens, then lists, tabs and menu (an install can move those). ./acred.sh
cd "$(dirname "$0")/acred-app" || exit 1; export TWENTY_API_URL=http://localhost:3010 TWENTY_API_KEY=$(cat ../.app-key)
node model.mjs && node gen.mjs && node --test 'test/*.test.ts' >/dev/null || { echo 'the rules or the model are broken: nothing installed'; exit 1; }
npx twenty app apply --yes --no-input > ../logs/apply.txt 2>&1; grep -E '✓|✗|•' ../logs/apply.txt; cd ..; node acred-layout.mjs; node menu.mjs | grep -v 'empty folder'
