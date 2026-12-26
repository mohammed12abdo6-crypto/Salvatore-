export type Lang = "en" | "ar";
export type Level = 0 | 1 | 2 | 3;
export type Cat = "tvd" | "twd" | "got" | "st" | "val" | "rl" | "bb" | "pb" | "sq" | "aot" | "nar" | "fb" | "emo" | "scn" | "mov" | "ser" | "hp" | "mh" | "fr" | "flag" | "cap" | "sci" | "mar" | "dis" | "op" | "dn" | "db" | "mc" | "gta" | "off" | "boy" | "peak" | "ucl" | "parks" | "ted" | "lucy" | "honey" | "bbt" | "himym" | "snl" | "norton" | "house" | "sher" | "luther" | "hann" | "lod" | "broad" | "ment" | "pitt" | "omitb" | "atla" | "rm" | "earth" | "sfu" | "hitch" | "sop" | "wire" | "bcs" | "mad" | "cher" | "bob" | "succ" | "td" | "amer" | "fargo" | "dex" | "slow" | "left" | "silo" | "loki" | "rop" | "knight" | "spn" | "tz" | "dune";
// Text is "English|العربية"; without "|" it is shown the same in both languages.
// The FIRST option is always the correct one (options are shuffled in the game).
export type Q = { cat: Cat; level: Level; q: string; a: string[]; tough?: boolean }; // tough = the 500 board tier

export const categories: { id: Cat; name: string; icon: string }[] = [
  { id: "tvd", name: "The Vampire Diaries|مذكرات مصاص الدماء", icon: "🩸" },
  { id: "twd", name: "The Walking Dead|الموتى السائرون", icon: "🧟" },
  { id: "got", name: "Game of Thrones|صراع العروش", icon: "🐉" },
  { id: "st", name: "Stranger Things|أشياء غريبة", icon: "🔦" },
  { id: "val", name: "Valorant|فالورانت", icon: "🎯" },
  { id: "rl", name: "Rocket League|روكيت ليق", icon: "🚗" },
  { id: "bb", name: "Breaking Bad|بريكنق باد", icon: "⚗️" },
  { id: "pb", name: "Prison Break|بريزون بريك", icon: "⛓️" },
  { id: "sq", name: "Squid Game|لعبة الحبار", icon: "🦑" },
  { id: "aot", name: "Attack on Titan|هجوم العمالقة", icon: "⚔️" },
  { id: "nar", name: "Naruto|ناروتو", icon: "🍥" },
  { id: "fb", name: "Football|كرة القدم", icon: "⚽" },
  { id: "emo", name: "Emoji posters|بوسترات إيموجي", icon: "🖼️" },
  { id: "scn", name: "Guess the scene|خمّن المشهد", icon: "🎬" },
  { id: "mov", name: "Movies|أفلام", icon: "🍿" },
  { id: "ser", name: "Series|مسلسلات", icon: "📺" },
  { id: "hp", name: "Harry Potter|هاري بوتر", icon: "🪄" },
  { id: "mh", name: "Money Heist|لا كاسا دي بابيل", icon: "🎭" },
  { id: "fr", name: "Friends|فريندز", icon: "☕" },
  { id: "flag", name: "Flags|الأعلام", icon: "🏳️" },
  { id: "cap", name: "Capitals|العواصم", icon: "🏙️" },
  { id: "sci", name: "Science|علوم", icon: "🔬" },
  { id: "mar", name: "Marvel|مارفل", icon: "🦸" },
  { id: "dis", name: "Disney|ديزني", icon: "🏰" },
  { id: "op", name: "One Piece|ون بيس", icon: "🏴‍☠️" },
  { id: "dn", name: "Death Note|مذكرة الموت", icon: "📓" },
  { id: "db", name: "Dragon Ball|دراغون بول", icon: "🐲" },
  { id: "mc", name: "Minecraft|ماين كرافت", icon: "⛏️" },
  { id: "gta", name: "GTA|قراند", icon: "🚓" },
  { id: "off", name: "The Office|ذا أوفيس", icon: "📎" },
  { id: "boy", name: "The Boys|ذا بويز", icon: "💥" },
  { id: "peak", name: "Peaky Blinders|بيكي بلايندرز", icon: "🧢" },
  { id: "ucl", name: "Champions League|دوري الأبطال", icon: "🏆" },
  { id: "parks", name: "Parks and Recreation", icon: "🌳" },
  { id: "ted", name: "Ted Lasso", icon: "⚽" },
  { id: "lucy", name: "I Love Lucy", icon: "💃" },
  { id: "honey", name: "The Honeymooners", icon: "🚌" },
  { id: "bbt", name: "The Big Bang Theory", icon: "⚛️" },
  { id: "himym", name: "How I Met Your Mother", icon: "☂️" },
  { id: "snl", name: "Saturday Night Live", icon: "🎤" },
  { id: "norton", name: "The Graham Norton Show", icon: "🛋️" },
  { id: "house", name: "House", icon: "🩺" },
  { id: "sher", name: "Sherlock", icon: "🔍" },
  { id: "luther", name: "Luther", icon: "🧥" },
  { id: "hann", name: "Hannibal", icon: "🍷" },
  { id: "lod", name: "Line of Duty", icon: "🚨" },
  { id: "broad", name: "Broadchurch", icon: "🌊" },
  { id: "ment", name: "The Mentalist", icon: "🧠" },
  { id: "pitt", name: "The Pitt", icon: "🏥" },
  { id: "omitb", name: "Only Murders in the Building", icon: "🎙️" },
  { id: "atla", name: "Avatar: The Last Airbender|أفاتار", icon: "🌪️" },
  { id: "rm", name: "Rick and Morty", icon: "🛸" },
  { id: "earth", name: "Planet Earth", icon: "🌍" },
  { id: "sfu", name: "Six Feet Under", icon: "⚰️" },
  { id: "hitch", name: "Alfred Hitchcock Presents|ألفريد هيتشكوك يقدم", icon: "🔪" },
  { id: "sop", name: "The Sopranos", icon: "🦆" },
  { id: "wire", name: "The Wire", icon: "📞" },
  { id: "bcs", name: "Better Call Saul", icon: "⚖️" },
  { id: "mad", name: "Mad Men", icon: "🥃" },
  { id: "cher", name: "Chernobyl", icon: "☢️" },
  { id: "bob", name: "Band of Brothers", icon: "🪖" },
  { id: "succ", name: "Succession", icon: "💼" },
  { id: "td", name: "True Detective", icon: "🕵️" },
  { id: "amer", name: "The Americans", icon: "🕶️" },
  { id: "fargo", name: "Fargo", icon: "❄️" },
  { id: "dex", name: "Dexter", icon: "🩸" },
  { id: "slow", name: "Slow Horses", icon: "🐎" },
  { id: "left", name: "The Leftovers", icon: "🚪" },
  { id: "silo", name: "Silo", icon: "🛢️" },
  { id: "loki", name: "Loki", icon: "⏳" },
  { id: "rop", name: "The Rings of Power", icon: "💍" },
  { id: "knight", name: "A Knight of the Seven Kingdoms", icon: "🛡️" },
  { id: "spn", name: "Supernatural", icon: "👻" },
  { id: "tz", name: "The Twilight Zone", icon: "🌓" },
  { id: "dune", name: "Dune: Prophecy", icon: "🏜️" },
];

const make = (cat: Cat, rows: [Level, string, ...string[]][]): Q[] =>
  rows.map(([level, q, ...a]) => ({ cat, level, q, a }));

export const questions: Q[] = [
  ...make("tvd", [
    [0, "What is Elena's last name?|ما اسم عائلة إيلينا؟", "Gilbert|جيلبرت", "Bennett|بينيت", "Forbes|فوربس", "Lockwood|لوكوود"],
    [0, "Who is Stefan's brother?|من هو أخو ستيفان؟", "Damon|ديمون", "Jeremy|جيريمي", "Matt|مات", "Tyler|تايلر"],
    [0, "Which town is the main setting?|ما البلدة التي تدور فيها الأحداث؟", "Mystic Falls|ميستيك فولز", "Hawkins|هوكينز", "Woodbury|وودبيري", "Forks|فوركس"],
    [0, "What are the Salvatore brothers?|ماذا يكون الأخوان سالفاتور؟", "Vampires|مصاصا دماء", "Werewolves|مستذئبان", "Witches|ساحران", "Ghosts|شبحان"],
    [1, "Which friend of Elena is a witch?|من صديقة إيلينا الساحرة؟", "Bonnie|بوني", "Caroline|كارولين", "Vicki|فيكي", "Anna|آنا"],
    [1, "Which herb protects against compulsion?|ما العشبة التي تحمي من التحكم الذهني؟", "Vervain|الفيرفين", "Wolfsbane|خانق الذئب", "Sage|المريمية", "Mint|النعناع"],
    [1, "Who is Elena's vampire lookalike?|من هي مصاصة الدماء الشبيهة بإيلينا؟", "Katherine|كاثرين", "Rebekah|ريبيكا", "Isobel|إيزوبيل", "Lexi|ليكسي"],
    [1, "Who plays Damon?|من يمثل دور ديمون؟", "Ian Somerhalder", "Paul Wesley", "Joseph Morgan", "Zach Roerig"],
    [2, "What was Katherine's original name?|ما الاسم الأصلي لكاثرين؟", "Katerina Petrova|كاترينا بتروفا", "Tatia|تاتيا", "Amara|أمارا", "Emily Bennett|إميلي بينيت"],
    [2, "Who is the Original hybrid?|من هو الهجين الأصلي؟", "Klaus|كلاوس", "Elijah|إلايجا", "Kol|كول", "Finn|فين"],
    [2, "Who is Elena's biological father?|من هو والد إيلينا الحقيقي؟", "John Gilbert|جون جيلبرت", "Grayson Gilbert|جرايسون جيلبرت", "Alaric|ألاريك", "Bill Forbes|بيل فوربس"],
    [2, "What protects Jeremy from supernatural death?|ما الذي يحمي جيريمي من الموت الخارق؟", "Gilbert ring|خاتم جيلبرت", "Daylight ring|خاتم ضوء النهار", "Moonstone|حجر القمر", "Vervain bracelet|سوار الفيرفين"],
    [3, "In which year did the Salvatore brothers become vampires?|في أي عام تحول الأخوان سالفاتور؟", "1864", "1792", "1912", "1853"],
    [3, "Who is Elena's biological mother?|من هي والدة إيلينا الحقيقية؟", "Isobel|إيزوبيل", "Miranda|ميراندا", "Jenna|جينا", "Pearl|بيرل"],
    [3, "Who was the first immortal?|من هو أول الخالدين؟", "Silas|سايلس", "Mikael|مايكل", "Klaus|كلاوس", "Markos|ماركوس"],
    [3, "Which witch is the mother of the Originals?|من الساحرة أم الأصليين؟", "Esther|إستر", "Ayana|أيانا", "Qetsiyah|كيتسيا", "Emily|إميلي"],
  ]),
  ...make("twd", [
    [0, "Who is the main character at the start?|من البطل في بداية المسلسل؟", "Rick Grimes|ريك غرايمز", "Negan|نيغان", "Shane|شين", "Glenn|غلين"],
    [0, "What are the zombies usually called?|ماذا يُسمى الزومبي غالباً؟", "Walkers|السائرون", "Clickers|النقّارون", "Runners|العدّاؤون", "Sleepers|النائمون"],
    [0, "What is Daryl's signature weapon?|ما سلاح داريل المميز؟", "Crossbow|القوس والنشاب", "Katana|سيف الكاتانا", "Hammer|المطرقة", "Spear|الرمح"],
    [0, "What is Negan's bat called?|ما اسم مضرب نيغان؟", "Lucille|لوسيل", "Lori|لوري", "Judith|جوديث", "Maggie|ماغي"],
    [1, "What is the name of Rick's son?|ما اسم ابن ريك؟", "Carl|كارل", "Noah|نوح", "Sam|سام", "Duane|دوين"],
    [1, "Who uses a katana?|من يستخدم سيف الكاتانا؟", "Michonne|ميشون", "Carol|كارول", "Andrea|أندريا", "Rosita|روزيتا"],
    [1, "Which big city does Rick ride into in season 1?|ما المدينة التي يدخلها ريك في الموسم الأول؟", "Atlanta|أتلانتا", "Boston|بوسطن", "Miami|ميامي", "Dallas|دالاس"],
    [1, "Who plays Rick Grimes?|من يمثل دور ريك غرايمز؟", "Andrew Lincoln", "Jon Bernthal", "Norman Reedus", "Jeffrey Dean Morgan"],
    [2, "Who owns the farm in season 2?|من صاحب المزرعة في الموسم الثاني؟", "Hershel|هيرشل", "Dale|ديل", "Otis|أوتيس", "Milton|ميلتون"],
    [2, "Which town does the Governor run?|ما البلدة التي يحكمها الحاكم؟", "Woodbury|وودبيري", "Alexandria|الإسكندرية", "Hilltop|هيلتوب", "Oceanside|أوشنسايد"],
    [2, "What is Negan's group called?|ما اسم جماعة نيغان؟", "The Saviors|المنقذون", "The Whisperers|الهامسون", "The Reapers|الحاصدون", "The Wolves|الذئاب"],
    [2, "What was Rick's job before the outbreak?|ما وظيفة ريك قبل الكارثة؟", "Sheriff's deputy|نائب شريف", "Firefighter|رجل إطفاء", "Soldier|جندي", "Doctor|طبيب"],
    [3, "What is King Ezekiel's tiger called?|ما اسم نمر الملك إيزيكيل؟", "Shiva|شيفا", "Kali|كالي", "Sheba|شيبا", "Nala|نالا"],
    [3, "Who is the scientist at the CDC in season 1?|من العالم في مركز مكافحة الأمراض بالموسم الأول؟", "Edwin Jenner|إدوين جينر", "Eugene Porter|يوجين بورتر", "Milton Mamet|ميلتون ماميت", "Pete Anderson|بيت أندرسون"],
    [3, "What is the Saviors' main base called?|ما اسم المقر الرئيسي للمنقذين؟", "The Sanctuary|الملاذ", "The Kingdom|المملكة", "The Prison|السجن", "Terminus|تيرمينوس"],
    [3, "In which county was Rick a deputy?|في أي مقاطعة كان ريك نائب شريف؟", "King County|مقاطعة كينغ", "Fulton County|مقاطعة فولتون", "Coweta County|مقاطعة كويتا", "Grimes County|مقاطعة غرايمز"],
  ]),
  ...make("got", [
    [0, "What are House Stark's words?|ما شعار عائلة ستارك اللفظي؟", "Winter Is Coming|الشتاء قادم", "Fire and Blood|نار ودم", "Hear Me Roar|اسمعوا زئيري", "Ours Is the Fury|لنا الغضب"],
    [0, "What creatures does Daenerys raise?|ما المخلوقات التي تربيها دينيريس؟", "Dragons|التنانين", "Direwolves|الذئاب الرهيبة", "Ravens|الغربان", "Lions|الأسود"],
    [0, "Which animal is on the Lannister sigil?|ما الحيوان على راية لانستر؟", "Lion|الأسد", "Wolf|الذئب", "Stag|الأيل", "Kraken|الكراكن"],
    [0, "What is Jon Snow's direwolf called?|ما اسم ذئب جون سنو؟", "Ghost|غوست", "Lady|ليدي", "Summer|سمر", "Nymeria|نايميريا"],
    [1, "What is Arya's sword called?|ما اسم سيف آريا؟", "Needle|الإبرة", "Ice|الجليد", "Longclaw|المخلب الطويل", "Oathkeeper|حافظ العهد"],
    [1, "Who pushes Bran from the tower?|من دفع بران من البرج؟", "Jaime|جايمي", "Cersei|سيرسي", "Tyrion|تيريون", "Joffrey|جوفري"],
    [1, "What is the capital of the Seven Kingdoms?|ما عاصمة الممالك السبع؟", "King's Landing|كينغز لاندينغ", "Winterfell|وينترفل", "Braavos|برافوس", "Oldtown|أولدتاون"],
    [1, "Which character is nicknamed the Imp?|من الملقب بالقزم العفريت؟", "Tyrion|تيريون", "Varys|فاريس", "Samwell|سامويل", "Bronn|برون"],
    [2, "What is Ned Stark's Valyrian steel sword called?|ما اسم سيف نيد ستارك الفاليري؟", "Ice|الجليد", "Dawn|الفجر", "Heartsbane|مهلك القلوب", "Longclaw|المخلب الطويل"],
    [2, "What is Hodor's real name in the show?|ما الاسم الحقيقي لهودور في المسلسل؟", "Wylis|ويليس", "Walder|والدر", "Willem|ويلم", "Harwin|هاروين"],
    [2, "Which dragon is named after Daenerys's brother Viserys?|أي تنين سُمي على أخيها فيسيرس؟", "Viserion|فيسيريون", "Drogon|دروغون", "Rhaegal|ريغال", "Balerion|باليريون"],
    [2, "Who masterminds Joffrey's poisoning?|من خططت لتسميم جوفري؟", "Olenna Tyrell|أولينا تايرل", "Margaery|مارجري", "Sansa|سانسا", "Ellaria|إلاريا"],
    [3, "What is Sansa's direwolf called?|ما اسم ذئبة سانسا؟", "Lady|ليدي", "Nymeria|نايميريا", "Shaggydog|شاغي دوغ", "Grey Wind|الريح الرمادية"],
    [3, "What is Samwell's family sword called?|ما اسم سيف عائلة سامويل؟", "Heartsbane|مهلك القلوب", "Widow's Wail|نحيب الأرملة", "Brightroar|الزئير الساطع", "Blackfyre|النار السوداء"],
    [3, "Which sword made from Ice is given to Joffrey?|ما السيف المصنوع من الجليد الذي أُهدي لجوفري؟", "Widow's Wail|نحيب الأرملة", "Oathkeeper|حافظ العهد", "Hearteater|آكل القلوب", "Dawn|الفجر"],
    [3, "What was the Mad King's name?|ما اسم الملك المجنون؟", "Aerys|إيرس", "Aegon|إيغون", "Rhaegar|ريغار", "Maegor|ميغور"],
  ]),
  ...make("st", [
    [0, "In which town is the story set?|في أي بلدة تدور القصة؟", "Hawkins|هوكينز", "Derry|ديري", "Mystic Falls|ميستيك فولز", "Riverdale|ريفرديل"],
    [0, "Which girl has telekinetic powers?|من الفتاة صاحبة القوى الخارقة؟", "Eleven|إلفن", "Max|ماكس", "Nancy|نانسي", "Robin|روبن"],
    [0, "Which boy goes missing in season 1?|من الفتى الذي يختفي في الموسم الأول؟", "Will|ويل", "Mike|مايك", "Lucas|لوكاس", "Dustin|داستن"],
    [0, "What is the dark parallel dimension called?|ما اسم البعد الموازي المظلم؟", "The Upside Down|العالم المقلوب", "The Void|الفراغ", "The Nether|العالم السفلي", "The Shadowlands|أرض الظلال"],
    [1, "What food does Eleven love?|ما الطعام الذي تحبه إلفن؟", "Eggo waffles|وافل إيغو", "Pizza|البيتزا", "Donuts|الدونات", "Burgers|البرجر"],
    [1, "Who is the police chief?|من هو رئيس الشرطة؟", "Jim Hopper|جيم هوبر", "Bob Newby|بوب نيوبي", "Murray|موراي", "Steve|ستيف"],
    [1, "Which game do the boys play?|ما اللعبة التي يلعبها الأولاد؟", "Dungeons & Dragons|زنزانات وتنانين", "Monopoly|مونوبولي", "Chess|الشطرنج", "Risk|ريسك"],
    [1, "What do the kids call the season 1 monster?|ماذا سمى الأولاد وحش الموسم الأول؟", "Demogorgon|ديموغورغون", "Mind Flayer|سالخ العقول", "Vecna|فيكنا", "Demodog|ديمودوغ"],
    [2, "What is the name of Will's mother?|ما اسم والدة ويل؟", "Joyce|جويس", "Karen|كارين", "Susan|سوزان", "Claudia|كلوديا"],
    [2, "Who is the main villain of season 4?|من الشرير الرئيسي في الموسم الرابع؟", "Vecna|فيكنا", "Demogorgon|ديموغورغون", "Billy|بيلي", "Dr. Owens|د. أوينز"],
    [2, "What is Max's arcade high-score name?|ما الاسم الذي تسجل به ماكس في صالة الألعاب؟", "MADMAX", "REDMAX", "ZOOMER", "MAXIMUM"],
    [2, "What is the season 3 mall called?|ما اسم المجمع التجاري في الموسم الثالث؟", "Starcourt|ستاركورت", "Starlight|ستارلايت", "Hawkins Plaza|هوكينز بلازا", "Twin Pines|توين باينز"],
    [3, "What is Vecna's human name?|ما الاسم البشري لفيكنا؟", "Henry Creel|هنري كريل", "Victor Creel|فيكتور كريل", "Martin Brenner|مارتن برينر", "Peter Munson|بيتر مونسون"],
    [3, "Which song saves Max in season 4?|ما الأغنية التي تنقذ ماكس في الموسم الرابع؟", "Running Up That Hill", "Should I Stay or Should I Go", "Master of Puppets", "Heroes"],
    [3, "In which year does season 1 take place?|في أي عام تدور أحداث الموسم الأول؟", "1983", "1981", "1985", "1987"],
    [3, "What does Dustin name the creature he finds in season 2?|ماذا يسمي داستن المخلوق الذي يجده في الموسم الثاني؟", "Dart|دارت", "Spot|سبوت", "Mews|ميوز", "Chester|تشستر"],
  ]),
  ...make("val", [
    [0, "Which company develops Valorant?|ما الشركة المطورة لفالورانت؟", "Riot Games", "Valve", "Blizzard", "Epic Games"],
    [0, "How many players are on each team?|كم لاعباً في كل فريق؟", "5", "3", "4", "6"],
    [0, "What is the bomb called?|ماذا تسمى القنبلة؟", "Spike|السبايك", "Core|النواة", "Charge|الشحنة", "Orb|الكرة"],
    [0, "Which agent is known for healing?|أي عميل معروف بالعلاج؟", "Sage", "Jett", "Raze", "Omen"],
    [1, "What is Jett's role?|ما دور جيت؟", "Duelist|مبارز", "Sentinel|حارس", "Controller|مسيطر", "Initiator|مبادر"],
    [1, "Which agent uses a Recon Bolt?|من يستخدم سهم الاستطلاع؟", "Sova", "Breach", "Cypher", "Brimstone"],
    [1, "Which element does Phoenix use?|ما العنصر الذي يستخدمه فينيكس؟", "Fire|النار", "Ice|الجليد", "Poison|السم", "Wind|الرياح"],
    [1, "What is the name of Viper's ultimate?|ما اسم القدرة النهائية لفايبر؟", "Viper's Pit", "Toxic Screen", "Snake Bite", "Poison Cloud"],
    [2, "How many round wins take a standard match (without overtime)?|كم جولة للفوز بالمباراة العادية (دون وقت إضافي)؟", "13", "12", "15", "16"],
    [2, "How much does the Operator cost?|كم سعر الأوبريتور؟", "4700", "4500", "5000", "4200"],
    [2, "How much does the Vandal cost?|كم سعر الفاندال؟", "2900", "2700", "3100", "2500"],
    [2, "What is Killjoy's ultimate called?|ما اسم القدرة النهائية لكيلجوي؟", "Lockdown", "Nanoswarm", "Turret", "Alarmbot"],
    [3, "How many seconds until a planted Spike detonates?|بعد كم ثانية ينفجر السبايك؟", "45", "40", "35", "50"],
    [3, "How many seconds does a full defuse take?|كم ثانية يستغرق التفكيك الكامل؟", "7", "5", "6", "10"],
    [3, "How much does the Sheriff cost?|كم سعر الشريف؟", "800", "600", "950", "700"],
    [3, "What is the Vandal's headshot damage against a full-health enemy?|كم ضرر طلقة الرأس بالفاندال؟", "160", "140", "150", "156"],
  ]),
  ...make("rl", [
    [0, "Which real sport is Rocket League most like?|أي رياضة تشبهها روكيت ليق؟", "Football (soccer)|كرة القدم", "Tennis|التنس", "Golf|الغولف", "Baseball|البيسبول"],
    [0, "What do players drive?|ماذا يقود اللاعبون؟", "Cars|سيارات", "Boats|قوارب", "Tanks|دبابات", "Planes|طائرات"],
    [0, "What makes your car go much faster?|ما الذي يزيد سرعة سيارتك كثيراً؟", "Boost|البوست", "Mana|المانا", "Stamina|التحمل", "Shield|الدرع"],
    [0, "How do you score?|كيف تسجل هدفاً؟", "Put the ball in the goal|إدخال الكرة في المرمى", "Destroy all cars|تدمير كل السيارات", "Finish a lap|إنهاء لفة", "Collect coins|جمع العملات"],
    [1, "How long is a standard match?|ما مدة المباراة العادية؟", "5 minutes|5 دقائق", "3 minutes|3 دقائق", "7 minutes|7 دقائق", "10 minutes|10 دقائق"],
    [1, "Who originally developed Rocket League?|من طور روكيت ليق أصلاً؟", "Psyonix", "Riot Games", "Ubisoft", "Valve"],
    [1, "In which year was it released?|في أي عام صدرت؟", "2015", "2013", "2017", "2018"],
    [1, "In which year did it become free to play?|في أي عام أصبحت مجانية؟", "2020", "2018", "2019", "2022"],
    [2, "What is the maximum boost amount?|ما أقصى كمية بوست؟", "100", "50", "150", "200"],
    [2, "How much boost does a small pad give?|كم يعطي مربع البوست الصغير؟", "12", "10", "20", "25"],
    [2, "Which company acquired Psyonix in 2019?|ما الشركة التي استحوذت على Psyonix في 2019؟", "Epic Games", "Electronic Arts", "Activision", "Tencent"],
    [2, "How many players per team are in Standard mode?|كم لاعباً في كل فريق بنمط Standard؟", "3", "2", "4", "5"],
    [3, "How many large boost pads are on a standard pitch?|كم مربع بوست كبير في الملعب القياسي؟", "6", "4", "8", "10"],
    [3, "How many small boost pads are on a standard pitch?|كم مربع بوست صغير في الملعب القياسي؟", "28", "24", "30", "34"],
    [3, "What is a car's maximum speed in Unreal units per second?|ما أقصى سرعة للسيارة بوحدة uu/s؟", "2300", "2000", "2500", "1800"],
    [3, "What was the name of Rocket League's predecessor?|ما اسم اللعبة السابقة لروكيت ليق؟", "Supersonic Acrobatic Rocket-Powered Battle-Cars", "Rocket Cars Arena", "Turbo Ball Battle", "Nitro Soccer League"],
  ]),
];

// "Guess the character": q holds three clues separated by "/" in each language.
export const characters: Q[] = [
  ...make("tvd", [
    [0, "Older brother / Loves bourbon / Sarcastic vampire|الأخ الأكبر / يحب البوربون / مصاص دماء ساخر", "Damon|ديمون", "Stefan|ستيفان", "Klaus|كلاوس", "Alaric|ألاريك"],
    [1, "Cheerleader / Loves organizing events / Becomes a vampire|مشجعة / تحب تنظيم الحفلات / تتحول لمصاصة دماء", "Caroline|كارولين", "Bonnie|بوني", "Elena|إيلينا", "Rebekah|ريبيكا"],
  ]),
  ...make("twd", [
    [0, "Leather jacket / Barbed-wire bat / Leads the Saviors|سترة جلدية / مضرب بأسلاك شائكة / قائد المنقذين", "Negan|نيغان", "The Governor|الحاكم", "Shane|شين", "Merle|ميرل"],
    [1, "Former pizza delivery guy / Quick and clever / Loves Maggie|عامل توصيل بيتزا سابق / سريع وذكي / يحب ماغي", "Glenn|غلين", "Daryl|داريل", "Abraham|أبراهام", "Eugene|يوجين"],
  ]),
  ...make("got", [
    [0, "Youngest Lannister sibling / Drinks and knows things / Sharp wit|أصغر إخوة لانستر / يشرب ويعرف الأمور / سريع البديهة", "Tyrion|تيريون", "Jaime|جايمي", "Varys|فاريس", "Littlefinger|ليتل فنغر"],
    [2, "Tall warrior / Swore to protect the Stark girls / Carries Oathkeeper|محاربة طويلة / أقسمت بحماية فتاتي ستارك / تحمل حافظ العهد", "Brienne|برين", "Yara|يارا", "Ygritte|إيغريت", "Meera|ميرا"],
  ]),
  ...make("st", [
    [0, "Great hair / Carries a nail bat / Babysitter of the group|شعر مميز / يحمل مضرباً بمسامير / جليس أطفال المجموعة", "Steve|ستيف", "Jonathan|جوناثان", "Billy|بيلي", "Eddie|إيدي"],
    [2, "Metalhead / Runs the Hellfire Club / Plays guitar in the Upside Down|يحب الميتال / يقود نادي هيلفاير / يعزف في العالم المقلوب", "Eddie|إيدي", "Argyle|أرغايل", "Steve|ستيف", "Gareth|غاريث"],
  ]),
  ...make("val", [
    [0, "From Korea / Throws knives / Dashes around|من كوريا / ترمي السكاكين / تندفع بسرعة", "Jett", "Neon", "Reyna", "Skye"],
    [2, "From Morocco / Places tripwires / Watches through a camera|من المغرب / يضع الأسلاك / يراقب بالكاميرا", "Cypher", "Chamber", "Fade", "Yoru"],
  ]),
  ...make("rl", [
    [0, "Rocket League's best-known car body / Compact / Favourite of many pros|أشهر سيارة في اللعبة / صغيرة الحجم / مفضلة المحترفين", "Octane", "Merc", "Paladin", "Breakout"],
    [2, "Car body / Long and flat / Its relative is the Dominus GT|سيارة / طويلة ومسطحة / لها نسخة باسم GT", "Dominus", "Octane", "Venom", "Hotshot"],
  ]),
];

// Board questions for the newer categories: "question/answer/wrong choices...". Order: 3 easy, 3 medium, 2 hard, 2 impossible.
const LEVEL_ORDER: Level[] = [0, 0, 0, 1, 1, 1, 2, 2, 3, 3];
const open = (cat: Cat, rows: string[]): Q[] =>
  rows.map((row, i) => { const [q, ...a] = row.split("/"); return { cat, level: LEVEL_ORDER[i], q, a }; });

export const openQuestions: Q[] = [
  ...open("bb", [
    "What is Walter White's alias?|ما اللقب المستعار لوالتر وايت؟/Heisenberg|هايزنبرغ/Scarface|سكارفيس/Capitan Cook|كابتن كوك/The Professor|البروفيسور",
    "What subject does Walter teach?|ما المادة التي يدرّسها والتر؟/Chemistry|الكيمياء/Physics|الفيزياء/Biology|الأحياء/Maths|الرياضيات",
    "Who is Walter's young partner?|من شريك والتر الشاب؟/Jesse Pinkman|جيسي بينكمان/Badger|بادجر/Skinny Pete|سكيني بيت/Todd|تود",
    "What is Walter's wife called?|ما اسم زوجة والتر؟/Skyler|سكايلر/Marie|ماري/Lydia|ليديا/Andrea|أندريا",
    "Who is the crooked lawyer?|من المحامي المحتال؟/Saul Goodman|سول جودمان/Howard Hamlin|هوارد هاملين/Mike|مايك/Huell|هيول",
    "What colour is Walter's famous product?|ما لون منتج والتر الشهير؟/Blue|أزرق/Red|أحمر/Green|أخضر/White|أبيض",
    "What is Gus Fring's restaurant chain called?|ما اسم سلسلة مطاعم غاس فرينغ؟/Los Pollos Hermanos/Burger King/Chicken Licks/Taco Cabeza",
    "Who is Walter's DEA brother-in-law?|من صهر والتر الذي يعمل في مكافحة المخدرات؟/Hank|هانك/Mike|مايك/Gomez|غوميز/Merkert|ميركيرت",
    "What is Jesse's girlfriend in season 2 called?|ما اسم حبيبة جيسي في الموسم الثاني؟/Jane|جين/Andrea|أندريا/Wendy|ويندي/Marie|ماري",
    "In which city is the show set?|في أي مدينة تدور الأحداث؟/Albuquerque|ألباكيركي/Phoenix|فينيكس/El Paso|إل باسو/Denver|دنفر",
  ]),
  ...open("pb", [
    "Who is Michael Scofield's brother?|من أخو مايكل سكوفيلد؟/Lincoln Burrows|لينكولن بوروز/Alex Mahone|أليكس ماهون/John Abruzzi|جون أبروزي/Brad Bellick|براد بيليك",
    "Where did Michael hide the prison plans?|أين أخفى مايكل مخطط السجن؟/In his tattoo|في الوشم/In a book|في كتاب/Under his bed|تحت سريره/In a letter|في رسالة",
    "Which crime is Lincoln sentenced to die for: theft, or murder?|حُكم على لينكولن بالإعدام بسبب سرقة أم قتل؟/Murder|قتل/Theft|سرقة",
    "What is the season 1 prison called?|ما اسم السجن في الموسم الأول؟/Fox River|فوكس ريفر/Alcatraz|ألكاتراز/Rikers|رايكرز/San Quentin|سان كوينتين",
    "Who is Michael's first cellmate friend?|من صديق مايكل وزميل زنزانته؟/Sucre|سوكري/C-Note|سي نوت/Tweener|توينر/Haywire|هيواير",
    "What is Michael's profession?|ما مهنة مايكل؟/Structural engineer|مهندس إنشائي/Lawyer|محام/Doctor|طبيب/Police officer|شرطي",
    "What is the prison doctor's name?|ما اسم طبيبة السجن؟/Sara Tancredi|سارة تانكريدي/Veronica Donovan|فيرونيكا دونوفان/Gretchen Morgan|غريتشن مورغان/Katie Welch|كاتي ويلش",
    "What is Theodore Bagwell's nickname?|ما لقب ثيودور باغويل؟/T-Bag|تي باق/Tweener|توينر/Pretty|بريتي/C-Note|سي نوت",
    "What is the season 3 prison in Panama called?|ما اسم سجن بنما في الموسم الثالث؟/Sona|سونا/Fox River|فوكس ريفر/Miami Dade|ميامي ديد/El Infierno|إل إنفيرنو",
    "What is the secret organisation called?|ما اسم المنظمة السرية؟/The Company|الشركة/The Agency|الوكالة/The Circle|الدائرة/The Order|التنظيم",
  ]),
  ...open("sq", [
    "What is the first game in season 1?|ما أول لعبة في الموسم الأول؟/Red Light, Green Light|الضوء الأحمر والأخضر/Tug of War|شد الحبل/Marbles|الكرات الزجاجية/Honeycomb|قرص العسل",
    "What colour are the guards' suits?|ما لون ملابس الحراس؟/Pink|وردي/Black|أسود/Green|أخضر/Blue|أزرق",
    "What is Gi-hun's player number?|ما رقم اللاعب جي هون؟/456/067/218/199",
    "What candy is used in the honeycomb game?|ما الحلوى المستخدمة في لعبة قرص العسل؟/Dalgona|دالغونا/Toffee|توفي/Chocolate|شوكولاتة/Gummy|جيلي",
    "What number does the old man wear?|ما رقم الرجل العجوز؟/001/067/101/456",
    "What shape is on the mask of the lowest-rank guards?|ما الشكل على قناع أدنى الحراس رتبة؟/Circle|دائرة/Triangle|مثلث/Square|مربع/Star|نجمة",
    "What are the bridge game panels made of?|مم صُنعت ألواح لعبة الجسر؟/Glass|الزجاج/Wood|الخشب/Steel|الحديد/Plastic|البلاستيك",
    "Who is the police officer looking for his brother?|من الشرطي الباحث عن أخيه؟/Hwang Jun-ho|هوانغ جون هو/Cho Sang-woo|تشو سانغ وو/Jang Deok-su|جانغ ديوك سو/Oh Il-nam|أوه إيل نام",
    "What is the season 1 prize in won?|كم قيمة جائزة الموسم الأول بالوون؟/45.6 billion|45.6 مليار/10 billion|10 مليار/100 billion|100 مليار/30 billion|30 مليار",
    "Which country is Ali from?|من أي دولة علي؟/Pakistan|باكستان/India|الهند/Bangladesh|بنغلاديش/Nepal|نيبال",
  ]),
  ...open("aot", [
    "Who is the main character?|من البطل الرئيسي؟/Eren|إيرين/Armin|أرمين/Levi|ليفاي/Jean|جان",
    "What are the man-eating giants called?|ماذا يسمى العمالقة آكلو البشر؟/Titans|العمالقة (التايتنز)/Ghouls|الغيلان/Hollows|الهولو/Demons|الشياطين",
    "Who is Eren's adoptive sister?|من أخت إيرين بالتبني؟/Mikasa|ميكاسا/Sasha|ساشا/Annie|آني/Historia|هيستوريا",
    "Who is known as humanity's strongest soldier?|من الملقب بأقوى جندي للبشرية؟/Levi|ليفاي/Erwin|إيروين/Jean|جان/Mike|مايك",
    "Who is Eren's clever blond friend?|من صديق إيرين الأشقر الذكي؟/Armin|أرمين/Connie|كوني/Jean|جان/Marco|ماركو",
    "What is the outermost wall called?|ما اسم السور الخارجي؟/Wall Maria|سور ماريا/Wall Rose|سور روز/Wall Sina|سور سينا/Wall Marley|سور مارلي",
    "Who is the Armored Titan?|من هو العملاق المدرع؟/Reiner|راينر/Zeke|زيك/Porco|بوركو/Jean|جان",
    "Who is the Colossal Titan at the start?|من العملاق الضخم في البداية؟/Bertholdt|بيرتولت/Reiner|راينر/Zeke|زيك/Porco|بوركو",
    "Who is the Female Titan?|من هي العملاقة الأنثى؟/Annie|آني/Pieck|بيك/Ymir|يمير/Hange|هانجي",
    "What false name does Historia use?|ما الاسم المستعار لهيستوريا؟/Krista Lenz|كريستا لينز/Christa Braus|كريستا براوس/Lena Reiss|لينا رايس/Frieda|فريدا",
  ]),
  ...open("nar", [
    "What is Naruto's village?|ما قرية ناروتو؟/Hidden Leaf (Konoha)|قرية الورق (كونوها)/Hidden Sand|قرية الرمل/Hidden Mist|قرية الضباب/Hidden Cloud|قرية الغيوم",
    "What is Naruto's favourite food?|ما أكلة ناروتو المفضلة؟/Ramen|الرامن/Sushi|السوشي/Dango|الدانغو/Curry|الكاري",
    "Which beast is sealed inside Naruto?|ما الوحش المختوم داخل ناروتو؟/Nine-Tails (Kurama)|ذو الذيول التسعة (كوراما)/One-Tail|ذو الذيل الواحد/Eight-Tails|ذو الذيول الثمانية/Two-Tails|ذو الذيلين",
    "Who leads Team 7?|من قائد الفريق السابع؟/Kakashi|كاكاشي/Iruka|إيروكا/Asuma|أسوما/Yamato|ياماتو",
    "Who is Sasuke's older brother?|من أخو ساسكي الأكبر؟/Itachi|إيتاتشي/Obito|أوبيتو/Madara|مادارا/Shisui|شيسوي",
    "Who is the girl in Team 7?|من الفتاة في الفريق السابع؟/Sakura|ساكورا/Hinata|هيناتا/Ino|إينو/Tenten|تنتن",
    "Who is Naruto's father?|من والد ناروتو؟/Minato|ميناتو/Jiraiya|جيرايا/Obito|أوبيتو/Fugaku|فوغاكو",
    "Who is Rock Lee's teacher?|من معلم روك لي؟/Might Guy|مايت غاي/Kakashi|كاكاشي/Asuma|أسوما/Kurenai|كوريناي",
    "What is Gaara's tailed beast called?|ما اسم وحش غارا؟/Shukaku|شوكاكو/Matatabi|ماتاتابي/Gyuki|غيوكي/Isobu|إيسوبو",
    "What is the Third Hokage's name?|ما اسم الهوكاجي الثالث؟/Hiruzen Sarutobi|هيروزين ساروتوبي/Tobirama Senju|توبيراما سينجو/Hashirama Senju|هاشيراما سينجو/Danzo Shimura|دانزو شيمورا",
  ]),
  ...open("fb", [
    "How many players per team start a match?|كم لاعباً يبدأ المباراة في كل فريق؟/11/9/10/12",
    "Who won the 2022 World Cup?|من فاز بكأس العالم 2022؟/Argentina|الأرجنتين/France|فرنسا/Brazil|البرازيل/Croatia|كرواتيا",
    "Which country hosted the 2022 World Cup?|أي دولة استضافت مونديال 2022؟/Qatar|قطر/UAE|الإمارات/Russia|روسيا/Saudi Arabia|السعودية",
    "Which Saudi club did Cristiano Ronaldo join?|لأي نادٍ سعودي انتقل كريستيانو رونالدو؟/Al Nassr|النصر/Al Hilal|الهلال/Al Ittihad|الاتحاد/Al Ahli|الأهلي",
    "Which country has won the most men's World Cups?|أي منتخب رجال فاز بكأس العالم أكثر؟/Brazil|البرازيل/Germany|ألمانيا/Italy|إيطاليا/Argentina|الأرجنتين",
    "How many minutes is a match without added time?|كم دقيقة المباراة دون وقت بدل الضائع؟/90/80/100/120",
    "Where was the first World Cup held?|أين أقيم أول كأس عالم؟/Uruguay|الأوروغواي/Brazil|البرازيل/Italy|إيطاليا/England|إنجلترا",
    "Which club has won the most European Cups?|أي نادٍ فاز بدوري أبطال أوروبا أكثر؟/Real Madrid|ريال مدريد/AC Milan|ميلان/Liverpool|ليفربول/Barcelona|برشلونة",
    "Who scored Saudi Arabia's winning goal against Argentina in 2022?|من سجل هدف فوز السعودية على الأرجنتين؟/Salem Al-Dawsari|سالم الدوسري/Saleh Al-Shehri|صالح الشهري/Firas Al-Buraikan|فراس البريكان/Sami Al-Jaber|سامي الجابر",
    "Who scored the 2010 World Cup final goal?|من سجل هدف نهائي مونديال 2010؟/Iniesta|إنييستا/Xavi|تشافي/David Villa|ديفيد فيا/Torres|توريس",
  ]),
];

// Extra questions: "question/answer/wrong choices...". Order: 2 easy, 2 medium, 2 hard.
const extra = (cat: Cat, rows: string[]): Q[] =>
  rows.map((row, i) => { const [q, ...a] = row.split("/"); return { cat, level: Math.floor(i / 2) as Level, q, a }; });

questions.push(
  ...extra("tvd", [
    "Who is Elena's brother?|من أخو إيلينا؟/Jeremy|جيريمي/Matt|مات/Tyler|تايلر/Damon|ديمون",
    "What blood does Stefan drink at the start?|أي دم يشرب ستيفان في البداية؟/Animal blood|دم الحيوانات/Human blood|دم البشر/Werewolf blood|دم المستذئبين/Witch blood|دم الساحرات",
    "Who is Elena's aunt?|من خالة إيلينا؟/Jenna|جينا/Liz|ليز/Carol|كارول/Meredith|ميريديث",
    "What is the job of Caroline's mother?|ما وظيفة أم كارولين؟/Sheriff|الشريف/Mayor|العمدة/Doctor|طبيبة/Teacher|معلمة",
    "Who is the Original sister of Klaus?|من أخت كلاوس الأصلية؟/Rebekah|ريبيكا/Esther|إستر/Hayley|هايلي/Freya Bennett|فريا بينيت",
    "Which stone is linked to the Sun and Moon curse?|ما الحجر المرتبط بلعنة الشمس والقمر؟/Moonstone|حجر القمر/Lapis lazuli|اللازورد/Ruby|الياقوت/Emerald|الزمرد",
  ]),
  ...extra("twd", [
    "What is Rick's wife called?|ما اسم زوجة ريك؟/Lori|لوري/Carol|كارول/Andrea|أندريا/Maggie|ماغي",
    "Which body part must you destroy to stop a walker?|أي جزء يجب تدميره لإيقاف السائر؟/The head|الرأس/The heart|القلب/The legs|الأرجل/The back|الظهر",
    "What is Rick's daughter called?|ما اسم ابنة ريك؟/Judith|جوديث/Sophia|صوفيا/Beth|بيث/Enid|إنيد",
    "What is Carol's daughter called?|ما اسم ابنة كارول؟/Sophia|صوفيا/Lizzie|ليزي/Judith|جوديث/Mika|ميكا",
    "Who leads Alexandria when Rick's group arrives?|من يقود الإسكندرية عند وصول جماعة ريك؟/Deanna|ديانا/Gregory|غريغوري/Jessie|جيسي/Natania|ناتانيا",
    "Who leads the Whisperers?|من تقود الهامسين؟/Alpha|ألفا/Beta|بيتا/Lydia|ليديا/Jadis|جاديس",
  ]),
  ...extra("got", [
    "What is the order that guards the Wall?|ما الجماعة التي تحرس الجدار؟/Night's Watch|حرس الليل/Kingsguard|الحرس الملكي/Unsullied|المطهرون/Golden Company|الرفقة الذهبية",
    "What is the Starks' castle?|ما قلعة آل ستارك؟/Winterfell|وينترفل/Casterly Rock|كاسترلي روك/Dragonstone|دراغونستون/The Eyrie|العش",
    "Who is Jaime's twin?|من توأم جايمي؟/Cersei|سيرسي/Myrcella|ميرسيلا/Margaery|مارجري/Lysa|لايسا",
    "Who is Daenerys's husband in season 1?|من زوج دينيريس في الموسم الأول؟/Khal Drogo|كال دروغو/Jorah|جوراه/Daario|داريو/Viserys|فيسيرس",
    "What is the Hound's real name?|ما الاسم الحقيقي لكلب الصيد؟/Sandor Clegane|ساندور كليغان/Gregor Clegane|غريغور كليغان/Ilyn Payne|إيلين باين/Meryn Trant|ميرين ترانت",
    "Who kills Tywin Lannister?|من يقتل تايوين لانستر؟/Tyrion|تيريون/Jaime|جايمي/Arya|آريا/Oberyn|أوبرين",
  ]),
  ...extra("st", [
    "Who is Mike's older sister?|من أخت مايك الكبرى؟/Nancy|نانسي/Robin|روبن/Max|ماكس/Barb|بارب",
    "What happens to Eleven when she uses her powers?|ماذا يحدث لإلفن عند استخدام قواها؟/Her nose bleeds|ينزف أنفها/She turns pale blue|يصير لونها أزرق/She falls asleep|تنام فوراً/Her hair turns white|يبيض شعرها",
    "Who is Will's older brother?|من أخو ويل الأكبر؟/Jonathan|جوناثان/Steve|ستيف/Billy|بيلي/Eddie|إيدي",
    "Who works with Robin at Scoops Ahoy?|من يعمل مع روبن في محل الآيس كريم؟/Steve|ستيف/Jonathan|جوناثان/Lucas|لوكاس/Keith|كيث",
    "What was the name of Hopper's daughter who died?|ما اسم ابنة هوبر المتوفاة؟/Sara|سارة/Jane|جين/Terry|تيري/Holly|هولي",
    "Who is Max's stepbrother?|من الأخ غير الشقيق لماكس؟/Billy|بيلي/Troy|تروي/Jason|جيسون/Tommy|تومي",
  ]),
  ...extra("val", [
    "Which side plants the Spike?|أي فريق يزرع السبايك؟/Attackers|المهاجمون/Defenders|المدافعون/Both|الفريقان/Neither|ولا واحد",
    "How many teams play in a standard match?|كم فريقاً في المباراة العادية؟/2/3/4/5",
    "What is Omen's role?|ما دور أومن؟/Controller|مسيطر/Duelist|مبارز/Sentinel|حارس/Initiator|مبادر",
    "What is Cypher's role?|ما دور سايفر؟/Sentinel|حارس/Duelist|مبارز/Controller|مسيطر/Initiator|مبادر",
    "What is Reyna's ultimate called?|ما اسم القدرة النهائية لرينا؟/Empress/Devour/Dismiss/Overdrive",
    "What is Sova's ultimate called?|ما اسم القدرة النهائية لسوفا؟/Hunter's Fury/Recon Bolt/Shock Bolt/Rolling Thunder",
  ]),
  ...extra("rl", [
    "What are the two standard team colours?|ما لونا الفريقين الأساسيين؟/Blue and orange|أزرق وبرتقالي/Red and green|أحمر وأخضر/Black and white|أسود وأبيض/Yellow and purple|أصفر وبنفسجي",
    "How many balls are used in a standard match?|كم كرة في المباراة العادية؟/1/2/3/4",
    "What happens if the score is tied when time ends?|ماذا يحدث عند التعادل بانتهاء الوقت؟/Overtime|وقت إضافي/Penalties|ركلات ترجيح/A draw|تنتهي تعادلاً/A rematch|تعاد المباراة",
    "What is the main Rocket League esports series?|ما البطولة الرئيسية للعبة؟/RLCS/VCT/LEC/CDL",
    "What is the highest competitive rank?|ما أعلى رتبة تنافسية؟/Supersonic Legend/Grand Champion/Champion/Diamond",
    "What speed must you reach to demolish an opponent?|ما السرعة المطلوبة لتفجير الخصم؟/Supersonic|السرعة فوق الصوتية/Any speed|أي سرعة/Half speed|نصف السرعة/Standing still|وأنت واقف",
  ]),
);

openQuestions.push(
  ...extra("bb", [
    "What is Walter's son called?|ما اسم ابن والتر؟/Walt Jr.|والت جونيور/Brock|بروك/Jake|جيك/Tomas|توماس",
    "What is Walter's family name?|ما اسم عائلة والتر؟/White|وايت/Black|بلاك/Pinkman|بينكمان/Schrader|شريدر",
    "What is Mike's family name?|ما اسم عائلة مايك؟/Ehrmantraut|إيرمانتراوت/Goodman|جودمان/Fring|فرينغ/Salamanca|سالامانكا",
    "What company did Walter co-found and leave?|ما الشركة التي شارك والتر بتأسيسها وتركها؟/Gray Matter|غراي ماتر/Madrigal|مادريغال/Vamonos Pest|فامونوس/Beneke|بينيكي",
    "What does Hector use to communicate?|ماذا يستخدم هيكتور للتواصل؟/A bell|جرس/A whistle|صافرة/A phone|هاتف/A flag|علم",
    "Who is Skyler's sister?|من أخت سكايلر؟/Marie|ماري/Jane|جين/Lydia|ليديا/Andrea|أندريا",
  ]),
  ...extra("pb", [
    "What sentence is Lincoln given?|ما الحكم الصادر على لينكولن؟/Death|الإعدام/10 years|10 سنوات/A fine|غرامة/Exile|النفي",
    "Who plays Lincoln Burrows?|من يمثل دور لينكولن؟/Dominic Purcell/Wentworth Miller/Robert Knepper/Amaury Nolasco",
    "Who is the warden of Fox River?|من مدير سجن فوكس ريفر؟/Henry Pope|هنري بوب/Brad Bellick|براد بيليك/Roy Geary|روي غيري/Paul Kellerman|بول كيليرمان",
    "Which FBI agent hunts the escapees?|من عميل الـFBI الذي يطارد الهاربين؟/Mahone|ماهون/Kellerman|كيليرمان/Self|سيلف/Wheeler|ويلر",
    "Which monument does Michael build a model of for the warden?|أي معلم يبني مايكل مجسماً له للمدير؟/Taj Mahal|تاج محل/Eiffel Tower|برج إيفل/Big Ben|بيغ بن/Pyramids|الأهرامات",
    "Who is the captain of the guards in season 1?|من رئيس الحراس في الموسم الأول؟/Bellick|بيليك/Geary|غيري/Pope|بوب/Stolte|ستولتي",
  ]),
  ...extra("sq", [
    "What colour are the players' tracksuits?|ما لون ملابس اللاعبين؟/Green|أخضر/Pink|وردي/Black|أسود/Yellow|أصفر",
    "How many shapes are on the invitation card?|كم شكلاً على بطاقة الدعوة؟/3/2/4/5",
    "Who is Gi-hun's childhood friend in the games?|من صديق طفولة جي هون في اللعبة؟/Sang-woo|سانغ وو/Ali|علي/Deok-su|ديوك سو/Jun-ho|جون هو",
    "What game does the recruiter play in the subway?|ما اللعبة التي يلعبها المجنِّد في المترو؟/Ddakji|دكجي/Marbles|الكرات الزجاجية/Chess|الشطرنج/Cards|الورق",
    "What is the gangster player's name?|ما اسم اللاعب رجل العصابات؟/Deok-su|ديوك سو/Sang-woo|سانغ وو/Il-nam|إيل نام/In-ho|إن هو",
    "What is the old man's name?|ما اسم الرجل العجوز؟/Oh Il-nam|أوه إيل نام/Jang Deok-su|جانغ ديوك سو/Hwang In-ho|هوانغ إن هو/Cho Sang-woo|تشو سانغ وو",
  ]),
  ...extra("aot", [
    "What gear do soldiers use to swing through the air?|ما الجهاز الذي يطير به الجنود؟/ODM gear|جهاز المناورة/Jetpack|حقيبة نفاثة/Glider|طائرة شراعية/Wings|أجنحة",
    "What is a Titan's weak spot?|ما نقطة ضعف العملاق؟/The nape|مؤخرة العنق/The heart|القلب/The eyes|العيون/The feet|القدمين",
    "Who commands the Survey Corps for most of the story?|من قائد فيلق الاستطلاع في أغلب القصة؟/Erwin|إيروين/Pixis|بيكسيس/Zackly|زاكلي/Shadis|شاديس",
    "What is Eren's home district?|ما منطقة إيرين؟/Shiganshina|شيغانشينا/Trost|تروست/Stohess|ستوهيس/Orvud|أورفود",
    "What is Levi's family name?|ما اسم عائلة ليفاي؟/Ackerman|أكرمان/Yeager|ييغر/Smith|سميث/Reiss|رايس",
    "Which nation lies across the sea?|ما الدولة التي خلف البحر؟/Marley|مارلي/Eldia|إلديا/Hizuru|هيزورو/Paradis|باراديس",
  ]),
  ...extra("nar", [
    "What is Naruto's signature sphere technique?|ما تقنية ناروتو الكروية الشهيرة؟/Rasengan|راسينغان/Chidori|تشيدوري/Amaterasu|أماتيراسو/Byakugan|بياكوغان",
    "What is Sasuke's clan?|ما عشيرة ساسكي؟/Uchiha|أوتشيها/Hyuga|هيوغا/Nara|نارا/Senju|سينجو",
    "What is Hinata's clan?|ما عشيرة هيناتا؟/Hyuga|هيوغا/Uchiha|أوتشيها/Yamanaka|ياماناكا/Aburame|أبورامي",
    "What special eye does Kakashi have?|ما العين الخاصة عند كاكاشي؟/Sharingan|الشارينغان/Byakugan|البياكوغان/Rinnegan|الرينيغان/Tenseigan|التينسيغان",
    "Who is Itachi's partner in Akatsuki?|من شريك إيتاتشي في الأكاتسكي؟/Kisame|كيسامي/Deidara|ديدارا/Sasori|ساسوري/Kakuzu|كاكوزو",
    "What is Naruto's mother called?|ما اسم أم ناروتو؟/Kushina|كوشينا/Mikoto|ميكوتو/Tsunade|تسونادي/Rin|رين",
  ]),
  ...extra("fb", [
    "Which card sends a player off?|أي بطاقة تطرد اللاعب؟/Red|الحمراء/Yellow|الصفراء/Blue|الزرقاء/Green|الخضراء",
    "Which player may use their hands inside the box?|من يحق له استخدام يديه داخل المنطقة؟/Goalkeeper|حارس المرمى/Captain|القائد/Defender|المدافع/Striker|المهاجم",
    "Which US club did Messi join in 2023?|لأي نادٍ أمريكي انتقل ميسي في 2023؟/Inter Miami|إنتر ميامي/LA Galaxy|لوس أنجلوس غالاكسي/New York City|نيويورك سيتي/Orlando City|أورلاندو سيتي",
    "Which Saudi club is nicknamed Al Zaeem?|أي نادٍ سعودي يلقب بالزعيم؟/Al Hilal|الهلال/Al Nassr|النصر/Al Ittihad|الاتحاد/Al Ahli|الأهلي",
    "Who won the first Premier League title (1992-93)?|من فاز بأول لقب للبريميرليغ (1992-93)؟/Manchester United|مانشستر يونايتد/Arsenal|أرسنال/Liverpool|ليفربول/Blackburn|بلاكبيرن",
    "Who scored the 2014 World Cup final goal?|من سجل هدف نهائي مونديال 2014؟/Götze|غوتزه/Müller|مولر/Klose|كلوزه/Kroos|كروس",
  ]),
);

// Board categories with 9 questions each. Order: 3 easy, 3 medium, 3 hard.
const nine = (cat: Cat, rows: string[]): Q[] =>
  rows.map((row, i) => { const [q, ...a] = row.split("/"); return { cat, level: Math.floor(i / 3) as Level, q, a }; });

openQuestions.push(
  ...nine("emo", [
    "Which movie or series is this? 🦁👑|أي فيلم أو مسلسل هذا؟ 🦁👑/The Lion King|الأسد الملك/Madagascar|مدغشقر/The Jungle Book|كتاب الأدغال/Zootopia|زوتوبيا",
    "Which movie or series is this? 🚢🧊💔|أي فيلم أو مسلسل هذا؟ 🚢🧊💔/Titanic|تايتانيك/Poseidon|بوسيدون/Cast Away|كاست أواي/Jaws|الفك المفترس",
    "Which movie or series is this? 🕷️👦🏙️|أي فيلم أو مسلسل هذا؟ 🕷️👦🏙️/Spider-Man|سبايدرمان/Ant-Man|أنت مان/Batman|باتمان/Venom|فينوم",
    "Which movie or series is this? 🐠🔍🌊|أي فيلم أو مسلسل هذا؟ 🐠🔍🌊/Finding Nemo|البحث عن نيمو/Shark Tale|حكاية سمكة/Luca|لوكا/Moana|موانا",
    "Which movie or series is this? 🏠🎈👴|أي فيلم أو مسلسل هذا؟ 🏠🎈👴/Up|فوق/Coco|كوكو/Soul|سول/Home Alone|وحدي في المنزل",
    "Which movie or series is this? 🧪🧔💰|أي فيلم أو مسلسل هذا؟ 🧪🧔💰/Breaking Bad|بريكنق باد/Ozark|أوزارك/Narcos|ناركوس/Dexter|ديكستر",
    "Which movie or series is this? 💊🐇🕶️|أي فيلم أو مسلسل هذا؟ 💊🐇🕶️/The Matrix|ماتريكس/Inception|إنسبشن/Blade Runner|بليد رنر/Tron|ترون",
    "Which movie or series is this? 🌀💤🏙️|أي فيلم أو مسلسل هذا؟ 🌀💤🏙️/Inception|إنسبشن/Interstellar|إنترستيلر/Doctor Strange|دكتور سترينج/Tenet|تينيت",
    "Which movie or series is this? 🃏🦇🏙️|أي فيلم أو مسلسل هذا؟ 🃏🦇🏙️/The Dark Knight|فارس الظلام/Joker|الجوكر/The Batman|ذا باتمان/Suicide Squad|الفرقة الانتحارية",
  ]),
  ...nine("scn", [
    "A boy left alone at Christmas sets traps for two burglars. Which movie?|ولد بقي وحده في العيد فينصب الفخاخ للّصوص. أي فيلم؟/Home Alone|وحدي في المنزل/Matilda|ماتيلدا/Jumanji|جومانجي/Elf|إلف",
    "Toys come to life when their owner leaves the room. Which movie?|ألعاب تدب فيها الحياة عند خروج صاحبها. أي فيلم؟/Toy Story|حكاية لعبة/The Lego Movie|فيلم ليغو/Shrek|شريك/Cars|سيارات",
    "Scientists bring dinosaurs back for a theme park. Which movie?|علماء يعيدون الديناصورات لمدينة ترفيهية. أي فيلم؟/Jurassic Park|الحديقة الجوراسية/King Kong|كينغ كونغ/Godzilla|غودزيلا/Avatar|أفاتار",
    "A rat secretly cooks in a Paris restaurant by pulling a young man's hair. Which movie?|فأر يطبخ سراً في مطعم بباريس عبر شد شعر شاب. أي فيلم؟/Ratatouille|راتاتوي/Stuart Little|ستيوارت ليتل/Chef|الشيف/Flushed Away|فلشد أواي",
    "Robbers in red jumpsuits take over the Royal Mint of Spain. Which series?|لصوص ببدلات حمراء يسيطرون على دار سك العملة الإسبانية. أي مسلسل؟/Money Heist|لا كاسا دي بابيل/Lupin|لوبين/Elite|إليت/Prison Break|بريزون بريك",
    "A man wakes from a coma in a hospital and finds the dead walking. Which series?|رجل يصحو من غيبوبة فيجد الموتى يمشون. أي مسلسل؟/The Walking Dead|الموتى السائرون/The Last of Us|ذا لاست أوف أس/Kingdom|المملكة/Black Summer|بلاك سمر",
    "A stranded astronaut grows potatoes to survive. Which movie?|رائد فضاء عالق يزرع البطاطس لينجو. أي فيلم؟/The Martian|المريخي/Gravity|جاذبية/Interstellar|إنترستيلر/Moon|القمر",
    "A man with short memory loss uses tattoos and photos to hunt a killer. Which movie?|رجل فاقد للذاكرة القصيرة يستخدم الوشم والصور ليطارد قاتلاً. أي فيلم؟/Memento|ميمنتو/Se7en|سفن/Shutter Island|جزيرة شاتر/Gone Girl|الفتاة المفقودة",
    "A man's whole life is secretly a TV show. Which movie?|رجل حياته كلها برنامج تلفزيوني دون علمه. أي فيلم؟/The Truman Show|ذا ترومان شو/Yes Man|يس مان/Click|كليك/Big Fish|السمكة الكبيرة",
  ]),
  ...nine("mov", [
    "Who directed Titanic?|من مخرج تايتانيك؟/James Cameron|جيمس كاميرون/Steven Spielberg|ستيفن سبيلبرغ/Christopher Nolan|كريستوفر نولان/Ridley Scott|ريدلي سكوت",
    "What is the snowman in Frozen called?|ما اسم رجل الثلج في فروزن؟/Olaf|أولاف/Sven|سفين/Kristoff|كريستوف/Hans|هانس",
    "Which actor plays Iron Man in the Marvel films?|من يمثل آيرون مان؟/Robert Downey Jr.|روبرت داوني جونيور/Chris Evans|كريس إيفانز/Chris Hemsworth|كريس هيمسورث/Mark Ruffalo|مارك رافالو",
    "Who directed Inception?|من مخرج إنسبشن؟/Christopher Nolan|كريستوفر نولان/James Cameron|جيمس كاميرون/Denis Villeneuve|دينيس فيلنوف/David Fincher|ديفيد فينشر",
    "What is the fictional African nation in Black Panther?|ما الدولة الخيالية في بلاك بانثر؟/Wakanda|واكاندا/Zamunda|زاموندا/Genovia|جينوفيا/Sokovia|سوكوفيا",
    "Who plays Jack Sparrow?|من يمثل جاك سبارو؟/Johnny Depp|جوني ديب/Orlando Bloom|أورلاندو بلوم/Brad Pitt|براد بيت/Tom Cruise|توم كروز",
    "Which film won the Best Picture Oscar for 2019?|أي فيلم فاز بأوسكار أفضل فيلم لعام 2019؟/Parasite|طفيلي/Joker|الجوكر/1917/The Irishman|الأيرلندي",
    "In which year was the first Toy Story released?|في أي عام صدر أول فيلم حكاية لعبة؟/1995/1993/1998/2000",
    "Who composed the music for Interstellar?|من ألّف موسيقى إنترستيلر؟/Hans Zimmer|هانس زيمر/John Williams|جون ويليامز/Howard Shore|هوارد شور/Ennio Morricone|إنيو موريكوني",
  ]),
  ...nine("ser", [
    "Which family lives in Springfield in a famous cartoon?|ما العائلة التي تعيش في سبرينغفيلد؟/The Simpsons|عائلة سيمبسون/The Griffins|عائلة غريفين/The Smiths|عائلة سميث/The Flintstones|عائلة فلنستون",
    "What is the name of the detective who lives at 221B Baker Street?|من المحقق الساكن في 221B شارع بيكر؟/Sherlock Holmes|شيرلوك هولمز/Poirot|بوارو/Columbo|كولومبو/Monk|مونك",
    "Which series follows the Shelby gang?|أي مسلسل يتابع عصابة شيلبي؟/Peaky Blinders|بيكي بلايندرز/Boardwalk Empire|بوردووك إمباير/Vikings|فايكنغز/Ozark|أوزارك",
    "What is Dexter's day job?|ما وظيفة ديكستر النهارية؟/Blood spatter analyst|محلل بقع الدم/Surgeon|جراح/Lawyer|محام/Teacher|معلم",
    "Which series features Homelander?|في أي مسلسل يظهر هوملاندر؟/The Boys|ذا بويز/Invincible|إنفنسبل/Titans|تايتنز/Peacemaker|بيس ميكر",
    "What is the paper company in The Office (US)?|ما شركة الورق في مسلسل ذا أوفيس؟/Dunder Mifflin|دندر ميفلن/Wernham Hogg|ورنهام هوغ/Sabre|سيبر/Initech|إينيتك",
    "Who plays Thomas Shelby?|من يمثل تومي شيلبي؟/Cillian Murphy|كيليان مورفي/Tom Hardy|توم هاردي/Paul Anderson|بول أندرسون/Joe Cole|جو كول",
    "In which country is the series Dark set?|في أي دولة تدور أحداث مسلسل Dark؟/Germany|ألمانيا/Sweden|السويد/Austria|النمسا/Denmark|الدنمارك",
    "How many seasons does Breaking Bad have?|كم موسماً لمسلسل بريكنق باد؟/5/4/6/7",
  ]),
  ...nine("hp", [
    "What is Harry's school called?|ما اسم مدرسة هاري؟/Hogwarts|هوغوورتس/Durmstrang|دورمسترانغ/Beauxbatons|بوباتون/Ilvermorny|إلفرمورني",
    "What shape is Harry's scar?|ما شكل ندبة هاري؟/Lightning bolt|صاعقة/Star|نجمة/Moon|هلال/Circle|دائرة",
    "What sport is played on broomsticks?|ما الرياضة التي تُلعب على المكانس؟/Quidditch|الكويدتش/Polo|البولو/Gobstones|غوبستونز/Hockey|الهوكي",
    "Which house is Harry in?|في أي منزل هاري؟/Gryffindor|غريفندور/Slytherin|سليذرين/Ravenclaw|رافنكلو/Hufflepuff|هافلباف",
    "What is Harry's owl called?|ما اسم بومة هاري؟/Hedwig|هيدويغ/Errol|إيرول/Crookshanks|كروكشانكس/Scabbers|سكابرز",
    "Who is the headmaster in the first film?|من مدير المدرسة في الفيلم الأول؟/Dumbledore|دمبلدور/Snape|سنيب/McGonagall|ماكغوناغل/Hagrid|هاغريد",
    "Who is the Half-Blood Prince?|من هو الأمير الهجين؟/Snape|سنيب/Voldemort|فولدمورت/Draco|دراكو/Slughorn|سلغهورن",
    "What is Voldemort's birth name?|ما الاسم الأصلي لفولدمورت؟/Tom Riddle|توم ريدل/Gellert Grindelwald|غريندلوالد/Lucius Malfoy|لوسيوس مالفوي/Barty Crouch|بارتي كراوتش",
    "What platform does the Hogwarts train leave from?|من أي رصيف يغادر قطار هوغوورتس؟/9¾/7½/10¼/8¾",
  ]),
  ...nine("mh", [
    "What is the mastermind called?|ما لقب العقل المدبر؟/The Professor|البروفيسور/The Doctor|الدكتور/The Boss|الزعيم/The Teacher|المعلم",
    "What do the robbers use as code names?|ما الذي يستخدمه اللصوص كأسماء مستعارة؟/City names|أسماء مدن/Colours|ألوان/Animals|حيوانات/Numbers|أرقام",
    "Which painter's face is on their masks?|وجه أي رسام على أقنعتهم؟/Dalí|دالي/Picasso|بيكاسو/Van Gogh|فان جوخ/Goya|غويا",
    "Who narrates the story?|من تروي القصة؟/Tokyo|طوكيو/Nairobi|نيروبي/Lisbon|لشبونة/Stockholm|ستوكهولم",
    "Which robber is the Professor's brother?|من من اللصوص أخو البروفيسور؟/Berlin|برلين/Denver|دنفر/Moscow|موسكو/Helsinki|هلسنكي",
    "Who is Denver's father?|من والد دنفر؟/Moscow|موسكو/Oslo|أوسلو/Berlin|برلين/Bogotá|بوغوتا",
    "Which inspector leads the first negotiation?|من المحققة التي تقود التفاوض أولاً؟/Raquel Murillo|راكيل موريلو/Alicia Sierra|أليسيا سييرا/Mónica Gaztambide|مونيكا/Ariadna|أريادنا",
    "What is the second heist target?|ما هدف السرقة الثانية؟/Bank of Spain|بنك إسبانيا/Royal Palace|القصر الملكي/Prado Museum|متحف البرادو/Madrid Airport|مطار مدريد",
    "What is Nairobi's specialty?|ما تخصص نيروبي؟/Forgery|التزوير/Hacking|الاختراق/Digging|الحفر/Weapons|السلاح",
  ]),
  ...nine("fr", [
    "How many main friends are there?|كم عدد الأصدقاء الرئيسيين؟/6/4/5/7",
    "What is the coffee shop called?|ما اسم المقهى؟/Central Perk|سنترال بيرك/Monk's|مونكس/MacLaren's|ماكلارينز/Luke's|لوكس",
    "In which city do they live?|في أي مدينة يعيشون؟/New York|نيويورك/Chicago|شيكاغو/Boston|بوسطن/Los Angeles|لوس أنجلوس",
    "What is Ross's job?|ما وظيفة روس؟/Palaeontologist|عالم أحافير/Actor|ممثل/Chef|طباخ/Accountant|محاسب",
    "Which friend is an actor?|من منهم ممثل؟/Joey|جوي/Chandler|تشاندلر/Ross|روس/Monica|مونيكا",
    "Who is Ross's sister?|من أخت روس؟/Monica|مونيكا/Rachel|رايتشل/Phoebe|فيبي/Janice|جانيس",
    "What is Ross's pet monkey called?|ما اسم قرد روس؟/Marcel|مارسيل/Max|ماكس/Hugsy|هاغزي/Clunkers|كلنكرز",
    "What is Phoebe's twin called?|ما اسم توأم فيبي؟/Ursula|أورسولا/Ursa|أورسا/Alice|أليس/Regina|ريجينا",
    "What is the name of Joey's stuffed penguin?|ما اسم دمية البطريق لجوي؟/Hugsy|هاغزي/Marcel|مارسيل/Pingu|بينغو/Waddles|وادلز",
  ]),
);

// The hardest questions: the only ones used for 500 points.
const tough = (cat: Cat, rows: string[]): Q[] =>
  rows.map(row => { const [q, ...a] = row.split("/"); return { cat, level: 3, q, a, tough: true }; });

questions.push(
  ...tough("tvd", [
    "Whose blood did Katherine drink before turning herself?|دم من شربت كاثرين قبل أن تتحول؟/Rose|روز/Trevor|تريفور/Elijah|إلايجا/Klaus|كلاوس",
    "What is Bonnie's grandmother called?|ما اسم جدة بوني؟/Sheila|شيلا/Emily|إميلي/Lucy|لوسي/Abby|آبي",
    "Which witch created the Other Side?|من الساحرة التي صنعت الجانب الآخر؟/Qetsiyah|كيتسيا/Esther|إستر/Ayana|أيانا/Emily|إميلي",
  ]),
  ...tough("twd", [
    "What is the name of Morgan's son?|ما اسم ابن مورغان؟/Duane|دوين/Sam|سام/Benjamin|بنجامين/Henry|هنري",
    "What is Shane's family name?|ما اسم عائلة شين؟/Walsh|والش/Ford|فورد/Horvath|هورفاث/Blake|بليك",
    "What was the name of Michonne's son who died?|ما اسم ابن ميشون المتوفى؟/Andre|أندريه/Mike|مايك/Terry|تيري/Anthony|أنتوني",
  ]),
  ...tough("got", [
    "Who is Arya's dancing master?|من معلم آريا للمبارزة؟/Syrio Forel|سيريو فوريل/Jaqen H'ghar|جاكن هغار/Thoros|ثوروس/Yoren|يورين",
    "What is the name of Davos's son who dies at the Blackwater?|ما اسم ابن دافوس الذي مات في بلاك ووتر؟/Matthos|ماثوس/Devan|ديفان/Podrick|بودريك/Olyvar|أوليفار",
    "What is the name of Theon's ship?|ما اسم سفينة ثيون؟/Sea Bitch/Black Wind/Silence/Iron Victory",
  ]),
  ...tough("st", [
    "What is the name of Dustin's girlfriend from camp?|ما اسم حبيبة داستن من المخيم؟/Suzie|سوزي/Stacey|ستيسي/Tina|تينا/Vickie|فيكي",
    "What is Will's hideout in the woods called?|ما اسم مخبأ ويل في الغابة؟/Castle Byers|قلعة بايرز/Fort Will|حصن ويل/Mirkwood|ميركوود/Skull Rock|صخرة الجمجمة",
    "What is the name of Eleven's mother?|ما اسم والدة إلفن؟/Terry Ives|تيري آيفز/Becky Ives|بيكي آيفز/Joyce|جويس/Sue|سو",
  ]),
  ...tough("val", [
    "What is Omen's ultimate called?|ما اسم القدرة النهائية لأومن؟/From the Shadows/Shrouded Step/Paranoia/Dark Cover",
    "How much does the Spectre cost?|كم سعر السبكتر؟/1600/1500/1850/2050",
    "How much does the Odin cost?|كم سعر الأودين؟/3200/3000/2900/3400",
  ]),
  ...tough("rl", [
    "What is the ball's maximum speed in Unreal units?|ما أقصى سرعة للكرة بوحدات Unreal؟/6000/4600/5000/7000",
    "Which team won the first RLCS season?|من فاز بأول موسم من RLCS؟/iBUYPOWER Cosmic/Northern Gaming/FlipSid3 Tactics/Mockit",
    "In which city is Psyonix based?|في أي مدينة يقع مقر Psyonix؟/San Diego|سان دييغو/Seattle|سياتل/Austin|أوستن/Boston|بوسطن",
  ]),
);

openQuestions.push(
  ...tough("bb", [
    "What is the name of the high school where Walter teaches?|ما اسم المدرسة التي يدرّس فيها والتر؟/J. P. Wynne/Sandia High/East Valley/La Cueva",
    "What is Gale's family name?|ما اسم عائلة غيل؟/Boetticher/Schrader/Tyrus/Margolis",
    "What model is the RV used as a lab?|ما طراز الكرفان المستخدم كمختبر؟/Fleetwood Bounder/Winnebago Chieftain/Ford Econoline/Coachmen Mirada",
  ]),
  ...tough("pb", [
    "What is Michael's inmate number?|ما رقم مايكل في السجن؟/94941/94949/89121/49491",
    "What is C-Note's real family name?|ما اسم عائلة سي نوت الحقيقي؟/Franklin|فرانكلين/Washington|واشنطن/Jefferson|جيفرسون/Lincoln|لينكولن",
    "What is Haywire's real family name?|ما اسم عائلة هيواير الحقيقي؟/Patoshik|باتوشيك/Apolskis|أبولسكيس/Abruzzi|أبروزي/Tancredi|تانكريدي",
  ]),
  ...tough("sq", [
    "What is the giant doll's name?|ما اسم الدمية العملاقة؟/Young-hee|يونغ هي/Mi-nyeo|مي نيو/Ji-yeong|جي يونغ/Ga-yeong|غا يونغ",
    "What is Gi-hun's daughter called?|ما اسم ابنة جي هون؟/Ga-yeong|غا يونغ/Ji-yeong|جي يونغ/Sae-byeok|ساي بيوك/Young-hee|يونغ هي",
    "What is Sae-byeok's brother called?|ما اسم أخ ساي بيوك؟/Cheol|تشول/Min-su|مين سو/Jun-ho|جون هو/Yong-dae|يونغ داي",
  ]),
  ...tough("aot", [
    "What is the name of the woman in Levi's first squad?|ما اسم الفتاة في فرقة ليفاي الأولى؟/Petra Ral|بيترا رال/Nifa|نيفا/Rico|ريكو/Nanaba|نانابا",
    "Who was the first holder of the Titans' power?|من أول من امتلك قوة العمالقة؟/Ymir Fritz|يمير فريتز/Karl Fritz|كارل فريتز/Frieda Reiss|فريدا رايس/Eren Kruger|إيرين كروغر",
    "Which clan did Mikasa's mother come from?|من أي عشيرة تنحدر أم ميكاسا؟/Azumabito|أزومابيتو/Tybur|تايبر/Reiss|رايس/Braun|براون",
  ]),
  ...tough("nar", [
    "What is Kakashi's father called?|ما اسم والد كاكاشي؟/Sakumo|ساكومو/Dan|دان/Fugaku|فوغاكو/Shikaku|شيكاكو",
    "What is Neji's father called?|ما اسم والد نيجي؟/Hizashi|هيزاشي/Hiashi|هياشي/Inoichi|إينويتشي/Choza|تشوزا",
    "Who was the First Hokage's wife?|من زوجة الهوكاجي الأول؟/Mito Uzumaki|ميتو أوزوماكي/Kushina|كوشينا/Biwako|بيواكو/Tsunade|تسونادي",
  ]),
  ...tough("fb", [
    "Who scored a hat-trick in the 1966 World Cup final?|من سجل هاتريك في نهائي مونديال 1966؟/Geoff Hurst|جيف هيرست/Bobby Charlton|بوبي تشارلتون/Eusébio|أوزيبيو/Gerd Müller|غيرد مولر",
    "Who won the first Ballon d'Or in 1956?|من فاز بأول كرة ذهبية عام 1956؟/Stanley Matthews|ستانلي ماثيوز/Di Stéfano|دي ستيفانو/Raymond Kopa|ريمون كوبا/Puskás|بوشكاش",
    "Who scored Uruguay's winner against Brazil in 1950?|من سجل هدف فوز الأوروغواي على البرازيل 1950؟/Ghiggia|غيغيا/Schiaffino|سكيافينو/Varela|فاريلا/Friaça|فرياسا",
  ]),
  ...tough("emo", [
    "Which movie? 🥊🧼🤫|أي فيلم؟ 🥊🧼🤫/Fight Club|نادي القتال/Rocky|روكي/Snatch|سناتش/Creed|كريد",
    "Which movie? 🥁🩸🎓|أي فيلم؟ 🥁🩸🎓/Whiplash|ويبلاش/La La Land|لا لا لاند/Drumline|درم لاين/Soul|سول",
    "Which movie? 🐑🤫🦋|أي فيلم؟ 🐑🤫🦋/The Silence of the Lambs|صمت الحملان/Babe|بيب/Se7en|سفن/Zodiac|زودياك",
  ]),
  ...tough("scn", [
    "A lobby boy and a concierge get caught up in a fight over a painting. Which movie?|موظف استقبال شاب ومديره يتورطان في نزاع على لوحة. أي فيلم؟/The Grand Budapest Hotel|فندق بودابست الكبير/The Shining|البريق/Knives Out|نايفز آوت/The Best Offer|أفضل عرض",
    "A man locked in a room for 15 years is released and hunts for the reason. Which movie?|رجل حُبس 15 عاماً ثم أُطلق ويبحث عن السبب. أي فيلم؟/Oldboy|أولد بوي/Room|الغرفة/Saw|سو/Buried|المدفون",
    "Two rival magicians destroy their lives trying to top each other's vanishing act. Which movie?|ساحران متنافسان يدمران حياتهما للتفوق بخدعة الاختفاء. أي فيلم؟/The Prestige|العظمة/The Illusionist|المشعوذ/Now You See Me|الآن تراني/Houdini|هوديني",
  ]),
  ...tough("mov", [
    "Which film was the first to win the Best Picture Oscar?|ما أول فيلم فاز بأوسكار أفضل فيلم؟/Wings|أجنحة/Sunrise|شروق/Metropolis|متروبوليس/Casablanca|كازابلانكا",
    "In which film does the villain Anton Chigurh appear?|في أي فيلم يظهر الشرير أنطون شيغور؟/No Country for Old Men|لا بلد للعجائز/Sicario|سيكاريو/Fargo|فارغو/Drive|درايف",
    "Who directed Oldboy (2003)?|من مخرج أولد بوي (2003)؟/Park Chan-wook|بارك تشان ووك/Bong Joon-ho|بونغ جون هو/Kim Jee-woon|كيم جي وون/Na Hong-jin|نا هونغ جين",
  ]),
  ...tough("ser", [
    "What is the flight number in Lost?|ما رقم الرحلة في مسلسل لوست؟/815/108/316/423",
    "What is the family name of Tony Soprano's therapist?|ما اسم عائلة طبيبة توني سوبرانو النفسية؟/Melfi|ملفي/Moltisanti|مولتيسانتي/De Angelis|دي أنجيليس/Aprile|أبريلي",
    "What is Elliot's family name in Mr. Robot?|ما اسم عائلة إليوت في مستر روبوت؟/Alderson|ألدرسون/Wellick|ويليك/Price|برايس/Moss|موس",
  ]),
  ...tough("hp", [
    "What is the number of the vault that held the Philosopher's Stone?|ما رقم الخزنة التي كان فيها حجر الفيلسوف؟/713/687/394/731",
    "What animal is Hermione's Patronus?|ما حيوان باترونوس هيرميون؟/Otter|ثعلب الماء/Hare|أرنب/Doe|ظبية/Cat|قطة",
    "What is Dumbledore's first middle name?|ما الاسم الأوسط الأول لدمبلدور؟/Percival|بيرسيفال/Brian|براين/Wulfric|وولفريك/Aberforth|أبرفورث",
  ]),
  ...tough("mh", [
    "What is the Professor's real first name?|ما الاسم الحقيقي للبروفيسور؟/Sergio|سيرجيو/Andrés|أندريس/Aníbal|أنيبال/Martín|مارتن",
    "What is Tokyo's real first name?|ما الاسم الحقيقي لطوكيو؟/Silene|سيلين/Ágata|أغاتا/Mónica|مونيكا/Raquel|راكيل",
    "What is Berlin's real first name?|ما الاسم الحقيقي لبرلين؟/Andrés|أندريس/Sergio|سيرجيو/Agustín|أغوستين/Daniel|دانيال",
  ]),
  ...tough("fr", [
    "What is Joey's character called in Days of Our Lives?|ما اسم شخصية جوي في المسلسل الطبي؟/Dr. Drake Ramoray|د. دريك رامزي/Dr. Stryker|د. سترايكر/Dr. Burke|د. بيرك/Dr. Green|د. غرين",
    "What is Chandler's middle name?|ما الاسم الأوسط لتشاندلر؟/Muriel|مورييل/Eustace|يوستاس/Francis|فرانسيس/Marion|ماريون",
    "What is the name of Ross's second wife?|ما اسم زوجة روس الثانية؟/Emily|إميلي/Carol|كارول/Charlie|تشارلي/Elizabeth|إليزابيث",
  ]),
);

openQuestions.push(
  ...nine("flag", [
    "Which country has this flag? 🇸🇦|علم أي دولة هذا؟ 🇸🇦/Saudi Arabia|السعودية/UAE|الإمارات/Qatar|قطر/Oman|عمان",
    "Which country has this flag? 🇯🇵|علم أي دولة هذا؟ 🇯🇵/Japan|اليابان/China|الصين/South Korea|كوريا الجنوبية/Vietnam|فيتنام",
    "Which country has this flag? 🇧🇷|علم أي دولة هذا؟ 🇧🇷/Brazil|البرازيل/Portugal|البرتغال/Argentina|الأرجنتين/Colombia|كولومبيا",
    "Which country has this flag? 🇨🇦|علم أي دولة هذا؟ 🇨🇦/Canada|كندا/Austria|النمسا/Peru|بيرو/Switzerland|سويسرا",
    "Which country has this flag? 🇿🇦|علم أي دولة هذا؟ 🇿🇦/South Africa|جنوب أفريقيا/Kenya|كينيا/Jamaica|جامايكا/Ghana|غانا",
    "Which country has this flag? 🇬🇷|علم أي دولة هذا؟ 🇬🇷/Greece|اليونان/Uruguay|الأوروغواي/Israel|إسرائيل/Finland|فنلندا",
    "Which country has this flag? 🇰🇿|علم أي دولة هذا؟ 🇰🇿/Kazakhstan|كازاخستان/Uzbekistan|أوزبكستان/Palau|بالاو/Kyrgyzstan|قيرغيزستان",
    "Which country has this flag? 🇧🇹|علم أي دولة هذا؟ 🇧🇹/Bhutan|بوتان/Wales|ويلز/Sri Lanka|سريلانكا/Nepal|نيبال",
    "Which country has this flag? 🇲🇿|علم أي دولة هذا؟ 🇲🇿/Mozambique|موزمبيق/Angola|أنغولا/Zimbabwe|زيمبابوي/Zambia|زامبيا",
  ]),
  ...nine("cap", [
    "What is the capital of Egypt?|ما عاصمة مصر؟/Cairo|القاهرة/Alexandria|الإسكندرية/Giza|الجيزة/Luxor|الأقصر",
    "What is the capital of France?|ما عاصمة فرنسا؟/Paris|باريس/Lyon|ليون/Marseille|مارسيليا/Nice|نيس",
    "What is the capital of Japan?|ما عاصمة اليابان؟/Tokyo|طوكيو/Osaka|أوساكا/Kyoto|كيوتو/Nagoya|ناغويا",
    "What is the capital of Turkey?|ما عاصمة تركيا؟/Ankara|أنقرة/Istanbul|إسطنبول/Izmir|إزمير/Bursa|بورصة",
    "What is the capital of Canada?|ما عاصمة كندا؟/Ottawa|أوتاوا/Toronto|تورنتو/Vancouver|فانكوفر/Montreal|مونتريال",
    "What is the capital of Morocco?|ما عاصمة المغرب؟/Rabat|الرباط/Casablanca|الدار البيضاء/Marrakesh|مراكش/Fez|فاس",
    "What is the capital of Australia?|ما عاصمة أستراليا؟/Canberra|كانبرا/Sydney|سيدني/Melbourne|ملبورن/Perth|بيرث",
    "What is the capital of Switzerland?|ما عاصمة سويسرا؟ (federal city)/Bern|برن/Zurich|زيورخ/Geneva|جنيف/Basel|بازل",
    "What is the capital of Brazil?|ما عاصمة البرازيل؟/Brasília|برازيليا/Rio de Janeiro|ريو دي جانيرو/São Paulo|ساو باولو/Salvador|سلفادور",
  ]),
  ...nine("sci", [
    "What do plants take in from the air?|ماذا تأخذ النباتات من الهواء؟/Carbon dioxide|ثاني أكسيد الكربون/Oxygen|الأكسجين/Nitrogen|النيتروجين/Helium|الهيليوم",
    "Which planet is known as the Red Planet?|ما الكوكب الأحمر؟/Mars|المريخ/Venus|الزهرة/Jupiter|المشتري/Mercury|عطارد",
    "What is the chemical formula of water?|ما الصيغة الكيميائية للماء؟/H2O/CO2/O2/NaCl",
    "Which is the largest organ of the human body?|ما أكبر عضو في جسم الإنسان؟/Skin|الجلد/Liver|الكبد/Brain|الدماغ/Lungs|الرئتان",
    "What is the chemical symbol for gold?|ما الرمز الكيميائي للذهب؟/Au/Ag/Gd/Go",
    "How many bones does an adult human have?|كم عظمة في جسم البالغ؟/206/186/226/256",
    "Which part of the cell produces most of its energy?|أي جزء في الخلية ينتج معظم طاقتها؟/Mitochondria|الميتوكوندريا/Nucleus|النواة/Ribosome|الرايبوسوم/Membrane|الغشاء",
    "Which planet has the shortest day?|أي كوكب يومه الأقصر؟/Jupiter|المشتري/Saturn|زحل/Earth|الأرض/Mercury|عطارد",
    "Which gas is most common in Earth's atmosphere?|ما أكثر غاز في الغلاف الجوي؟/Nitrogen|النيتروجين/Oxygen|الأكسجين/Argon|الأرغون/Carbon dioxide|ثاني أكسيد الكربون",
  ]),
);

openQuestions.push(
  ...tough("flag", [
    "Which country has this flag? 🇰🇮|علم أي دولة هذا؟ 🇰🇮/Kiribati|كيريباتي/Nauru|ناورو/Tuvalu|توفالو/Fiji|فيجي",
    "Which country has this flag? 🇸🇨|علم أي دولة هذا؟ 🇸🇨/Seychelles|سيشل/Mauritius|موريشيوس/Comoros|جزر القمر/Vanuatu|فانواتو",
    "Which country has this flag? 🇱🇸|علم أي دولة هذا؟ 🇱🇸/Lesotho|ليسوتو/Eswatini|إسواتيني/Botswana|بوتسوانا/Malawi|ملاوي",
  ]),
  ...tough("cap", [
    "What is the capital of Mongolia?|ما عاصمة منغوليا؟/Ulaanbaatar|أولان باتور/Astana|أستانا/Bishkek|بيشكيك/Tashkent|طشقند",
    "What is the capital of Burkina Faso?|ما عاصمة بوركينا فاسو؟/Ouagadougou|واغادوغو/Bamako|باماكو/Niamey|نيامي/Lomé|لومي",
    "What is the capital of Bhutan?|ما عاصمة بوتان؟/Thimphu|تيمفو/Kathmandu|كاتماندو/Dhaka|دكا/Paro|بارو",
  ]),
  ...tough("sci", [
    "What is the chemical symbol for tungsten?|ما رمز عنصر التنغستن؟/W/Tu/Tg/Sn",
    "What is the smallest bone in the human body?|ما أصغر عظمة في جسم الإنسان؟/Stapes|الركاب/Incus|السندان/Malleus|المطرقة/Patella|الرضفة",
    "What is the atomic number of iron?|ما العدد الذري للحديد؟/26/24/28/29",
  ]),
);

// Sections and short descriptions for the category picker.
export const groups: { name: string; items: [Cat, string][] }[] = [
  { name: "Series|مسلسلات", items: [["peak", "The Shelby family|عائلة شيلبي"], ["boy", "Heroes gone bad|أبطال فاسدون"], ["off", "Life at Dunder Mifflin|الحياة في دندر ميفلن"], 
    ["ser", "Famous shows and their characters|مسلسلات مشهورة وشخصياتها"], ["tvd", "Mystic Falls and the Salvatores|ميستيك فولز والأخوان سالفاتور"],
    ["twd", "Survivors and walkers|الناجون والسائرون"], ["got", "Houses, swords and dragons|العائلات والسيوف والتنانين"],
    ["st", "Hawkins and the Upside Down|هوكينز والعالم المقلوب"], ["bb", "Walter White's world|عالم والتر وايت"],
    ["pb", "The escape from Fox River|الهروب من فوكس ريفر"], ["sq", "Deadly childhood games|ألعاب طفولة قاتلة"],
    ["mh", "The Professor and his crew|البروفيسور وعصابته"], ["fr", "Six friends in New York|ستة أصدقاء في نيويورك"] ] },
  { name: "Comedy|كوميديا", items: [["parks", "Laughs and talk|ضحك وسوالف"], ["ted", "Laughs and talk|ضحك وسوالف"], ["lucy", "Laughs and talk|ضحك وسوالف"], ["honey", "Laughs and talk|ضحك وسوالف"], ["bbt", "Laughs and talk|ضحك وسوالف"], ["himym", "Laughs and talk|ضحك وسوالف"], ["snl", "Laughs and talk|ضحك وسوالف"], ["norton", "Laughs and talk|ضحك وسوالف"], ["rm", "Laughs and talk|ضحك وسوالف"]] },
  { name: "Crime & Medical|جريمة وطب", items: [["house", "Cases and patients|قضايا ومرضى"], ["sher", "Cases and patients|قضايا ومرضى"], ["luther", "Cases and patients|قضايا ومرضى"], ["hann", "Cases and patients|قضايا ومرضى"], ["lod", "Cases and patients|قضايا ومرضى"], ["broad", "Cases and patients|قضايا ومرضى"], ["ment", "Cases and patients|قضايا ومرضى"], ["pitt", "Cases and patients|قضايا ومرضى"], ["omitb", "Cases and patients|قضايا ومرضى"]] },
  { name: "Docs & Classics|وثائقي وكلاسيكيات", items: [["earth", "Docs and classics|وثائقي وقديم"], ["sfu", "Docs and classics|وثائقي وقديم"], ["hitch", "Docs and classics|وثائقي وقديم"]] },
  { name: "Drama|دراما", items: [["sop", "Crime, power and history|جريمة وسلطة وتاريخ"], ["wire", "Crime, power and history|جريمة وسلطة وتاريخ"], ["bcs", "Crime, power and history|جريمة وسلطة وتاريخ"], ["mad", "Crime, power and history|جريمة وسلطة وتاريخ"], ["cher", "Crime, power and history|جريمة وسلطة وتاريخ"], ["bob", "Crime, power and history|جريمة وسلطة وتاريخ"], ["succ", "Crime, power and history|جريمة وسلطة وتاريخ"], ["td", "Crime, power and history|جريمة وسلطة وتاريخ"], ["amer", "Crime, power and history|جريمة وسلطة وتاريخ"], ["fargo", "Crime, power and history|جريمة وسلطة وتاريخ"], ["dex", "Crime, power and history|جريمة وسلطة وتاريخ"], ["slow", "Crime, power and history|جريمة وسلطة وتاريخ"], ["left", "Crime, power and history|جريمة وسلطة وتاريخ"]] },
  { name: "Fantasy & Sci-Fi|خيال وخيال علمي", items: [["silo", "Other worlds and powers|عوالم وقوى خارقة"], ["loki", "Other worlds and powers|عوالم وقوى خارقة"], ["rop", "Other worlds and powers|عوالم وقوى خارقة"], ["knight", "Other worlds and powers|عوالم وقوى خارقة"], ["spn", "Other worlds and powers|عوالم وقوى خارقة"], ["tz", "Other worlds and powers|عوالم وقوى خارقة"], ["dune", "Other worlds and powers|عوالم وقوى خارقة"]] },
  { name: "Movies|أفلام", items: [["dis", "Classic animated stories|قصص الرسوم الكلاسيكية"], ["mar", "Heroes, villains and stones|أبطال وأشرار وأحجار"], 
    ["mov", "Actors, directors and stories|ممثلون ومخرجون وقصص"], ["hp", "Hogwarts and magic|هوغوورتس والسحر"],
    ["emo", "Guess the title from emojis|خمّن العنوان من الإيموجي"], ["scn", "Name it from a described moment|اعرفه من وصف المشهد"] ] },
  { name: "Anime|أنمي", items: [["atla", "Elemental adventure|مغامرة العناصر"], ["db", "Saiyans and dragon balls|السايان وكرات التنين"], ["dn", "Kira against L|كيرا ضد إل"], ["op", "The Straw Hat pirates|قراصنة قبعة القش"], ["aot", "Titans and the walls|العمالقة والأسوار"], ["nar", "Ninjas of the Hidden Leaf|نينجا قرية الورق"]] },
  { name: "Games|ألعاب", items: [["gta", "Cities and their heroes|المدن وأبطالها"], ["mc", "Blocks, mobs and portals|مكعبات ووحوش وبوابات"], ["val", "Agents, weapons and rounds|العملاء والأسلحة والجولات"], ["rl", "Cars, boost and goals|سيارات وبوست وأهداف"]] },
  { name: "Sports|رياضة", items: [["ucl", "Europe's biggest nights|ليالي أوروبا الكبرى"], ["fb", "Clubs, cups and legends|أندية وبطولات وأساطير"]] },
  { name: "General|عامة", items: [["flag", "Name the country|اعرف الدولة من علمها"], ["cap", "Capitals of the world|عواصم العالم"], ["sci", "Space, body and nature|الفضاء والجسم والطبيعة"]] },
];

openQuestions.push(
  ...nine("mar", [
    "Who carries the hammer Mjolnir?|من يحمل المطرقة ميولنير؟/Thor|ثور/Hulk|هالك/Loki|لوكي/Hawkeye|هوك آي",
    "What colour is the Hulk?|ما لون هالك؟/Green|أخضر/Red|أحمر/Blue|أزرق/Grey|رمادي",
    "What is Captain America's shield mainly known to be made of?|مم صُنع درع كابتن أمريكا؟/Vibranium|فيبرانيوم/Adamantium|أدمانتيوم/Steel|فولاذ/Titanium|تيتانيوم",
    "Who is the main villain of Avengers: Endgame?|من الشرير الرئيسي في إندغيم؟/Thanos|ثانوس/Ultron|ألترون/Loki|لوكي/Kang|كانغ",
    "How many Infinity Stones are there?|كم عدد أحجار اللانهاية؟/6/4/5/7",
    "What is Black Widow's real name?|ما الاسم الحقيقي للأرملة السوداء؟/Natasha Romanoff|ناتاشا رومانوف/Wanda Maximoff|واندا ماكسيموف/Carol Danvers|كارول دانفرز/Pepper Potts|بيبر بوتس",
  ]),
  ...nine("dis", [
    "What does Cinderella leave behind at the ball?|ماذا تترك سندريلا في الحفل؟/A glass slipper|حذاء زجاجي/A ring|خاتم/A crown|تاج/A glove|قفاز",
    "What grows when Pinocchio lies?|ماذا يكبر عندما يكذب بينوكيو؟/His nose|أنفه/His ears|أذناه/His feet|قدماه/His hands|يداه",
    "Who is Aladdin's blue friend?|من صديق علاء الدين الأزرق؟/The Genie|الجني/Abu|أبو/Iago|ياغو/Jafar|جعفر",
    "What is Simba's father called?|ما اسم والد سيمبا؟/Mufasa|موفاسا/Scar|سكار/Rafiki|رافيكي/Zazu|زازو",
    "What is Ariel's fish friend called?|ما اسم السمكة صديقة أرييل؟/Flounder|فلاوندر/Sebastian|سيباستيان/Scuttle|سكاتل/Dory|دوري",
    "What is the name of Andy's cowboy toy?|ما اسم دمية راعي البقر عند آندي؟/Woody|وودي/Buzz|باز/Rex|ريكس/Jessie|جيسي",
  ]),
  ...nine("op", [
    "Who is the main character of One Piece?|من بطل ون بيس؟/Luffy|لوفي/Zoro|زورو/Sanji|سانجي/Ace|إيس",
    "What does Luffy want to become?|ماذا يريد لوفي أن يصبح؟/King of the Pirates|ملك القراصنة/A Marine|جندي بحرية/Hokage|هوكاجي/A chef|طباخاً",
    "Which hat is Luffy famous for?|ما القبعة التي يشتهر بها لوفي؟/Straw hat|قبعة القش/Top hat|قبعة سوداء طويلة/Cowboy hat|قبعة رعاة البقر/Helmet|خوذة",
    "How many swords does Zoro fight with in his signature style?|بكم سيف يقاتل زورو بأسلوبه الشهير؟/3/1/2/4",
    "Who is the cook of the Straw Hats?|من طباخ طاقم قبعة القش؟/Sanji|سانجي/Usopp|أوسوب/Franky|فرانكي/Brook|بروك",
    "Who is the crew's doctor?|من طبيب الطاقم؟/Chopper|تشوبر/Robin|روبن/Nami|نامي/Jinbe|جينبي",
  ]),
  ...nine("dn", [
    "What happens to a person whose name is written in the Death Note?|ماذا يحدث لمن يُكتب اسمه في المذكرة؟/They die|يموت/They sleep|ينام/They forget|ينسى/They vanish|يختفي",
    "Who finds the Death Note?|من يجد المذكرة؟/Light|لايت/L|إل/Near|نير/Matsuda|ماتسودا",
    "What fruit does Ryuk love?|ما الفاكهة التي يحبها ريوك؟/Apples|التفاح/Bananas|الموز/Grapes|العنب/Oranges|البرتقال",
    "What name does the public give to Light as a killer?|ما الاسم الذي يطلقه الناس على القاتل؟/Kira|كيرا/Zero|زيرو/Joker|الجوكر/Shinigami|شينيغامي",
    "Who is the genius detective hunting Kira?|من المحقق العبقري الذي يطارد كيرا؟/L|إل/Soichiro|سويتشيرو/Ryuk|ريوك/Mikami|ميكامي",
    "What is the second Kira's name?|ما اسم كيرا الثانية؟/Misa|ميسا/Sayu|سايو/Naomi|ناعومي/Takada|تاكادا",
  ]),
  ...nine("db", [
    "Who is the main hero of Dragon Ball?|من بطل دراغون بول؟/Goku|غوكو/Vegeta|فيجيتا/Gohan|غوهان/Krillin|كريلين",
    "How many Dragon Balls are there?|كم عدد كرات التنين؟/7/5/6/9",
    "What is Goku's famous energy attack?|ما هجمة غوكو الشهيرة؟/Kamehameha|كاميهاميها/Rasengan|راسينغان/Getsuga|غيتسوغا/Galick Gun|غاليك غن",
    "What is the name of the dragon summoned on Earth?|ما اسم تنين الأرض؟/Shenron|شينرون/Porunga|بورونغا/Icarus|إيكاروس/Haku|هاكو",
    "What race is Goku?|من أي جنس غوكو؟/Saiyan|سايان/Namekian|ناميكي/Human|بشري/Android|آلي",
    "Who is Goku's first son?|من ابن غوكو الأول؟/Gohan|غوهان/Goten|غوتين/Trunks|ترانكس/Uub|أوب",
  ]),
  ...nine("mc", [
    "What green mob explodes near players?|ما الوحش الأخضر الذي ينفجر؟/Creeper|كريبر/Zombie|زومبي/Skeleton|هيكل عظمي/Slime|سلايم",
    "What do you need to mine first to get wood?|من أين تحصل على الخشب؟/Trees|الأشجار/Stone|الحجر/Sand|الرمل/Water|الماء",
    "What is the default male character called?|ما اسم الشخصية الأساسية؟/Steve|ستيف/Herobrine|هيروبراين/Max|ماكس/Sam|سام",
    "Which dimension do you reach through an obsidian portal?|أي بُعد تدخله ببوابة الأوبسيديان؟/The Nether|النذر (العالم السفلي)/The End|النهاية/Aether|الأيثر/Overworld|العالم العلوي",
    "Which boss lives in The End?|ما الزعيم الموجود في The End؟/Ender Dragon|تنين الإندر/Wither|ويذر/Warden|واردن/Elder Guardian|الحارس الأكبر",
    "Which company bought Mojang in 2014?|أي شركة اشترت Mojang عام 2014؟/Microsoft|مايكروسوفت/Sony|سوني/Google|غوغل/Amazon|أمازون",
  ]),
  ...nine("gta", [
    "Which company makes GTA?|ما الشركة المطورة لسلسلة GTA؟/Rockstar Games/Ubisoft/EA/Activision",
    "What does GTA stand for?|ماذا تعني GTA؟/Grand Theft Auto/Great Town Action/Grand Turbo Arena/Gang Turf Attack",
    "What is the fictional city in GTA V called?|ما اسم المدينة في GTA V؟/Los Santos|لوس سانتوس/Liberty City|ليبرتي سيتي/Vice City|فايس سيتي/San Fierro|سان فييرو",
    "Who is the hero of GTA San Andreas?|من بطل سان أندرياس؟/CJ|سي جي/Tommy|تومي/Niko|نيكو/Franklin|فرانكلين",
    "How many playable protagonists does GTA V's story have?|كم بطلاً تلعب بهم في قصة GTA V؟/3/1/2/4",
    "Who is the hero of GTA IV?|من بطل GTA IV؟/Niko Bellic|نيكو بيليك/Claude|كلود/Michael|مايكل/Johnny Klebitz|جوني",
  ]),
  ...nine("off", [
    "In which city is the US Office branch?|في أي مدينة فرع المكتب؟/Scranton|سكرانتون/Stamford|ستامفورد/Utica|يوتيكا/Albany|ألباني",
    "Who is the regional manager at the start?|من المدير الإقليمي في البداية؟/Michael Scott|مايكل سكوت/Dwight|دوايت/Jim|جيم/Toby|توبي",
    "Who does Jim fall in love with?|من يحب جيم؟/Pam|بام/Angela|أنجيلا/Kelly|كيلي/Erin|إيرين",
    "What does Dwight farm?|ماذا يزرع دوايت؟/Beets|الشمندر/Corn|الذرة/Potatoes|البطاطس/Carrots|الجزر",
    "Who works in HR and Michael dislikes?|من موظف الموارد البشرية الذي يكرهه مايكل؟/Toby|توبي/Oscar|أوسكار/Kevin|كيفن/Stanley|ستانلي",
    "Who plays Michael Scott?|من يمثل مايكل سكوت؟/Steve Carell|ستيف كارل/John Krasinski|جون كراسينسكي/Rainn Wilson|رين ويلسون/Ed Helms|إد هيلمز",
  ]),
  ...nine("boy", [
    "What is the company that manages superheroes called?|ما الشركة التي تدير الأبطال الخارقين؟/Vought|فوت/Stark|ستارك/LexCorp|ليكس كورب/Oscorp|أوزكورب",
    "Who leads The Seven?|من قائد السبعة؟/Homelander|هوملاندر/A-Train|إيه ترين/The Deep|ذا ديب/Black Noir|بلاك نوار",
    "Who leads The Boys?|من قائد الأولاد؟/Butcher|بوتشر/Hughie|هيوي/Frenchie|فرنشي/MM|إم إم",
    "What is the drug that gives powers called?|ما اسم المادة التي تمنح القوى؟/Compound V|المركب V/Extremis|إكستريميس/Venom|فينوم/Kryptonite|كريبتونيت",
    "Which speedster kills Hughie's girlfriend?|أي بطل سريع قتل حبيبة هيوي؟/A-Train|إيه ترين/Shockwave|شوكويف/Homelander|هوملاندر/The Deep|ذا ديب",
    "What is Starlight's real first name?|ما الاسم الحقيقي لستارلايت؟/Annie|آني/Maggie|ماغي/Kimiko|كيميكو/Becca|بيكا",
  ]),
  ...nine("peak", [
    "In which city is Peaky Blinders set?|في أي مدينة تدور بيكي بلايندرز؟/Birmingham|برمنغهام/London|لندن/Liverpool|ليفربول/Manchester|مانشستر",
    "What is the gang's family name?|ما اسم عائلة العصابة؟/Shelby|شيلبي/Solomons|سولومونز/Gray|غراي/Changretta|تشانغريتا",
    "What item of clothing is the gang famous for?|بأي قطعة ملابس تشتهر العصابة؟/Flat caps|القبعات المسطحة/Red scarves|الأوشحة الحمراء/White gloves|القفازات البيضاء/Top hats|القبعات الطويلة",
    "Who is Tommy's older brother?|من أخو تومي الأكبر؟/Arthur|آرثر/John|جون/Finn|فين/Michael|مايكل",
    "What is the aunt who helps run the business called?|ما اسم العمة التي تدير العمل؟/Polly|بولي/Ada|آدا/Grace|غريس/Lizzie|ليزي",
    "Which animal is central to the family's betting business?|أي حيوان أساس رهانات العائلة؟/Horses|الخيول/Dogs|الكلاب/Camels|الجمال/Roosters|الديكة",
  ]),
  ...nine("ucl", [
    "Which city does Real Madrid play in?|في أي مدينة يلعب ريال مدريد؟/Madrid|مدريد/Barcelona|برشلونة/Seville|إشبيلية/Valencia|فالنسيا",
    "Which English club is nicknamed the Red Devils?|أي نادٍ يلقب بالشياطين الحمر؟/Manchester United|مانشستر يونايتد/Liverpool|ليفربول/Arsenal|أرسنال/Chelsea|تشيلسي",
    "In which country does Bayern Munich play?|في أي دولة يلعب بايرن ميونخ؟/Germany|ألمانيا/Austria|النمسا/Switzerland|سويسرا/Netherlands|هولندا",
    "Who won the 2023 Champions League?|من فاز بدوري الأبطال 2023؟/Manchester City|مانشستر سيتي/Inter|إنتر/Real Madrid|ريال مدريد/Bayern|بايرن",
    "Which club did Liverpool beat in the 2005 final?|من هزم ليفربول في نهائي 2005؟/AC Milan|ميلان/Juventus|يوفنتوس/Porto|بورتو/Monaco|موناكو",
    "Who is the competition's all-time top scorer?|من الهداف التاريخي لدوري الأبطال؟/Cristiano Ronaldo|كريستيانو رونالدو/Messi|ميسي/Lewandowski|ليفاندوفسكي/Benzema|بنزيما",
  ]),
);

openQuestions.push(
  ...tough("mar", [
    "On which planet is the Soul Stone obtained?|على أي كوكب يوجد حجر الروح؟/Vormir|فورمير/Titan|تيتان/Xandar|زاندار/Sakaar|ساكار",
    "What was the first film of the Marvel Cinematic Universe?|ما أول فيلم في عالم مارفل السينمائي؟/Iron Man|آيرون مان/The Incredible Hulk|هالك/Thor|ثور/Captain America|كابتن أمريكا",
    "What is the name of Thor's axe?|ما اسم فأس ثور؟/Stormbreaker|ستورم بريكر/Gungnir|غونغنير/Jarnbjorn|يارنبيورن/Hofund|هوفوند",
  ]),
  ...tough("dis", [
    "What was Disney's first full-length animated film?|ما أول فيلم رسوم طويل لديزني؟/Snow White|بياض الثلج/Pinocchio|بينوكيو/Fantasia|فانتازيا/Bambi|بامبي",
    "What is the villain in The Little Mermaid called?|ما اسم شريرة حورية البحر؟/Ursula|أورسولا/Maleficent|ماليفيسنت/Cruella|كرويلا/Gothel|غوثيل",
    "What is Mulan's little dragon called?|ما اسم تنين مولان الصغير؟/Mushu|موشو/Cri-Kee|كريكي/Khan|خان/Sisu|سيسو",
  ]),
  ...tough("op", [
    "What was the crew's first ship called?|ما اسم أول سفينة للطاقم؟/Going Merry|غوينغ ميري/Thousand Sunny|ثاوزند ساني/Red Force|ريد فورس/Moby Dick|موبي ديك",
    "Who gave Luffy the straw hat?|من أعطى لوفي قبعة القش؟/Shanks|شانكس/Roger|روجر/Garp|غارب/Rayleigh|رايلي",
    "Who is the author of One Piece?|من مؤلف ون بيس؟/Eiichiro Oda|إيتشيرو أودا/Masashi Kishimoto|كيشيموتو/Tite Kubo|تايت كوبو/Akira Toriyama|أكيرا تورياما",
  ]),
  ...tough("dn", [
    "If no cause is written, how does the victim die?|إذا لم يُكتب السبب كيف يموت الضحية؟/Heart attack|سكتة قلبية/Accident|حادث/Poison|سم/In sleep|أثناء النوم",
    "What is the name of the female Shinigami who protects Misa?|ما اسم الشينيغامي التي حمت ميسا؟/Rem|ريم/Gelus|جيلوس/Sidoh|سيدو/Nu|نو",
    "What is L's real family name?|ما اسم عائلة إل الحقيقي؟/Lawliet|لولايت/Yagami|ياغامي/River|ريفر/Wammy|وامي",
  ]),
  ...tough("db", [
    "What is Goku's Saiyan birth name?|ما اسم غوكو الأصلي؟/Kakarot|كاكاروت/Raditz|راديتز/Bardock|باردوك/Nappa|نابا",
    "Who is Goku's Saiyan brother?|من أخو غوكو السايان؟/Raditz|راديتز/Turles|تيرليس/Nappa|نابا/Broly|برولي",
    "Who created Dragon Ball?|من مؤلف دراغون بول؟/Akira Toriyama|أكيرا تورياما/Eiichiro Oda|إيتشيرو أودا/Yoshihiro Togashi|توغاشي/Masashi Kishimoto|كيشيموتو",
  ]),
  ...tough("mc", [
    "How many obsidian blocks are the minimum for a Nether portal?|ما أقل عدد أوبسيديان لبوابة العالم السفلي؟/10/12/14/8",
    "How many Eyes of Ender fill an empty End portal frame?|كم عين إندر لإكمال بوابة The End؟/12/9/10/16",
    "Who originally created Minecraft?|من صنع ماين كرافت أصلاً؟/Notch|نوتش/Jeb|جيب/C418/Dinnerbone|دينربون",
  ]),
  ...tough("gta", [
    "In which year was GTA V first released?|في أي عام صدرت GTA V؟/2013/2012/2014/2015",
    "What is Franklin's dog called?|ما اسم كلب فرانكلين؟/Chop|تشوب/Rex|ريكس/Sam|سام/Brutus|بروتوس",
    "Which GTA is set in 1986?|أي GTA تدور أحداثها عام 1986؟/Vice City|فايس سيتي/San Andreas|سان أندرياس/GTA III/Liberty City Stories",
  ]),
  ...tough("off", [
    "What is Michael's award show called?|ما اسم حفل جوائز مايكل؟/The Dundies|الدنديز/The Scotties|السكوتيز/The Paper Awards|جوائز الورق/The Mikeys|المايكيز",
    "What is Angela's favourite kind of pet?|ما الحيوان الذي تحبه أنجيلا؟/Cats|القطط/Dogs|الكلاب/Birds|الطيور/Rabbits|الأرانب",
    "What is Jan's family name?|ما اسم عائلة جان؟/Levinson|ليفنسون/Bernard|برنارد/Flax|فلاكس/Hudson|هدسون",
  ]),
  ...tough("boy", [
    "What is Butcher's wife called?|ما اسم زوجة بوتشر؟/Becca|بيكا/Grace|غريس/Maeve|ميف/Madelyn|مادلين",
    "What is Homelander's son called?|ما اسم ابن هوملاندر؟/Ryan|رايان/John|جون/Teddy|تيدي/Lenny|ليني",
    "What is Butcher's dog called?|ما اسم كلب بوتشر؟/Terror|تيرور/Chop|تشوب/Brutus|بروتوس/Spike|سبايك",
  ]),
  ...tough("peak", [
    "What is the Shelbys' pub called?|ما اسم حانة آل شيلبي؟/The Garrison|الغاريسون/The Crown|التاج/The Marquis|الماركيز/The Black Swan|البجعة السوداء",
    "Which inspector is sent to Birmingham in season 1?|من المفتش المرسل في الموسم الأول؟/Campbell|كامبل/Moss|موس/Sabini|سابيني/Kimber|كيمبر",
    "What is Tommy's first wife called?|ما اسم زوجة تومي الأولى؟/Grace|غريس/Lizzie|ليزي/May|ماي/Tatiana|تاتيانا",
  ]),
  ...tough("ucl", [
    "Who won the 2004 Champions League?|من فاز بدوري الأبطال 2004؟/Porto|بورتو/Monaco|موناكو/AC Milan|ميلان/Valencia|فالنسيا",
    "Who scored the winning volley in the 2002 final?|من سجل الهدف الطائر في نهائي 2002؟/Zidane|زيدان/Raúl|راؤول/Figo|فيغو/Lúcio|لوسيو",
    "Which club won the first European Cup final in 1956?|من فاز بأول نهائي أوروبي 1956؟/Real Madrid|ريال مدريد/Reims|رانس/AC Milan|ميلان/Benfica|بنفيكا",
  ]),
);

// Two easy then two medium.
const six = (cat: Cat, rows: string[]): Q[] =>
  rows.map((row, i) => { const [q, ...a] = row.split("/"); return { cat, level: i < 2 ? 0 : 1, q, a }; });

openQuestions.push(
  ...six("parks", [
    "What is the town called?|ما اسم البلدة؟/Pawnee/Eagleton/Scranton/Springfield",
    "Who is the main character?|من الشخصية الرئيسية؟/Leslie Knope/Ann Perkins/April Ludgate/Donna Meagle",
    "Who is Leslie's meat-loving boss?|من مدير ليزلي عاشق اللحم؟/Ron Swanson/Tom Haverford/Jerry Gergich/Chris Traeger",
    "Who plays Leslie Knope?|من يمثل ليزلي؟/Amy Poehler/Tina Fey/Rashida Jones/Aubrey Plaza",
  ]),
  ...six("ted", [
    "Which sport's team does Ted coach in England?|فريق أي رياضة يدربه تيد في إنجلترا؟/Football|كرة القدم/Rugby|الرغبي/Cricket|الكريكيت/Basketball|السلة",
    "What is the club called?|ما اسم النادي؟/AFC Richmond/West Ham/FC Dillon/Earls Court United",
    "Who owns the club?|من مالكة النادي؟/Rebecca/Keeley/Sassy/Michelle",
    "What is Ted's loyal assistant called?|ما لقب مساعد تيد الوفي؟/Coach Beard/Coach Taylor/Coach Steele/Coach Moss",
  ]),
  ...six("lucy", [
    "Who stars as Lucy?|من بطلة دور لوسي؟/Lucille Ball/Betty White/Doris Day/Vivian Vance",
    "What is Lucy's husband called?|ما اسم زوج لوسي؟/Ricky/Fred/Ralph/Eddie",
    "What is Ricky's job?|ما عمل ريكي؟/Bandleader|قائد فرقة موسيقية/Lawyer|محام/Banker|مصرفي/Bus driver|سائق حافلة",
    "What is the family name of Fred and Ethel?|ما اسم عائلة فريد وإيثل؟/Mertz/Kramden/Norton/McGillicuddy",
  ]),
  ...six("honey", [
    "What is Ralph's job?|ما وظيفة رالف؟/Bus driver|سائق حافلة/Taxi driver|سائق أجرة/Postman|ساعي بريد/Cook|طباخ",
    "What is Ralph's wife called?|ما اسم زوجة رالف؟/Alice/Trixie/Lucy/Ethel",
    "Who plays Ralph Kramden?|من يمثل رالف؟/Jackie Gleason/Art Carney/Desi Arnaz/Phil Silvers",
    "Who is Ralph's best friend and neighbour?|من صديق رالف وجاره؟/Ed Norton/Fred Mertz/Barney Rubble/Joe Fensterblau",
  ]),
  ...six("bbt", [
    "What is Sheldon's famous word?|ما كلمة شيلدون الشهيرة؟/Bazinga/Boom/Gotcha/Zing",
    "Who is the neighbour across the hall?|من الجارة المقابلة؟/Penny/Amy/Bernadette/Priya",
    "In which city do they live?|في أي مدينة يعيشون؟/Pasadena/San Diego/Boston/Austin",
    "Which friend goes to space?|أي صديق يسافر إلى الفضاء؟/Howard/Raj/Leonard/Stuart",
  ]),
  ...six("himym", [
    "Who tells the story to his children?|من يروي القصة لأبنائه؟/Ted/Barney/Marshall/Robin",
    "What is the friends' usual bar?|ما الحانة المعتادة؟/MacLaren's/Central Perk/Paddy's/Cheers",
    "What is Ted's profession?|ما مهنة تيد؟/Architect|مهندس معماري/Lawyer|محام/Teacher of art|معلم رسم/Banker|مصرفي",
    "Which country is Robin from?|من أي دولة روبن؟/Canada|كندا/Australia|أستراليا/England|إنجلترا/Ireland|أيرلندا",
  ]),
  ...six("snl", [
    "From which city is SNL broadcast?|من أي مدينة يُبث البرنامج؟/New York|نيويورك/Los Angeles|لوس أنجلوس/Chicago|شيكاغو/Toronto|تورنتو",
    "On which day does it air?|في أي يوم يُعرض؟/Saturday|السبت/Friday|الجمعة/Sunday|الأحد/Monday|الاثنين",
    "Who created the show?|من مبتكر البرنامج؟/Lorne Michaels/Jimmy Fallon/Dick Ebersol/Seth Meyers",
    "What is the fake news segment called?|ما اسم فقرة الأخبار الساخرة؟/Weekend Update/The Daily Report/Night News/Headline Hour",
  ]),
  ...six("norton", [
    "What kind of show is it?|ما نوع البرنامج؟/Talk show|برنامج حواري/Game show|مسابقات/Cooking show|طبخ/Drama|دراما",
    "Where do the guests sit together?|أين يجلس الضيوف معاً؟/On a sofa|على أريكة/At a desk|على مكتب/On stools|على كراسي عالية/On the floor|على الأرض",
    "Which country is Graham Norton from?|من أي دولة غراهام نورتون؟/Ireland|أيرلندا/Scotland|اسكتلندا/England|إنجلترا/Australia|أستراليا",
    "What happens to a bad storyteller in the red chair?|ماذا يحدث لصاحب القصة المملة في الكرسي الأحمر؟/The chair tips over|ينقلب الكرسي/Gets splashed|يُرش بالماء/A buzzer only|جرس فقط/Lights go out|تنطفئ الأنوار",
  ]),
  ...six("house", [
    "What does Dr. House walk with?|بماذا يستعين هاوس للمشي؟/A cane|عصا/A wheelchair|كرسي متحرك/Crutches|عكازين/A walker|مشاية",
    "Who plays Dr. House?|من يمثل د. هاوس؟/Hugh Laurie/Robert Sean Leonard/Omar Epps/Jesse Spencer",
    "Who is House's best friend?|من صديق هاوس المقرب؟/Wilson/Foreman/Chase/Taub",
    "Which painkiller is House addicted to?|ما المسكن الذي يدمنه هاوس؟/Vicodin/Morphine|المورفين/Tramadol|ترامادول/Aspirin|الأسبرين",
  ]),
  ...six("sher", [
    "Who plays Sherlock?|من يمثل شيرلوك؟/Benedict Cumberbatch/Jonny Lee Miller/Robert Downey Jr./Tom Hiddleston",
    "Who is Sherlock's flatmate?|من شريك شيرلوك في السكن؟/John Watson/Greg Lestrade/Mycroft/Moriarty",
    "Who is Sherlock's arch-enemy?|من عدو شيرلوك اللدود؟/Moriarty/Magnussen/Mycroft/Anderson",
    "What is the landlady called?|ما اسم صاحبة المنزل؟/Mrs Hudson/Mrs Turner/Molly/Mary",
  ]),
  ...six("luther", [
    "Who plays John Luther?|من يمثل جون لوثر؟/Idris Elba/Daniel Craig/James Nesbitt/Chiwetel Ejiofor",
    "In which city does Luther work?|في أي مدينة يعمل لوثر؟/London|لندن/Manchester|مانشستر/Glasgow|غلاسكو/Dublin|دبلن",
    "What is Luther's job?|ما وظيفة لوثر؟/Detective|محقق/Lawyer|محام/Psychiatrist|طبيب نفسي/Journalist|صحفي",
    "Which brilliant killer keeps returning to his life?|من القاتلة العبقرية التي تعود إلى حياته؟/Alice Morgan/Zoe Luther/Jenny Jones/Mary Day",
  ]),
  ...six("hann", [
    "What is Hannibal's profession in the series?|ما مهنة هانيبال في المسلسل؟/Psychiatrist|طبيب نفسي/Dentist|طبيب أسنان/Teacher|معلم/Pilot|طيار",
    "Who plays Hannibal in the series?|من يمثل هانيبال في المسلسل؟/Mads Mikkelsen/Anthony Hopkins/Hugh Dancy/Gaspard Ulliel",
    "Who is the gifted profiler Hannibal befriends?|من المحلل الموهوب الذي يصادقه هانيبال؟/Will Graham/Jack Crawford/Frederick Chilton/Brian Zeller",
    "Which author created Hannibal Lecter?|من الكاتب الذي ابتكر هانيبال ليكتر؟/Thomas Harris/Stephen King/James Patterson/Dan Brown",
  ]),
  ...six("lod", [
    "What does the main team investigate?|في ماذا يحقق الفريق؟/Police corruption|فساد الشرطة/Bank fraud|احتيال البنوك/Cold cases|القضايا القديمة/Smuggling|التهريب",
    "Which broadcaster's drama is it?|المسلسل من إنتاج أي قناة؟/BBC/ITV/Channel 4/Sky",
    "What is the anti-corruption unit called?|ما اسم وحدة مكافحة الفساد؟/AC-12/MI5/CID-9/AC-7",
    "Who is the unit's boss?|من رئيس الوحدة؟/Ted Hastings/Steve Arnott/Tony Gates/Ian Buckells",
  ]),
  ...six("broad", [
    "What kind of crime starts the story?|ما الجريمة التي تبدأ بها القصة؟/A murder|جريمة قتل/A robbery|سرقة/A fire|حريق/A fraud|احتيال",
    "What kind of place is Broadchurch?|ما طبيعة برودتشيرش؟/A coastal town|بلدة ساحلية/A big city|مدينة كبيرة/A mountain village|قرية جبلية/A desert town|بلدة صحراوية",
    "Who plays detective Alec Hardy?|من يمثل المحقق أليك هاردي؟/David Tennant/Matt Smith/Idris Elba/Martin Freeman",
    "Who plays detective Ellie Miller?|من تمثل المحققة إيلي ميلر؟/Olivia Colman/Jodie Whittaker/Keeley Hawes/Anna Friel",
  ]),
  ...six("ment", [
    "What is the consultant's name?|ما اسم المستشار؟/Patrick Jane/Kimball Cho/Wayne Rigsby/Cal Lightman",
    "Which drink does Jane love?|ما المشروب الذي يحبه جين؟/Tea|الشاي/Coffee|القهوة/Cola|الكولا/Juice|العصير",
    "Which serial killer does Jane hunt?|من القاتل المتسلسل الذي يطارده جين؟/Red John/Blue Jack/The Joker/Black Tom",
    "Who plays Patrick Jane?|من يمثل باتريك جين؟/Simon Baker/Tim Kang/Owain Yeoman/Tim Roth",
  ]),
  ...six("pitt", [
    "Where is most of the show set?|أين تدور أغلب أحداثه؟/An emergency room|قسم طوارئ/A law firm|مكتب محاماة/A school|مدرسة/A police station|مركز شرطة",
    "In which city is it set?|في أي مدينة يدور؟/Pittsburgh|بيتسبرغ/Chicago|شيكاغو/Boston|بوسطن/Seattle|سياتل",
    "Who plays Dr. Robby?|من يمثل د. روبي؟/Noah Wyle/Hugh Laurie/George Clooney/Patrick Dempsey",
    "How much of the shift does one episode of season 1 cover?|كم من المناوبة تغطي الحلقة في الموسم الأول؟/One hour|ساعة/Half a day|نصف يوم/One day|يوم/Ten minutes|عشر دقائق",
  ]),
  ...six("omitb", [
    "What do the neighbours make about the crimes?|ماذا يصنع الجيران عن الجرائم؟/A podcast|بودكاست/A film|فيلماً/A comic|قصة مصورة/A newspaper|جريدة",
    "Which singer and actress plays Mabel?|من المغنية التي تمثل مابل؟/Selena Gomez/Ariana Grande/Zendaya/Miley Cyrus",
    "What is the building called?|ما اسم المبنى؟/The Arconia/The Dakota/The Plaza/The Ansonia",
    "What is Martin Short's character's first name?|ما اسم شخصية مارتن شورت؟/Oliver/Charles/Howard/Teddy",
  ]),
  ...six("atla", [
    "Who is the Avatar?|من هو الأفاتار؟/Aang/Zuko/Sokka/Iroh",
    "What element does Katara bend?|أي عنصر تتحكم به كاتارا؟/Water|الماء/Fire|النار/Earth|الأرض/Air|الهواء",
    "What is Aang's flying bison called?|ما اسم ثور آنغ الطائر؟/Appa/Momo/Naga/Pabu",
    "Who is Zuko's uncle?|من عم زوكو؟/Iroh/Ozai/Zhao/Bumi",
  ]),
  ...six("rm", [
    "What is Rick to Morty?|ما صلة ريك بمورتي؟/Grandfather|جده/Father|أبوه/Uncle|عمه/Teacher|معلمه",
    "What is Morty's sister called?|ما اسم أخت مورتي؟/Summer/Beth/Jessica/Tammy",
    "Which vegetable does Rick turn himself into?|إلى أي خضار يحول ريك نفسه؟/Pickle|مخلل خيار/Carrot|جزرة/Potato|بطاطس/Onion|بصلة",
    "What is Morty's father called?|ما اسم والد مورتي؟/Jerry/Gene/Leonard/Brad",
  ]),
  ...six("earth", [
    "What kind of series is Planet Earth?|ما نوع السلسلة؟/Nature documentary|وثائقي طبيعة/Sitcom|كوميديا/Game show|مسابقات/Cartoon|كرتون",
    "Who narrates the British version?|من يروي النسخة البريطانية؟/David Attenborough/Morgan Freeman/Brian Cox/Bear Grylls",
    "Which broadcaster made it?|أي هيئة أنتجتها؟/BBC/CNN/PBS/Al Jazeera",
    "In Planet Earth II, what chases the baby iguana?|ماذا يطارد صغير الإغوانا؟/Snakes|الثعابين/Hawks|الصقور/Crabs|السرطانات/Foxes|الثعالب",
  ]),
  ...six("sfu", [
    "What business does the family run?|ما عمل العائلة؟/A funeral home|دار جنازات/A restaurant|مطعم/A hotel|فندق/A farm|مزرعة",
    "What is the family name?|ما اسم العائلة؟/Fisher/Soprano/Bluth/Gallagher",
    "In which city is it set?|في أي مدينة يدور؟/Los Angeles|لوس أنجلوس/New York|نيويورك/Miami|ميامي/Portland|بورتلاند",
    "Who plays David Fisher?|من يمثل ديفيد فيشر؟/Michael C. Hall/Peter Krause/Freddy Rodríguez/Jeremy Sisto",
  ]),
  ...six("hitch", [
    "What is Hitchcock famous as the master of?|بماذا لُقب هيتشكوك بالسيد؟/Suspense|التشويق/Comedy|الكوميديا/Musicals|الأفلام الغنائية/Westerns|أفلام الغرب",
    "Which of these films did Hitchcock direct?|أي فيلم من هذه أخرجه هيتشكوك؟/Psycho/Jaws/Gravity/The Shining",
    "What kind of series is it?|ما نوع المسلسل؟/Anthology|قصة مستقلة كل حلقة/Soap opera|مسلسل طويل متصل/Reality|واقع/Cartoon|كرتون",
    "Which country was Hitchcock born in?|في أي دولة وُلد هيتشكوك؟/England|إنجلترا/USA|أمريكا/France|فرنسا/Germany|ألمانيا",
  ]),
);

openQuestions.push(
  ...tough("parks", [
    "What is Ron's secret jazz name?|ما الاسم السري لرون كعازف؟/Duke Silver/Johnny Karate/Bert Macklin/Burt Snakehole",
    "What is the beloved mini horse called?|ما اسم الحصان القزم المحبوب؟/Li'l Sebastian/Champion/Little Joe/Butterscotch",
  ]),
  ...tough("ted", [
    "Which player is the veteran captain in season 1?|من قائد الفريق المخضرم في الموسم الأول؟/Roy Kent/Jamie Tartt/Sam Obisanya/Dani Rojas",
    "Which kit man becomes a coach?|أي مسؤول ملابس يصبح مدرباً؟/Nathan/Higgins/Isaac/Colin",
  ]),
  ...tough("lucy", [
    "Which actor plays Ricky?|من يمثل ريكي؟/Desi Arnaz/William Frawley/Cesar Romero/Ricardo Montalbán",
    "What is the tonic Lucy advertises in a famous episode?|ما اسم المقوي الذي تعلن عنه لوسي؟/Vitameatavegamin/Vitalux/Pepsodent/Geritol",
  ]),
  ...tough("honey", [
    "Where does Ed Norton work?|أين يعمل إد نورتون؟/In the sewers|في المجاري/At a bank|في بنك/At a bakery|في مخبز/At the docks|في الميناء",
    "What is Norton's wife called?|ما اسم زوجة نورتون؟/Trixie/Alice/Mildred/Agnes",
  ]),
  ...tough("bbt", [
    "What is Amy's scientific field?|ما تخصص آيمي العلمي؟/Neurobiology|علم الأعصاب/Astrophysics|الفيزياء الفلكية/Microbiology|الأحياء الدقيقة/Geology|الجيولوجيا",
    "What is Raj's dog called?|ما اسم كلبة راج؟/Cinnamon/Sugar/Pepper/Ginger",
  ]),
  ...tough("himym", [
    "What was Robin's teenage pop name?|ما اسم روبن الفني في مراهقتها؟/Robin Sparkles/Robin Glitter/Robin Daggers/Robin Star",
    "What instrument does the Mother play in the band?|ما الآلة التي تعزفها الأم في الفرقة؟/Bass guitar|غيتار البيس/Drums|الطبول/Violin|الكمان/Piano|البيانو",
  ]),
  ...tough("snl", [
    "Who hosted the very first episode?|من قدم أول حلقة؟/George Carlin/Richard Pryor/Steve Martin/Chevy Chase",
    "What is its famous studio number?|ما رقم الاستوديو الشهير؟/8H/6B/1A/3K",
  ]),
  ...tough("norton", [
    "Which song contest does Norton commentate for the UK?|أي مسابقة غنائية يعلق عليها نورتون؟/Eurovision|يوروفيجن/The Voice|ذا فويس/X Factor|إكس فاكتور/Sanremo|سانريمو",
    "Which priest did Norton play in Father Ted?|أي قس مثله نورتون في Father Ted؟/Father Noel/Father Dougal/Father Jack/Father Dick",
  ]),
  ...tough("house", [
    "What is the hospital called?|ما اسم المستشفى؟/Princeton-Plainsboro/Seattle Grace/County General/Sacred Heart",
    "Who is the hospital's dean of medicine for most of the series?|من عميدة المستشفى في أغلب المسلسل؟/Cuddy/Cameron/Thirteen/Masters",
  ]),
  ...tough("sher", [
    "What is the first episode called?|ما اسم الحلقة الأولى؟/A Study in Pink/The Blind Banker/The Great Game/The Sign of Three",
    "Who plays Mycroft?|من يمثل مايكروفت؟/Mark Gatiss/Steven Moffat/Rupert Graves/Andrew Scott",
  ]),
  ...tough("luther", [
    "Who created Luther?|من مبتكر مسلسل لوثر؟/Neil Cross/Jed Mercurio/Chris Chibnall/Steven Moffat",
    "Which actress plays Alice Morgan?|من تمثل أليس مورغان؟/Ruth Wilson/Indira Varma/Olivia Colman/Keeley Hawes",
  ]),
  ...tough("hann", [
    "Who developed the TV series?|من طور المسلسل؟/Bryan Fuller/Vince Gilligan/David Fincher/Ryan Murphy",
    "Who plays Jack Crawford?|من يمثل جاك كروفورد؟/Laurence Fishburne/Forest Whitaker/Delroy Lindo/Giancarlo Esposito",
  ]),
  ...tough("lod", [
    "Which letter names the mysterious corrupt figure?|ما الحرف الذي يرمز للفاسد الغامض؟/H/X/M/K",
    "Who created Line of Duty?|من مبتكر المسلسل؟/Jed Mercurio/Neil Cross/Chris Chibnall/Peter Moffat",
  ]),
  ...tough("broad", [
    "What is the name of the boy who is killed?|ما اسم الفتى المقتول؟/Danny Latimer/Tom Miller/Jack Marshall/Mark Latimer",
    "Who created Broadchurch?|من مبتكر المسلسل؟/Chris Chibnall/Jed Mercurio/Neil Cross/Russell T Davies",
  ]),
  ...tough("ment", [
    "What symbol does Red John leave?|ما الرمز الذي يتركه ريد جون؟/A smiley face|وجه مبتسم/A rose|وردة/A cross|صليب/A star|نجمة",
    "Who turns out to be Red John?|من يتضح أنه ريد جون؟/Thomas McAllister/Brett Stiles/Gale Bertram/Ray Haffner",
  ]),
  ...tough("pitt", [
    "What is the charge nurse called?|ما اسم رئيسة التمريض؟/Dana/Perlah/Donnie/Kiara",
    "How many hours is the shift in season 1?|كم ساعة مناوبة الموسم الأول؟/15/12/24/10",
  ]),
  ...tough("omitb", [
    "Who is the victim in season 1?|من الضحية في الموسم الأول؟/Tim Kono/Ben Glenroy/Bunny Folger/Sazz Pataki",
    "What was Charles's old detective TV show?|ما اسم مسلسل تشارلز البوليسي القديم؟/Brazzos/Kojak/Banacek/Columbo",
  ]),
  ...tough("atla", [
    "What is Zuko's sister called?|ما اسم أخت زوكو؟/Azula/Mai/Ty Lee/Suki",
    "Which princess becomes the moon spirit?|من الأميرة التي صارت روح القمر؟/Yue/Ursa/Kya/Kyoshi",
  ]),
  ...tough("rm", [
    "What is Rick's home dimension label?|ما رمز بُعد ريك؟/C-137/C-131/J19-Zeta/D-99",
    "Which blue creatures appear to complete a task then vanish?|ما الكائنات الزرقاء التي تنفذ المهمة ثم تختفي؟/Meeseeks/Gazorpians/Cromulons/Plumbuses",
  ]),
  ...tough("earth", [
    "Who composed the main theme of Planet Earth II?|من ألّف موسيقى الجزء الثاني؟/Hans Zimmer/George Fenton/John Williams/Max Richter",
    "Who composed the music of the 2006 series?|من ألّف موسيقى سلسلة 2006؟/George Fenton/Hans Zimmer/Steven Price/Howard Shore",
  ]),
  ...tough("sfu", [
    "Who created the series?|من مبتكر المسلسل؟/Alan Ball/David Chase/Aaron Sorkin/David Simon",
    "What is the younger sister called?|ما اسم الأخت الصغرى؟/Claire/Brenda/Ruth/Lisa",
  ]),
  ...tough("hitch", [
    "What is the theme music called?|ما اسم موسيقى المقدمة؟/Funeral March of a Marionette/Danse Macabre/In the Hall of the Mountain King/Moonlight Sonata",
    "In Lamb to the Slaughter, what is the weapon?|في حلقة Lamb to the Slaughter ما أداة الجريمة؟/A leg of lamb|فخذ خروف/A candlestick|شمعدان/A knife|سكين/A rope|حبل",
  ]),
);

openQuestions.push(
  ...six("sop", [
    "Who is the main character?|من الشخصية الرئيسية؟/Tony Soprano/Paulie/Silvio/Christopher",
    "Which US state is the show set in?|في أي ولاية تدور الأحداث؟/New Jersey|نيوجيرسي/Texas|تكساس/Nevada|نيفادا/Florida|فلوريدا",
    "What is Tony's wife called?|ما اسم زوجة توني؟/Carmela/Adriana/Janice/Livia",
    "Who plays Tony?|من يمثل توني؟/James Gandolfini/Michael Imperioli/Steve Van Zandt/Robert De Niro",
  ]),
  ...six("wire", [
    "Which city is the show about?|عن أي مدينة يتحدث المسلسل؟/Baltimore|بالتيمور/Detroit|ديترويت/Chicago|شيكاغو/Oakland|أوكلاند",
    "What do police use to listen to suspects?|بماذا تتنصت الشرطة على المشتبهين؟/A wiretap|التنصت على الهاتف/A drone|طائرة مسيرة/A lie detector|جهاز كشف الكذب/A satellite|قمر صناعي",
    "Who robs drug dealers with a shotgun?|من يسطو على تجار المخدرات ببندقية؟/Omar Little/Bubbles/Wee-Bey/Cutty",
    "Who plays Stringer Bell?|من يمثل سترينغر بيل؟/Idris Elba/Wood Harris/Michael K. Williams/Dominic West",
  ]),
  ...six("bcs", [
    "What is Jimmy McGill's later name?|ما اسم جيمي ماكغيل لاحقاً؟/Saul Goodman/Mike/Gus/Howard",
    "What is Jimmy's profession?|ما مهنة جيمي؟/Lawyer|محام/Doctor|طبيب/Chemist|كيميائي/Cop|شرطي",
    "What is Jimmy's brother called?|ما اسم أخي جيمي؟/Chuck/Howard/Marco/Nacho",
    "Who is Jimmy's partner and later wife?|من شريكة جيمي وزوجته لاحقاً؟/Kim Wexler/Francesca/Betsy/Stacey",
  ]),
  ...six("mad", [
    "What industry do the characters work in?|في أي مجال يعملون؟/Advertising|الإعلانات/Banking|البنوك/Law|المحاماة/Film|السينما",
    "In which decade does most of the story happen?|في أي عقد تدور أغلب القصة؟/1960s|الستينيات/1940s|الأربعينيات/1980s|الثمانينيات/1920s|العشرينيات",
    "Who is the lead character?|من الشخصية الرئيسية؟/Don Draper/Roger Sterling/Pete Campbell/Bert Cooper",
    "Who starts as Don's secretary and becomes a copywriter?|من تبدأ سكرتيرة وتصير كاتبة إعلانات؟/Peggy Olson/Joan/Betty/Megan",
  ]),
  ...six("cher", [
    "What kind of disaster is the series about?|عن أي كارثة يتحدث المسلسل؟/Nuclear|نووية/Flood|فيضان/Earthquake|زلزال/Plane crash|تحطم طائرة",
    "In which year did the disaster happen?|في أي عام وقعت الكارثة؟/1986/1979/1991/2001",
    "Which city near the plant is evacuated?|أي مدينة قرب المفاعل أُخليت؟/Pripyat|بريبيات/Minsk|مينسك/Kursk|كورسك/Odesa|أوديسا",
    "Who plays the scientist Legasov?|من يمثل العالم ليغاسوف؟/Jared Harris/Stellan Skarsgård/Paul Ritter/Emily Watson",
  ]),
  ...six("bob", [
    "Which war is it about?|عن أي حرب يتحدث؟/World War II|الحرب العالمية الثانية/World War I|الحرب العالمية الأولى/Vietnam|فيتنام/Korea|كوريا",
    "What is the company called?|ما اسم السرية؟/Easy Company/Able Company/Dog Company/Fox Company",
    "Which officer is the main leader of the story?|من الضابط القائد في القصة؟/Winters/Nixon/Speirs/Compton",
    "How many episodes does it have?|كم عدد حلقاته؟/10/5/8/13",
  ]),
  ...six("succ", [
    "What is the family name?|ما اسم العائلة؟/Roy/Stark/Ewing/Carrington",
    "What kind of empire does the family run?|أي إمبراطورية تديرها العائلة؟/Media|إعلام/Oil|نفط/Fashion|أزياء/Cars|سيارات",
    "What is the father called?|ما اسم الأب؟/Logan/Kendall/Roman/Connor",
    "What is the company called?|ما اسم الشركة؟/Waystar Royco/GoJo/Pierce Global/Vaulter",
  ]),
  ...six("td", [
    "What is the job of the main characters?|ما عمل الشخصيات الرئيسية؟/Detectives|محققون/Doctors|أطباء/Teachers|معلمون/Pilots|طيارون",
    "Does each season tell a new story?|هل كل موسم قصة جديدة؟/Yes|نعم/No|لا/Only season 2|الثاني فقط/Only season 4|الرابع فقط",
    "Who plays Rust Cohle?|من يمثل رست كول؟/Matthew McConaughey/Woody Harrelson/Colin Farrell/Mahershala Ali",
    "In which state is season 1 set?|في أي ولاية يدور الموسم الأول؟/Louisiana|لويزيانا/California|كاليفورنيا/Alaska|ألاسكا/Arkansas|أركنساس",
  ]),
  ...six("amer", [
    "The couple secretly spy for which country?|الزوجان يتجسسان سراً لصالح أي دولة؟/Soviet Union|الاتحاد السوفيتي/China|الصين/Cuba|كوبا/Britain|بريطانيا",
    "In which decade is it set?|في أي عقد تدور الأحداث؟/1980s|الثمانينيات/1950s|الخمسينيات/1960s|الستينيات/2000s|الألفينات",
    "What is the wife called?|ما اسم الزوجة؟/Elizabeth/Martha/Nina/Sandra",
    "What is the neighbour's job?|ما وظيفة الجار؟/FBI agent|عميل FBI/Police officer|شرطي/Senator|سيناتور/Journalist|صحفي",
  ]),
  ...six("fargo", [
    "What is the weather like in most of the story?|كيف الجو في أغلب القصة؟/Snowy|ثلجي/Desert heat|حر صحراوي/Tropical|استوائي/Foggy swamp|مستنقع ضبابي",
    "Which brothers made the original film?|أي أخوين صنعا الفيلم الأصلي؟/Coen|كوين/Russo|روسو/Duffer|دافر/Wachowski|واتشوسكي",
    "Who plays Lorne Malvo in season 1?|من يمثل لورن مالفو؟/Billy Bob Thornton/Martin Freeman/Ewan McGregor/Jon Hamm",
    "What is Martin Freeman's character called?|ما اسم شخصية مارتن فريمان؟/Lester Nygaard/Gus Grimly/Lou Solverson/Ed Blumquist",
  ]),
  ...six("dex", [
    "In which city does Dexter live?|في أي مدينة يعيش ديكستر؟/Miami|ميامي/Seattle|سياتل/Boston|بوسطن/Dallas|دالاس",
    "What is Dexter's sister called?|ما اسم أخت ديكستر؟/Debra/Rita/Hannah/Lumen",
    "Who taught Dexter his code?|من علّم ديكستر القانون الخاص به؟/Harry/Brian/Batista/Masuka",
    "What does Dexter keep from his victims?|بماذا يحتفظ من ضحاياه؟/Blood slides|شرائح دم/Photos|صور/Rings|خواتم/Teeth|أسنان",
  ]),
  ...six("slow", [
    "What do the main characters work as?|ماذا يعمل الأبطال؟/Spies|جواسيس/Jockeys|فرسان/Chefs|طباخون/Firefighters|إطفائيون",
    "Who plays Jackson Lamb?|من يمثل جاكسون لامب؟/Gary Oldman/Jonathan Pryce/Hugo Weaving/Bill Nighy",
    "Where are the rejected agents sent?|إلى أين يُرسل العملاء المغضوب عليهم؟/Slough House/The Park/Thames House/The Circus",
    "Who plays River Cartwright?|من يمثل ريفر كارترايت؟/Jack Lowden/Freddie Fox/Christopher Chung/Dustin Demri-Burns",
  ]),
  ...six("left", [
    "What happened to 2% of the world?|ماذا حدث لـ2% من العالم؟/They vanished|اختفوا/They fell asleep|ناموا/They lost memory|فقدوا الذاكرة/They became rich|صاروا أغنياء",
    "What is Kevin Garvey's job?|ما وظيفة كيفن غارفي؟/Police chief|رئيس الشرطة/Priest|قس/Doctor|طبيب/Teacher|معلم",
    "What colour does the silent cult wear?|ما لون لباس الجماعة الصامتة؟/White|أبيض/Black|أسود/Red|أحمر/Blue|أزرق",
    "What is the cult called?|ما اسم الجماعة؟/Guilty Remnant/Holy Wayne/The Departed/The Watchers",
  ]),
  ...six("silo", [
    "Where do the people live?|أين يعيش الناس؟/Underground|تحت الأرض/On a space station|محطة فضائية/Under the sea|تحت البحر/On a ship|على سفينة",
    "What are they told about the outside?|ماذا قيل لهم عن الخارج؟/It is deadly|قاتل/It is paradise|جنة/It is all ocean|كله بحر/It is empty of light|بلا ضوء",
    "Who is the main character?|من البطلة؟/Juliette/Allison/Martha/Lukas",
    "Who plays Juliette?|من تمثل جولييت؟/Rebecca Ferguson/Rashida Jones/Harriet Walter/Emily Blunt",
  ]),
  ...six("loki", [
    "Who plays Loki?|من يمثل لوكي؟/Tom Hiddleston/Chris Hemsworth/Owen Wilson/Sebastian Stan",
    "Who is Loki's brother?|من أخو لوكي؟/Thor|ثور/Odin|أودين/Hulk|هالك/Vision|فيجن",
    "What is the time police organisation called?|ما اسم منظمة شرطة الزمن؟/TVA/SHIELD/SWORD/HYDRA",
    "Who is the female Loki variant?|من النسخة الأنثى من لوكي؟/Sylvie/Ravonna/Sif/Verity",
  ]),
  ...six("rop", [
    "What are the rings tied to in this world?|في أي عالم تدور القصة؟/Middle-earth|الأرض الوسطى/Westeros|ويستروس/Narnia|نارنيا/Asgard|أسغارد",
    "Which elf hunts Sauron?|أي جنية تطارد ساورون؟/Galadriel|غالادريل/Arwen|أروين/Tauriel|تورييل/Bronwyn|برونوين",
    "Which disguise does Sauron use in season 1?|باسم من يتنكر ساورون في الموسم الأول؟/Halbrand/Arondir/Isildur/Elendil",
    "What is the island kingdom of men called?|ما اسم مملكة البشر في الجزيرة؟/Númenor|نومينور/Gondor|غوندور/Rohan|روهان/Mordor|موردور",
  ]),
  ...six("knight", [
    "In which world is the story set?|في أي عالم تدور القصة؟/Westeros|ويستروس/Middle-earth|الأرض الوسطى/Narnia|نارنيا/Arrakis|أراكيس",
    "What is the knight's young squire called?|ما لقب مرافق الفارس الصغير؟/Egg|إيغ/Pod|بود/Bran|بران/Olly|أولي",
    "What is the hedge knight called?|ما اسم الفارس الجوال؟/Dunk|دنك/Bronn|برون/Jorah|جوراه/Gendry|جندري",
    "Which family is Egg secretly from?|إيغ سراً من أي عائلة؟/Targaryen|تارغاريان/Lannister|لانستر/Baratheon|باراثيون/Tyrell|تايرل",
  ]),
  ...six("spn", [
    "What are the two brothers called?|ما اسم الأخوين؟/Sam and Dean|سام ودين/Stefan and Damon|ستيفان وديمون/Phil and Stu|فيل وستو/Tom and Luke|توم ولوك",
    "What do the brothers hunt?|ماذا يصطاد الأخوان؟/Monsters|الوحوش/Treasure|الكنوز/Criminals|المجرمين/Animals|الحيوانات",
    "Which angel helps them?|أي ملاك يساعدهما؟/Castiel|كاستيل/Gadreel|غادريل/Balthazar|بالثازار/Uriel|أوريل",
    "What car do they drive?|ما سيارتهما؟/Chevrolet Impala/Ford Mustang/Dodge Charger/Pontiac GTO",
  ]),
  ...six("tz", [
    "What kind of series is it?|ما نوع المسلسل؟/Anthology|قصة مستقلة كل حلقة/Sitcom|كوميديا/Reality|واقع/Sports|رياضة",
    "Was the original filmed in colour or black and white?|هل صُور الأصلي بالألوان أم أبيض وأسود؟/Black and white|أبيض وأسود/Colour|ألوان/Half and half|نصف ونصف/Animated|رسوم",
    "Who created and hosted the original?|من مبتكر ومقدم النسخة الأصلية؟/Rod Serling/Alfred Hitchcock/Ray Bradbury/Orson Welles",
    "What breaks at the end of Time Enough at Last?|ماذا ينكسر في نهاية Time Enough at Last؟/His glasses|نظارته/His watch|ساعته/A window|نافذة/A mirror|مرآة",
  ]),
  ...six("dune", [
    "What is the desert planet of the Dune universe called?|ما الكوكب الصحراوي في عالم ديون؟/Arrakis|أراكيس/Tatooine|تاتوين/Caladan|كالادان/Vulcan|فولكان",
    "Which order is the series about?|عن أي جماعة يتحدث المسلسل؟/Bene Gesserit|بني جيسيريت/Jedi|الجيداي/Spacing Guild|نقابة الفضاء/Mentats|المنتات",
    "Which family are sisters Valya and Tula from?|من أي عائلة الأختان فاليا وتولا؟/Harkonnen|هاركونن/Atreides|أتريديس/Corrino|كورينو/Richese|ريشيس",
    "Who plays Valya Harkonnen?|من تمثل فاليا هاركونن؟/Emily Watson/Olivia Williams/Jodhi May/Rebecca Ferguson",
  ]),
);

openQuestions.push(
  ...tough("sop", [
    "What is the strip club called?|ما اسم الملهى الذي يجتمعون فيه؟/Bada Bing/Vesuvio/Satriale's/Crazy Horse",
    "Who created the show?|من مبتكر المسلسل؟/David Chase/Terence Winter/Matthew Weiner/David Simon",
  ]),
  ...tough("wire", [
    "Who created The Wire?|من مبتكر المسلسل؟/David Simon/David Chase/Ed Zwick/Shawn Ryan",
    "Which actor plays McNulty?|من يمثل ماكنولتي؟/Dominic West/Wendell Pierce/John Doman/Clarke Peters",
  ]),
  ...tough("bcs", [
    "What does Chuck believe he is sensitive to?|بماذا يعتقد تشاك أنه يتحسس؟/Electricity|الكهرباء/Sunlight|الشمس/Noise|الضجيج/Water|الماء",
    "At which food chain does he work under the name Gene?|في أي محل يعمل باسم جين؟/Cinnabon/Subway/Dunkin'/KFC",
  ]),
  ...tough("mad", [
    "What is Don Draper's real name?|ما الاسم الحقيقي لدون درابر؟/Dick Whitman/Adam Whitman/Jack Draper/Frank Cosgrove",
    "Who created Mad Men?|من مبتكر المسلسل؟/Matthew Weiner/David Chase/Aaron Sorkin/Alan Ball",
  ]),
  ...tough("cher", [
    "Which reactor number exploded?|ما رقم المفاعل المنفجر؟/4/1/2/3",
    "Who was the deputy chief engineer in charge of the test?|من نائب كبير المهندسين المشرف على الاختبار؟/Dyatlov|دياتلوف/Akimov|أكيموف/Toptunov|توبتونوف/Bryukhanov|بريوخانوف",
  ]),
  ...tough("bob", [
    "Which actor plays Captain Sobel?|من يمثل الكابتن سوبل؟/David Schwimmer/Damian Lewis/Ron Livingston/Matthew Perry",
    "Which airborne division is Easy Company part of?|إلى أي فرقة محمولة جواً تتبع السرية؟/101st/82nd/11th/17th",
  ]),
  ...tough("succ", [
    "What is Shiv's husband's family name?|ما اسم عائلة زوج شيف؟/Wambsgans/Hirsch/Matsson/Pierce",
    "Who created Succession?|من مبتكر المسلسل؟/Jesse Armstrong/Adam McKay/Armando Iannucci/Peter Morgan",
  ]),
  ...tough("td", [
    "Who created the series?|من مبتكر المسلسل؟/Nic Pizzolatto/Cary Fukunaga/Issa López/Noah Hawley",
    "What is the subtitle of season 4?|ما عنوان الموسم الرابع؟/Night Country/Polar Night/Dead of Winter/White Out",
  ]),
  ...tough("amer", [
    "Who plays Philip?|من يمثل فيليب؟/Matthew Rhys/Noah Emmerich/Costa Ronin/Brandon Dirden",
    "What is the daughter called?|ما اسم الابنة؟/Paige/Kimberly/Kelly/Hope",
  ]),
  ...tough("fargo", [
    "Who developed the TV series?|من طور المسلسل؟/Noah Hawley/Vince Gilligan/Joel Coen/Nic Pizzolatto",
    "Which officer doubts Lester in season 1?|أي شرطية تشك بليستر؟/Molly Solverson/Gloria Burgle/Indira Olmstead/Peggy Blumquist",
  ]),
  ...tough("dex", [
    "Who plays the Trinity Killer?|من يمثل قاتل الثالوث؟/John Lithgow/Jimmy Smits/Colin Hanks/Ray Stevenson",
    "What is Dexter's boat called?|ما اسم قارب ديكستر؟/Slice of Life/Dark Passenger/Sea Dexter/Bay Harbor",
  ]),
  ...tough("slow", [
    "Who wrote the books?|من مؤلف الروايات؟/Mick Herron/John le Carré/Ian Fleming/Len Deighton",
    "Who plays Diana Taverner?|من تمثل ديانا تافرنر؟/Kristin Scott Thomas/Saskia Reeves/Olivia Cooke/Sophie Okonedo",
  ]),
  ...tough("left", [
    "Who plays Nora Durst?|من تمثل نورا ديرست؟/Carrie Coon/Amy Brenneman/Liv Tyler/Ann Dowd",
    "Who co-created the show with Damon Lindelof?|من شارك ليندلوف في ابتكار المسلسل؟/Tom Perrotta/Carlton Cuse/J.J. Abrams/Peter Berg",
  ]),
  ...tough("silo", [
    "Who wrote the books?|من مؤلف الروايات؟/Hugh Howey/Andy Weir/Blake Crouch/Pierce Brown",
    "In which department does Juliette work at first?|في أي قسم تعمل جولييت أولاً؟/Mechanical|الميكانيك/IT|تقنية المعلومات/Judicial|القضاء/Supply|التموين",
  ]),
  ...tough("loki", [
    "What is the talking clock mascot called?|ما اسم الساعة الناطقة؟/Miss Minutes/Miss Time/Tick Tock/Lady Clock",
    "Who plays Agent Mobius?|من يمثل موبيوس؟/Owen Wilson/Ke Huy Quan/Eugene Cordero/Paul Rudd",
  ]),
  ...tough("rop", [
    "What is the dwarven kingdom called?|ما اسم مملكة الأقزام؟/Khazad-dûm/Erebor/Eregion/Lindon",
    "Which elven smith forges the rings?|من الحداد الجني الذي يصنع الخواتم؟/Celebrimbor/Gil-galad/Círdan/Elrond",
  ]),
  ...tough("knight", [
    "Where is the season 1 tourney held?|أين تقام بطولة الموسم الأول؟/Ashford/Harrenhal/Lannisport/King's Landing",
    "Who plays Dunk?|من يمثل دنك؟/Peter Claffey/Dexter Sol Ansell/Bertie Carvel/Daniel Ings",
  ]),
  ...tough("spn", [
    "What year is the Impala?|ما موديل الإمبالا؟/1967/1969/1965/1972",
    "Who plays Dean?|من يمثل دين؟/Jensen Ackles/Jared Padalecki/Misha Collins/Jeffrey Dean Morgan",
  ]),
  ...tough("tz", [
    "Who stars in Nightmare at 20,000 Feet?|من بطل حلقة Nightmare at 20,000 Feet؟/William Shatner/Burgess Meredith/Robert Redford/Leonard Nimoy",
    "In To Serve Man, what is the alien book?|في حلقة To Serve Man ما حقيقة الكتاب؟/A cookbook|كتاب طبخ/A law book|كتاب قانون/A medical book|كتاب طب/A star map|خريطة نجوم",
  ]),
  ...tough("dune", [
    "Who plays Desmond Hart?|من يمثل ديزموند هارت؟/Travis Fimmel/Mark Strong/Josh Heuston/Chris Mason",
    "About how many years before Paul Atreides is it set?|قبل بول أتريديس بكم سنة تقريباً؟/10,000/1,000/100/50,000",
  ]),
);
