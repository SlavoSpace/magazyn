# Magazyn — magazyn.dysza.app

Moduł biura Pracowni Sushi: faktury zakupu z KSeF, słownik dopasowań i jeden słownik towarów, przyjęcia na stan, RW dnia,
koszty (opis zdarzenia, grupa, pojazd) i certyfikat KSeF. Role Zakupy, Koszty i Odczyt nadaje manager.dysza.app w module „Magazyn”.
Źródła i opis: repozytorium SlavoSpace/ZDZISLAW, katalog magazyn/modul (strona budowana z `zrodlo/` przez `zbuduj.py`).

Od 15.12.2026 (przełączenie adresów, decyzja Sławka 12.12.2026):
- `index.html` — strona Magazynu. Urządzenie bez zapamiętanej osoby Magazynu najpierw widzi rozjazd „Spis ma nowy adres — spis.dysza.app” (PL/UA).
- `zakupy/index.html` — przekierowanie starego adresu magazyn.dysza.app/zakupy na stronę główną (z parametrami i #).
- `sw.js` — wyłącznik starej kopii Spisu: czyści pamięć podręczną i wyrejestrowuje się. Magazyn nie używa service workera.
- `manifest.webmanifest` i ikony zostają dla starych ikon Spisu na telefonach załogi.

Spis (inwentaryzacja dzienna załogi) jest pod spis.dysza.app — repozytorium SlavoSpace/spis.

Wersja: 2026-12-15
