#!/bin/bash
# usage: page.sh N  → image PNG de la page N du PDF Sérénité (pour vérifier un tableau à l'œil), chemin affiché
S=/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad
mkdir -p $S/sr/img
pdftoppm -f $1 -l $1 -r 110 -png "$S/fv/vault/CRM GPM/Métier/Produits GPM/Documents/CG Sérénité revenus et Protection décès 2026 (A.SR26.1 - A.SRM26.1).pdf" $S/sr/img/p$1 && ls $S/sr/img/p$1*.png
