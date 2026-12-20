(function (root) {
'use strict';
// Kart paketleri. Her kart "emoji isim" biçiminde, | ile ayrılmış.
// Eski telefonlarda da görünsün diye Unicode 12 ve öncesi emojiler seçildi.
// Aynı emoji iki pakette kullanılmasın (iki paket birlikte seçilince tahtada ikiz kart olmasın).

const RAW = {
  hayvanlar: {
    name: 'Hayvanlar Alemi', emoji: '🐾',
    cards: '🐶 Köpek|🐱 Kedi|🐭 Fare|🐹 Hamster|🐰 Tavşan|🦊 Tilki|🐻 Ayı|🐼 Panda|🐨 Koala|🐯 Kaplan|🦁 Aslan|🐆 Leopar|🐮 İnek|🐷 Domuz|🐗 Yaban domuzu|🐸 Kurbağa|🐵 Maymun|🦍 Goril|🦧 Orangutan|🐔 Tavuk|🐓 Horoz|🐤 Civciv|🦃 Hindi|🐧 Penguen|🦉 Baykuş|🦆 Ördek|🦢 Kuğu|🦅 Kartal|🕊️ Güvercin|🦚 Tavus kuşu|🦩 Flamingo|🦜 Papağan|🐴 At|🦄 Tek boynuzlu at|🦓 Zebra|🦌 Geyik|🐐 Keçi|🐑 Koyun|🦙 Lama|🐫 Deve|🦒 Zürafa|🐘 Fil|🦏 Gergedan|🦛 Su aygırı|🦘 Kanguru|🐺 Kurt|🐿️ Sincap|🦔 Kirpi|🦇 Yarasa|🦦 Su samuru|🦥 Tembel hayvan|🦨 Kokarca|🦡 Porsuk|🦝 Rakun|🐊 Timsah|🐢 Kaplumbağa|🦎 Kertenkele|🐍 Yılan|🦖 T-Rex|🦕 Dinozor|🐙 Ahtapot|🦑 Kalamar|🦈 Köpekbalığı|🐬 Yunus|🐳 Balina|🐠 Tropik balık|🐡 Balon balığı|🦀 Yengeç|🦞 Istakoz|🦐 Karides|🐌 Salyangoz|🐝 Arı|🐞 Uğur böceği|🦋 Kelebek|🐛 Tırtıl|🐜 Karınca|🕷️ Örümcek|🦂 Akrep|🦗 Çekirge|🦟 Sivrisinek'
  },
  mutfak: {
    name: 'Mutfak & Yemek', emoji: '🍕',
    cards: '🍎 Elma|🍐 Armut|🍊 Portakal|🍋 Limon|🍌 Muz|🍉 Karpuz|🍈 Kavun|🍇 Üzüm|🍓 Çilek|🍒 Kiraz|🍑 Şeftali|🥭 Mango|🍍 Ananas|🥥 Hindistan cevizi|🥝 Kivi|🥑 Avokado|🍅 Domates|🥒 Salatalık|🌶️ Acı biber|🥕 Havuç|🌽 Mısır|🥦 Brokoli|🥬 Marul|🍆 Patlıcan|🧅 Soğan|🧄 Sarımsak|🥔 Patates|🍄 Mantar|🥜 Fıstık|🍞 Ekmek|🥖 Baget|🥐 Kruvasan|🥯 Simit|🧀 Peynir|🧈 Tereyağı|🥚 Yumurta|🍗 Tavuk budu|🥩 Biftek|🍕 Pizza|🍔 Hamburger|🌭 Sosisli|🍟 Patates kızartması|🥪 Sandviç|🌮 Tako|🌯 Dürüm|🥙 Döner|🧆 Falafel|🥗 Salata|🍝 Makarna|🍜 Erişte|🍚 Pilav|🥟 Mantı|🍢 Şiş kebap|🍣 Suşi|🍲 Çorba|🥧 Turta|🍦 Dondurma|🍩 Donut|🍪 Kurabiye|🧁 Kek|🎂 Doğum günü pastası|🍰 Dilim pasta|🍮 Krem karamel|🍫 Çikolata|🍭 Lolipop|🍬 Şeker|🍿 Patlamış mısır|🍯 Bal|🧇 Waffle|🥞 Pankek|🥠 Şans kurabiyesi|☕ Kahve|🍵 Çay|🥛 Süt|🧃 Meyve suyu|🥤 Meşrubat|🧊 Buz|🧂 Tuz|🥄 Kaşık|🍴 Çatal bıçak|🥢 Yemek çubukları'
  },
  karakterler: {
    name: 'İnsanlar & Meslekler', emoji: '🧑‍🚀',
    cards: '🧑‍⚕️ Doktor|🧑‍🏫 Öğretmen|🧑‍🍳 Aşçı|🧑‍🚒 İtfaiyeci|👮 Polis|🧑‍🚀 Astronot|🧑‍✈️ Pilot|🧑‍🌾 Çiftçi|🧑‍🔧 Tamirci|🧑‍🏭 Fabrika işçisi|🧑‍💼 Ofis çalışanı|🧑‍🎨 Ressam|🧑‍🎤 Şarkıcı|🧑‍💻 Yazılımcı|🧑‍🔬 Bilim insanı|🧑‍⚖️ Hakim|🧑‍🎓 Öğrenci|👷 İnşaat işçisi|💂 Muhafız|🕵️ Dedektif|💇 Kuaför|🤡 Palyaço|🤠 Kovboy|🤹 Hokkabaz|💃 Dansçı|🕺 Disko dansçısı|🎅 Noel Baba|🤶 Noel Anne|🤵 Damat|👰 Gelin|🤰 Hamile kadın|👶 Bebek|🧒 Çocuk|👴 Dede|👵 Nine|🧔 Sakallı adam|🧑‍🦰 Kızıl saçlı|🧑‍🦳 Ak saçlı|🧑‍🦲 Kel|👨‍👩‍👧 Aile|🧑‍🤝‍🧑 Arkadaşlar|🙋 El kaldıran|🤷 Omuz silken|🙇 Eğilip selam veren|🤳 Selfie çeken|🚶 Yürüyen kişi|🧍 Ayakta duran|🧎 Diz çöken|🛀 Banyo yapan|🛌 Uyuyan kişi'
  },
  ev: {
    name: 'Evdeki Eşyalar', emoji: '🛋️',
    cards: '🛏️ Yatak|🛋️ Kanepe|🪑 Sandalye|🚪 Kapı|🚿 Duş|🛁 Küvet|🚽 Tuvalet|🚰 Musluk|🧸 Oyuncak ayı|🖼️ Tablo|🕯️ Mum|🪔 Kandil|💡 Ampul|🔦 El feneri|📺 Televizyon|📱 Cep telefonu|☎️ Ev telefonu|📷 Fotoğraf makinesi|⏰ Çalar saat|⏳ Kum saati|☂️ Şemsiye|🧹 Süpürge|🧺 Çamaşır sepeti|🧽 Sünger|🧼 Sabun|🧴 Losyon|🧻 Tuvalet kağıdı|🪒 Tıraş bıçağı|🔑 Anahtar|🔒 Kilit|🍳 Tava|🍽️ Tabak|🥣 Kase|🧯 Yangın tüpü|🔨 Çekiç|🔧 İngiliz anahtarı|🔩 Cıvata|🪓 Balta|🧰 Alet çantası|🧷 Çengelli iğne|🧵 İplik|🧶 Yün yumağı|🔋 Pil|🔌 Fiş|📦 Koli|🗑️ Çöp kutusu|🛒 Alışveriş arabası|🧳 Bavul|🛎️ Masa zili|🧲 Mıknatıs'
  },
  yerler: {
    name: 'Ulaşım & Yerler', emoji: '🚀',
    cards: '🚗 Araba|🚕 Taksi|🚌 Otobüs|🚐 Minibüs|🚑 Ambulans|🚒 İtfaiye aracı|🚓 Polis arabası|🏎️ Yarış arabası|🚚 Kamyon|🚛 Tır|🚜 Traktör|🏍️ Motosiklet|🛵 Mobilet|🚲 Bisiklet|🛴 Scooter|🚂 Tren|🚋 Tramvay|🚇 Metro|🚠 Teleferik|🚁 Helikopter|✈️ Uçak|🚀 Roket|🛸 Uçan daire|⛵ Yelkenli|🚢 Gemi|⛴️ Feribot|🛥️ Sürat teknesi|🛶 Kano|⚓ Çapa|⛽ Benzin istasyonu|🚦 Trafik lambası|🚏 Otobüs durağı|🛤️ Demiryolu|🌉 Köprü|🎢 Hız treni|🎡 Dönme dolap|🏰 Kale|🗽 Özgürlük Heykeli|🗼 Kule|🗿 Moai heykeli|🏖️ Plaj|🏔️ Karlı dağ|🌋 Yanardağ|🏜️ Çöl|🏝️ Ada|🏞️ Milli park|⛺ Çadır|🏥 Hastane|🏫 Okul|🏠 Ev|🏚️ Terk edilmiş ev|🏙️ Şehir|🏛️ Müze|🏦 Banka|🏨 Otel|🏪 Market|🏭 Fabrika|🏗️ İnşaat alanı|🕌 Cami|⛪ Kilise|🎪 Sirk|🏟️ Stadyum|⛲ Çeşme'
  },
  spor: {
    name: 'Spor & Oyun', emoji: '⚽',
    cards: '⚽ Futbol|🏀 Basketbol|🏈 Amerikan futbolu|🏉 Ragbi|⚾ Beyzbol|🥎 Softbol|🎾 Tenis|🏐 Voleybol|🏓 Masa tenisi|🏸 Badminton|🏏 Kriket|🏑 Çim hokeyi|🏒 Buz hokeyi|🥌 Curling|🥏 Frizbi|🥊 Boks|🥋 Karate|🤼 Güreş|🤺 Eskrim|🏊 Yüzme|🤽 Sutopu|🤾 Hentbol|🏃 Koşu|🚴 Bisiklet yarışı|🚵 Dağ bisikleti|⛷️ Kayak|🏂 Snowboard|⛸️ Buz pateni|🛷 Kızak|🏄 Sörf|🚣 Kürek|🤿 Dalış|🪂 Paraşüt|🧗 Tırmanış|🏇 At yarışı|🏌️ Golf|🎳 Bowling|🏹 Okçuluk|🤸 Jimnastik|🧘 Yoga|🏋️ Halter|🛹 Kaykay|🎣 Balık tutma|🥅 Gol ağı|🏆 Kupa|🥇 Altın madalya|♟️ Satranç|🎯 Dart|🎱 Bilardo|🎲 Zar|🃏 İskambil|🧩 Yapboz|🀄 Mahjong'
  },
  doga: {
    name: 'Doğa & Bilim', emoji: '🪐',
    cards: '☀️ Güneş|🌙 Ay|⭐ Yıldız|🪐 Satürn|🌍 Dünya|☄️ Kuyruklu yıldız|🌌 Samanyolu|🛰️ Uydu|🌅 Gün doğumu|🌈 Gökkuşağı|☁️ Bulut|🌧️ Yağmur|⛈️ Fırtına|⚡ Şimşek|❄️ Kar tanesi|🌫️ Sis|🌪️ Hortum|🌀 Kasırga|🌊 Dalga|🔥 Ateş|💧 Su damlası|⛄ Kardan adam|🌵 Kaktüs|🌱 Fide|🌿 Ot|🌳 Ağaç|🌲 Çam ağacı|🌴 Palmiye|🍁 Akçaağaç yaprağı|🍂 Sonbahar yaprakları|🍀 Dört yapraklı yonca|🌾 Buğday|🌰 Kestane|🌻 Ayçiçeği|🌹 Gül|🥀 Solmuş gül|🌷 Lale|🌸 Kiraz çiçeği|🌼 Papatya|🌺 Hibiskus|💐 Buket|🐚 Deniz kabuğu|💎 Elmas|🔭 Teleskop|🔬 Mikroskop|🧪 Deney tüpü|🧫 Petri kabı|🦠 Mikrop|🧬 DNA|⚛️ Atom|🌡️ Termometre|⚖️ Terazi|🩺 Steteskop|💉 Şırınga|💊 İlaç|🩹 Yara bandı|🦴 Kemik|🧠 Beyin|🦷 Diş'
  },
  giyim: {
    name: 'Giyim & Aksesuar', emoji: '👗',
    cards: '👕 Tişört|👚 Bluz|👖 Kot pantolon|👗 Elbise|👔 Gömlek ve kravat|🧥 Mont|🥼 Önlük|🦺 Yelek|🧣 Atkı|🧤 Eldiven|🧦 Çorap|👟 Spor ayakkabı|👞 Klasik ayakkabı|👠 Topuklu ayakkabı|👡 Sandalet|👢 Çizme|🥾 Yürüyüş botu|🥿 Babet|🩰 Bale ayakkabısı|👒 Hasır şapka|🎩 Silindir şapka|🧢 Kep|⛑️ Kurtarma kaskı|👓 Gözlük|🕶️ Güneş gözlüğü|🥽 Koruyucu gözlük|💍 Yüzük|📿 Tespih|💄 Ruj|💅 Oje|👜 El çantası|👛 Cüzdan|👝 Küçük çanta|💼 Evrak çantası|⌚ Kol saati|👙 Bikini|🩱 Mayo|🩳 Şort|🩲 Külot|👘 Kimono|🥻 Sari|🎀 Kurdele'
  },
  eglence: {
    name: 'Müzik & Eğlence', emoji: '🎉',
    cards: '🎸 Gitar|🎹 Piyano|🥁 Davul|🎺 Trompet|🎷 Saksafon|🎻 Keman|🪕 Banjo|🎤 Mikrofon|🎧 Kulaklık|📻 Radyo|🎼 Nota|💿 CD|📼 Video kaset|🎬 Klaket|🎥 Kamera|🎞️ Film şeridi|📽️ Projektör|🎟️ Bilet|🎭 Tiyatro maskeleri|🎨 Resim paleti|🖌️ Fırça|🎠 Atlıkarınca|🎮 Oyun kolu|🕹️ Joystick|🎰 Slot makinesi|🪀 Yo-yo|🪁 Uçurtma|🎈 Balon|🎁 Hediye|🎉 Konfeti|🎊 Konfeti topu|🎆 Havai fişek|🎇 Maytap|🧨 Torpil|🎄 Yılbaşı ağacı|🎐 Rüzgar çanı|🏮 Kağıt fener'
  },
  masal: {
    name: 'Masal & Fantastik', emoji: '🐉',
    cards: '🧙 Büyücü|🧚 Peri|🧜 Deniz kızı|🧞 Cin|🧛 Vampir|🧟 Zombi|🧝 Elf|👻 Hayalet|🤖 Robot|👽 Uzaylı|👾 Uzay canavarı|👹 Dev|😈 Şeytan|👼 Melek|🦸 Süper kahraman|🦹 Kötü adam|🤴 Prens|👸 Prenses|🐉 Ejderha|🔮 Kristal küre|🗡️ Hançer|⚔️ Kılıçlar|🛡️ Kalkan|👑 Taç|📜 Parşömen|🗝️ Eski anahtar|⚗️ Simya şişesi|🏺 Antik vazo|🕸️ Örümcek ağı|⚰️ Tabut|💀 Kurukafa|🎃 Balkabağı feneri|🌕 Dolunay|🌠 Kayan yıldız|✨ Sihirli pırıltı|🧿 Nazar boncuğu|🏴‍☠️ Korsan|🏯 Japon şatosu|💰 Hazine kesesi'
  },
  suratlar: {
    name: 'Suratlar & Duygular', emoji: '😀',
    cards: '😀 Sırıtan|😂 Gülmekten ağlayan|🙂 Gülümseyen|😉 Göz kırpan|😍 Aşık|🥰 Sevgi dolu|😘 Öpücük atan|😋 Lezzetli diyen|😜 Dil çıkaran|🤪 Çılgın|🤑 Para canlısı|🤗 Sarılan|🤭 Kıkırdayan|🤫 Sus diyen|🤔 Düşünen|🤐 Ağzı fermuarlı|🤨 Şüpheci|😐 İfadesiz|🙄 Göz deviren|😏 Sinsi gülen|😬 Gergin|🤥 Yalancı|😌 Rahatlamış|😔 Mahzun|😪 Uykulu|🤤 Salyası akan|😴 Uyuyan|😷 Maskeli|🤒 Ateşli|🤕 Kafası sargılı|🤢 Midesi bulanan|🤧 Hapşıran|🥵 Sıcaktan bunalan|🥶 Donan|🥴 Sersem|😵 Başı dönen|🤯 Kafası patlayan|🥳 Partici|😎 Havalı|🤓 İnek öğrenci|🧐 Monokllü|😕 Kafası karışık|😟 Endişeli|😮 Ağzı açık|😲 Hayretler içinde|😳 Kızaran|🥺 Yalvaran|😢 Ağlayan|😭 Hüngür hüngür|😱 Çığlık atan|😤 Burnundan soluyan|😡 Kızgın|🤬 Küfreden|😇 Melek yüzlü|🥱 Esneyen|🤩 Hayran|💩 Kaka|🙈 Görmeyen maymun|🙉 Duymayan maymun|🙊 Konuşmayan maymun'
  },
  okul: {
    name: 'Okul & Ofis', emoji: '✏️',
    cards: '✏️ Kurşun kalem|🖊️ Tükenmez kalem|🖋️ Dolma kalem|🖍️ Pastel boya|📏 Cetvel|📐 Gönye|✂️ Makas|📎 Ataş|📌 Raptiye|📒 Defter|🗒️ Bloknot|📚 Kitaplar|🔖 Ayraç|📝 Not|🗂️ Klasör|📁 Dosya|🗄️ Dosya dolabı|📅 Takvim|📋 Not panosu|🧮 Abaküs|💻 Dizüstü bilgisayar|🖥️ Masaüstü bilgisayar|⌨️ Klavye|🖱️ Bilgisayar faresi|🖨️ Yazıcı|📠 Faks|💾 Disket|🔍 Büyüteç|✉️ Mektup|📮 Posta kutusu|📰 Gazete|🏷️ Etiket|📊 Grafik|🌐 Dünya küresi|🗺️ Harita|🧭 Pusula|🎒 Okul çantası|🎓 Mezuniyet kepi|🔔 Zil|🗳️ Oy sandığı|📢 Megafon'
  },
};

const PACKS = {};
for (const [key, p] of Object.entries(RAW)) {
  const seen = new Set();
  const cards = [];
  for (const s of p.cards.split('|')) {
    const i = s.indexOf(' ');
    const card = { e: s.slice(0, i), n: s.slice(i + 1).trim() };
    if (!seen.has(card.n)) { seen.add(card.n); cards.push(card); }
  }
  PACKS[key] = { name: p.name, emoji: p.emoji, cards };
}

if (typeof module !== 'undefined' && module.exports) module.exports = PACKS;
else root.ANV_PACKS = PACKS;
})(typeof self !== 'undefined' ? self : this);
