export type Lang = "en" | "ar";
export type Level = 0 | 1 | 2 | 3;
export type Cat = "tvd" | "twd" | "got" | "st" | "val" | "rl" | "bb" | "pb" | "sq" | "aot" | "nar" | "fb" | "emo" | "scn" | "mov" | "ser" | "hp" | "mh" | "fr" | "flag" | "cap" | "sci";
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
  { name: "Series|مسلسلات", items: [
    ["ser", "Famous shows and their characters|مسلسلات مشهورة وشخصياتها"], ["tvd", "Mystic Falls and the Salvatores|ميستيك فولز والأخوان سالفاتور"],
    ["twd", "Survivors and walkers|الناجون والسائرون"], ["got", "Houses, swords and dragons|العائلات والسيوف والتنانين"],
    ["st", "Hawkins and the Upside Down|هوكينز والعالم المقلوب"], ["bb", "Walter White's world|عالم والتر وايت"],
    ["pb", "The escape from Fox River|الهروب من فوكس ريفر"], ["sq", "Deadly childhood games|ألعاب طفولة قاتلة"],
    ["mh", "The Professor and his crew|البروفيسور وعصابته"], ["fr", "Six friends in New York|ستة أصدقاء في نيويورك"] ] },
  { name: "Movies|أفلام", items: [
    ["mov", "Actors, directors and stories|ممثلون ومخرجون وقصص"], ["hp", "Hogwarts and magic|هوغوورتس والسحر"],
    ["emo", "Guess the title from emojis|خمّن العنوان من الإيموجي"], ["scn", "Name it from a described moment|اعرفه من وصف المشهد"] ] },
  { name: "Anime|أنمي", items: [["aot", "Titans and the walls|العمالقة والأسوار"], ["nar", "Ninjas of the Hidden Leaf|نينجا قرية الورق"]] },
  { name: "Games|ألعاب", items: [["val", "Agents, weapons and rounds|العملاء والأسلحة والجولات"], ["rl", "Cars, boost and goals|سيارات وبوست وأهداف"]] },
  { name: "Sports|رياضة", items: [["fb", "Clubs, cups and legends|أندية وبطولات وأساطير"]] },
  { name: "General|عامة", items: [["flag", "Name the country|اعرف الدولة من علمها"], ["cap", "Capitals of the world|عواصم العالم"], ["sci", "Space, body and nature|الفضاء والجسم والطبيعة"]] },
];
