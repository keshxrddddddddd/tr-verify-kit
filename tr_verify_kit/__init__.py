import re

TR_BANKS = {
    "00001": "T.C. Merkez Bankası",
    "00010": "T.C. Ziraat Bankası",
    "00012": "Türkiye Halk Bankası",
    "00015": "Türkiye Vakıflar Bankası",
    "00032": "Türk Ekonomi Bankası (TEB)",
    "00046": "Akbank",
    "00059": "Şekerbank",
    "00062": "Garanti BBVA",
    "00064": "Türkiye İş Bankası",
    "00067": "Yapı ve Kredi Bankası",
    "00099": "ING Bank",
    "00111": "QNB Finansbank",
    "00134": "DenizBank",
    "00203": "Albaraka Türk Katılım",
    "00205": "Kuveyt Türk Katılım",
    "00206": "Türkiye Finans Katılım",
    "00209": "Ziraat Katılım Bankası",
    "00210": "Vakıf Katılım Bankası",
}

TR_CITIES = {
    "01": "Adana", "06": "Ankara", "07": "Antalya", "16": "Bursa", "20": "Denizli",
    "26": "Eskişehir", "27": "Gaziantep", "33": "Mersin", "34": "İstanbul", "35": "İzmir",
    "38": "Kayseri", "41": "Kocaeli", "42": "Konya", "55": "Samsun", "61": "Trabzon",
}


def validate_tc(value: str) -> dict:
    digits = re.sub(r"\D", "", str(value or ""))
    if not re.fullmatch(r"[1-9]\d{10}", digits):
        return {"valid": False, "tc": digits}
    nums = [int(c) for c in digits]
    d10 = ((sum(nums[0:9:2]) * 7 - sum(nums[1:8:2])) % 10 + 10) % 10
    d11 = sum(nums[:10]) % 10
    return {"valid": d10 == nums[9] and d11 == nums[10], "tc": digits}


def validate_iban(value: str) -> dict:
    clean = re.sub(r"\s+", "", str(value or "")).upper()
    if not re.fullmatch(r"[A-Z]{2}\d{2}[A-Z0-9]{11,30}", clean):
        return {"valid": False, "iban": clean, "bank_name": None}
    if clean.startswith("TR") and len(clean) != 26:
        return {"valid": False, "iban": clean, "bank_name": None}
    rearranged = clean[4:] + clean[:4]
    expanded = "".join(str(ord(ch) - 55) if ch.isalpha() else ch for ch in rearranged)
    valid = int(expanded) % 97 == 1
    bank_code = clean[4:9] if clean.startswith("TR") else None
    return {
        "valid": valid,
        "iban": clean,
        "country": clean[:2],
        "bank_code": bank_code,
        "bank_name": TR_BANKS.get(bank_code, "Bilinmeyen Banka") if bank_code else None,
    }


def parse_plate(value: str) -> dict:
    clean = re.sub(r"[^A-Za-z0-9]", "", str(value or "")).upper()
    m = re.fullmatch(r"(\d{2})([A-Z]{1,3})(\d{2,5})", clean)
    if not m:
        return {"valid": False, "plate": clean}
    code, series, num = m.groups()
    if not (1 <= int(code) <= 81):
        return {"valid": False, "plate": clean}
    return {
        "valid": True,
        "plate": f"{code} {series} {num}",
        "city_code": code,
        "city": TR_CITIES.get(code, f"İl #{code}"),
        "series": series,
        "number": num,
    }
