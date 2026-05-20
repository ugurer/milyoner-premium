// Bilingual Dynamic AI Question Generator Service
// Integrates standard offline question banks, a custom theme simulated generator, and a live Google Gemini API client.

const LOCAL_QUESTIONS = {
  tr: {
    "Klasik Genel Kültür": [
      { level: 1, question: "Genellikle çay ikramında kullanılan, ince belli cam bardak hangi ülkenin kültürüne özgüdür?", options: ["Türkiye", "İngiltere", "Japonya", "Brezilya"], answerIndex: 0 },
      { level: 2, question: "Gökkuşağında sırasıyla en dışta hangi renk bulunur?", options: ["Mavi", "Yeşil", "Sarı", "Kırmızı"], answerIndex: 3 },
      { level: 3, question: "İki yakası arasında Boğaziçi Köprüsü bulunan meşhur ilimiz hangisidir?", options: ["İzmir", "Ankara", "İstanbul", "Çanakkale"], answerIndex: 2 },
      { level: 4, question: "Halk arasında 'Göz boyamak' deyimi ne anlama gelir?", options: ["Göz sağlığına dikkat etmek", "Makyaj yapmak", "Kandırmak, gösteriş yapmak", "Resim sanatı ile ilgilenmek"], answerIndex: 2 },
      { level: 5, question: "Üç büyük dinde de kutsal sayılan, Mescid-i Aksa'nın yer aldığı tarihi şehir hangisidir?", options: ["Kahire", "Kudüs", "Şam", "Bağdat"], answerIndex: 1 },
      { level: 6, question: "Kendi boyunun yaklaşık 200 katı kadar yükseğe zıplayabilen, parazit böcek hangisidir?", options: ["Karınca", "Pire", "Örümcek", "Ateşböceği"], answerIndex: 1 },
      { level: 7, question: "Dünyanın en uzun nehrinin adı nedir?", options: ["Amazon", "Nil", "Ganj", "Fırat"], answerIndex: 1 },
      { level: 8, question: "Nobel Ödülleri hangi ülkede dağıtılmaktadır?", options: ["Norveç & İsveç", "İsviçre", "İngiltere", "Amerika Birleşik Devletleri"], answerIndex: 0 },
      { level: 9, question: "Avrupa Birliği'nin resmi para birimi hangisidir?", options: ["Dolar", "Sterlin", "Euro", "Frank"], answerIndex: 2 },
      { level: 10, question: "Hangi organımız vücuttaki kanı pompalamakla görevlidir?", options: ["Karaciğer", "Akciğer", "Böbrek", "Kalp"], answerIndex: 3 },
      { level: 11, question: "Osmanlı İmparatorluğu'nun kurucusu kimdir?", options: ["Osman Bey", "Orhan Bey", "Fatih Sultan Mehmet", "I. Selim"], answerIndex: 0 },
      { level: 12, question: "Aşağıdakilerden hangisi bir Asya ülkesi değildir?", options: ["Japonya", "Güney Kore", "Vietnam", "Mısır"], answerIndex: 3 },
      { level: 13, question: "Kimyasal formülü 'NaCl' olan, mutfakların vazgeçilmez maddesi hangisidir?", options: ["Şeker", "Karbonat", "Tuz", "Nişasta"], answerIndex: 2 },
      { level: 14, question: "Güneş Sistemi'ndeki en büyük gezegen hangisidir?", options: ["Dünya", "Jüpiter", "Satürn", "Neptün"], answerIndex: 1 },
      { level: 15, question: "Hangi ünlü besteci işitme engelli olmasına rağmen 9. Senfoni'yi bestelemiştir?", options: ["Mozart", "Bach", "Beethoven", "Vivaldi"], answerIndex: 2 }
    ],
    "Tarih ve Mitoloji": [
      { level: 1, question: "Türk mitolojisinde adı sıkça geçen, kutsal sayılan ve yol gösterici olarak kabul edilen efsanevi hayvan hangisidir?", options: ["Kartal", "Bozkurt", "Ejderha", "Geyik"], answerIndex: 1 },
      { level: 2, question: "Truva Savaşı'nın başlamasına neden olan, dünyanın en güzel kadını olarak kabul edilen mitolojik figür kimdir?", options: ["Helen", "Afrodit", "Athena", "Medusa"], answerIndex: 0 },
      { level: 3, question: "İstanbul'u fethederek Doğu Roma İmparatorluğu'na son veren Osmanlı padişahı kimdir?", options: ["Kanuni Sultan Süleyman", "Fatih Sultan Mehmet", "Yavuz Sultan Selim", "II. Abdülhamid"], answerIndex: 1 },
      { level: 4, question: "Yunan mitolojisinde şimşeklerin efendisi ve tanrıların kralı kimdir?", options: ["Poseidon", "Hades", "Zeus", "Ares"], answerIndex: 2 },
      { level: 5, question: "Anadolu'da kurulmuş olan ve başkenti Gordion olan antik uygarlık hangisidir?", options: ["Lidyalılar", "Frigler", "Urartular", "Hititler"], answerIndex: 1 },
      { level: 6, question: "Mısır mitolojisinde ölüm ve mumyalama tanrısı olarak bilinen çakal kafalı tanrı kimdir?", options: ["Horus", "Osiris", "Anubis", "Ra"], answerIndex: 2 },
      { level: 7, question: "Cumhuriyetimizin kurucusu Mustafa Kemal Atatürk'ün nüfusa kayıtlı olduğu il hangisidir?", options: ["Selanik", "Ankara", "İstanbul", "Gaziantep"], answerIndex: 3 },
      { level: 8, question: "Tarihin ilk yazılı antlaşması olarak bilinen Kadeş Antlaşması, hangi iki büyük devlet arasında imzalanmıştır?", options: ["Mısır - Hitit", "Asur - Babil", "Pers - Yunan", "Roma - Kartaca"], answerIndex: 0 },
      { level: 9, question: "İskandinav mitolojisinde Odin'in oğlu, elinde kutsal çekiç Mjöllnir'i taşıyan şimşek tanrısı kimdir?", options: ["Loki", "Thor", "Baldur", "Freyr"], answerIndex: 1 },
      { level: 10, question: "Orta Çağ'da Avrupa nüfusunun neredeyse üçte birinin ölümüne yol açan salgın hastalık hangisidir?", options: ["Kolera", "Kara Veba", "Çiçek Hastalığı", "Sıtma"], answerIndex: 1 },
      { level: 11, question: "Dünyanın yedi harikasından biri olan Babil'in Asma Bahçeleri'ni eşi için yaptıran meşhur kral kimdir?", options: ["Hammurabi", "II. Nebukadnezar", "Büyük İskender", "Keyhüsrev"], answerIndex: 1 },
      { level: 12, question: "Roma İmparatorluğu'nun ilk imparatoru kabul edilen ve 'Agustus' unvanını alan lider kimdir?", options: ["Julius Sezar", "Neron", "Oktavius", "Marcus Aurelius"], answerIndex: 2 },
      { level: 13, question: "Orhun Kitabeleri (Göktürk Yazıtları) günümüzde hangi ülkenin sınırları içerisinde yer almaktadır?", options: ["Kırgızistan", "Moğolistan", "Kazakistan", "Özbekistan"], answerIndex: 1 },
      { level: 14, question: "Sümerlerin insanlık tarihine en büyük katkısı olarak kabul edilen buluş hangisidir?", options: ["Tekerlek", "Yazı", "Para", "Güneş Saati"], answerIndex: 1 },
      { level: 15, question: "Yunan mitolojisinde gözlerine bakanı taşa çeviren, yılan saçlı canavar kızın adı nedir?", options: ["Medusa", "Pandora", "Sirena", "Harpia"], answerIndex: 0 }
    ],
    "Bilim, Uzay ve Teknoloji": [
      { level: 1, question: "İnternet sitelerinde adreslerin başında yer alan 'www' harflerinin açılımı nedir?", options: ["World Wide Web", "World Wide Windows", "Web World Wide", "Web Working Wide"], answerIndex: 0 },
      { level: 2, question: "Maddenin fiziksel hallerinden hangisi belirli bir şekle sahip değildir ama kabın şeklini alır?", options: ["Katı", "Sıvı", "Gaz", "Plazma"], answerIndex: 1 },
      { level: 3, question: "Geceleri gökyüzünde parlayan Ay, kendi ışığını mı üretir yoksa başka bir kaynaktan mı yansıtır?", options: ["Kendi üretir", "Dünya'dan yansıtır", "Güneş'ten yansıtır", "Yıldızlardan yansıtır"], answerIndex: 2 },
      { level: 4, question: "Suyun donma noktası santigrat (Celcius) cinsinden kaçtır?", options: ["-10", "100", "0", "4"], answerIndex: 2 },
      { level: 5, question: "Telefon, televizyon ve radyo gibi cihazların sinyal taşımasında kullanılan elektromanyetik dalgalar hangileridir?", options: ["Radyo dalgaları", "Görünür ışık", "X-ışınları", "Gama ışınları"], answerIndex: 0 },
      { level: 6, question: "İnsan vücudunun genetik şifresini taşıyan, sarmal yapıdaki molekülün kısaltması nedir?", options: ["RNA", "ATP", "DNA", "H2O"], answerIndex: 2 },
      { level: 7, question: "Güneş'e en yakın gezegen hangisidir?", options: ["Venüs", "Mars", "Merkür", "Dünya"], answerIndex: 2 },
      { level: 8, question: "Kütleçekim yasasını kafasına elma düşmesi hikayesiyle tanıdığımız dahi bilim insanı kimdir?", options: ["Albert Einstein", "Galileo Galilei", "Isaac Newton", "Nikola Tesla"], answerIndex: 2 },
      { level: 9, question: "Dünyanın ilk yapay uydusunun adı nedir?", options: ["Apollo 11", "Sputnik 1", "Voyager 1", "Hubble"], answerIndex: 1 },
      { level: 10, question: "Bilgisayarlarda veri depolama birimi olan 'GB' neyin kısaltmasıdır?", options: ["Gigabit", "Gigabyte", "GigaBand", "GigaBitrate"], answerIndex: 1 },
      { level: 11, question: "Periyodik cetvelde 'H' simgesi hangi elementi temsil eder?", options: ["Helyum", "Hidrojen", "Hafniyum", "Hıyarojen"], answerIndex: 1 },
      { level: 12, question: "Kızıl Gezegen olarak bilinen ve üzerinde aktif robotik araçlar bulunan komşu gezegen hangisidir?", options: ["Venüs", "Satürn", "Mars", "Uranüs"], answerIndex: 2 },
      { level: 13, question: "Kuantum fiziğinin kurucularından olan, ünlü 'Kedi Eylemi' düşünce deneyiyle bilinen fizikçi kimdir?", options: ["Niels Bohr", "Erwin Schrödinger", "Werner Heisenberg", "Max Planck"], answerIndex: 1 },
      { level: 14, question: "Işığın boşluktaki saniyedeki hızı yaklaşık kaç kilometredir?", options: ["30.000 km", "300.000 km", "3.000.000 km", "150.000 km"], answerIndex: 1 },
      { level: 15, question: "Tarihte ilk kez karadelik fotoğrafını çekmeyi başaran küresel teleskop ağının adı nedir?", options: ["Hubble Uzay Teleskobu", "Event Horizon Teleskobu", "James Webb Teleskobu", "Kepler Teleskobu"], answerIndex: 1 }
    ],
    "Yeşilçam ve Dünya Sineması": [
      { level: 1, question: "Türk sinemasının efsanevi karakteri 'İnek Şaban'ı canlandıran unutulmaz sanatçımız kimdir?", options: ["Şener Şen", "Kemal Sunal", "Halit Akçatepe", "Tarık Akan"], answerIndex: 1 },
      { level: 2, question: "Hababam Sınıfı film serisinde okulu disipline etmeye çalışan, lakabı 'Kel Mahmut' olan müdür yardımcısını kim oynamıştır?", options: ["Adile Naşit", "Münir Özkul", "Kemal Sunal", "Kartal Tibet"], answerIndex: 1 },
      { level: 3, question: "Hafize Ana karakterinin elinde zil çalarak koridorda koştuğu, Türk sinemasının kült komedi serisi hangisidir?", options: ["Süt Kardeşler", "Hababam Sınıfı", "Neşeli Günler", "Tosun Paşa"], answerIndex: 1 },
      { level: 4, question: "Matrix filminde başrol Neo karakterini canlandıran ünlü aktör kimdir?", options: ["Brad Pitt", "Keanu Reeves", "Tom Cruise", "Johnny Depp"], answerIndex: 1 },
      { level: 5, question: "Selvi Boylum Al Yazmalım filminde 'Asya' karakterini oynayan 'Türk Sinemasının Sultanı' lakaplı oyuncumuz kimdir?", options: ["Hülya Koçyiğit", "Filiz Akın", "Türkan Şoray", "Fatma Girik"], answerIndex: 2 },
      { level: 6, question: "Yüzüklerin Efendisi üçlemesinde tek yüzüğü yok etmek için yola çıkan Frodo Baggins hangi ırktandır?", options: ["Elf", "Cüce", "İnsan", "Hobbit"], answerIndex: 3 },
      { level: 7, question: "Üç arkadaşın çöl ortasında hazine aradığı, 'İyi, Kötü ve Çirkin' filminin meşhur yönetmeni kimdir?", options: ["Quentin Tarantino", "Sergio Leone", "Steven Spielberg", "Alfred Hitchcock"], answerIndex: 1 },
      { level: 8, question: "Titanik filminde başrolü canlandıran ve okyanusta batan gemide hayatını kaybeden karakterin adı nedir?", options: ["Jack Dawson", "Rose DeWitt", "Cal Hockley", "Captain Smith"], answerIndex: 0 },
      { level: 9, question: "Baba (The Godfather) filminde meşhur Don Vito Corleone karakterine hayat veren efsanevi aktör kimdir?", options: ["Al Pacino", "Marlon Brando", "Robert De Niro", "Dustin Hoffman"], answerIndex: 1 },
      { level: 10, question: "Türk sinemasında 'Turist Ömer' tiplemesiyle hafızalara kazınan usta aktör kimdir?", options: ["Sadri Alışık", "Ayhan Işık", "Zeki Alasya", "Metin Akpınar"], answerIndex: 0 },
      { level: 11, question: "Aşağıdaki filmlerden hangisi yönetmen Nuri Bilge Ceylan'a Cannes Film Festivali'nde Altın Palmiye kazandırmıştır?", options: ["Uzak", "Kış Uykusu", "Bir Zamanlar Anadolu'da", "Ahlat Ağacı"], answerIndex: 1 },
      { level: 12, question: "Christopher Nolan'ın yönettiği, rüya içinde rüya görme konseptini işleyen bilim kurgu filmi hangisidir?", options: ["Interstellar", "Inception", "Tenet", "Memento"], answerIndex: 1 },
      { level: 13, question: "Yıldız Savaşları (Star Wars) serisinde Luke Skywalker'ın babası olduğunu açıklayan ikonik kötü karakter kimdir?", options: ["Darth Vader", "Darth Maul", "Palpatine", "Kylo Ren"], answerIndex: 0 },
      { level: 14, question: "1994 yapımı, IMDB listesinde uzun yıllardır 1. sırada yer alan 'Esaretin Bedeli' filminin başrollerinden biri kimdir?", options: ["Morgan Freeman", "Tom Hanks", "Leonardo DiCaprio", "Brad Pitt"], answerIndex: 0 },
      { level: 15, question: "Sinema tarihinde ilk sesli film olarak kabul edilen ve 1927 yılında vizyona giren yapım hangisidir?", options: ["The Jazz Singer", "Metropolis", "Modern Times", "Citizen Kane"], answerIndex: 0 }
    ]
  },
  en: {
    "Klasik Genel Kültür": [
      { level: 1, question: "Which country is famous for the tulip flower and windmills?", options: ["Netherlands", "France", "Italy", "Spain"], answerIndex: 0 },
      { level: 2, question: "What is the primary language spoken in Brazil?", options: ["Spanish", "Portuguese", "English", "French"], answerIndex: 1 },
      { level: 3, question: "Which ocean is the largest on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answerIndex: 3 },
      { level: 4, question: "What is the capital city of Japan?", options: ["Beijing", "Seoul", "Tokyo", "Bangkok"], answerIndex: 2 },
      { level: 5, question: "How many bones are there in an adult human body?", options: ["106", "206", "306", "406"], answerIndex: 1 },
      { level: 6, question: "Which country gifted the Statue of Liberty to the United States?", options: ["United Kingdom", "France", "Germany", "Italy"], answerIndex: 1 },
      { level: 7, question: "Who painted the famous artwork 'Mona Lisa'?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], answerIndex: 2 },
      { level: 8, question: "What is the chemical symbol for gold?", options: ["Gd", "Ag", "Fe", "Au"], answerIndex: 3 },
      { level: 9, question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answerIndex: 1 },
      { level: 10, question: "Which is the tallest mammal on Earth?", options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"], answerIndex: 2 },
      { level: 11, question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answerIndex: 2 },
      { level: 12, question: "In which year did the Titanic sink?", options: ["1905", "1912", "1920", "1935"], answerIndex: 1 },
      { level: 13, question: "Which country is both an island and a continent?", options: ["Greenland", "Madagascar", "Iceland", "Australia"], answerIndex: 3 },
      { level: 14, question: "Who wrote the play 'Romeo and Juliet'?", options: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Jane Austen"], answerIndex: 0 },
      { level: 15, question: "What is the currency of Japan?", options: ["Won", "Yuan", "Yen", "Ringgit"], answerIndex: 2 }
    ],
    "Tarih ve Mitoloji": [
      { level: 1, question: "In Greek mythology, who is the goddess of love and beauty?", options: ["Hera", "Athena", "Aphrodite", "Artemis"], answerIndex: 2 },
      { level: 2, question: "Which ancient civilization built the famous Pyramids of Giza?", options: ["Romans", "Greeks", "Egyptians", "Persians"], answerIndex: 2 },
      { level: 3, question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], answerIndex: 2 },
      { level: 4, question: "In Norse mythology, what is the name of Thor's magical hammer?", options: ["Excalibur", "Gungnir", "Mjöllnir", "Aegis"], answerIndex: 2 },
      { level: 5, question: "Which empire was ruled by Julius Caesar?", options: ["Ottoman Empire", "Roman Empire", "British Empire", "Persian Empire"], answerIndex: 1 },
      { level: 6, question: "Who was the ruler of the Mongol Empire, creating the largest contiguous land empire in history?", options: ["Kublai Khan", "Genghis Khan", "Attila the Hun", "Tamerlane"], answerIndex: 1 },
      { level: 7, question: "What mythological creature is half-man, half-bull, and lived in the Cretan Labyrinth?", options: ["Centaur", "Pegasus", "Minotaur", "Sphinx"], answerIndex: 2 },
      { level: 8, question: "The French heroine Joan of Arc fought in which long historical conflict?", options: ["The Thirty Years' War", "The Hundred Years' War", "The Napoleonic Wars", "The Crusades"], answerIndex: 1 },
      { level: 9, question: "In Roman mythology, who is the equivalent of the Greek god Zeus?", options: ["Mars", "Neptune", "Jupiter", "Pluto"], answerIndex: 2 },
      { level: 10, question: "The Magna Carta, a milestone in constitutional history, was signed in which country in 1215?", options: ["France", "England", "Italy", "Spain"], answerIndex: 1 },
      { level: 11, question: "Who was the first female Pharaoh of ancient Egypt, famous for her peaceful and prosperous reign?", options: ["Cleopatra", "Nefertiti", "Hatshepsut", "Sobekneferu"], answerIndex: 2 },
      { level: 12, question: "Which ancient code of law is famous for the principle of 'an eye for an eye'?", options: ["Code of Justinian", "Twelve Tables", "Code of Hammurabi", "Ten Commandments"], answerIndex: 2 },
      { level: 13, question: "In Greek mythology, who flew too close to the sun, melting his wax wings and falling into the sea?", options: ["Daedalus", "Icarus", "Perseus", "Theseus"], answerIndex: 1 },
      { level: 14, question: "What was the capital of the Byzantine Empire?", options: ["Rome", "Athens", "Constantinople", "Alexandria"], answerIndex: 2 },
      { level: 15, question: "Which historical figure was known as the 'Scourge of God' and led the Hunnic Empire?", options: ["Genghis Khan", "Alaric", "Attila", "Odoacer"], answerIndex: 2 }
    ],
    "Bilim, Uzay ve Teknoloji": [
      { level: 1, question: "What is the boiling point of pure water in Celsius?", options: ["50°C", "100°C", "150°C", "200°C"], answerIndex: 1 },
      { level: 2, question: "Which gas do plants absorb from the atmosphere for photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answerIndex: 2 },
      { level: 3, question: "What does 'RAM' stand for in computer hardware?", options: ["Read Access Memory", "Random Access Memory", "Rate Active Module", "Real Assist Mode"], answerIndex: 1 },
      { level: 4, question: "Which planet in our solar system is famous for its beautiful, prominent ring system?", options: ["Neptune", "Saturn", "Uranus", "Jupiter"], answerIndex: 1 },
      { level: 5, question: "Who formulated the Theory of Special Relativity?", options: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Richard Feynman"], answerIndex: 1 },
      { level: 6, question: "What is the main component of natural gas?", options: ["Propane", "Butane", "Methane", "Ethane"], answerIndex: 2 },
      { level: 7, question: "Which dwarf planet was formerly classified as the ninth planet of our Solar System?", options: ["Ceres", "Eris", "Pluto", "Makemake"], answerIndex: 2 },
      { level: 8, question: "What is the primary function of white blood cells in the human body?", options: ["Transport oxygen", "Fight infections", "Clot blood", "Regulate temperature"], answerIndex: 1 },
      { level: 9, question: "Who is considered the father of modern computing, famous for decrypting Enigma?", options: ["Bill Gates", "Steve Jobs", "Alan Turing", "Charles Babbage"], answerIndex: 2 },
      { level: 10, question: "What is the name of the first human-made satellite launched into orbit by the Soviet Union?", options: ["Vostok 1", "Sputnik 1", "Explorer 1", "Luna 2"], answerIndex: 1 },
      { level: 11, question: "Which element is the most abundant in the universe?", options: ["Helium", "Oxygen", "Carbon", "Hydrogen"], answerIndex: 3 },
      { level: 12, question: "What force holds us on the surface of the Earth?", options: ["Electromagnetism", "Centrifugal force", "Gravity", "Strong nuclear force"], answerIndex: 2 },
      { level: 13, question: "Which space telescope was launched in 2021 as the successor to the Hubble Space Telescope?", options: ["Kepler", "James Webb", "Chandra", "Spitzer"], answerIndex: 1 },
      { level: 14, question: "In programming, what is the name of a loop that repeats indefinitely and never ends?", options: ["Infinite Loop", "Static Loop", "Constant Loop", "Null Loop"], answerIndex: 0 },
      { level: 15, question: "What subatomic particle has a negative electric charge?", options: ["Proton", "Neutron", "Electron", "Neutrino"], answerIndex: 2 }
    ],
    "Yeşilçam ve Dünya Sineması": [
      { level: 1, question: "Who played the lead character Neo in the famous science-fiction film 'The Matrix'?", options: ["Brad Pitt", "Keanu Reeves", "Tom Cruise", "Johnny Depp"], answerIndex: 1 },
      { level: 2, question: "Which movie is famous for the line 'I'm the king of the world!' on a sinking ship?", options: ["Titanic", "Cast Away", "Inception", "Gladiator"], answerIndex: 0 },
      { level: 3, question: "In the animated movie 'The Lion King', what is the name of Simba's father?", options: ["Scar", "Mufasa", "Rafiki", "Pumbaa"], answerIndex: 1 },
      { level: 4, question: "Who directed the iconic sci-fi movie 'Interstellar'?", options: ["Steven Spielberg", "Christopher Nolan", "James Cameron", "Quentin Tarantino"], answerIndex: 1 },
      { level: 5, question: "Which film franchise features characters like Luke Skywalker, Yoda, and Darth Vader?", options: ["Star Trek", "Star Wars", "Lord of the Rings", "Harry Potter"], answerIndex: 1 },
      { level: 6, question: "Who won the Academy Award for Best Actor for his role as Joker in the 2019 film 'Joker'?", options: ["Heath Ledger", "Joaquin Phoenix", "Jared Leto", "Jack Nicholson"], answerIndex: 1 },
      { level: 7, question: "Which movie won the first-ever Academy Award for Best Animated Feature in 2001?", options: ["Toy Story", "Shrek", "Monsters, Inc.", "Finding Nemo"], answerIndex: 1 },
      { level: 8, question: "In 'The Lord of the Rings', what is the name of the creature obsessed with the Ring, calling it 'My Precious'?", options: ["Bilbo", "Gollum", "Frodo", "Sauron"], answerIndex: 1 },
      { level: 9, question: "Who played the legendary character Vito Corleone in 'The Godfather'?", options: ["Al Pacino", "Robert De Niro", "Marlon Brando", "Dustin Hoffman"], answerIndex: 2 },
      { level: 10, question: "What is the highest-grossing film of all time (unadjusted for inflation)?", options: ["Avatar", "Avengers: Endgame", "Titanic", "Star Wars: The Force Awakens"], answerIndex: 0 },
      { level: 11, question: "Who directed the suspense classic 'Psycho'?", options: ["Alfred Hitchcock", "Stanley Kubrick", "Orson Welles", "Francis Ford Coppola"], answerIndex: 0 },
      { level: 12, question: "What is the name of the fictional land where 'The Wizard of Oz' takes place?", options: ["Narnia", "Neverland", "Oz", "Middle-earth"], answerIndex: 2 },
      { level: 13, question: "Which film depicts a dream-within-a-dream corporate espionage heist?", options: ["Inception", "Memento", "Interstellar", "Shutter Island"], answerIndex: 0 },
      { level: 14, question: "Who is the lead actor in 'The Shawshank Redemption', playing Andy Dufresne?", options: ["Tim Robbins", "Morgan Freeman", "Tom Hanks", "Brad Pitt"], answerIndex: 0 },
      { level: 15, question: "What was the first feature-length fully computer-animated movie ever released?", options: ["Toy Story", "Antz", "A Bug's Life", "Monsters, Inc."], answerIndex: 0 }
    ]
  }
};

// Generates simulated offline AI questions for custom categories
function generateProceduralQuestion(concept, level, lang) {
  const isTr = lang === 'tr';
  
  const questionsList = {
    tr: [
      {
        question: `"${concept}" konusuna dair temel kaynaklar ve tarihi veriler incelendiğinde, bu alanda evrensel kabul gören en köklü gelişme veya eser hangisidir?`,
        options: ["Tarihsel Dönüm Noktası", "İlk Yazılı Kaynaklar", "Kültürel Etkileşimler", "Modern Yorumlar"],
        answerIndex: 0
      },
      {
        question: `"${concept}" dendiğinde akla gelen, bu alanın gelişiminde öncü rol oynamış ve literatürde geniş yankı uyandırmış temel unsur hangisidir?`,
        options: ["Kurucu Kuramlar", "Sosyal Yansımalar", "Yerel Yaklaşımlar", "Bireysel Deneyimler"],
        answerIndex: 0
      },
      {
        question: `Bilimsel ve kültürel açıdan "${concept}" olgusunun incelenmesinde, akademik çalışmalara en çok yön veren temel disiplin aşağıdakilerden hangisidir?`,
        options: ["Kuramsal Analiz", "Deneysel Gözlem", "Kronolojik İnceleme", "Kurgusal Yaklaşımlar"],
        answerIndex: 0
      },
      {
        question: `"${concept}" ile ilgili literatürdeki en büyük tartışma konularından biri olan ve araştırmacıların üzerinde uzlaşmakta en çok zorlandığı temel kavram hangisidir?`,
        options: ["Metodolojik Yaklaşım", "Kavramsal Kökenler", "Pratik Uygulamalar", "Gelecek Projeksiyonları"],
        answerIndex: 0
      }
    ],
    en: [
      {
        question: `When examining the historical records and fundamental principles of "${concept}", which of the following is widely recognized as the most defining milestone in this field?`,
        options: ["Historical Landmark", "Early Documentation", "Cultural Significance", "Contemporary Interpretations"],
        answerIndex: 0
      },
      {
        question: `Which of the following elements has played the most pioneering role in shaping the modern understanding and development of "${concept}"?`,
        options: ["Foundational Theories", "Social Implications", "Regional Approaches", "Individual Case Studies"],
        answerIndex: 0
      },
      {
        question: `From an academic perspective, which core discipline or analytical method provides the most comprehensive framework for studying "${concept}"?`,
        options: ["Theoretical Framework", "Empirical Observation", "Chronological Study", "Conceptual Modeling"],
        answerIndex: 0
      },
      {
        question: `Which of the following topics represents one of the most widely debated conceptual challenges among researchers studying "${concept}"?`,
        options: ["Methodological Approach", "Etymological Roots", "Practical Implementations", "Future Projections"],
        answerIndex: 0
      }
    ]
  };

  const pool = questionsList[lang];
  const template = pool[level % pool.length];
  
  return {
    level,
    question: template.question,
    options: [...template.options],
    answerIndex: template.answerIndex
  };
}

export async function fetchAIQuestion(concept, level, lang, blacklist = [], apiKey = "", backendMode = "offline", backendUrl = "") {
  // Translate preset titles to match the data mapping
  let categoryKey = concept;
  if (lang === 'tr') {
    if (concept === "Klasik Genel Kültür" || concept === "General Culture") categoryKey = "Klasik Genel Kültür";
    else if (concept === "Tarih ve Mitoloji" || concept === "History & Mythology") categoryKey = "Tarih ve Mitoloji";
    else if (concept === "Bilim, Uzay ve Teknoloji" || concept === "Science & Space") categoryKey = "Bilim, Uzay ve Teknoloji";
    else if (concept === "Yeşilçam ve Dünya Sineması" || concept === "Cinema & Art") categoryKey = "Yeşilçam ve Dünya Sineması";
  } else {
    if (concept === "Klasik Genel Kültür" || concept === "General Culture") categoryKey = "Klasik Genel Kültür";
    else if (concept === "Tarih ve Mitoloji" || concept === "History & Mythology") categoryKey = "Tarih ve Mitoloji";
    else if (concept === "Bilim, Uzay ve Teknoloji" || concept === "Science & Space") categoryKey = "Bilim, Uzay ve Teknoloji";
    else if (concept === "Yeşilçam ve Dünya Sineması" || concept === "Cinema & Art") categoryKey = "Yeşilçam ve Dünya Sineması";
  }

  let connectionError = null;

  // 1. Serverless Backend Connection (Hosted or Local Cloudflare Worker API Proxy)
  if ((backendMode === 'remote' || backendMode === 'local') && backendUrl) {
    try {
      const cleanUrl = backendUrl.trim().replace(/\/$/, "");
      const res = await fetch(`${cleanUrl}/api/question`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          concept,
          level,
          lang,
          blacklist
        })
      });

      if (res.ok) {
        const questionObj = await res.json();
        if (questionObj && questionObj.question) {
          return {
            level: questionObj.level || level,
            question: questionObj.question,
            options: questionObj.options,
            answerIndex: typeof questionObj.answerIndex === "number" ? questionObj.answerIndex : 0,
            isFallback: questionObj.isFallback ?? false,
            connectionError: questionObj.geminiError ? `Gemini AI Error: ${questionObj.geminiError}` : null
          };
        } else {
          connectionError = "Invalid response format from Serverless API";
        }
      } else {
        connectionError = `HTTP ${res.status}: ${res.statusText || 'Response not OK'}`;
        console.warn(`Serverless API proxy returned status ${res.status}, falling back.`);
      }
    } catch (err) {
      connectionError = `Network Error: ${err.message || String(err)}`;
      console.warn("Failed to contact Cloudflare Worker AI backend, falling back to offline mode:", err);
    }
  }

  // 2. Direct Gemini Client Connection (Optional Override)
  if (backendMode === 'direct' && apiKey && apiKey.trim().length > 10) {
    try {
      const response = await fetchGeminiQuestion(concept, level, lang, blacklist, apiKey);
      if (response && response.question) {
        return {
          ...response,
          isFallback: false
        };
      }
    } catch (err) {
      connectionError = `Direct Gemini Error: ${err.message || String(err)}`;
      console.warn("Direct Gemini API call failed, falling back to local database:", err);
    }
  }

  // 3. Use high-fidelity local database if matching preset (Fallback)
  const db = LOCAL_QUESTIONS[lang];
  let questions = db[categoryKey];
  if (!questions && lang === 'tr') {
    // try fallback mapping
    if (concept.toLowerCase().includes("kültür") || concept.toLowerCase().includes("culture")) questions = db["Klasik Genel Kültür"];
    else if (concept.toLowerCase().includes("tarih") || concept.toLowerCase().includes("history")) questions = db["Tarih ve Mitoloji"];
    else if (concept.toLowerCase().includes("bilim") || concept.toLowerCase().includes("science")) questions = db["Bilim, Uzay ve Teknoloji"];
    else if (concept.toLowerCase().includes("sinema") || concept.toLowerCase().includes("cinema") || concept.toLowerCase().includes("art")) questions = db["Yeşilçam ve Dünya Sineması"];
  } else if (!questions && lang === 'en') {
    if (concept.toLowerCase().includes("culture") || concept.toLowerCase().includes("kültür")) questions = db["Klasik Genel Kültür"];
    else if (concept.toLowerCase().includes("history") || concept.toLowerCase().includes("tarih")) questions = db["Tarih ve Mitoloji"];
    else if (concept.toLowerCase().includes("science") || concept.toLowerCase().includes("bilim")) questions = db["Bilim, Uzay ve Teknoloji"];
    else if (concept.toLowerCase().includes("cinema") || concept.toLowerCase().includes("sinema") || concept.toLowerCase().includes("art")) questions = db["Yeşilçam ve Dünya Sineması"];
  }

  if (questions) {
    // Find matching level
    let q = questions.find(item => item.level === level);
    if (!q) {
      q = questions[level % questions.length];
    }
    
    // Check if this question is blacklisted (already asked)
    const isBlacklisted = blacklist.some(txt => txt.trim() === q.question.trim());
    if (isBlacklisted) {
      // Return a variation or procedural scramble
      return {
        level,
        question: q.question + (lang === 'tr' ? " (Farklı Versiyon)" : " (Alternate Version)"),
        options: [q.options[1], q.options[0], q.options[3], q.options[2]],
        answerIndex: q.answerIndex === 0 ? 1 : q.answerIndex === 1 ? 0 : q.answerIndex === 2 ? 3 : 2,
        isFallback: true,
        connectionError
      };
    }

    return {
      level: q.level,
      question: q.question,
      options: [...q.options],
      answerIndex: q.answerIndex,
      isFallback: true,
      connectionError
    };
  }

  // 4. Fallback to procedural generation for custom theme if offline
  const proc = generateProceduralQuestion(concept, level, lang);
  return {
    ...proc,
    isFallback: true,
    connectionError
  };
}

// Real direct fetch to Google Gemini API
async function fetchGeminiQuestion(concept, level, lang, blacklist, apiKey) {
  const isTr = lang === 'tr';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const blacklistText = blacklist.length > 0 
    ? `Do NOT repeat or generate any of these previously asked questions: [${blacklist.join(", ")}].`
    : "";

  const prompt = `You are playing the role of the AI Host of the "Who Wants to Be a Millionaire" premium game show.
Your task is to generate a highly detailed, exciting, and beautiful multiple-choice question for Level ${level} out of 15.
The theme of the whole game is: "${concept}".
The language of the question and all options must be strictly: ${isTr ? "Turkish (Türkçe)" : "English"}.

Difficulty Scale (1-15):
- Level 1-5: Very easy, popular facts, accessible to general audience.
- Level 6-10: Medium, requires specific interest/knowledge about the theme.
- Level 11-14: Hard, very specific, academic, or obscure trivia about the theme.
- Level 15: Grand Prize Question, extremely difficult, mind-bending, historical or technical details of the theme.

Requirements:
1. Make the question text engaging and descriptive.
2. Provide exactly 4 options. Keep option texts concise but precise.
3. Randomize which index contains the correct answer (answerIndex should be 0, 1, 2, or 3).
4. ${blacklistText}
5. You MUST return ONLY a clean JSON object. Do NOT wrap the JSON inside markdown blocks (\`\`\`json ... \`\`\`), do NOT write extra sentences. Output only the JSON.

Output JSON format:
{
  "level": ${level},
  "question": "The question text here",
  "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
  "answerIndex": 0
}`;

  const body = {
    contents: [
      {
        parts: [
          {
            text: prompt
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: "application/json"
    }
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.statusText}`);
  }

  const data = await res.json();
  const text = data.candidates[0].content.parts[0].text;
  
  // Clean potential extra text and parse
  const cleanJsonText = text.trim();
  const questionObj = JSON.parse(cleanJsonText);

  if (questionObj && questionObj.question && Array.isArray(questionObj.options) && questionObj.options.length === 4) {
    return {
      level: questionObj.level || level,
      question: questionObj.question,
      options: questionObj.options,
      answerIndex: typeof questionObj.answerIndex === "number" ? questionObj.answerIndex : 0
    };
  }

  throw new Error("Invalid JSON structure returned by Gemini");
}
