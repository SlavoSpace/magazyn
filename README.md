# Spis — magazyn.dysza.app

Inwentaryzacja dzienna Pracowni Sushi. Ta sama baza Supabase co Tablica Mocy; konta spisu zakłada kierownik w aplikacji, a spisy osób z kartoteki (także kilka spisów jednej osoby) ustawia manager.dysza.app.
Źródła i opis: repozytorium SlavoSpace/ZDZISLAW, katalog magazyn/spis.

Wersja: 2026-11-05.1535

## Zakupy — magazyn.dysza.app/zakupy

Skrzynka faktur zakupu z KSeF, słownik dopasowań, przyjęcia na stan, RW dnia i certyfikat KSeF (od 12.12.2026). Role Zakupy, Koszty i Odczyt nadaje manager.dysza.app w module „Magazyn · Zakupy”.
Źródła i opis: repozytorium SlavoSpace/ZDZISLAW, katalog magazyn/modul (strona budowana z `zrodlo/` przez `zbuduj.py`).
`sw.js` trzyma kopię na brak sieci tylko dla strony Spisu (`/`); `/zakupy/` idzie zawsze z sieci.

Wersja: 2026-12-12
