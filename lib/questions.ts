export type Lang = "en" | "ar";
export type Level = 0 | 1 | 2 | 3;
export type Cat = "tvd" | "twd" | "got" | "st" | "val" | "rl";
// Text is "English|العربية"; without "|" it is shown the same in both languages.
// The FIRST option is always the correct one (options are shuffled in the game).
export type Q = { cat: Cat; level: Level; q: string; a: string[] };

export const categories: { id: Cat; name: string; icon: string }[] = [
  { id: "tvd", name: "The Vampire Diaries|مذكرات مصاص الدماء", icon: "🩸" },
  { id: "twd", name: "The Walking Dead|الموتى السائرون", icon: "🧟" },
  { id: "got", name: "Game of Thrones|صراع العروش", icon: "🐉" },
  { id: "st", name: "Stranger Things|أشياء غريبة", icon: "🔦" },
  { id: "val", name: "Valorant|فالورانت", icon: "🎯" },
  { id: "rl", name: "Rocket League|روكيت ليق", icon: "🚗" },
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
