(function (root) {
'use strict';
// Kart paketleri. Her kart "emoji isim" biçiminde, | ile ayrılmış.
// Eski telefonlarda da görünsün diye Unicode 12 ve öncesi emojiler seçildi.
// Aynı emoji iki pakette olabilir: motor tahtaya aynı isimli ya da aynı emojili iki kart koymaz.
// Emoji yerine "dosya.jpg" yazılırsa public/unluler/ klasöründeki fotoğraf kullanılır ("diziler/dosya.jpg" ise public/diziler/).

const RAW = {
  hayvanlar: {
    name: 'Hayvanlar', emoji: '🐾',
    cards: '🐶 Köpek|🐱 Kedi|🐭 Fare|🐹 Hamster|🐰 Tavşan|🦊 Tilki|🐻 Ayı|🐼 Panda|🐨 Koala|🐯 Kaplan|🦁 Aslan|🐆 Leopar|🐮 İnek|🐷 Domuz|🐗 Yaban domuzu|🐸 Kurbağa|🐵 Maymun|🦍 Goril|🦧 Orangutan|🐔 Tavuk|🐓 Horoz|🐤 Civciv|🦃 Hindi|🐧 Penguen|🦉 Baykuş|🦆 Ördek|🦢 Kuğu|🦅 Kartal|🕊️ Güvercin|🦚 Tavus kuşu|🦩 Flamingo|🦜 Papağan|🐴 At|🦄 Tek boynuzlu at|🦓 Zebra|🦌 Geyik|🐐 Keçi|🐑 Koyun|🦙 Lama|🐫 Deve|🦒 Zürafa|🐘 Fil|🦏 Gergedan|🦛 Su aygırı|🦘 Kanguru|🐺 Kurt|🐿️ Sincap|🦔 Kirpi|🦇 Yarasa|🦦 Su samuru|🦥 Tembel hayvan|🦨 Kokarca|🦡 Porsuk|🦝 Rakun|🐊 Timsah|🐢 Kaplumbağa|🦎 Kertenkele|🐍 Yılan|🦖 T-Rex|🦕 Dinozor|🐙 Ahtapot|🦑 Kalamar|🦈 Köpekbalığı|🐬 Yunus|🐳 Balina|🐠 Tropik balık|🐡 Balon balığı|🦀 Yengeç|🦞 Istakoz|🦐 Karides|🐌 Salyangoz|🐝 Arı|🐞 Uğur böceği|🦋 Kelebek|🐛 Tırtıl|🐜 Karınca|🕷️ Örümcek|🦂 Akrep|🦗 Çekirge|🦟 Sivrisinek'
  },
  unluler: {
    name: 'Ünlüler', emoji: '🌟',
    cards: 'sezen-aksu.jpg Sezen Aksu|baris-manco.jpg Barış Manço|sener-sen.jpg Şener Şen|cem-yilmaz.jpg Cem Yılmaz|haluk-bilginer.jpg Haluk Bilginer|kivanc-tatlitug.jpg Kıvanç Tatlıtuğ|beren-saat.jpg Beren Saat|hadise.jpg Hadise|ajda-pekkan.jpg Ajda Pekkan|ibrahim-tatlises.jpg İbrahim Tatlıses|arda-guler.jpg Arda Güler|hakan-calhanoglu.jpg Hakan Çalhanoğlu|arda-turan.jpg Arda Turan|fatih-terim.jpg Fatih Terim|hidayet-turkoglu.jpg Hidayet Türkoğlu|alperen-sengun.jpg Alperen Şengün|orhan-pamuk.jpg Orhan Pamuk|aziz-sancar.jpg Aziz Sancar|turkan-soray.jpg Türkan Şoray|tuba-buyukustun.jpg Tuba Büyüküstün|burak-ozcivit.jpg Burak Özçivit|hande-ercel.jpg Hande Erçel|serenay-sarikaya.jpg Serenay Sarıkaya|acun-ilicali.jpg Acun Ilıcalı|sebnem-ferah.jpg Şebnem Ferah|mabel-matiz.jpg Mabel Matiz|kenan-imirzalioglu.jpg Kenan İmirzalıoğlu|cagatay-ulusoy.jpg Çağatay Ulusoy|halit-ergenc.jpg Halit Ergenç|can-yaman.jpg Can Yaman|nusret-gokce.jpg Nusret Gökçe|yusuf-dikec.jpg Yusuf Dikeç|sertab-erener.jpg Sertab Erener|haluk-levent.jpg Haluk Levent|ebrar-karakurt.jpg Ebrar Karakurt|melissa-vargas.jpg Melissa Vargas|zehra-gunes.jpg Zehra Güneş|tarik-akan.jpg Tarık Akan|aleyna-tilki.jpg Aleyna Tilki|tarkan.jpg Tarkan|lionel-messi.jpg Lionel Messi|cristiano-ronaldo.jpg Cristiano Ronaldo|kylian-mbappe.jpg Kylian Mbappé|neymar.jpg Neymar|erling-haaland.jpg Erling Haaland|lebron-james.jpg LeBron James|michael-jordan.jpg Michael Jordan|roger-federer.jpg Roger Federer|serena-williams.jpg Serena Williams|usain-bolt.jpg Usain Bolt|michael-jackson.jpg Michael Jackson|madonna.jpg Madonna|beyonce.jpg Beyoncé|rihanna.jpg Rihanna|taylor-swift.jpg Taylor Swift|shakira.jpg Shakira|ed-sheeran.jpg Ed Sheeran|billie-eilish.jpg Billie Eilish|lady-gaga.jpg Lady Gaga|adele.jpg Adele|justin-bieber.jpg Justin Bieber|ariana-grande.jpg Ariana Grande|eminem.jpg Eminem|elvis-presley.jpg Elvis Presley|freddie-mercury.jpg Freddie Mercury|leonardo-dicaprio.jpg Leonardo DiCaprio|brad-pitt.jpg Brad Pitt|angelina-jolie.jpg Angelina Jolie|tom-cruise.jpg Tom Cruise|johnny-depp.jpg Johnny Depp|will-smith.jpg Will Smith|scarlett-johansson.jpg Scarlett Johansson|emma-watson.jpg Emma Watson|daniel-radcliffe.jpg Daniel Radcliffe|dwayne-johnson.jpg Dwayne Johnson|keanu-reeves.jpg Keanu Reeves|robert-downey-jr.jpg Robert Downey Jr.|morgan-freeman.jpg Morgan Freeman|jackie-chan.jpg Jackie Chan|zendaya.jpg Zendaya|tom-holland.jpg Tom Holland|marilyn-monroe.jpg Marilyn Monroe|charlie-chaplin.jpg Charlie Chaplin|albert-einstein.jpg Albert Einstein|elon-musk.jpg Elon Musk|bill-gates.jpg Bill Gates|steve-jobs.jpg Steve Jobs|mrbeast.jpg MrBeast|gordon-ramsay.jpg Gordon Ramsay|rowan-atkinson.jpg Rowan Atkinson'
  },
  diziler: {
    name: 'Dizi Karakterleri', emoji: '📺',
    // dizi adı kartta karakterin altında yazar
    groups: {
      "Gibi": "diziler/gibi-yilmaz.jpg Yılmaz|diziler/gibi-ilkkan.jpg İlkkan|diziler/gibi-ersoy.jpg Ersoy|diziler/gibi-metin.jpg Metin|diziler/gibi-umran-hanim.jpg Ümran Hanım|diziler/gibi-tanju.jpg Tanju|diziler/gibi-yalvac.jpg Yalvaç|diziler/gibi-esra.jpg Esra",
      "Avrupa Yakası": "diziler/avrupa-yakasi-asli-sutcuoglu.jpg Aslı Sütçüoğlu|diziler/avrupa-yakasi-volkan-sutcuoglu.jpg Volkan Sütçüoğlu|diziler/avrupa-yakasi-burhan-altintop.jpg Burhan Altıntop|diziler/avrupa-yakasi-tahsin-sutcuoglu.jpg Tahsin Sütçüoğlu|diziler/avrupa-yakasi-iffet-sutcuoglu.jpg İffet Sütçüoğlu|diziler/avrupa-yakasi-makbule-kiral.jpg Makbule Kıral|diziler/avrupa-yakasi-sacit-kiral.jpg Sacit Kıral|diziler/avrupa-yakasi-cem-onaran.jpg Cem Onaran|diziler/avrupa-yakasi-sahika-kocarslanli.jpg Şahika Koçarslanlı|diziler/avrupa-yakasi-gaffur-aksoy.jpg Gaffur Aksoy|diziler/avrupa-yakasi-selin-yerebakan.jpg Selin Yerebakan|diziler/avrupa-yakasi-tanriverdi.jpg Tanrıverdi|diziler/avrupa-yakasi-yaprak-izmirli.jpg Yaprak İzmirli",
      "Aşk-ı Memnu": "diziler/ask-i-memnu-bihter-ziyagil.jpg Bihter Ziyagil|diziler/ask-i-memnu-behlul-haznedar.jpg Behlül Haznedar|diziler/ask-i-memnu-adnan-ziyagil.jpg Adnan Ziyagil|diziler/ask-i-memnu-firdevs-yoreoglu.jpg Firdevs Yöreoğlu|diziler/ask-i-memnu-nihal-ziyagil.jpg Nihal Ziyagil|diziler/ask-i-memnu-besir.jpg Beşir|diziler/ask-i-memnu-matmazel-deniz.jpg Matmazel Deniz|diziler/ask-i-memnu-bulent-ziyagil.jpg Bülent Ziyagil",
      "Muhteşem Yüzyıl": "diziler/muhtesem-yuzyil-sultan-suleyman.jpg Sultan Süleyman|diziler/muhtesem-yuzyil-hurrem-sultan.jpg Hürrem Sultan|diziler/muhtesem-yuzyil-mahidevran-sultan.jpg Mahidevran Sultan|diziler/muhtesem-yuzyil-pargali-ibrahim.jpg Pargalı İbrahim|diziler/muhtesem-yuzyil-hatice-sultan.jpg Hatice Sultan|diziler/muhtesem-yuzyil-sehzade-mustafa.jpg Şehzade Mustafa|diziler/muhtesem-yuzyil-mihrimah-sultan.jpg Mihrimah Sultan",
      "Leyla ile Mecnun": "diziler/leyla-ile-mecnun-mecnun.jpg Mecnun|diziler/leyla-ile-mecnun-leyla.jpg Leyla|diziler/leyla-ile-mecnun-ismail-abi.jpg İsmail Abi|diziler/leyla-ile-mecnun-erdal-bakkal.jpg Erdal Bakkal|diziler/leyla-ile-mecnun-yavuz-hirsiz.jpg Yavuz Hırsız|diziler/leyla-ile-mecnun-iskender.jpg İskender|diziler/leyla-ile-mecnun-aksakalli-dede.jpg Aksakallı Dede",
      "Kurtlar Vadisi": "diziler/kurtlar-vadisi-polat-alemdar.jpg Polat Alemdar|diziler/kurtlar-vadisi-elif-eylul.jpg Elif Eylül|diziler/kurtlar-vadisi-suleyman-cakir.jpg Süleyman Çakır|diziler/kurtlar-vadisi-memati-bas.jpg Memati Baş|diziler/kurtlar-vadisi-abdulhey-coban.jpg Abdülhey Çoban|diziler/kurtlar-vadisi-aslan-akbey.jpg Aslan Akbey|diziler/kurtlar-vadisi-seyfo-dayi.jpg Seyfo Dayı|diziler/kurtlar-vadisi-gullu-erhan.jpg Güllü Erhan|diziler/kurtlar-vadisi-laz-ziya.jpg Laz Ziya|diziler/kurtlar-vadisi-testere-necmi.jpg Testere Necmi|diziler/kurtlar-vadisi-mehmet-karahanli.jpg Mehmet Karahanlı|diziler/kurtlar-vadisi-tombalaci-mehmet.jpg Tombalacı Mehmet|diziler/kurtlar-vadisi-nesrin-cakir.jpg Nesrin Çakır",
      "Ezel": "diziler/ezel-ezel-bayraktar.jpg Ezel Bayraktar|diziler/ezel-eysan-tezcan.jpg Eyşan Tezcan|diziler/ezel-cengiz-atay.jpg Cengiz Atay|diziler/ezel-kerpeten-ali.jpg Kerpeten Ali|diziler/ezel-ramiz-dayi.jpg Ramiz Dayı|diziler/ezel-kenan-birkan.jpg Kenan Birkan|diziler/ezel-bahar-tezcan.jpg Bahar Tezcan|diziler/ezel-serdar-tezcan.jpg Serdar Tezcan|diziler/ezel-tevfik.jpg Tevfik|diziler/ezel-temmuz.jpg Temmuz|diziler/ezel-sebnem.jpg Şebnem|diziler/ezel-azad.jpg Azad",
      "Doktorlar": "diziler/doktorlar-levent-atahanli.jpg Levent Atahanlı|diziler/doktorlar-ela-altindag.jpg Ela Altındağ|diziler/doktorlar-suat-birtan.jpg Suat Birtan|diziler/doktorlar-zenan-parlar.jpg Zenan Parlar|diziler/doktorlar-hasan-turay.jpg Hasan Turay|diziler/doktorlar-fikret-eralp.jpg Fikret Eralp|diziler/doktorlar-zeynep-ozturk.jpg Zeynep Öztürk|diziler/doktorlar-kader-denizhan.jpg Kader Denizhan|diziler/doktorlar-burak-kuzey.jpg Burak Kuzey|diziler/doktorlar-haldun-goksun.jpg Haldun Göksun",
      "Kardeş Payı": "diziler/kardes-payi-metin-ozdemir.jpg Metin Özdemir|diziler/kardes-payi-ali-ozdemir.jpg Ali Özdemir|diziler/kardes-payi-feyyza-ozdemir.jpg Feyyza Özdemir|diziler/kardes-payi-buyuk-hilmi.jpg Büyük Hilmi|diziler/kardes-payi-hamiyet-ozdemir.jpg Hamiyet Özdemir|diziler/kardes-payi-tahsin-ozdemir.jpg Tahsin Özdemir|diziler/kardes-payi-yigit-tokerli.jpg Yiğit Tokerli|diziler/kardes-payi-sukriye-duru.jpg Şükriye Duru",
      "Game of Thrones": "diziler/game-of-thrones-jon-snow.jpg Jon Snow|diziler/game-of-thrones-daenerys-targaryen.jpg Daenerys Targaryen|diziler/game-of-thrones-tyrion-lannister.jpg Tyrion Lannister|diziler/game-of-thrones-cersei-lannister.jpg Cersei Lannister|diziler/game-of-thrones-jaime-lannister.jpg Jaime Lannister|diziler/game-of-thrones-arya-stark.jpg Arya Stark|diziler/game-of-thrones-sansa-stark.jpg Sansa Stark|diziler/game-of-thrones-ned-stark.jpg Ned Stark|diziler/game-of-thrones-khal-drogo.jpg Khal Drogo|diziler/game-of-thrones-joffrey-baratheon.jpg Joffrey Baratheon",
      "Sherlock": "diziler/sherlock-sherlock-holmes.jpg Sherlock Holmes|diziler/sherlock-john-watson.jpg John Watson|diziler/sherlock-jim-moriarty.jpg Jim Moriarty|diziler/sherlock-mycroft-holmes.jpg Mycroft Holmes|diziler/sherlock-bayan-hudson.jpg Bayan Hudson|diziler/sherlock-mary-watson.jpg Mary Watson",
      "Breaking Bad": "diziler/breaking-bad-walter-white.jpg Walter White|diziler/breaking-bad-jesse-pinkman.jpg Jesse Pinkman|diziler/breaking-bad-skyler-white.jpg Skyler White|diziler/breaking-bad-hank-schrader.jpg Hank Schrader|diziler/breaking-bad-saul-goodman.jpg Saul Goodman|diziler/breaking-bad-gus-fring.jpg Gus Fring|diziler/breaking-bad-mike-ehrmantraut.jpg Mike Ehrmantraut",
      "Modern Family": "diziler/modern-family-phil-dunphy.jpg Phil Dunphy|diziler/modern-family-claire-dunphy.jpg Claire Dunphy|diziler/modern-family-jay-pritchett.jpg Jay Pritchett|diziler/modern-family-gloria-pritchett.jpg Gloria Pritchett|diziler/modern-family-mitchell-pritchett.jpg Mitchell Pritchett|diziler/modern-family-cameron-tucker.jpg Cameron Tucker|diziler/modern-family-haley-dunphy.jpg Haley Dunphy|diziler/modern-family-alex-dunphy.jpg Alex Dunphy|diziler/modern-family-luke-dunphy.jpg Luke Dunphy|diziler/modern-family-manny-delgado.jpg Manny Delgado",
      "Friends": "diziler/friends-rachel-green.jpg Rachel Green|diziler/friends-monica-geller.jpg Monica Geller|diziler/friends-phoebe-buffay.jpg Phoebe Buffay|diziler/friends-joey-tribbiani.jpg Joey Tribbiani|diziler/friends-chandler-bing.jpg Chandler Bing|diziler/friends-ross-geller.jpg Ross Geller",
      "How I Met Your Mother": "diziler/how-i-met-your-mother-ted-mosby.jpg Ted Mosby|diziler/how-i-met-your-mother-marshall-eriksen.jpg Marshall Eriksen|diziler/how-i-met-your-mother-lily-aldrin.jpg Lily Aldrin|diziler/how-i-met-your-mother-barney-stinson.jpg Barney Stinson|diziler/how-i-met-your-mother-robin-scherbatsky.jpg Robin Scherbatsky",
      "The Office": "diziler/the-office-michael-scott.jpg Michael Scott|diziler/the-office-dwight-schrute.jpg Dwight Schrute|diziler/the-office-jim-halpert.jpg Jim Halpert|diziler/the-office-pam-beesly.jpg Pam Beesly|diziler/the-office-andy-bernard.jpg Andy Bernard|diziler/the-office-kevin-malone.jpg Kevin Malone|diziler/the-office-angela-martin.jpg Angela Martin",
      "The Big Bang Theory": "diziler/the-big-bang-theory-sheldon-cooper.jpg Sheldon Cooper|diziler/the-big-bang-theory-leonard-hofstadter.jpg Leonard Hofstadter|diziler/the-big-bang-theory-penny.jpg Penny|diziler/the-big-bang-theory-howard-wolowitz.jpg Howard Wolowitz|diziler/the-big-bang-theory-raj-koothrappali.jpg Raj Koothrappali|diziler/the-big-bang-theory-amy-farrah-fowler.jpg Amy Farrah Fowler|diziler/the-big-bang-theory-bernadette.jpg Bernadette",
      "Brooklyn Nine-Nine": "diziler/brooklyn-nine-nine-jake-peralta.jpg Jake Peralta|diziler/brooklyn-nine-nine-amy-santiago.jpg Amy Santiago|diziler/brooklyn-nine-nine-rosa-diaz.jpg Rosa Diaz|diziler/brooklyn-nine-nine-terry-jeffords.jpg Terry Jeffords|diziler/brooklyn-nine-nine-charles-boyle.jpg Charles Boyle|diziler/brooklyn-nine-nine-gina-linetti.jpg Gina Linetti|diziler/brooklyn-nine-nine-raymond-holt.jpg Raymond Holt",
      "Fleabag": "diziler/fleabag-fleabag.jpg Fleabag|diziler/fleabag-rahip.jpg Rahip|diziler/fleabag-claire.jpg Claire|diziler/fleabag-vaftiz-anne.jpg Vaftiz anne",
    },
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
  const list = p.groups
    ? Object.entries(p.groups).flatMap(([d, c]) => c.split('|').map(s => [s, d]))
    : p.cards.split('|').map(s => [s]);
  for (const [s, d] of list) {
    const i = s.indexOf(' ');
    const pic = s.slice(0, i), n = s.slice(i + 1).trim();
    const card = pic.endsWith('.jpg') ? { e: '', img: pic, n } : { e: pic, n };
    if (d) card.d = d;
    if (!seen.has(card.n)) { seen.add(card.n); cards.push(card); }
  }
  PACKS[key] = { name: p.name, emoji: p.emoji, cards };
}

if (typeof module !== 'undefined' && module.exports) module.exports = PACKS;
else root.ANV_PACKS = PACKS;
})(typeof self !== 'undefined' ? self : this);
