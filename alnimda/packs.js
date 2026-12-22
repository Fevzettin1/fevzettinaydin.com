(function (root) {
'use strict';
// Kart paketleri. Her kart "emoji isim" biçiminde, | ile ayrılmış.
// Eski telefonlarda da görünsün diye Unicode 12 ve öncesi emojiler seçildi.
// Aynı emoji iki pakette olabilir: motor tahtaya aynı isimli ya da aynı emojili iki kart koymaz.
// Emoji yerine "dosya.jpg" yazılırsa public/unluler/ klasöründeki fotoğraf kullanılır.

const RAW = {
  hayvanlar: {
    name: 'Hayvanlar', emoji: '🐾',
    cards: '🐶 Köpek|🐱 Kedi|🐭 Fare|🐹 Hamster|🐰 Tavşan|🦊 Tilki|🐻 Ayı|🐼 Panda|🐨 Koala|🐯 Kaplan|🦁 Aslan|🐆 Leopar|🐮 İnek|🐷 Domuz|🐗 Yaban domuzu|🐸 Kurbağa|🐵 Maymun|🦍 Goril|🦧 Orangutan|🐔 Tavuk|🐓 Horoz|🐤 Civciv|🦃 Hindi|🐧 Penguen|🦉 Baykuş|🦆 Ördek|🦢 Kuğu|🦅 Kartal|🕊️ Güvercin|🦚 Tavus kuşu|🦩 Flamingo|🦜 Papağan|🐴 At|🦄 Tek boynuzlu at|🦓 Zebra|🦌 Geyik|🐐 Keçi|🐑 Koyun|🦙 Lama|🐫 Deve|🦒 Zürafa|🐘 Fil|🦏 Gergedan|🦛 Su aygırı|🦘 Kanguru|🐺 Kurt|🐿️ Sincap|🦔 Kirpi|🦇 Yarasa|🦦 Su samuru|🦥 Tembel hayvan|🦨 Kokarca|🦡 Porsuk|🦝 Rakun|🐊 Timsah|🐢 Kaplumbağa|🦎 Kertenkele|🐍 Yılan|🦖 T-Rex|🦕 Dinozor|🐙 Ahtapot|🦑 Kalamar|🦈 Köpekbalığı|🐬 Yunus|🐳 Balina|🐠 Tropik balık|🐡 Balon balığı|🦀 Yengeç|🦞 Istakoz|🦐 Karides|🐌 Salyangoz|🐝 Arı|🐞 Uğur böceği|🦋 Kelebek|🐛 Tırtıl|🐜 Karınca|🕷️ Örümcek|🦂 Akrep|🦗 Çekirge|🦟 Sivrisinek'
  },
  unluler: {
    name: 'Ünlüler', emoji: '🌟',
    cards: 'sezen-aksu.jpg Sezen Aksu|baris-manco.jpg Barış Manço|sener-sen.jpg Şener Şen|cem-yilmaz.jpg Cem Yılmaz|haluk-bilginer.jpg Haluk Bilginer|kivanc-tatlitug.jpg Kıvanç Tatlıtuğ|beren-saat.jpg Beren Saat|hadise.jpg Hadise|ajda-pekkan.jpg Ajda Pekkan|ibrahim-tatlises.jpg İbrahim Tatlıses|arda-guler.jpg Arda Güler|hakan-calhanoglu.jpg Hakan Çalhanoğlu|arda-turan.jpg Arda Turan|fatih-terim.jpg Fatih Terim|hidayet-turkoglu.jpg Hidayet Türkoğlu|alperen-sengun.jpg Alperen Şengün|orhan-pamuk.jpg Orhan Pamuk|aziz-sancar.jpg Aziz Sancar|turkan-soray.jpg Türkan Şoray|tuba-buyukustun.jpg Tuba Büyüküstün|burak-ozcivit.jpg Burak Özçivit|hande-ercel.jpg Hande Erçel|serenay-sarikaya.jpg Serenay Sarıkaya|acun-ilicali.jpg Acun Ilıcalı|sebnem-ferah.jpg Şebnem Ferah|mabel-matiz.jpg Mabel Matiz|kenan-imirzalioglu.jpg Kenan İmirzalıoğlu|cagatay-ulusoy.jpg Çağatay Ulusoy|halit-ergenc.jpg Halit Ergenç|can-yaman.jpg Can Yaman|nusret-gokce.jpg Nusret Gökçe|yusuf-dikec.jpg Yusuf Dikeç|sertab-erener.jpg Sertab Erener|haluk-levent.jpg Haluk Levent|ebrar-karakurt.jpg Ebrar Karakurt|melissa-vargas.jpg Melissa Vargas|zehra-gunes.jpg Zehra Güneş|tarik-akan.jpg Tarık Akan|aleyna-tilki.jpg Aleyna Tilki|tarkan.jpg Tarkan|lionel-messi.jpg Lionel Messi|cristiano-ronaldo.jpg Cristiano Ronaldo|kylian-mbappe.jpg Kylian Mbappé|neymar.jpg Neymar|erling-haaland.jpg Erling Haaland|lebron-james.jpg LeBron James|michael-jordan.jpg Michael Jordan|roger-federer.jpg Roger Federer|serena-williams.jpg Serena Williams|usain-bolt.jpg Usain Bolt|michael-jackson.jpg Michael Jackson|madonna.jpg Madonna|beyonce.jpg Beyoncé|rihanna.jpg Rihanna|taylor-swift.jpg Taylor Swift|shakira.jpg Shakira|ed-sheeran.jpg Ed Sheeran|billie-eilish.jpg Billie Eilish|lady-gaga.jpg Lady Gaga|adele.jpg Adele|justin-bieber.jpg Justin Bieber|ariana-grande.jpg Ariana Grande|eminem.jpg Eminem|elvis-presley.jpg Elvis Presley|freddie-mercury.jpg Freddie Mercury|leonardo-dicaprio.jpg Leonardo DiCaprio|brad-pitt.jpg Brad Pitt|angelina-jolie.jpg Angelina Jolie|tom-cruise.jpg Tom Cruise|johnny-depp.jpg Johnny Depp|will-smith.jpg Will Smith|scarlett-johansson.jpg Scarlett Johansson|emma-watson.jpg Emma Watson|daniel-radcliffe.jpg Daniel Radcliffe|dwayne-johnson.jpg Dwayne Johnson|keanu-reeves.jpg Keanu Reeves|robert-downey-jr.jpg Robert Downey Jr.|morgan-freeman.jpg Morgan Freeman|jackie-chan.jpg Jackie Chan|zendaya.jpg Zendaya|tom-holland.jpg Tom Holland|marilyn-monroe.jpg Marilyn Monroe|charlie-chaplin.jpg Charlie Chaplin|albert-einstein.jpg Albert Einstein|elon-musk.jpg Elon Musk|bill-gates.jpg Bill Gates|steve-jobs.jpg Steve Jobs|mrbeast.jpg MrBeast|gordon-ramsay.jpg Gordon Ramsay|rowan-atkinson.jpg Rowan Atkinson'
  },
  meslekler: {
    name: 'Meslekler', emoji: '🧑‍🚒',
    cards: '🧑‍⚕️ Doktor|💉 Hemşire|🦷 Diş hekimi|💊 Eczacı|🐾 Veteriner|🧠 Psikolog|🧑‍🏫 Öğretmen|🧑‍🍳 Aşçı|🍽️ Garson|☕ Barista|🥖 Fırıncı|🥩 Kasap|🧑‍🚒 İtfaiyeci|👮 Polis|🕵️ Dedektif|🛡️ Güvenlik görevlisi|🧑‍⚖️ Hakim|⚖️ Avukat|🧑‍🚀 Astronot|🧑‍✈️ Pilot|🧳 Kabin memuru|⚓ Denizci|🎣 Balıkçı|🚕 Taksi şoförü|🚚 Kamyon şoförü|🚂 Makinist|🧑‍🌾 Çiftçi|🐝 Arıcı|💐 Çiçekçi|🧑‍🔧 Oto tamircisi|🧑‍🏭 Kaynakçı|👷 İnşaat işçisi|⛏️ Madenci|🔨 Marangoz|🔌 Elektrikçi|🚰 Tesisatçı|📐 Mimar|🧑‍💻 Yazılımcı|🧑‍🔬 Kimyager|🔭 Astronom|🏺 Arkeolog|🧮 Muhasebeci|🧑‍💼 Sekreter|📈 Borsacı|📰 Gazeteci|🎙️ Spiker|📚 Kütüphaneci|✍️ Yazar|📮 Postacı|🧑‍🎨 Ressam|🧑‍🎤 Şarkıcı|🎹 Piyanist|🎧 DJ|💃 Dansçı|🎭 Oyuncu|🎬 Yönetmen|📷 Fotoğrafçı|⚽ Futbolcu|🤡 Palyaço|🎩 Sihirbaz|💇 Kuaför|💈 Berber|💄 Makyöz|🧵 Terzi|👞 Ayakkabıcı|💎 Kuyumcu|🛎️ Resepsiyonist|🧹 Temizlik görevlisi'
  },
  yiyecekler: {
    name: 'Yiyecekler', emoji: '🍕',
    cards: '🍎 Elma|🍐 Armut|🍊 Portakal|🍋 Limon|🍌 Muz|🍉 Karpuz|🍈 Kavun|🍇 Üzüm|🍓 Çilek|🍒 Kiraz|🍑 Şeftali|🥭 Mango|🍍 Ananas|🥥 Hindistan cevizi|🥝 Kivi|🥑 Avokado|🍅 Domates|🥒 Salatalık|🌶️ Acı biber|🥕 Havuç|🌽 Mısır|🥦 Brokoli|🥬 Marul|🍆 Patlıcan|🧅 Soğan|🧄 Sarımsak|🥔 Patates|🍄 Mantar|🥜 Fıstık|🍞 Ekmek|🥖 Baget|🥐 Kruvasan|🥯 Simit|🧀 Peynir|🧈 Tereyağı|🥚 Yumurta|🍗 Tavuk budu|🥩 Biftek|🍕 Pizza|🍔 Hamburger|🌭 Sosisli|🍟 Patates kızartması|🥪 Sandviç|🌮 Tako|🌯 Dürüm|🥙 Döner|🧆 Falafel|🥗 Salata|🍝 Makarna|🍜 Erişte|🍚 Pilav|🥟 Mantı|🍢 Şiş kebap|🍣 Suşi|🍲 Çorba|🥧 Turta|🍦 Dondurma|🍩 Donut|🍪 Kurabiye|🧁 Kek|🎂 Doğum günü pastası|🍰 Dilim pasta|🍮 Krem karamel|🍫 Çikolata|🍭 Lolipop|🍬 Şeker|🍿 Patlamış mısır|🍯 Bal|🧇 Waffle|🥞 Pankek|🥠 Şans kurabiyesi|🧂 Tuz'
  },
  ev: {
    name: 'Ev Eşyaları', emoji: '🛋️',
    cards: '🛏️ Yatak|🛋️ Kanepe|🪑 Sandalye|🚪 Kapı|🚿 Duş|🛁 Küvet|🚽 Tuvalet|🚰 Musluk|🧸 Oyuncak ayı|🖼️ Tablo|🕯️ Mum|🪔 Kandil|💡 Ampul|🔦 El feneri|📺 Televizyon|📱 Cep telefonu|☎️ Ev telefonu|📷 Fotoğraf makinesi|⏰ Çalar saat|⏳ Kum saati|☂️ Şemsiye|🧹 Süpürge|🧺 Çamaşır sepeti|🧽 Sünger|🧼 Sabun|🧴 Losyon|🧻 Tuvalet kağıdı|🪒 Tıraş bıçağı|🔑 Anahtar|🔒 Kilit|🍳 Tava|🍽️ Tabak|🥣 Kase|🧯 Yangın tüpü|🔨 Çekiç|🔧 İngiliz anahtarı|🔩 Cıvata|🪓 Balta|🧰 Alet çantası|🧷 Çengelli iğne|🧵 İplik|🧶 Yün yumağı|🔋 Pil|🔌 Fiş|🗑️ Çöp kutusu|🧲 Mıknatıs|🥄 Kaşık|🍴 Çatal bıçak|🥢 Yemek çubukları'
  },
  tasitlar: {
    name: 'Taşıtlar', emoji: '🚗',
    cards: '🚗 Araba|🚕 Taksi|🚌 Otobüs|🚐 Minibüs|🚑 Ambulans|🚒 İtfaiye aracı|🚓 Polis arabası|🏎️ Yarış arabası|🚚 Kamyon|🚛 Tır|🚜 Traktör|🏍️ Motosiklet|🛵 Mobilet|🚲 Bisiklet|🛴 Scooter|🚂 Tren|🚋 Tramvay|🚇 Metro|🚠 Teleferik|🚁 Helikopter|✈️ Uçak|🚀 Roket|🛸 Uçan daire|⛵ Yelkenli|🚢 Gemi|⛴️ Feribot|🛥️ Sürat teknesi|🛶 Kano|🚎 Troleybüs|🚙 Cip|🚞 Dağ treni|🚝 Monoray|🚄 Hızlı tren|🛺 Tuk tuk|🛩️ Pervaneli uçak|🛳️ Yolcu gemisi|🛷 Kızak|🦽 Tekerlekli sandalye'
  },
  mekanlar: {
    name: 'Mekânlar', emoji: '🏰',
    cards: '⛽ Benzin istasyonu|🚏 Otobüs durağı|🌉 Köprü|🏰 Kale|🗼 Kule|🏖️ Plaj|🏔️ Karlı dağ|🌋 Yanardağ|🏜️ Çöl|🏝️ Ada|🏞️ Milli park|🏥 Hastane|🏫 Okul|🏠 Ev|🏚️ Terk edilmiş ev|🏙️ Şehir|🏛️ Müze|🏦 Banka|🏨 Otel|🏪 Market|🏭 Fabrika|🏗️ İnşaat alanı|🕌 Cami|⛪ Kilise|🎪 Sirk|🏟️ Stadyum|⛺ Kamp alanı|⛲ Meydan|🎡 Lunapark|🏯 Japon şatosu|🕋 Kâbe|🏬 Alışveriş merkezi|🏤 Postane|🕍 Sinagog|🛕 Hindu tapınağı|⛩️ Japon tapınağı|💒 Nikâh salonu'
  },
  spor: {
    name: 'Sporlar', emoji: '⚽',
    cards: '⚽ Futbol|🏀 Basketbol|🏈 Amerikan futbolu|🏉 Ragbi|⚾ Beyzbol|🥎 Softbol|🎾 Tenis|🏐 Voleybol|🏓 Masa tenisi|🏸 Badminton|🏏 Kriket|🏑 Çim hokeyi|🏒 Buz hokeyi|🥌 Curling|🥏 Frizbi|🥊 Boks|🥋 Karate|🤼 Güreş|🤺 Eskrim|🏊 Yüzme|🤽 Sutopu|🤾 Hentbol|🏃 Koşu|🚴 Bisiklet yarışı|🚵 Dağ bisikleti|⛷️ Kayak|🏂 Snowboard|⛸️ Buz pateni|🛷 Kızak|🏄 Sörf|🚣 Kürek|🤿 Dalış|🪂 Paraşüt|🧗 Tırmanış|🏇 At yarışı|🏌️ Golf|🎳 Bowling|🏹 Okçuluk|🤸 Jimnastik|🧘 Yoga|🏋️ Halter|🛹 Kaykay|🎣 Balık tutma'
  },
  oyunlar: {
    name: 'Oyun', emoji: '🎲',
    cards: '♟️ Satranç|🎯 Dart|🎱 Bilardo|🎲 Zar|🃏 İskambil|🧩 Yapboz|🀄 Mahjong|🎠 Atlıkarınca|🎮 Oyun kolu|🕹️ Joystick|🎰 Slot makinesi|🪀 Yo-yo|🪁 Uçurtma|🎈 Balon|🧸 Oyuncak ayı|🎢 Hız treni|🎳 Bowling|🥏 Frizbi|👾 Uzay oyunu|🔫 Su tabancası|🤖 Oyuncak robot|🚂 Oyuncak tren|🏎️ Oyuncak araba|🏖️ Kumdan kale|🎨 Boyama|🧱 Yapı blokları|🎡 Dönme dolap|🙈 Saklambaç|🏃 Ebelemece|🗺️ Hazine avı|🎭 Sessiz sinema|✂️ Taş kâğıt makas|🧠 Bilgi yarışması|🔤 Kelime oyunu|🔢 Sudoku|⭕ XOX|🎟️ Tombala|⚫ Dama'
  },
  doga: {
    name: 'Doğa', emoji: '🌿',
    cards: '☀️ Güneş|🌙 Ay|⭐ Yıldız|🪐 Satürn|🌍 Dünya|☄️ Kuyruklu yıldız|🌌 Samanyolu|🌅 Gün doğumu|🌈 Gökkuşağı|☁️ Bulut|🌧️ Yağmur|⛈️ Fırtına|⚡ Şimşek|❄️ Kar tanesi|🌫️ Sis|🌪️ Hortum|🌀 Kasırga|🌊 Dalga|🔥 Ateş|💧 Su damlası|🌵 Kaktüs|🌱 Fide|🌿 Ot|🌳 Ağaç|🌲 Çam ağacı|🌴 Palmiye|🍁 Akçaağaç yaprağı|🍂 Sonbahar yaprakları|🍀 Dört yapraklı yonca|🌾 Buğday|🌰 Kestane|🌻 Ayçiçeği|🌹 Gül|🥀 Solmuş gül|🌷 Lale|🌸 Kiraz çiçeği|🌼 Papatya|🌺 Hibiskus|🐚 Deniz kabuğu'
  },
  giyim: {
    name: 'Giysiler', emoji: '👗',
    cards: '👕 Tişört|👚 Bluz|👖 Kot pantolon|👗 Elbise|👔 Gömlek ve kravat|🧥 Mont|🥼 Önlük|🦺 Yelek|🧣 Atkı|🧤 Eldiven|🧦 Çorap|👟 Spor ayakkabı|👞 Klasik ayakkabı|👠 Topuklu ayakkabı|👡 Sandalet|👢 Çizme|🥾 Yürüyüş botu|🥿 Babet|🩰 Bale ayakkabısı|👒 Hasır şapka|🎩 Silindir şapka|🧢 Kep|⛑️ Kurtarma kaskı|👙 Bikini|🩱 Mayo|🩳 Şort|🩲 Külot|👘 Kimono|🥻 Sari|🎽 Atlet|🥋 Karate kıyafeti|👰 Gelinlik|🤵 Smokin|🧕 Başörtüsü|👳 Sarık|🎓 Mezuniyet kepi|🕴️ Takım elbise|🛌 Pijama|🧶 Örgü kazak'
  },
  muzik: {
    name: 'Müzik', emoji: '🎵',
    cards: '🎸 Gitar|🎹 Piyano|🥁 Davul|🎺 Trompet|🎷 Saksafon|🎻 Keman|🪕 Banjo|🎤 Mikrofon|🎧 Kulaklık|📻 Radyo|🎼 Nota|💿 CD|🎙️ Stüdyo mikrofonu|🎚️ Ses mikseri|🔊 Hoparlör|🔔 Zil|📯 Boru|🎵 Melodi|🎛️ DJ masası|📀 Plak|📼 Kaset|🧑‍🎤 Şarkıcı|💃 Dans|🕺 Disko|🎫 Konser bileti|🏟️ Stadyum konseri|👏 Alkış|🎭 Opera|🩰 Bale|📱 Müzik uygulaması|🎬 Müzik klibi|🏆 Müzik ödülü|🤘 Rock müzik|🗣️ Rap müzik|🤠 Country müzik|🌙 Ninni|🎂 Doğum günü şarkısı|🎉 Müzik festivali'
  },
  masal: {
    name: 'Masal Karakterleri', emoji: '🐉',
    cards: '🧙 Büyücü|🧚 Peri|🧜 Deniz kızı|🧞 Cin|🧛 Vampir|🧟 Zombi|🧝 Elf|👻 Hayalet|🤖 Robot|👽 Uzaylı|👾 Uzay canavarı|👹 Dev|😈 Şeytan|👼 Melek|🦸 Süper kahraman|🦹 Kötü adam|🤴 Prens|👸 Prenses|🐉 Ejderha|🦄 Tek boynuzlu at|💀 İskelet|👺 Goblin|⛄ Kardan adam|🐺 Kötü kurt|🐸 Kurbağa prens|👵 Büyükanne|🎅 Noel Baba|🐷 Küçük domuz|🦊 Kurnaz tilki|🦆 Çirkin ördek yavrusu|🤥 Pinokyo|🐢 Yarışçı kaplumbağa|🐰 Uykucu tavşan|🐜 Çalışkan karınca|🦗 Ağustos böceği|👧 Kırmızı başlıklı kız|👨‍🦲 Keloğlan|🐱 Çizmeli kedi|🧔 Cüce|🏹 Robin Hood|🏴‍☠️ Korsan'
  },
  suratlar: {
    name: 'Yüz İfadeleri', emoji: '😀',
    cards: '😀 Sırıtan|😂 Gülmekten ağlayan|🙂 Gülümseyen|😉 Göz kırpan|😍 Aşık|🥰 Sevgi dolu|😘 Öpücük atan|😋 Lezzetli diyen|😜 Dil çıkaran|🤪 Çılgın|🤑 Para canlısı|🤗 Sarılan|🤭 Kıkırdayan|🤫 Sus diyen|🤔 Düşünen|🤐 Ağzı fermuarlı|🤨 Şüpheci|😐 İfadesiz|🙄 Göz deviren|😏 Sinsi gülen|😬 Gergin|🤥 Yalancı|😌 Rahatlamış|😔 Mahzun|😪 Uykulu|🤤 Salyası akan|😴 Uyuyan|😷 Maskeli|🤒 Ateşli|🤕 Kafası sargılı|🤢 Midesi bulanan|🤧 Hapşıran|🥵 Sıcaktan bunalan|🥶 Donan|🥴 Sersem|😵 Başı dönen|🤯 Kafası patlayan|🥳 Partici|😎 Havalı|🤓 İnek öğrenci|🧐 Monokllü|😕 Kafası karışık|😟 Endişeli|😮 Ağzı açık|😲 Hayretler içinde|😳 Kızaran|🥺 Yalvaran|😢 Ağlayan|😭 Hüngür hüngür|😱 Çığlık atan|😤 Burnundan soluyan|😡 Kızgın|🤬 Küfreden|😇 Melek yüzlü|🥱 Esneyen|🤩 Hayran'
  },
  okul: {
    name: 'Okul Eşyaları', emoji: '✏️',
    cards: '✏️ Kurşun kalem|🖊️ Tükenmez kalem|🖋️ Dolma kalem|🖍️ Pastel boya|📏 Cetvel|📐 Gönye|✂️ Makas|📎 Ataş|📌 Raptiye|📒 Defter|🗒️ Bloknot|📚 Kitaplar|🔖 Ayraç|🗂️ Klasör|📁 Dosya|📅 Takvim|📋 Not panosu|🧮 Abaküs|💻 Dizüstü bilgisayar|🖥️ Masaüstü bilgisayar|⌨️ Klavye|🖱️ Bilgisayar faresi|💾 Disket|🔍 Büyüteç|📊 Grafik|🌐 Dünya küresi|🗺️ Harita|🧭 Pusula|🎒 Okul çantası|🔔 Zil|🧪 Deney tüpü|🔬 Mikroskop|🎨 Boya paleti|🖌️ Resim fırçası|🪑 Sıra|🥤 Suluk|🍱 Beslenme kutusu|📖 Sözlük|📜 Diploma'
  },
};

const PACKS = {};
for (const [key, p] of Object.entries(RAW)) {
  const seen = new Set();
  const cards = [];
  for (const s of p.cards.split('|')) {
    const i = s.indexOf(' ');
    const pic = s.slice(0, i), n = s.slice(i + 1).trim();
    const card = pic.endsWith('.jpg') ? { e: '', img: pic, n } : { e: pic, n };
    if (!seen.has(card.n)) { seen.add(card.n); cards.push(card); }
  }
  PACKS[key] = { name: p.name, emoji: p.emoji, cards };
}

if (typeof module !== 'undefined' && module.exports) module.exports = PACKS;
else root.ANV_PACKS = PACKS;
})(typeof self !== 'undefined' ? self : this);
