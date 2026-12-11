const CROSSWORD_SETS_TR = [
  { category: "GÜNLÜK", clue: "Zamanı ölçmeye yarayan alet.", mainWord: "SAAT", words: ["SAAT", "AT", "TAS", "PAS", "SAP"] },
  { category: "DOĞA", clue: "Ağaçlarla kaplı geniş yeşil alan.", mainWord: "ORMAN", words: ["ORMAN", "MOR", "NAR", "ROMA", "ON"] },
  { category: "HAYVAN", clue: "Keskin bakışlı, yüksekten süzülen yırtıcı kuş.", mainWord: "KARTAL", words: ["KARTAL", "KART", "AT", "KAT", "KAR"] },
  { category: "MUTFAK", clue: "Doğum günlerinde mum üflenen tatlı yiyecek.", mainWord: "PASTA", words: ["PASTA", "TAS", "SAP", "PAS", "AT"] },
  { category: "KÜLTÜR", clue: "Sayfalarında hikaye veya bilgi bulunan basılı eser.", mainWord: "KİTAP", words: ["KİTAP", "PATİ", "KİT", "İP", "TİP"] },
  { category: "SPOR", clue: "Ayakla oynanan popüler takım oyunu.", mainWord: "FUTBOL", words: ["FUTBOL", "TOP", "BOT", "BOL", "LOT"] },
  { category: "OKUL", clue: "Yazı yazmak veya çizim yapmak için kullanılan araç.", mainWord: "KALEM", words: ["KALEM", "KALE", "ELMA", "ALEM", "KEM"] },
  { category: "DOĞA", clue: "Yeryüzünün büyük bölümünü kaplayan tuzlu su kütlesi.", mainWord: "DENİZ", words: ["DENİZ", "DİZ", "İZ", "DİN", "ZİN"] },
  { category: "GÖKYÜZÜ", clue: "Dünya'yı ısıtan ve aydınlatan büyük yıldız.", mainWord: "GÜNEŞ", words: ["GÜNEŞ", "GÜN", "ŞEN", "EŞ", "ÜŞEN"] },
  { category: "MEKAN", clue: "Tarihte hükümdarların yaşadığı görkemli yapı.", mainWord: "SARAY", words: ["SARAY", "YARA", "SAYA", "ARSA", "RAY"] },
  { category: "ULAŞIM", clue: "Raylar üzerinde hareket eden uzun yolcu veya yük taşıtı.", mainWord: "TREN", words: ["TREN", "TER", "NET", "TEN", "RET"] },
  { category: "EV", clue: "Odalara girip çıkmayı sağlayan açılır kapanır bölme.", mainWord: "KAPI", words: ["KAPI", "KAP", "İP", "PAK", "PİK"] },
  { category: "YİYECEK", clue: "Kahvaltıların vazgeçilmez unlu ve hamurlu temel gıdası.", mainWord: "EKMEK", words: ["EKMEK", "EMEK", "KEM", "EK", "KİM"] },
  { category: "SANAT", clue: "Fırça ve boyalarla tuval üzerine yapılan görsel eser.", mainWord: "RESİM", words: ["RESİM", "İSİM", "SİM", "MİS", "ESİR"] },
  { category: "DOĞA", clue: "Gökyüzünden düşen saydam ve yaşam kaynağı sıvı.", mainWord: "YAĞMUR", words: ["YAĞMUR", "YAĞ", "MUR", "YAR", "UMAR"] },
  { category: "MUTFAK", clue: "Sabahları demlenerek veya kaynatılarak içilen sıcak içecek.", mainWord: "KAHVE", words: ["KAHVE", "KAH", "HAK", "KEV", "HAV"] },
  { category: "TEKNOLOJİ", clue: "Bilgi işleyen ve program çalıştıran elektronik cihaz.", mainWord: "BİLGİ", words: ["BİLGİ", "BİL", "GİB", "İLGİ", "LİG"] },
  { category: "ZAMAN", clue: "Gece ile gündüzün birleşiminden oluşan yirmi dört saatlik süre.", mainWord: "GÜNDÜZ", words: ["GÜNDÜZ", "GÜN", "DÜZ", "ÜZ", "GÜZ"] },
  { category: "ŞEHİR", clue: "İki kıtayı birbirine bağlayan tarihi ve kalabalık kent.", mainWord: "İSTANBUL", words: ["İSTANBUL", "İSTAN", "BUL", "TAN", "USTA"] },
  { category: "MEVSİM", clue: "Çiçeklerin açtığı, havaların ılımanlaştığı mevsim.", mainWord: "BAHAR", words: ["BAHAR", "BAR", "HAR", "HARA", "ABA"] },
  { category: "MÜZİK", clue: "Telleri veya tuşlarıyla ses çıkaran çalgı.", mainWord: "GİTAR", words: ["GİTAR", "TARİ", "ARTI", "RAT", "TİR"] },
  { category: "GİYİM", clue: "Soğuk havalarda omuzlara veya boyuna alınan kalın örtü.", mainWord: "ŞAL", words: ["ŞAL", "AŞ", "AL", "LAŞ", "ŞALİ"] },
  { category: "HAYVAN", clue: "Sadık dost olarak bilinen, havlayarak iletişim kuran evcil canlı.", mainWord: "KÖPEK", words: ["KÖPEK", "KEP", "PEK", "KÖK", "EK"] },
  { category: "DOĞA", clue: "Yüksek yamaçlardan aşağı dökülen coşkulu su akıntısı.", mainWord: "ŞELALE", words: ["ŞELALE", "LALE", "ŞALE", "ELA", "LEŞ"] },
  { category: "MUTFAK", clue: "Çorba veya yemeklere lezzet katan kokulu bitki.", mainWord: "NANE", words: ["NANE", "ANNE", "NAN", "NEM", "ANE"] },
  { category: "ULAŞIM", clue: "Denizde yolcu ve yük taşıyan büyük su taşıtı.", mainWord: "GEMİ", words: ["GEMİ", "EMİ", "GİM", "GE", "Mİ"] },
  { category: "GÖKYÜZÜ", clue: "Geceleri gökyüzünde parlayan uydumuz.", mainWord: "AY", words: ["AY", "YAY", "AYA", "AYI", "YAP"] },
  { category: "SPOR", clue: "Potaya top atarak sayı kazanılan salon oyunu.", mainWord: "BASKET", words: ["BASKET", "ASET", "KASE", "BANT", "TANE"] }
];

const CROSSWORD_SETS_EN = [
  { category: "NATURE", clue: "A wide area covered with trees.", mainWord: "FOREST", words: ["FOREST", "SOFT", "FORT", "REST", "FOR"] },
  { category: "DAILY", clue: "An instrument used to measure time.", mainWord: "CLOCK", words: ["CLOCK", "LOCK", "COL", "LOCKS", "OK"] },
  { category: "ANIMAL", clue: "A large bird of prey with keen sight.", mainWord: "EAGLE", words: ["EAGLE", "AGE", "GALE", "GEL", "LEA"] },
  { category: "FOOD", clue: "A sweet baked food often eaten at celebrations.", mainWord: "CAKE", words: ["CAKE", "ACE", "CASE", "LAKE", "ALE"] },
  { category: "CULTURE", clue: "Written or printed pages bound together.", mainWord: "BOOK", words: ["BOOK", "BOO", "OBOE", "KOOK", "OK"] },
  { category: "SCHOOL", clue: "A tool used for writing or drawing.", mainWord: "PENCIL", words: ["PENCIL", "LINE", "PINE", "PEN", "NICE"] },
  { category: "NATURE", clue: "A large body of salt water covering much of Earth.", mainWord: "OCEAN", words: ["OCEAN", "CANOE", "CONE", "ACE", "ONE"] },
  { category: "TRAVEL", clue: "A vehicle that runs on railway tracks.", mainWord: "TRAIN", words: ["TRAIN", "RAIN", "ART", "TAR", "AIR"] },
  { category: "SKY", clue: "The bright star that warms and lights Earth.", mainWord: "STAR", words: ["STAR", "ART", "RAT", "TAR", "ARTS"] },
  { category: "HOME", clue: "A cozy space where people live and rest.", mainWord: "ROOM", words: ["ROOM", "MOOR", "OAR", "OR", "MO"] },
  { category: "WEATHER", clue: "Water droplets falling from clouds in the sky.", mainWord: "RAIN", words: ["RAIN", "AIR", "RAN", "RIN", "ANI"] },
  { category: "TECH", clue: "A portable device used to call, message, and browse.", mainWord: "PHONE", words: ["PHONE", "HOPE", "OPEN", "ONE", "PEN"] },
  { category: "SEASON", clue: "The warm season when leaves bloom and days grow longer.", mainWord: "SPRING", words: ["SPRING", "RING", "SPIN", "SIN", "PIG"] },
  { category: "MUSIC", clue: "A stringed instrument played by strumming or plucking.", mainWord: "GUITAR", words: ["GUITAR", "TAG", "RAT", "TAR", "AIR"] },
  { category: "ANIMAL", clue: "A loyal household pet that barks.", mainWord: "DOG", words: ["DOG", "GOD", "GO", "DO", "OG"] },
  { category: "NATURE", clue: "Water flowing over a steep drop or cliff.", mainWord: "WATERFALL", words: ["WATER", "FALL", "RATE", "LEAF", "TEAR"] },
  { category: "TRAVEL", clue: "A large vessel that travels across seas.", mainWord: "SHIP", words: ["SHIP", "HIPS", "SIP", "HIP", "PISH"] },
  { category: "SKY", clue: "Earth's natural satellite shining at night.", mainWord: "MOON", words: ["MOON", "MOO", "NO", "ON", "MO"] }
];

const EXTRA_WORDS_TR = [
  "SAP", "PAS", "TAS", "ART", "TAR", "SAR", "PASTA", "TART", "KALE", "ELMA", "ALEM",
  "DENİZ", "KİTAP", "ORMAN", "KARTAL", "FUTBOL", "KALEM", "GÜN", "ŞEN", "YARA", "SAYA",
  "ARSA", "RAY", "NET", "TEN", "RET", "EMEK", "İSİM", "SİM", "MİS", "ESİR", "PATİ", "KİT",
  "KEK", "MEK", "İM", "KE", "Kİ", "EM", "EKİM", "İMEK", "KİMİ", "KEP", "KİM", "YAĞ", "MUR",
  "YAR", "UMAR", "KAHVE", "KAH", "HAK", "HAV", "BİLGİ", "BİL", "İLGİ", "LİG", "GÜNDÜZ",
  "DÜZ", "GÜZ", "İSTANBUL", "İSTAN", "BUL", "TAN", "USTA", "BAHAR", "BAR", "HAR", "HARA",
  "ABA", "GİTAR", "TARİ", "ARTI", "RAT", "TİR", "ŞAL", "LAŞ", "MORA", "ORAN", "ONAR",
  "KART", "TARK", "TRAK", "KARA", "KAYA", "KASA", "KALA", "KANA", "KAPA", "KATA", "PAT",
  "TAP", "AST", "SAT", "ALT", "TİP", "PİT", "İP", "TİK", "PATİ", "PİTA", "TAPİ", "PAK",
  "KAP", "TOP", "POT", "BOT", "BOL", "LOB", "LOT", "TOL", "MALE", "LAME", "KAME", "MAKE",
  "LAKE", "LEKE", "KEL", "LEK", "MAL", "LAM", "DİZ", "İZ", "DİN", "ZİN", "NİZ", "GÜNE",
  "ÜNE", "YAR", "SAY", "TER", "ERT", "TRE", "ENT", "REN", "NER", "PİK", "API", "PAI",
  "PEK", "KÖK", "LALE", "ŞALE", "ELA", "LEŞ", "ANNE", "NAN", "NEM", "ANE", "EMİ", "GİM",
  "YAY", "AYA", "AYI", "YAP", "ASET", "KASE", "BANT", "TANE"
];

const EXTRA_WORDS_EN = [
  "TREE", "STAR", "MOON", "WIND", "RAIN", "SNOW", "BIRD", "FISH", "WOLF", "BEAR",
  "LION", "BOOK", "CAKE", "OCEAN", "TRAIN", "FOREST", "CLOCK", "EAGLE", "PENCIL",
  "SOFT", "FORT", "REST", "LOCK", "GALE", "LAKE", "PINE", "PEN", "NICE", "CANOE", "ROOM",
  "FOR", "FRO", "ORF", "ROE", "ORE", "TOE", "SET", "NET", "TEN", "PET", "BET", "MET",
  "COL", "LOC", "OCK", "SOL", "COS", "AGE", "GEE", "LEG", "GEL", "ALE", "LEA", "EEL",
  "ACE", "CASE", "BOO", "OBOE", "KOOK", "OK", "LINE", "CONE", "ONE", "CAN", "EON", "ART",
  "TAR", "AIR", "RAN", "TAN", "TIN", "RAT", "ARTS", "SAT", "TAS", "MOOR", "OAR", "OR",
  "MO", "ROO", "MOO", "HOPE", "OPEN", "RING", "SPIN", "SIN", "PIG", "TAG", "GAP", "TRAP",
  "GOD", "GO", "DO", "WATER", "FALL", "RATE", "LEAF", "TEAR", "HIPS", "SIP", "HIP", "PISH"
];

function getLevelPuzzleSet(levelNumber, lang = "tr", previousMainWord = "") {
  const pool = lang === "en" ? CROSSWORD_SETS_EN : CROSSWORD_SETS_TR;
  const safePool = Array.isArray(pool) && pool.length > 0 ? pool : CROSSWORD_SETS_TR;
  const lvl = Math.max(1, Number(levelNumber) || 1);

  // Seviye arttikca daha uzun ana kelimeli setlere agirlik veren siralamayla doner
  const ordered = [...safePool].sort((a, b) => {
    const lenDiff = (a.mainWord || "").length - (b.mainWord || "").length;
    if (lvl < 5) return lenDiff;
    if (lvl < 15) return -lenDiff;
    return ((a.mainWord || "").charCodeAt(0) || 0) - ((b.mainWord || "").charCodeAt(0) || 0);
  });

  const cycleIndex = Math.floor((lvl - 1) / ordered.length);
  let idx = (lvl - 1 + cycleIndex * 3) % ordered.length;
  let chosen = ordered[idx];

  if (previousMainWord && chosen.mainWord === previousMainWord && ordered.length > 1) {
    idx = (idx + 1) % ordered.length;
    chosen = ordered[idx];
  }

  return {
    ...chosen,
    words: [...(chosen.words || [])]
  };
}