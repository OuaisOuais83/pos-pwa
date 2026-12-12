#!/bin/bash
# usage: check.sh <dossier_de_travail> <spec1.py> [...]  → génère puis contrôle (même code que `verifier`)
S=/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad
W=$(realpath -m "$1"); shift; cd $S/sante; for a in "$@"; do :; done
rm -rf "$W/vault"; python3 $S/sante/gen.py "$W" "$@" || exit 1
mkdir -p "$W/vault/CRM GPM/Métier/Produits GPM"
mkdir -p "$W/vault/CRM GPM/Métier/Produits GPM/Documents" && cp -l "$S/sante/docs/"*.pdf "$W/vault/CRM GPM/Métier/Produits GPM/Documents/"
cd /home/user/pos-pwa && VAULT_TMP_DIR="$W" npx tsx $S/fv/check.mts 2>&1 | grep -v "TT: undefined"
