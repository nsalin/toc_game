# Lights Off

Joc educațional despre Teoria Schimbării și economisirea energiei în campus, construit pe cursul „Transformarea Verde” (proiectul Erasmus+ GreenToC).

> **Stare:** versiune de test. Toate cele 7 niveluri se joacă în browser, în română și în engleză, pe calculator, tabletă și telefon, cu profilul jucătorului, diagnosticul „De ce n-a mers?”, impactul pe campusul tău, nota pe grila 0–3 a GreenToC și exportul Teoriei Schimbării pe o pagină. Urmează testarea cu colegi și recitirea textelor.

## Cum joci

Deschide `index.html` în browser, cu dublu-clic. Nu ai nevoie de server și nici de internet. Limba se alege după browser și se schimbă din butonul RO/EN.

La prima deschidere îți completezi profilul (toate câmpurile sunt opționale; „Sari peste” păstrează valorile din joc): numele, facultatea și grupa, universitatea, numărul de studenți, consumul de electricitate pe an, prețul pe kWh și moneda (€ sau lei). Jocul le folosește în texte, în cifrele afișate (studenți, afișe, becuri, săli), în raportul pentru rector și pe pagina de export. Bugetele, țintele și efectele rămân aceleași, deci dificultatea nu se schimbă; în lei, sumele se afișează la cursul rotunjit 1 € = 5 lei. Profilul se modifică din meniu, cu „Modifică profilul”.

Toate nivelurile se pot juca oricând; harta propune primul nivel încă necâștigat. În nivelul 1 tragi cartonașele în lanț cu mouse-ul sau cu degetul, ori atingi un cartonaș și apoi veriga; din tastatură folosești Tab, Enter și săgețile.

În nivelurile 6 și 7 poți consulta actorii campusului (studenții, personalul tehnic, paznicii și femeile de serviciu, conducerea). Consultarea e gratuită, dar ocupă unul dintre cele 2 locuri ale trimestrului și contează doar dacă vine la timp.

Când pierzi un nivel, alegi întâi de ce crezi că n-a mers, apoi vezi ce arată jocul. De la nivelul 2, finalul arată și ce ar însemna rezultatul tău pe campusul din profil, într-un an: MWh, bani și tone de CO₂e (estimare ilustrativă; factorul de emisie e cel al electricității produse în România în 2023, după Agenția Europeană de Mediu). Fiecare nivel îți dă nota pe criteriile din grila 0–3 pe care le poate observa. La nivelul 7 poți deschide Teoria ta a Schimbării pe o pagină: o tipărești, o salvezi ca PDF din browser sau o descarci drept text.

Limba aleasă, stelele câștigate și profilul rămân doar în acest browser (localStorage) și nu sunt trimise nicăieri. Progresul se șterge de pe hartă, cu butonul „Șterge progresul”; profilul se golește din „Modifică profilul”, cu „Valorile din joc”. Numele de pe pagina de export vine din profil; ce schimbi acolo rămâne doar pe pagină.

## Cum rulezi testele

Ai nevoie doar de Node.js 20 sau mai nou. Proiectul nu are dependențe.

```text
npm test                    testele unitare, testele datelor și verificările solverului
npm run balance             raportul de echilibrare pentru nivelurile 2–7 (nivelul 7, pe un eșantion de 20.000 de jocuri)
node tools/balance.js 3 4   raportul doar pentru nivelurile 3 și 4
```

## Structura

```text
index.html   pagina jocului; încarcă scripturile în ordine
css/         stilurile, inclusiv variantele pentru tabletă, telefon și tipar
js/data/     profilurile, cărțile (cu ipotezele lor), nivelurile, lanțul din nivelul 1, evenimentele și grila GreenToC (rubric.js), în română și engleză
js/engine/   simularea (sim.js), explicațiile (explain.js), scorul, grila și diagnosticul (score.js) și puzzle-ul din nivelul 1 (puzzle.js), fără DOM
js/          textele interfeței și formatul banilor (i18n.js), setările salvate (storage.js), partida (game.js), progresul (progress.js), profilul jucătorului (player.js), exportul pe o pagină (export.js), aplicația (main.js)
js/ui/       ecranele (profilul, harta, misiunea, tura, rezultatul, raportul, puzzle-ul, finalul de nivel, exportul) și drag-and-drop-ul
tests/       testele (node --test)
tools/       solverul, care încearcă toate felurile de a juca un nivel, și raportul de echilibrare
```

Scripturile sunt clasice, nu module ES, ca jocul să meargă și deschis direct din fișier (`file://`).

Cifrele din cărți sunt ilustrative: din studii luăm doar direcția efectelor, iar sursa stă lângă fiecare carte. Grila 0–3, lista pentru o Teorie a Schimbării credibilă, cele 5 cauze și cele 8 principii vin din Modulul 2 GreenToC (Stella Timotheou, IRESET) și din cursul C4.

## Licență

Codul e publicat sub licența MIT (vezi [LICENSE](LICENSE)). Textele proprii ale jocului sunt sub [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Materialele citate din curs, din proiectul GreenToC și din studii rămân ale autorilor lor; sursele sunt în [CREDITS.md](CREDITS.md). Lights Off nu e un produs oficial al proiectului GreenToC.
