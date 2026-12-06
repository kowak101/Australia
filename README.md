# Australia 2026/27 – przewodnik rodzinny

Statyczna strona (HTML + zdjęcia + PDF) gotowa do GitHub Pages.

## Publikacja
1. Na github.com utwórz puste repozytorium `australia-przewodnik` (Public, bez README).
2. W PowerShell w tym folderze:
   ```
   git init -b main
   git add .
   git commit -m "Przewodnik Australia"
   git remote add origin https://github.com/<twoja-nazwa>/australia-przewodnik.git
   git push -u origin main
   ```
   Przy pierwszym `push` otworzy się okno logowania do GitHuba.
3. **Settings → Pages → Build and deployment → Deploy from a branch**, gałąź **main**, folder **/(root)**, **Save**.
4. Po 1–3 minutach strona działa pod `https://<twoja-nazwa>.github.io/australia-przewodnik/`.

Przeciąganie plików w przeglądarce (Add file → Upload files) przyjmuje maks. 100 plików naraz, a folder ma ich więcej, dlatego polecam git.
Aktualizacja: podmień pliki w folderze, potem `git add .`, `git commit -m "aktualizacja"`, `git push`.

## Prywatność
Ta wersja jest publiczna: nie zawiera adresów wynajmowanych mieszkań, numerów lotów, cen rezerwacji ani wieku dzieci. Strona ma znacznik `noindex`, więc wyszukiwarki nie powinny jej indeksować, ale każdy, kto zna link, może ją otworzyć.

## Źródła
Zdjęcia: Wikimedia Commons (autorzy i licencje na końcu strony). Mapy: © OpenStreetMap contributors, trasy: OSRM.