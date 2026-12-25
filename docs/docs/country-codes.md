---
description: The country codes that onlyCountries, excludedCountries and preferredCountries accept.
sidebar_position: 9
---

# Country codes

A "country code" is a [two-letter ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) (like `US`).

The component knows the countries of [libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js), those that have phone numbers of their own. `AC` (Ascension Island), `TA` (Tristan da Cunha) and `XK` (Kosovo) are among them.

These codes can be used for the [`onlyCountries`](./api-reference.md#onlycountries), [`excludedCountries`](./api-reference.md#excludedcountries) and [`preferredCountries`](./api-reference.md#preferredcountries) properties of **MuiTelInput**.
