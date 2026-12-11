/* Ekstra kelime sözlüğü: çemberdeki harflerle yazılabilen gerçek Türkçe kelimeler */
const EKSTRA_SOZLUK = [
  /* SAAT / PASTA harfleri: A A P S T */
  "AS", "AT", "ASA", "ATA", "PAS", "SAP", "TAS", "PAT", "TAPA", "SAPA", "SAAT", "PASTA",

  /* ORMAN harfleri: A M N O R */
  "AM", "AN", "AR", "ON", "MOR", "NAR", "ROM", "NORM", "ORAN", "ROMA", "ROMAN", "ORMAN",

  /* KARTAL harfleri: A A K L R T */
  "AK", "AL", "ALA", "ALT", "ARA", "ART", "KAR", "KAT", "LAK", "TAK", "TAR", "AKT",
  "ARAK", "ATAK", "KARA", "KART", "KRAL", "TARA", "KARAT", "KATAR", "TARAK", "TARLA",
  "TAKLA", "AKTAR", "KARTAL",

  /* KİTAP harfleri: A K P T İ */
  "İP", "İT", "Kİ", "Pİ", "KİT", "TİP", "KAP", "PİK", "TİK", "KİP", "PATİ", "PİTA",
  "TAKİP", "KATİP", "KİTAP",

  /* FUTBOL harfleri: B F L O P T U */
  "BU", "OT", "OF", "TOP", "BOT", "BOL", "LOT", "PUT", "POT", "BUT", "TOPLU", "FUTBOL",

  /* KALEM harfleri: A E K L M */
  "EL", "ELA", "KEL", "KEM", "MAL", "KALE", "ELMA", "ALEM", "KALEM", "KELAM",

  /* DENİZ harfleri: D E N Z İ */
  "DE", "EN", "NE", "İN", "İZ", "DİN", "DİZ", "ZİN", "DEN", "DİZE", "ZİNDE", "DENİZ",

  /* GÜNEŞ harfleri: E G N Ü Ş */
  "EŞ", "ÜN", "GÜN", "ŞEN", "GEN", "GÜNEŞ",

  /* SARAY harfleri: A A R S Y */
  "AY", "YA", "AYA", "RAY", "SAY", "YAR", "YAS", "YARA", "SAYA", "ARSA", "SARA",
  "YASA", "AYAR", "SARAY"
];

EKSTRA_SOZLUK.forEach((kelime) => VALID_EXTRA_SET.add(normalizeTR(kelime)));