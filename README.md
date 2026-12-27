# tr-verify-kit

Zero-dependency JavaScript (ESM) & Python toolkit for validating Turkish **IBAN (ISO 13616 MOD-97 + EFT Bank Code)**, **TC Kimlik algorithm checksum**, **Turkish License Plates (01–81)**, and **GSM number formatting**.

Live web tools & documentation: **[panelciler.com](https://panelciler.com)**

## Features

- **TC Kimlik Checksum (`validateTc`)**: Verifies 11-digit structure plus 10th and 11th checksum digits.
- **IBAN MOD-97 Validator (`validateIban`)**: Validates ISO 13616 MOD-97 checksum and resolves Turkish EFT bank codes.
- **License Plate Parser (`parsePlate`)**: Parses 81 Turkish province codes, letter series, and plate numbers.
- **GSM Normalizer (`normalizeGsm`)**: Normalizes `05xx`, `+905xx`, and `5xx` formats into clean E.164 (`+905xxxxxxxxx`).

## JavaScript Usage

```js
import { validateTc, validateIban, parsePlate, normalizeGsm } from './index.mjs'

console.log(validateTc('10000000146'))
console.log(validateIban('TR33 0006 1005 1978 6457 8413 26'))
console.log(parsePlate('34 ABC 123'))
console.log(normalizeGsm('+90 532 123 45 67'))
```

## Python Usage

```python
from tr_verify_kit import validate_tc, validate_iban, parse_plate

print(validate_tc("10000000146"))
print(validate_iban("TR33 0006 1005 1978 6457 8413 26"))
print(parse_plate("34 ABC 123"))
```

## Guides & Online Tools

- [Panelciler Ana Sayfa](https://panelciler.com/)
- [TC Kimlik & Algoritma Rehberi](https://panelciler.com/tc-sorgu)
- [GSM Format & Operatör Rehberi](https://panelciler.com/gsm-sorgu)
- [Adres & Bina Kodlama Rehberi](https://panelciler.com/adres-sorgu)
- [İş Yeri & NACE Kod Rehberi](https://panelciler.com/is-yeri-sorgu)

## License

MIT
