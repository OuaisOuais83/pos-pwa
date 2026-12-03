#!/bin/bash
# usage: page.sh N  → image PNG de la page N du PDF CPH, chemin affiché
S=/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad
mkdir -p $S/cph/img
pdftoppm -f $1 -l $1 -r 110 -png $S/cph/cg.pdf $S/cph/img/p$1 && ls $S/cph/img/p$1*.png
