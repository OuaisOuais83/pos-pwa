#!/bin/bash
# usage: page.sh N [etu] → image PNG de la page N (notice Madelin, ou tableau Étudiants si « etu »), chemin affiché
S=/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/sante
mkdir -p $S/img; F=cg; [ "$2" = etu ] && F=etu
pdftoppm -f $1 -l $1 -r 130 -png $S/$F.pdf $S/img/${F}_p$1 && ls $S/img/${F}_p$1*.png
