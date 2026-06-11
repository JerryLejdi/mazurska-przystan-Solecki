# Dokumentacja Projektu: Mazurska Przystan

Aplikacja to kalkulator rezerwacji sprzetu wodnego przeznaczony dla przystani na Mazurach. Projekt zostal zrealizowany jako aplikacja frontendowa z zachowaniem zasad responsywnosci (RWD).

## Uzyte technologie
* React (zarzadzanie stanem formularza za pomoca useState)
* TypeScript (statyczne typowanie kodu)
* Vite (srodowisko uruchomieniowe)
* CSS i Flexbox (uklad i centrowanie interfejsu)

## Glowne funkcjonalnosci
1. Wybor sprzetu: Dostepne sa trzy opcje (Kajak, Rower wodny, Jacht Omega), z ktorych kazda ma inna stawke godzinowa.
2. Ostrzezenie o patencie: Wybor Jachtu Omega automatycznie wyswietla komunikat o koniecznosci posiadania patentu zeglarskiego.
3. Kalkulacja ceny na zywo: Zmiana czasu wynajmu (suwak) oraz opcji dodatkowej (kamizelka) natychmiast aktualizuje laczny koszt.
4. Wybor platnosci: Formularz obsluguje wybor metody platnosci (Karta lub Gotowka).

## Walidacja i obsluga formularza
* Przycisk wyslania jest zablokowany, dopoki uzytkownik nie wpisze imienia i nazwiska (minimum 3 znaki) oraz nie zaakceptuje regulaminu.
* Po poprawnym wypelnieniu i kliknieciu przycisku wyswietla sie podsumowanie rezerwacji z mozliwoscia powrotu do nowego formularza.