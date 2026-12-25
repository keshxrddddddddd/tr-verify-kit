const TR_BANKS = {
  '00001': 'T.C. Merkez Bankası',
  '00010': 'T.C. Ziraat Bankası',
  '00012': 'Türkiye Halk Bankası',
  '00015': 'Türkiye Vakıflar Bankası',
  '00032': 'Türk Ekonomi Bankası (TEB)',
  '00046': 'Akbank',
  '00059': 'Şekerbank',
  '00062': 'Garanti BBVA',
  '00064': 'Türkiye İş Bankası',
  '00067': 'Yapı ve Kredi Bankası',
  '00099': 'ING Bank',
  '00103': 'Fibabanka',
  '00109': 'ICBC Turkey Bank',
  '00111': 'QNB Finansbank',
  '00123': 'HSBC Bank',
  '00124': 'Alternatifbank',
  '00125': 'Burgan Bank',
  '00134': 'DenizBank',
  '00135': 'Anadolubank',
  '00143': 'Aktif Yatırım Bankası',
  '00146': 'Odeabank',
  '00203': 'Albaraka Türk Katılım',
  '00205': 'Kuveyt Türk Katılım',
  '00206': 'Türkiye Finans Katılım',
  '00209': 'Ziraat Katılım Bankası',
  '00210': 'Vakıf Katılım Bankası',
  '00211': 'Emlak Katılım Bankası'
}

const TR_CITIES = {
  '01': 'Adana', '02': 'Adıyaman', '03': 'Afyonkarahisar', '04': 'Ağrı', '05': 'Amasya',
  '06': 'Ankara', '07': 'Antalya', '08': 'Artvin', '09': 'Aydın', '10': 'Balıkesir',
  '11': 'Bilecik', '12': 'Bingöl', '13': 'Bitlis', '14': 'Bolu', '15': 'Burdur',
  '16': 'Bursa', '17': 'Çanakkale', '18': 'Çankırı', '19': 'Çorum', '20': 'Denizli',
  '21': 'Diyarbakır', '22': 'Edirne', '23': 'Elazığ', '24': 'Erzincan', '25': 'Erzurum',
  '26': 'Eskişehir', '27': 'Gaziantep', '28': 'Giresun', '29': 'Gümüşhane', '30': 'Hakkari',
  '31': 'Hatay', '32': 'Isparta', '33': 'Mersin', '34': 'İstanbul', '35': 'İzmir',
  '36': 'Kars', '37': 'Kastamonu', '38': 'Kayseri', '39': 'Kırklareli', '40': 'Kırşehir',
  '41': 'Kocaeli', '42': 'Konya', '43': 'Kütahya', '44': 'Malatya', '45': 'Manisa',
  '46': 'Kahramanmaraş', '47': 'Mardin', '48': 'Muğla', '49': 'Muş', '50': 'Nevşehir',
  '51': 'Niğde', '52': 'Ordu', '53': 'Rize', '54': 'Sakarya', '55': 'Samsun',
  '56': 'Siirt', '57': 'Sinop', '58': 'Sivas', '59': 'Tekirdağ', '60': 'Tokat',
  '61': 'Trabzon', '62': 'Tunceli', '63': 'Şanlıurfa', '64': 'Uşak', '65': 'Van',
  '66': 'Yozgat', '67': 'Zonguldak', '68': 'Aksaray', '69': 'Bayburt', '70': 'Karaman',
  '71': 'Kırıkkale', '72': 'Batman', '73': 'Şırnak', '74': 'Bartın', '75': 'Ardahan',
  '76': 'Iğdır', '77': 'Yalova', '78': 'Karabük', '79': 'Kilis', '80': 'Osmaniye',
  '81': 'Düzce'
}

export function validateTc(input) {
  const digits = String(input || '').replace(/\D/g, '')
  if (!/^[1-9]\d{10}$/.test(digits)) {
    return { valid: false, tc: digits, reason: '11 haneli ve 0 ile başlamayan sayı olmalı' }
  }
  const n = digits.split('').map(Number)
  const oddSum = n[0] + n[2] + n[4] + n[6] + n[8]
  const evenSum = n[1] + n[3] + n[5] + n[7]
  const d10 = ((oddSum * 7 - evenSum) % 10 + 10) % 10
  const d11 = (n.slice(0, 10).reduce((a, b) => a + b, 0)) % 10
  const valid = d10 === n[9] && d11 === n[10]
  return { valid, tc: digits, reason: valid ? 'OK' : 'Kontrol basamağı geçersiz' }
}

function mod97(numericStr) {
  let rem = 0
  for (let i = 0; i < numericStr.length; i += 7) {
    rem = Number(`${rem}${numericStr.slice(i, i + 7)}`) % 97
  }
  return rem
}

export function validateIban(input) {
  const clean = String(input || '').replace(/\s+/g, '').toUpperCase()
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(clean)) {
    return { valid: false, iban: clean, bankName: null }
  }
  if (clean.startsWith('TR') && clean.length !== 26) {
    return { valid: false, iban: clean, bankName: null }
  }
  const rearranged = clean.slice(4) + clean.slice(0, 4)
  const expanded = rearranged.replace(/[A-Z]/g, (ch) => String(ch.charCodeAt(0) - 55))
  const valid = mod97(expanded) === 1
  const bankCode = clean.startsWith('TR') ? clean.slice(4, 9) : null
  const accountNo = clean.startsWith('TR') ? clean.slice(10) : null
  return {
    valid,
    iban: clean,
    formatted: clean.replace(/(.{4})/g, '$1 ').trim(),
    country: clean.slice(0, 2),
    bankCode,
    bankName: bankCode ? TR_BANKS[bankCode] || 'Bilinmeyen Banka' : null,
    accountNo
  }
}

export function parsePlate(input) {
  const clean = String(input || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
  const match = clean.match(/^(\d{2})([A-Z]{1,3})(\d{2,5})$/)
  if (!match) {
    return { valid: false, plate: clean }
  }
  const [, code, series, number] = match
  const city = TR_CITIES[code]
  if (!city) {
    return { valid: false, plate: clean }
  }
  return {
    valid: true,
    plate: `${code} ${series} ${number}`,
    cityCode: code,
    city,
    series,
    number
  }
}

export function normalizeGsm(input) {
  let digits = String(input || '').replace(/\D/g, '')
  if (digits.startsWith('90') && digits.length === 12) digits = digits.slice(2)
  if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1)
  const valid = /^5\d{9}$/.test(digits)
  return {
    valid,
    gsm: digits,
    e164: valid ? `+90${digits}` : null,
    formatted: valid ? `0${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 8)} ${digits.slice(8)}` : digits
  }
}
