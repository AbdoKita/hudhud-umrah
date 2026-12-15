// Arabic is the source language for these labels and the narration cue IDs.
let english=false
try{english=localStorage.getItem('umrah.language')==='en'}catch{}
// Both introductions follow the language selected in the toolbar.
const hudhudIntro={
 ar:{
  title:'مرحبًا، أنا هُدهُد!',
  text:'أنا من أصحاب أكاديمية فِطْرَة، مع آدم ومريم وزين وجنى، وحكيم ونور. أُحبّ الاستكشاف ونقل الأخبار، مثل الهدهد في قصة نبيّ الله سليمان عليه السلام في القرآن. سأكون دليلك في رحلة العمرة. اختر شخصيّتك لنبدأ!',
  replay:'أعد سماع هُدهُد'
 },
 en:{
  title:'Hi, I’m Hudhud!',
  text:'I’m one of the friends at FITRA ACADEMY, with Adam, Maryam, Zain and Jana, and Hakim and Noor. Like the hoopoe in the story of Prophet Sulayman (peace be upon him) in the Quran, I love exploring and sharing news. I’ll guide you through Umrah. Choose your character and let’s begin!',
  replay:'Replay Hudhud’s introduction'
 }
}
const languageSwitch={ar:{label:'EN',title:'التبديل إلى الإنجليزية'},en:{label:'عربي',title:'Switch to Arabic'}}
const mobileCopy={
 "install": "ثبّت اللعبة على جهازك",
 "offline": "هذه الجولة تحتاج إلى الإنترنت",
 "more": "يمكنك مشاهدة الصور المحفوظة الآن، والعودة إلى الجولة عند الاتصال بالإنترنت.",
 "local": "شاهد الصور",
 "ios": "افتح اللعبة في سفاري. اضغط على «مشاركة»، ثم «إضافة إلى الشاشة الرئيسية»، وبعدها «إضافة».",
 "share": "مشاركة",
 "add": "إضافة إلى الشاشة الرئيسية",
 "finish": "إضافة",
 "retry": "حاول مرة أخرى",
 "fail": "تعذّر تحميل المجسّمات. تأكّد من الاتصال وحاول مرة أخرى.",
 "ready": "اللعبة جاهزة بدون إنترنت",
 "wait": "جاري تجهيز اللعب بدون إنترنت…",
 "nosave": "تعذّر حفظ اللعبة بدون إنترنت. تأكّد من المساحة والاتصال ثم أعد فتح اللعبة.",
 "loading": "جاري تحميل المجسّمات…"
}
const players={
 adam:{label:'آدم',gender:'boy',picture:'fitra/characters/cards/adam.webp',skin:'#d99760',hair:'#482820'},
 maryam:{label:'مريم',gender:'girl',picture:'fitra/characters/cards/maryam.webp',skin:'#ffd0a8',hair:'#603735',veil:'#9B7FD1',dress:'#F08AA6',shoes:'#c14272'},
 zain:{label:'زين',gender:'boy',picture:'fitra/characters/cards/zain.webp',skin:'#efaa79',hair:'#311d1f',height:1.07},
 jana:{label:'جنى',gender:'girl',picture:'fitra/characters/cards/jana.webp',skin:'#ffbf9a',hair:'#45251f',veil:'#f29ac0',height:.93,dress:'#9152bd',shoes:'#df6294'}
}
const familyCast={
 'grandpa-reda':{label:'جدّو رضا',gender:'boy',skin:'#e7ac86',hair:'#a8a3a0',height:1.18},
 mama:{label:'ماما',gender:'girl',skin:'#f4ba8d',hair:'#432828',veil:'#d48a90',dress:'#25395c',shoes:'#542e48',height:1.10},
 ahmed:{label:'أحمد',gender:'boy',skin:'#efaf7b',hair:'#24171b',height:.77}
}
const familyCopy={title:'مَن يُرافقك؟',invite:'اختر مَن تحبّ من عائلتك، أو اضغط «تخطّي» لتُكمل الرحلة.',
 wait:'لنتمهّل قليلًا وننتظر جدّو رضا. من الجميل أن نراعي الكبار.',limit:'على هذا الجهاز، يمكنك اختيار شخصين فقط. اضغط على شخص لإلغاء اختياره.',next:'نُكمل معًا',skip:'تخطّي',back:'تغيير الشخصية',label:'عائلتي'}
const friendsCopy={noor:'نور',prompt:'فكّر مع نور',praise:'ما شاء الله! إجابة صحيحة!',hakim:'حكيم',award:'أنا حكيم. ما شاء الله، أتممنا رحلة التعلّم معًا، وهذه بطاقة الإنجاز!'}
const enText={
 "هيا نمشي مع أهلنا نحو باب المسجد الحرام.":"Let’s walk to the Sacred Mosque with our family.",
 "إعادة الكاميرا إلى البداية":"Reset camera view",
 [friendsCopy.noor]:"Noor",[friendsCopy.prompt]:"Think with Noor",[friendsCopy.praise]:"Masha’Allah! That’s right!",
 [friendsCopy.hakim]:"Hakim",[friendsCopy.award]:"I’m Hakim. Masha’Allah, we finished our learning journey together. Here is your certificate!",
 [familyCopy.title]:"Who’s coming with you?",[familyCopy.invite]:"Choose your companions, or tap Skip to continue.",
 [familyCopy.wait]:"Let’s slow down and wait for Grandpa Reda. It’s kind to look after our elders.",[familyCopy.limit]:"On this device, choose up to two people. Tap someone again to deselect them.",
 [familyCopy.next]:"Continue together",[familyCopy.skip]:"Skip",[familyCopy.back]:"Change character",[familyCopy.label]:"Family",
 "جدّو رضا":"Grandpa Reda","ماما":"Mum","أحمد":"Ahmed",
 "آدم":"Adam","مريم":"Maryam","زين":"Zain","جنى":"Jana",
 "عن أكاديمية فِطْرَة": "About FITRA ACADEMY",
 "أكاديمية إسلامية تفاعلية للأطفال من ٤ إلى ١٢ سنة. يتعلّم الأطفال العقيدة والسيرة النبوية والقيم والأخلاق والقرآن الكريم واللغة العربية بالعربية والإنجليزية.": "An interactive Islamic academy for children aged 4–12. Children learn about Islamic beliefs, the life of the Prophet, values and manners, the Quran and Arabic. Resources are available in Arabic and English.",
 "من إصدارات فِطْرَة": "Explore our resources",
 "كتيّب «أذكار المسلم الصغير» وجدول المتابعة الأسبوعي": "Little Muslim’s Daily Remembrances and a weekly tracker",
 "كتاب «أسماء الله الحسنى للأطفال»": "The Beautiful Names of Allah for Children",
 "«رحلتي مع القرآن» كتاب الطالب": "My Journey with the Quran · Student book",
 "سلسلة «أنا مسلم في الغرب» بجزأيها": "I Am a Muslim in the West · Two volumes",
 "«السيرة النبوية للأطفال» و«قصص الأنبياء»": "The Prophet’s Life for Children and Stories of the Prophets",
 "فيديوهات العقيدة عن الله والإسلام والنبي محمد ﷺ ومعنى أن أكون مسلمًا": "Videos about Allah, Islam, Prophet Muhammad (peace be upon him) and what it means to be Muslim",
 "واتساب الأكاديمية لأولياء الأمور": "Academy WhatsApp for parents",
 "أكاديمية فِطْرَة": "FITRA ACADEMY",
 "أكاديمية فِطْرَة تقدّم": "FITRA ACADEMY presents",
 "اضغط للتخطّي": "Tap to skip",
 "لعبة من أكاديمية فِطْرَة": "A FITRA ACADEMY game",
 "شهادة من أكاديمية فِطْرَة": "Certificate from FITRA ACADEMY",
 "رحلتي للعمرة لعبة تعليمية من أكاديمية فِطْرَة": "My Umrah Journey is an educational game by FITRA ACADEMY.",
 "© ٢٠٢٦ أكاديمية فِطْرَة، جميع الحقوق محفوظة": "© 2026 FITRA ACADEMY. All rights reserved.",
 "ثبّت اللعبة على جهازك": "Install the game on your device",
 "هذه الجولة تحتاج إلى الإنترنت": "This tour needs an internet connection",
 "يمكنك مشاهدة الصور المحفوظة الآن، والعودة إلى الجولة عند الاتصال بالإنترنت.": "You can explore saved photos now and come back to the tour when you’re online.",
 "شاهد الصور": "See photos",
 "افتح اللعبة في سفاري. اضغط على «مشاركة»، ثم «إضافة إلى الشاشة الرئيسية»، وبعدها «إضافة».": "Open the game in Safari. Tap Share, then Add to Home Screen, then Add.",
 "مشاركة": "Share",
 "إضافة إلى الشاشة الرئيسية": "Add to Home Screen",
 "إضافة": "Add",
 "حاول مرة أخرى": "Try again",
 "تعذّر تحميل المجسّمات. تأكّد من الاتصال وحاول مرة أخرى.": "The 3D models couldn’t load. Check your connection and try again.",
 "اللعبة جاهزة بدون إنترنت": "Ready to play offline",
 "جاري تجهيز اللعب بدون إنترنت…": "Preparing offline play…",
 "تعذّر حفظ اللعبة بدون إنترنت. تأكّد من المساحة والاتصال ثم أعد فتح اللعبة.": "Couldn’t save the game offline. Check your storage and connection, then reopen the game.",
 "جاري تحميل المجسّمات…": "Loading 3D models…",
 "تجربة تعليمية للطفل مع أسرته. نتخيّل أننا قادمون من خارج المواقيت، ونبدأ قبل دخول مكة. المسافات والأزمنة والمباني تقريبية، ولا تُعدّ المحاكاة أداءً للعبادة.": "Explore Umrah as a family. We start outside the Miqat boundary, before entering Makkah. The scenery, distances and travel times are approximate. This is a learning activity.",
 "كيف نلعب؟": "How to play",
 "اختر شخصية واتبع هُدهُد. اضغط مطوّلًا للمشي، أو حرّك العصا، أو استخدم الأسهم أو W A S D. يضبط «امشِ معي» الاتجاه تلقائيًا. اسحب المشهد لتلتفت واضغط العين لتغيير الكاميرا. اضغط الخريطة لإيقاف الرحلة.": "Choose a character and follow Hudhud. Hold the walk button, move the joystick or use the arrow keys or W A S D. “Walk with me” guides your steps. Drag to look around. Tap the eye to change views or the map to pause.",
 "اضغط هُدهُد لإعادة الشرح. التعليق الصوتي مولّد آليًا بالعربية والإنجليزية، وقد يختلف نطق بعض الكلمات. استمعوا للتلبية والأذكار من معلّم أيضًا. يُحفظ التقدّم في هذا المتصفح إن سمح بذلك. لا حاجة لاسم الطفل أو حساب.": "Tap Hudhud to replay the guide. The voices in Arabic and English are AI-generated. Pronunciation may vary. Practise the Talbiyah and prayers with a teacher too. Progress is saved on this browser when allowed. No name or account is needed.",
 "لنتعلّم معًا": "Learning together",
 "الإحرام نية الدخول في النسك. من محظوراته استعمال الطيب بعد الإحرام وقصّ الشعر والأظافر قبل التحلّل. نلازم الأهل ونتجنّب التدافع. في الطواف يُسنّ للرجل الاضطباع وكشف الكتف الأيمن، والرَّمَل في الثلاثة الأولى إن تيسّر بلا أذى. وفي السعي يسرع الرجال بين العلامتين الخضراوين إن تيسّر.": "Ihram begins with the intention to enter the ritual. Avoid applying perfume and cutting hair or nails while in Ihram. Stay with your family and avoid pushing. During Tawaf, men uncover the right shoulder and may walk briskly for the first three rounds if it is safe. During Sa’i, men may quicken their pace between the green markers.",
 "اقتصرنا على محطات أساسية وسنن مختارة. راجعوا التفاصيل مع معلّم موثوق، خاصة عند وجود عذر أو اختلافٍ في مكان بدء الرحلة.": "This journey covers the main steps and some recommended practices. Ask a trusted teacher for guidance about your circumstances and starting point.",
 "دليل العمرة والزيارة · وزارة الحج والعمرة ↗": "Umrah and visit guide · Ministry of Hajj and Umrah (Arabic) ↗",
 "صفة العمرة · شؤون الحرمين ↗": "How to perform Umrah · Affairs of the Two Holy Mosques (Arabic) ↗",
 "صور مكة والمدينة البانورامية من 360Riyadh وتُحمّل عند طلبها فقط. في الجولات الحرّة استخدم العصا أو الأسهم، واسحب للنظر، وجرّب الارتفاع بمفتاح E والهبوط بمفتاح Q. اضغط اسم المكان للخريطة أو اسم المعلم لقصته. المشاهد المجسّمة رسوم تعليمية أصلية.": "360Riyadh panoramas load only when opened. In free tours, use the joystick or arrows to move, drag to look around, and use E to rise and Q to descend. Tap the location name for the map or a landmark to learn about it. The 3D scenes are original educational illustrations.",
 "حتى الآن": "So far",
 "التبديل إلى العربية": "Switch to Arabic",
 "التبديل إلى الإنجليزية": "Switch to English",
 "عربي": "Arabic",
 "اللغة": "Language",
 "رحلتي للعمرة.png": "My-Umrah-Journey.png",
 "M sh شراونة محمد": "M sh Sharawneh Muhammad",
 "مغامرات هُدهُد | من أكاديمية فِطْرَة": "Hudhud’s Adventures | From FITRA ACADEMY",
 "مغامرات هُدهُد": "Hudhud’s Adventures",
 "من أكاديمية فِطْرَة": "From FITRA ACADEMY",
 "المشهد ثلاثي الأبعاد، اسحب لتغيير زاوية الرؤية": "3D scene. Drag to look around.",
 "رحلتي": "My Umrah",
 "للعمرة": "Journey",
 "تعلّم مناسك العمرة مع هُدهُد": "Learn Umrah with Hudhud",
 "ابدأ الرحلة": "Start my journey",
 "أكمل الرحلة": "Continue journey",
 "رحلة جديدة": "New journey",
 "الجولات والطيران": "Explore & fly",
 "استكشف ٣٦٠°": "360° panoramas",
 "دليل الأهل": "Parent guide",
 "الصوت": "Sound",
 "ملء الشاشة": "Full screen",
 "تغيير الكاميرا": "Switch view",
 "جولات حقيقية": "Real panoramas",
 "اسمع هُدهُد": "Listen to Hudhud",
 "حرّك عصا المشي": "Move the joystick",
 "اضغط للمشي": "Hold to walk",
 "امشِ معي": "Walk with me",
 "توقّف": "Stop",
 "العودة للرئيسية": "Back to home",
 "طيران": "Fly",
 "جولة جوية": "Fly around",
 "الصور": "Photos",
 "مشاهدة بلا أزرار": "Hide controls",
 "ارتفاع": "Go up",
 "انخفاض": "Go down",
 "تقريب": "Zoom in",
 "إبعاد": "Zoom out",
 "إغلاق": "Close",
 "كتم الصوت": "Mute",
 "تشغيل الصوت": "Turn sound on",
 "افتح اللعبة في نافذة مستقلة أو استخدم وضع ملء الشاشة من قائمة المتصفح.": "Open the game in its own window or use full screen from the browser menu.",
 "شخصيتي": "Character",
 "الإحرام": "Ihram",
 "الوصول": "Arrival",
 "الطواف": "Tawaf",
 "الركعتان": "Prayer",
 "زمزم": "Zamzam",
 "السعي": "Sa’i",
 "التحلّل": "Leaving Ihram",
 "الختام": "Finish",
 "اختيار الشخصية": "Choose a character",
 "الميقات والإحرام": "Miqat and Ihram",
 "الوصول إلى المسجد الحرام": "Enter the Sacred Mosque",
 "الطواف بالكعبة": "Walk around the Kaaba",
 "ركعتا الطواف وزمزم": "Prayer and Zamzam water",
 "السعي بين الصفا والمروة": "Walk between Safa and Marwah",
 "الحلق أو التقصير": "Shave or trim the hair",
 "نهاية الرحلة": "Journey complete",
 "خريطة الرحلة": "Journey map",
 "◀ أنت هنا": "◀ You are here",
 "تابع": "Continue",
 "الرئيسية": "Home",
 "العرض ثلاثي الأبعاد غير متاح": "3D is unavailable",
 "تحتاج اللعبة إلى WebGL. جرّب متصفحًا حديثًا مع تشغيل تسريع الرسومات. يمكنك استكشاف الصور من القائمة الرئيسية.": "This game needs WebGL. Try a recent browser with graphics acceleration enabled. You can still browse photos from the main menu.",
 "نبدأ من جديد؟": "Start over?",
 "بدء رحلة جديدة يستبدل التقدّم المحفوظ.": "Starting a new journey will replace your saved progress.",
 "ابدأ من الميقات": "Start at the Miqat",
 "تحقّق من تشغيل الصوت في المتصفح": "Check the sound in your browser",
 "ولد": "Boy",
 "بنت": "Girl",
 "نقاب وقفّازان": "Niqab and gloves",
 "ملابس ساترة وحجاب": "Modest clothes and a hijab",
 "إزار ورداء": "Two pieces of Ihram cloth",
 "قميص وبنطال": "Shirt and trousers",
 "بعد دخول مكة": "After entering Makkah",
 "عند الميقات": "At the Miqat",
 "إلى مكة": "On to Makkah",
 "اليمنى": "Right foot",
 "اليسرى": "Left foot",
 "أنا مستعدّة للطواف": "I’m ready for Tawaf",
 "أنا مستعدّ للطواف": "I’m ready for Tawaf",
 "شاهد المطاف ٣٦٠°": "See the courtyard in 360°",
 "من باب الكعبة": "At the Kaaba door",
 "من محاذاة الحجر الأسود": "In line with the Black Stone",
 "على يساري": "On my left",
 "على يميني": "On my right",
 "نصلّي في مكان مناسب من الحرم": "Pray in a clear space in the mosque",
 "نقف في طريق الطائفين": "Stand in the pilgrims’ path",
 "إلى المسعى": "To the walkway",
 "من المروة": "At Marwah",
 "من الصفا": "At Safa",
 "تقصّر من أطراف شعرها": "Trim the ends of her hair",
 "تحلق رأسها": "Shave her head",
 "يقصّ خصلة واحدة": "Cut one lock of hair",
 "يحلق أو يقصّر من كلّ الرأس": "Shave or trim all the hair",
 "بطاقة إنجازي": "My certificate",
 "بطاقة إنجاز": "Well done!",
 "أتممتُ رحلة تعلّم العمرة مع هُدهُد": "I learned the steps of Umrah with Hudhud",
 "الإحرام   ✦   الطواف   ✦   السعي   ✦   التحلّل": "Ihram   ✦   Tawaf   ✦   Sa’i   ✦   Leaving Ihram",
 "تعلّمتُ أن أرافق أهلي وأرفق بالناس": "I stay with my family and care for others.",
 "أتممت رحلة تعلم العمرة مع هدهد": "I learned about Umrah with Hudhud",
 "احفظ البطاقة": "Save certificate",
 "إلى المسجد": "To the mosque",
 "بداية الطواف": "Tawaf start",
 "خلف الشخصية": "Behind your character",
 "بعينيك": "First person",
 "من أعلى": "Overhead",
 "نواصل المشي بين العلامتين": "Keep walking between the markers",
 "هنا يُسرع الرجال إن تيسّر": "Men go faster here if they can",
 "المسجد الحرام": "Sacred Mosque",
 "تمور": "Dates",
 "عطور": "Perfume",
 "مكتبة": "Books",
 "ضيافة": "Hospitality",
 "هدايا": "Gifts",
 "الميقات": "Miqat",
 "الصفا": "Safa",
 "المروة": "Marwah",
 "المسجد النبوي": "Prophet’s Mosque",
 "المسجد الأقصى": "Al-Aqsa Mosque",
 "مكة المكرّمة": "Makkah",
 "المطاف والمسعى وشوارع مكة": "The courtyard, walkway and streets",
 "الساحات وقاعة الأساطين": "Courtyards and the Hall of Pillars",
 "قبة الصخرة والجامع القبلي": "Dome of the Rock and Al-Qibli",
 "صحن المطاف": "Tawaf courtyard",
 "شوارع مكة": "Makkah streets",
 "المسعى": "Sa’i walkway",
 "ساحات المسجد النبوي": "Mosque courtyards",
 "قاعة الأساطين": "Hall of Pillars",
 "داخل الجامع القِبلي": "Inside Al-Qibli",
 "المخلّقة": "Al-Mukhallaqah",
 "عائشة": "Aisha",
 "التوبة": "Repentance",
 "السرير": "The Bed",
 "المحرس": "The Guard",
 "الوفود": "Delegations",
 "جولات ٣٦٠°": "360° tours",
 "شوارع مكة والساحات": "Makkah streets and courtyards",
 "الأبواب والممرات": "Gates and passages",
 "الكعبة والمطاف": "Kaaba and courtyard",
 "المصليات": "Prayer halls",
 "المسعى والمروة": "Walkway and Marwah",
 "المدينة المنورة": "Madinah",
 "السابق": "Previous",
 "التالي": "Next",
 "اختر المشهد": "Choose a view",
 "جولة بانورامية": "Panoramic view",
 "افتح على 360Riyadh ↗": "Open on 360Riyadh ↗",
 "الجولات ثلاثية الأبعاد": "3D tours",
 "اسحب للنظر حولك. الصور البانورامية من": "Drag to look around. Panoramas by",
 "وتحتاج إنترنت. عند تعذّر العرض افتح المصدر مباشرة.": "require internet access. Open the source if a view does not load.",
 "جولة الأقصى ٣٦٠° من الجزيرة ↗": "Al Jazeera’s 360° Al-Aqsa tour ↗",
 "ملك عام": "Public domain",
 "ألبوم الصور": "Photo album",
 "كل الجولات": "All tours",
 "تجوّل هنا": "Explore here",
 "اختر جولتك": "Choose your tour",
 "بانوراما ٣٦٠°": "360° views",
 "اختر مكانًا للمشي والطيران. المجسّمات تقريبية، والمدينة والقدس زيارتان مستقلّتان عن العمرة. صور الألبوم من ويكيميديا كومنز، وتجد اسم المصوّر والرخصة تحت كل صورة.": "Choose a place to explore on foot or from the air. These are simplified models. Madinah and Jerusalem are separate visits from Umrah. Credits and licenses for Wikimedia Commons photos are below each image.",
 "إلى أين نذهب؟": "Where shall we go?",
 "الوجهات": "Destinations",
 "تعذّر العرض": "Unable to show the scene",
 "يلزم متصفح يدعم WebGL. يمكنك مشاهدة ألبوم الصور.": "Your browser needs WebGL. You can still visit the photo album.",
 "ارتفع": "Rise",
 "الأساطين": "Pillars",
 "اختبر نفسك": "Take a quiz",
 "ادخل الجامع": "Go inside",
 "المعلم التالي": "Next landmark",
 "الساحات": "Courtyards",
 "المحطّة التالية": "Next stop",
 "الأقصى ٣٦٠°": "Al-Aqsa 360°",
 "اسحب لتلتفت • تحرّك بالعصا أو الأسهم": "Drag to look around. Move with the joystick or arrow keys.",
 "الأسطوانة هي العمود. هذه قاعة تعليمية لترتيب الدروس، وأماكن الأعمدة فيها تقريبية.": "An ustuwanah is a pillar. Pillar positions in this teaching hall are approximate.",
 "المصدر · واس": "Saudi Press Agency",
 "تجوّل": "Explore",
 "من أنا؟": "Which pillar am I?",
 "حاول مرّة أخرى، تأمّل اسم الأسطوانة.": "Try again. Look closely at the names.",
 "المسجد الأقصى في صور حقيقية": "Photos of Al-Aqsa Mosque",
 "صور الأقصى": "Al-Aqsa photos",
 "جولة ٣٦٠° مع الجزيرة ↗": "360° tour by Al Jazeera ↗",
 "تفتح جولة الفيديو في موقع خارجي وتحتاج الإنترنت.": "The video opens on another website and requires internet access.",
 "اهبط": "Land",
 "نهبط عند محطّة الجولة": "Landing at the tour stop",
 "اضغط اسم العمود لتعرف قصته": "Tap the pillar name to learn its story",
 "الكعبة": "Kaaba",
 "انظر إلى الباب الذهبي، ثم ابحث عن الحجر الأسود في الركن.": "Look for the golden door. Can you find the Black Stone at the corner?",
 "الحجر الأسود": "Black Stone",
 "من محاذاة هذا الركن يبدأ كل شوط وينتهي.": "Each round begins and ends in line with this corner.",
 "باب الكعبة": "Kaaba door",
 "هل ترى زخارف الباب؟ جرّب التقريب.": "Try zooming in to see the patterns on the door.",
 "مقام إبراهيم": "Station of Abraham",
 "انظر إلى السياج الذهبي حول المقام.": "Look at the gold lattice around the Station.",
 "الحِجر": "Hijr",
 "هذا الجدار المقوّس يحيط بالحِجر. عند الطواف نمرّ من خارجه.": "The curved wall marks the Hijr. During Tawaf, we walk around the outside.",
 "ماء زمزم": "Zamzam water",
 "هذه مجسّمات لحافظات ماء زمزم.": "These are models of Zamzam water dispensers.",
 "الطريق إلى الحرم": "Road to the mosque",
 "امشِ نحو المسجد، أو التفت لرؤية المحالّ وبرج الساعة.": "Walk towards the mosque or turn around to see the shops and the Clock Tower.",
 "شاهد المداخل والمآذن، ثم اختر المطاف من قائمة الأماكن.": "Look at the gates and minarets. Then choose the Tawaf courtyard from the map.",
 "برج الساعة": "Clock Tower",
 "انظر إلى الساعة والهلال في أعلى البرج.": "Find the clock and the crescent at the top of the tower.",
 "هنا يبدأ السعي، ونتجه إلى المروة.": "This is where Sa’i begins. We head towards Marwah.",
 "بين العَلَمين": "Green markers",
 "ابحث عن الإضاءة الخضراء في الممر.": "Look for green lights along the walkway.",
 "هنا ينتهي الشوط السابع من السعي.": "The seventh crossing ends here.",
 "الاستعداد للعمرة": "Getting ready for Umrah",
 "مجسّم تعليمي للميقات. الصور البانورامية تعرض وجهتنا التالية، مكة.": "A model of the Miqat. The panoramic views show our next stop, Makkah.",
 "القبة الخضراء": "Green Dome",
 "لاحظ لون القبّة وشكل المآذن. افتح قاعة الأساطين لتتعلّم أسماءها.": "Look at the dome and minarets. Visit the Hall of Pillars to learn their names.",
 "مظلّات الساحات": "Courtyard umbrellas",
 "انظر إلى أعلى. كيف توفّر المظلّات الظلّ للزوّار؟": "Look up. How do the umbrellas shade visitors?",
 "الأروقة": "Arcades",
 "تأمّل تكرار الأقواس والأعمدة على طول الواجهة.": "Can you spot the repeating pattern of arches and columns?",
 "رواق الصلاة": "Prayer hall",
 "قاعة تقريبية للتعرّف إلى العقود والثريّات. شاهد الصور الحقيقية لتقارن التفاصيل.": "Explore the arches and chandeliers in this model. Compare them with the photos.",
 "المحراب": "Mihrab",
 "المحراب يبيّن اتّجاه القبلة للمصلّين.": "This niche shows worshippers which direction to face for prayer.",
 "قبة الصخرة": "Dome of the Rock",
 "البناء المثمّن ذو القبّة الذهبية من معالم المسجد الأقصى.": "This eight-sided building with a golden dome is part of Al-Aqsa Mosque.",
 "الجامع القِبلي": "Al-Qibli Mosque",
 "ابحث عن القبّة الرصاصية في الجهة الجنوبية من المسجد الأقصى.": "Look for a grey dome on the southern side of the Al-Aqsa compound.",
 "البوائك": "Arcades",
 "البائكة صفّ من العقود تحملها أعمدة. انظر عبرها نحو قبّة الصخرة.": "A row of arches supported by columns is called an arcade. Look through the arches at the Dome of the Rock.",
 "قبّة السلسلة": "Dome of the Chain",
 "قبة أصغر، بالقرب من قبة الصخرة. تأمّل الأعمدة التي تحمل السقف.": "This smaller dome stands near the Dome of the Rock. Look at the columns supporting it.",
 "ساحات الأقصى": "Al-Aqsa courtyards",
 "المسجد الأقصى يشمل الساحات والمصلّيات والقباب داخل سوره.": "Al-Aqsa Mosque includes the courtyards, prayer halls and domes within its walls.",
 "المسجد الحرام بجوار الكعبة المشرفة": "Near the Kaaba",
 "الكعبة المشرفة": "Kaaba 360°",
 "إطلالة على الكعبة المشرفة من المسجد الحرام": "View of the Kaaba",
 "الكعبة من صحن المطاف": "Kaaba from the courtyard",
 "ساحات المسجد الحرام وإطلالة أبراج مكة": "Courtyards and towers",
 "أروقة المسجد الحرام من الداخل": "Inside the arcades",
 "الطواف حول الكعبة في صحن المطاف": "Tawaf around the Kaaba",
 "مداخل المسجد الحرام والساحات الخارجية": "Entrances and outer courtyards",
 "مصليات المسجد الحرام من الداخل": "Prayer halls",
 "داخل المسجد الحرام في مكة": "Inside the Sacred Mosque",
 "صفوف الصلاة داخل المسجد الحرام": "Prayer rows",
 "المصليات الداخلية في الحرم المكي": "Indoor prayer areas",
 "ساحات المسجد الحرام ليلاً": "Courtyards at night",
 "فنادق مكة المطلة على المسجد الحرام": "Hotels near the mosque",
 "المنطقة المركزية حول المسجد الحرام": "Central Makkah",
 "منظر الكعبة من الأدوار العلوية": "Kaaba from above",
 "الكعبة وصحن المطاف من الأعلى": "Courtyard from above",
 "إطلالة الكعبة وتوسعة المسجد الحرام": "Mosque expansion",
 "منطقة المروة داخل المسعى": "Marwah",
 "المسعى بين الصفا والمروة": "Safa and Marwah walkway",
 "العمارة الداخلية للمسجد الحرام": "Interior architecture",
 "ساحات الحرم المكي وأبراج مكة": "Makkah skyline",
 "مصليات الحرم المكي من الداخل": "Prayer areas",
 "ممرات المسجد الحرام الداخلية": "Indoor passages",
 "أروقة الحرم المكي الداخلية": "Interior arcades",
 "ساحات المسجد الحرام قرب أبراج الساعة": "Clock Tower courtyards",
 "الممرات الرخامية داخل المسجد الحرام": "Marble passages",
 "أعمدة وأروقة المسجد الحرام": "Columns and arches",
 "مصليات المسجد الحرام والأروقة الداخلية": "Prayer halls and arcades",
 "داخل الحرم المكي أثناء العمرة": "During Umrah",
 "المسعى بين الصفا والمروة داخل المسجد الحرام": "Sa’i walkway",
 "الصفا والمروة داخل المسجد الحرام": "Safa and Marwah",
 "الصلاة داخل المسجد الحرام بمكة": "Prayer inside the mosque",
 "زخارف القبّة من الداخل": "Inside the dome",
 "شارع إبراهيم الخليل": "Ibrahim Al Khalil Street",
 "شارع في مكة": "A street in Makkah",
 "تفاصيل من الداخل": "Interior details",
 "قبّة المسجد النبوي": "Dome of the Prophet’s Mosque",
 "مكة من أعلى": "Makkah from above",
 "الكعبة وبرج الساعة": "Kaaba and Clock Tower",
 "مدخل الحرم": "Mosque entrance",
 "إحدى بوائك الأقصى": "Al-Aqsa arcade",
 "قبة الصخرة وقبة السلسلة": "Dome of the Rock and Dome of the Chain",
 "ساحة المسجد النبوي": "Courtyard in Madinah",
 "أبراج البيت": "Abraj Al Bait Towers",
 "موضعها بجانب المحراب النبوي، وتُسمّى أيضًا أسطوانة المصحف.": "It stands near the Prophet’s prayer niche. It is also known as the Pillar of the Quran.",
 "تُعرف كذلك بأسطوانة القرعة وأسطوانة المهاجرين.": "It is also known as the Pillar of the Draw and the Pillar of the Emigrants.",
 "اسمها الآخر أسطوانة أبي لُبابة.": "It is also called the Pillar of Abu Lubabah.",
 "يقع جزء منها داخل الشبّاك المطلّ على الروضة.": "Part of this pillar is inside the grille overlooking the Rawdah.",
 "تُعرف بأسطوانة عليّ بن أبي طالب، وتقع شمال أسطوانة السرير.": "Also called the Pillar of Ali ibn Abi Talib, it is north of the Pillar of the Bed.",
 "كان النبي ﷺ يستقبل عندها وفود العرب.": "The Prophet, peace be upon him, received visiting Arab delegations here.",
 [hudhudIntro.ar.title]:hudhudIntro.en.title,
 [hudhudIntro.ar.text]:hudhudIntro.en.text,
 "قبل دخول مكة": "Before we reach Makkah",
 "نستعدّ للإحرام، ويُستحبّ أن نغتسل. ما اللباس المناسب؟": "Let’s get ready for Ihram. Taking a bath is recommended. What should we wear?",
 "وصلنا إلى الميقات": "At the Miqat",
 "عند الميقات ننوي بقلبنا الدخول في العمرة، ونقول «لبّيك اللهمّ عمرة». متى نُحرم؟": "We intend Umrah in our hearts and say “Labbayka Allahumma Umrah.” When do we enter Ihram?",
 "يلبس المُحرِم إزارًا حول خصره ورداءً على كتفيه، ويكشف رأسه.": "A male pilgrim wears one cloth around his waist and one over his shoulders. He leaves his head uncovered.",
 "نحن قادمون من خارج المواقيت بقصد العمرة. نُحرِم عند الميقات قبل أن نتجاوزه.": "We are coming for Umrah from beyond the Miqat. We enter Ihram before passing it.",
 "نردّد التلبية في الطريق": "Say the Talbiyah with me",
 "لبّيك اللهمّ لبّيك، لبّيك لا شريك لك لبّيك، إنّ الحمد والنعمة لك والملك، لا شريك لك.": "Labbayka Allahumma labbayk. Labbayka la sharika laka labbayk. Innal-hamda wan-ni‘mata laka wal-mulk. La sharika lak.",
 "وصلنا إلى مكة": "Welcome to Makkah!",
 "هيا نمشي مع أهلنا نحو باب المسجد الحرام. استمرّ بالضغط على زر المشي أو اختر «امشِ معي».": "Let’s walk to the Sacred Mosque with our family. Hold the walk button or choose “Walk with me”.",
 "هيا نتبع الأسهم للأمام مع أهلنا.": "Follow the arrows forward. Stay close to your family.",
 "عند باب المسجد": "At the entrance",
 "نقول «اللهمّ افتح لي أبواب رحمتك». بأيّ قدم يُستحبّ أن ندخل؟": "“O Allah, open the doors of Your mercy for me.” Which foot should we step in with first?",
 "ها هي الكعبة!": "There’s the Kaaba!",
 "قبل الطواف نتأكّد من الوضوء، ونتوقّف عن التلبية عند بدء الطواف. نحافظ على الهدوء ونبقى مع أهلنا.": "Check that you have wudu. Stop the Talbiyah when you start Tawaf. Stay calm and close to your family.",
 "نبدأ بالقدم اليمنى عند دخول المسجد، وباليسرى عند الخروج.": "Step in with your right foot first and step out with your left.",
 "من أين نبدأ الطواف؟": "Where does Tawaf start?",
 "نبحث عن ركن الكعبة الذي فيه الحجر الأسود. لا نزاحم أحدًا.": "Look for the corner with the Black Stone. Give other people space.",
 "الباب الذهبيّ علامة جميلة. نبدأ من محاذاة الحجر الأسود في الركن، قبل الباب.": "Look just before the golden door. Start in line with the Black Stone at the corner.",
 "لنصل إلى نقطة البداية": "Find the starting point",
 "اتبع الأسهم إلى الدائرة الذهبية في محاذاة الحجر الأسود. لا نحتاج إلى الاقتراب منه أو لمسِه.": "Follow the arrows to the golden circle in line with the Black Stone. You don’t need to touch it.",
 "الله أكبر": "Allahu Akbar",
 "نشير إلى الحجر الأسود بيميننا من بعيد ونكبّر. على أيّ جانب تكون الكعبة ونحن نطوف؟": "Point to the Black Stone with your right hand from a distance and say “Allahu Akbar”. Which side should the Kaaba be on?",
 "الطواف · الشوط ١": "Tawaf · Round 1",
 "نتبع الأسهم، والكعبة على يسارنا. نعود إلى محاذاة الحجر الأسود لإكمال كلّ شوط.": "Follow the arrows. Keep the Kaaba on your left. Each round ends in line with the Black Stone.",
 "لندُر بحيث تبقى الكعبة على يسارنا، مع اتجاه الطائفين.": "Turn the other way. Walk with the other pilgrims, keeping the Kaaba on your left.",
 "انتبه للاتجاه. الكعبة على يسارنا، نتحرّك للأمام مع الطائفين.": "Check your direction. Walk forward with the pilgrims, keeping the Kaaba on your left.",
 "الطواف · الشوط ٢": "Tawaf · Round 2",
 "مررنا بالحجر الأسود، نكبّر ونواصل السير مع الطائفين.": "As we pass the Black Stone, we say “Allahu Akbar” and keep walking.",
 "الطواف · الشوط ٣": "Tawaf · Round 3",
 "يمكننا الدعاء بما نحب. لا نحتاج إلى دعاء خاصّ لكلّ شوط.": "Ask Allah for anything good. You don’t need a special prayer for each round.",
 "الطواف · الشوط ٤": "Tawaf · Round 4",
 "نبقى خارج الحِجر، وهو الجدار القصير المقوّس بجوار الكعبة.": "See that low, curved wall? It marks the Hijr. Walk around the outside.",
 "الطواف · الشوط ٥": "Tawaf · Round 5",
 "نترك مسافة للآخرين ونطوف بهدوء مع أهلنا.": "Give others space and walk calmly with your family.",
 "الطواف · الشوط ٦": "Tawaf · Round 6",
 "لنذكر الله وندعو لأهلنا وللمسلمين.": "Let’s remember Allah and pray for our families and all Muslims.",
 "الطواف · الشوط ٧": "Tawaf · Round 7",
 "هذا آخر شوط. ننهيه عند محاذاة الحجر الأسود.": "Last round! Finish in line with the Black Stone.",
 "أتممنا سبعة أشواط": "Seven rounds complete!",
 "نغطّي الكتفين ونصلّي ركعتين خلف مقام إبراهيم إن تيسّر. ماذا لو كان المكان مزدحمًا؟": "Cover both shoulders. Pray two rak‘ahs behind the Station of Abraham if you can. What if it’s crowded?",
 "بعد الركعتين نستطيع شرب ماء زمزم والدعاء. والآن نتبع اللوحات إلى المسعى.": "After prayer, we can drink Zamzam water and make dua. Follow the signs to the walkway.",
 "نترك الطريق مفتوحًا. يمكننا صلاة الركعتين في مكان آخر من المسجد.": "Keep the path clear for other pilgrims. We can pray elsewhere in the mosque.",
 "بين الصفا والمروة": "Safa and Marwah",
 "نقرأ عند الاقتراب من الصفا «إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ». من أين نبدأ السعي؟": "Near Safa we recite “Inna as-Safa wal-Marwata min sha‘a’irillah.” Where do we start Sa’i?",
 "نبدأ بالصفا، ونصل إلى المروة في نهاية الشوط الأوّل.": "We start at Safa and reach Marwah at the end of the first crossing.",
 "إلى المروة · الشوط ١": "To Marwah · Crossing 1",
 "نستقبل القبلة عند الصفا ونذكر الله وندعو، ثم نمشي إلى المروة. هذا شوط واحد.": "At Safa we face the direction of prayer, remember Allah and make dua. The walk to Marwah counts as one crossing.",
 "إلى الصفا · الشوط ٢": "To Safa · Crossing 2",
 "عند المروة نذكر الله وندعو ثم نعود. العودة شوط آخر.": "At Marwah we remember Allah and make dua. The walk back to Safa counts as our second crossing.",
 "إلى المروة · الشوط ٣": "To Marwah · Crossing 3",
 "نستطيع ذكر الله والدعاء بما نحبّ ونحن نسعى.": "Remember Allah and ask Him for anything good as you walk.",
 "إلى الصفا · الشوط ٤": "To Safa · Crossing 4",
 "رائع! الآن نعود إلى الصفا مع أهلنا.": "Great! Let’s head back to Safa with our family.",
 "إلى المروة · الشوط ٥": "To Marwah · Crossing 5",
 "نترك ممرًّا للآخرين ونمشي برفق.": "Walk gently and leave room for others.",
 "إلى الصفا · الشوط ٦": "To Safa · Crossing 6",
 "هذا آخر رجوع إلى الصفا. بعده يبقى شوط واحد.": "This is our last walk back to Safa. Just one more to go!",
 "إلى المروة · الشوط ٧": "To Marwah · Crossing 7",
 "آخر شوط، ينتهي عند المروة.": "Our seventh and final crossing ends at Marwah.",
 "انتهى السعي عند المروة": "We’ve reached Marwah!",
 "بقي التحلّل بمساعدة الكبار. ما الذي يفعله المُعتمر؟": "With a grown-up’s help, how does a male pilgrim leave Ihram?",
 "نحلق شعر الرأس أو نقصّر من جميعه بمساعدة الكبار.": "He shaves his head or trims the hair all over his head with a grown-up’s help.",
 "أحسنتَ! أتممتَ رحلة التعلّم": "Well done! You finished the learning journey.",
 "أحسنتِ! أتممتِ رحلة التعلّم": "Well done! You finished the learning journey.",
 "بعد الحلق أو التقصير نتحلّل. تعلّمنا الإحرام والطواف والسعي والتحلّل. تقبّل الله منّا ومنكم.": "Shaving or trimming the hair completes Umrah. You’ve learned about Ihram, Tawaf, Sa’i and leaving Ihram. May Allah accept our worship.",
 "المُحرِمة لا تلبس النقاب ولا القفّازين. تختار لباسًا ساترًا.": "A female pilgrim wears modest clothes. She doesn’t wear a niqab or gloves in Ihram.",
 "بقي التحلّل بمساعدة الكبار. ما الذي تفعله المُعتمرة؟": "With a grown-up’s help, how does a female pilgrim leave Ihram?",
 "تقصّر المرأة من أطراف شعرها قدر أُنملة. تعلّمنا الإحرام والطواف والسعي والتحلّل. تقبّل الله منّا ومنكم.": "She trims about a fingertip’s length from the ends of her hair. You’ve learned the steps of Umrah. May Allah accept our worship.",
 "المرأة تقصّر من أطراف شعرها قدر أُنملة تقريبًا، ولا تحلقه.": "She trims about a fingertip’s length from the ends of her hair. She doesn’t shave her head.",
 "لنبقَ في الممرّ مع أهلنا. حرّك العصا إلى الأمام.": "Stay on the path with your family. Push the joystick forward."
}
// Words keep progress readable in both directions, including double-digit totals.
function progressText(current,total){
 return english?current+' of '+total:digits(current)+' من '+digits(total)
}
function tr(source){
 if(!english)return source
 const s=source.trim()
 if(!s)return source
 const digitsEn=x=>x.replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632))
 let value=enText[s]
 if(!value){
  if(s.includes('　'))value=s.split('　').map(tr).join('　')
  else if(s.startsWith('صحيح! هذه أسطوانة '))value='Correct! This is the '+tr(s.slice('صحيح! هذه أسطوانة '.length,-1))+' pillar.'
  else if(s.startsWith('أسطوانة '))value='Pillar · '+tr(s.slice('أسطوانة '.length))
  else if(s.startsWith('إلى '))value='To '+tr(s.slice(4))
  else if(/^[٠-٩]+ من [٠-٩]+$/.test(s))value=digitsEn(s).replace(' من ',' of ')
  else if(s.endsWith(' من ٧ مكتملة'))value=digitsEn(s[0])+' of 7 complete'
  else if(s.startsWith('· '))value='· '+tr(s.slice(2))
  else if(s.endsWith(' ·'))value=tr(s.slice(0,-2))+' ·'
  else if(s.includes(' · '))value=s.split(' · ').map(tr).join(' · ')
  else value=digitsEn(s)
 }
 return source.replace(s,()=>value)
}
// Translate rendered labels without changing the game state or the source of a cue.
const ageBands=['4-6','7-9','10+']
function ageBand(){
 try{const v=localStorage.getItem('fitra.ageBand');if(ageBands.includes(v))return v}catch{}
 return '7-9'
}
const ageCopy={
 title:['مستوى العمر','Age level'],options:[['٤–٦','4–6'],['٧–٩','7–9'],['١٠+','10+']],
 descriptions:[['٣ أسئلة قصيرة مع نور','3 short questions with Noor'],['٥ أسئلة مع نور','5 questions with Noor'],['٥ أسئلة ومقارنتان','5 questions and 2 comparisons']],
 chooseTrue:['أيّ الجملتين صحيحة؟','Which statement is true?'],
 chooseFalse:['أيّ الجملتين غير صحيحة؟','Which statement is false?'],
 short:['صحّ أم غلط؟','True or false?']
}
const playHelp={
 arrows:['أسهم على الشاشة','On-screen arrows'],
 arrowHint:['المس ↑ للمشي، ولمسة أخرى للتوقّف','Tap ↑ to walk. Tap again to stop.'],
 stepLeft:['خطوة لليسار','Step left'],stepRight:['خطوة لليمين','Step right'],
 stepBack:['خطوة للخلف','Step back'],stepUp:['خطوة للأمام','Step forward'],
 startSteps:['امشِ','Walk'],stopSteps:['توقّف','Stop'],
 reviewRound:['نهاية الطواف','End of Tawaf'],
 returnQuestion:['العودة إلى السؤال','Back to the question'],
 helloTip:['لنبدأ! المس زرّ العب','Ready! Tap Play to begin.'],
 installHelp:['ثبّت اللعبة على جهازك','Install the game on your device'],
 manual:['من قائمة المتصفّح ⋮ اختَر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية» إذا كان الخيار متاحًا.','Open the browser menu ⋮ and choose Install app or Add to Home screen if available.'],
 swipe:['↔ اسحب لتلفّ الكاميرا','↔ Drag to look around'],
 controls:['خيارات اللعب','Play options'],
 hold:['اضغط مطوّلًا للمشي','Press and hold to walk'],
 holdGirl:['اضغطي مطوّلًا للمشي','Press and hold to walk'],
 brisk:['أشواط سريعة للتعلّم','Quick practice rounds'],
 joystick:['حركة حرّة ٣٦٠°','Free movement 360°'],
 companion:['امشِ معي','Walk with me'],
 repeat:['ردّد معي ثم المس الكلمات','Repeat after me, then tap the words'],
 next:['التالي','Next'], gear:['إعدادات اللعب','Game settings'],
 left:['على يساري','On my left'],right:['على يميني','On my right'],
 stone:['الحجر الأسود','Black Stone'],
 come:['استعدّ للطواف','Get ready for Tawaf'],
 pieces:[['لبّيك اللهمّ لبّيك','Labbayka Allahumma labbayk'],['لبّيك لا شريك لك لبّيك','Labbayka la sharika laka labbayk'],['إنّ الحمد والنعمة لك والملك','Innal hamda wan-ni‘mata laka wal-mulk'],['لا شريك لك','La sharika lak']]
}
for(const pair of Object.values(playHelp))if(typeof pair[0]==='string')enText[pair[0]]=pair[1]
for(const [ar,en] of playHelp.pieces)enText[ar]=en
const sourceLabels=new WeakMap()
const labelAttrs=['aria-label','title','label','alt']
function localizeLabel(node,attr){
 if((node.nodeType===3?node.parentElement:node)?.closest('#guide[data-intro],#lang,#home .brand h1'))return
 const val=attr?node.getAttribute(attr):node.nodeValue
 if(!val)return
 const labels=sourceLabels.get(node)||{}
 const prev=labels[attr]
 const original=prev?.display===val?prev.original:val
 if(!/[\u0600-\u06ff]/.test(original))return
 const display=tr(original)
 labels[attr]={original,display}
 sourceLabels.set(node,labels)
 if(display!==val){
  if(attr)node.setAttribute(attr,display)
  else node.nodeValue=display
 }
}
function localize(root){
 if(root.nodeType===3){localizeLabel(root,'');return}
 if(root.nodeType!==1)return
 for(const attr of labelAttrs)if(root.hasAttribute(attr))localizeLabel(root,attr)
 for(const child of root.childNodes)localize(child)
}
const mainPanel=document.querySelector('main')
const labelObserver=new MutationObserver(records=>{
 if(!english)return
 for(const change of records){
  if(change.type==='childList'){for(const node of change.addedNodes)localize(node)}
  else localizeLabel(change.target,change.attributeName||'')
 }
})
labelObserver.observe(mainPanel,{characterData:true,childList:true,subtree:true,attributes:true,attributeFilter:labelAttrs})
function applyLanguage(){
 const lang=english?'en':'ar'
 document.documentElement.lang=lang
 document.documentElement.dir=english?'ltr':'rtl'
 document.getElementById('guideCopy').dir=document.documentElement.dir
 document.getElementById('guideCopy').lang=lang
 document.title=tr('مغامرات هُدهُد | من أكاديمية فِطْرَة')
 const manifest=document.querySelector('link[rel="manifest"]')
 if(manifest)manifest.href=english?'manifest.en.json':'manifest.json'
 const appTitle=tr('مغامرات هُدهُد')
 document.querySelector('meta[name="apple-mobile-web-app-title"]').content=appTitle
 const title=document.querySelector('#home .brand h1')
 const [first,last]=appTitle.split(' ')
 title.firstChild.nodeValue=first+' '
 title.querySelector('strong').textContent=last
 const button=document.getElementById('lang')
 button.lang=english?'ar':'en'
 button.textContent=languageSwitch[lang].label
 button.title=languageSwitch[lang].title
 button.setAttribute('aria-label',button.title)
 localize(mainPanel)
 try{localStorage.setItem('umrah.language',lang)}catch{}
}

// World UI and recorded lines. Each pair is [Arabic, English].
const prophetAssist=['ساعدني','Help me']
const journeyText={
 nextStage:['التالي','Next'],
 newsUpdated:['تم تحديث اللعبة!','Game updated!'],newsRetry:['إعادة المحاولة','Retry update'],
 newsTitle:['إيه الجديد؟','What’s new?'],
 newsVersion:['الإصدار','Version'],
 newsMap:['وبعد ما تخلّص مرحلة، افتح جوازي وطيّر هُدهُد!','At the end of Umrah, save your achievement card.'],
 newsVoice:['زرّ المهمّة بقى في النصّ، وتقدر تحفظ بطاقة إنجازك.','When you reach the circle, tap the task in the middle.'],
 newsUpdates:['اسمع هُدهُد في الوضوء والصلاة والمسجد النَّبَوي.','Listen to Hudhud in Madinah and prayer practice.'],
 newsPlay:['يلا نلعب','Let’s play'],
 newsReady:['التحديث جاهز! اضغط هنا','Tap to update!'],
 newsLater:['تقدر تكمّل اللعب وتحدّث بعدين','Keep playing or update now'],
 newsLoading:['بنجهّز التحديث…','Getting the update ready…'],
 newsInterrupted:['هنحاول تاني. تقدر تكمّل اللعب.','We’ll try again. You can keep playing.'],
 newsListen:['اسمع هُدهُد','Listen to Hudhud'],
 verseListen:['اسمع الكلمات وردّدها معي، ثم رتّبها بنفسك.','Listen and repeat the words with me, then put them in order.'],
 versePlay:['ابدأ الترتيب','Start ordering'],
 verseReplay:['اسمع الكلمات مرة أخرى','Hear the words again'],
 updating:['نُجهّز لك أحدث نسخة من اللعبة…','Getting the latest version of the game…'],
 updateRetry:['تعذّر التحديث. اضغط للمحاولة من جديد.','Update failed. Tap to try again.'],
 grandpaReplay:['اضغط على جدّو لسماع الحكاية','Tap Grandpa to hear the story'],
 storyInvite:['هَلْ أَنْتَ مُسْتَعِدٌّ لِتَحَدِّي نُورٍ؟ اِضْغَطْ لِنَلْعَبَ مَعًا!','Ready for Noor’s challenge? Tap to play with me!'],
 storyTrue:['لِنُحَاوِلْ مَرَّةً أُخْرَى. الْجُمْلَةُ صَحِيحَةٌ. اِضْغَطْ عَلَى «صَحّ».','Let’s try again. The sentence is true. Tap True.'],
 storyFalse:['لِنُحَاوِلْ مَرَّةً أُخْرَى. الْجُمْلَةُ غَيْرُ صَحِيحَةٍ. اِضْغَطْ عَلَى «غَلَط».','Let’s try again. The sentence is false. Tap False.'],
 storyPlay:['العب تحدّي نور','Play Noor’s challenge'],
 storyMap:['تخطّي إلى الخريطة','Skip to the map'],
 storyTitles:[['في الوادي','In the valley'],['فوق الصفا','On Safa'],['بين جبلين','Between two hills'],['ماء زمزم','Zamzam water'],['سؤال حكيم','Hakim’s question']],
 story:[
 ['كَانَتْ هَاجَرُ مَعَ ابْنِهَا الرَّضِيعِ إِسْمَاعِيلَ عَلَيْهِ السَّلَامُ فِي وَادِي مَكَّةَ. وَنَفِدَ الْمَاءُ الَّذِي كَانَ مَعَهُمَا.','Hajar was in the valley of Makkah with her baby Ismail, peace be upon him. The water they had brought ran out.'],
 ['صَعِدَتْ هَاجَرُ إِلَى الصَّفَا. نَظَرَتْ حَوْلَهَا. هَلْ تَرَى أَحَدًا يُسَاعِدُهَا؟ ثُمَّ نَزَلَتْ إِلَى الْوَادِي.','Hajar climbed Safa and looked around. Could she see anyone who could help? Then she went down into the valley.'],
 ['أَسْرَعَتْ فِي بَطْنِ الْوَادِي، ثُمَّ صَعِدَتِ الْمَرْوَةَ. وَظَلَّتْ تَسْعَى بَيْنَ الصَّفَا وَالْمَرْوَةِ حَتَّى أَتَمَّتْ سَبْعَ مَرَّاتٍ.','She hurried across the valley floor and climbed Marwah. She went between Safa and Marwah seven times in all.'],
 ['وَبِإِذْنِ اللَّهِ نَبَعَ مَاءُ زَمْزَمَ! شَرِبَتْ هَاجَرُ وَأَرْضَعَتْ طِفْلَهَا. نَتَعَلَّمُ مِنْهَا أَنْ نَسْعَى وَنَتَوَكَّلَ عَلَى اللَّهِ.','By Allah’s permission, Zamzam water sprang up! Hajar drank and nursed her baby. She teaches us to keep trying and to trust Allah.'],
 ['لِمَاذَا نَسْعَى سَبْعَةَ أَشْوَاطٍ بَيْنَ الصَّفَا وَالْمَرْوَةِ؟','Why do we make seven crossings between Safa and Marwah?']
 ],
 storyRight:['نتّبع هدي النبي ﷺ ونتذكّر سعي هاجر','We follow the Prophet’s example and remember Hajar’s search'],
 storyWrong:['لنتسابق ونصل أوّلًا','To race and finish first'],
 storyHint:['لَيْسَ السَّعْيُ سِبَاقًا. نَتَّبِعُ هَدْيَ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَنَتَذَكَّرُ سَعْيَ هَاجَرَ سَبْعَ مَرَّاتٍ.','Sa’i is not a race. We follow the example of the Prophet, peace be upon him, and remember Hajar’s seven crossings.'],
 storyNext:['نكمل القصة','Continue the story'],storyAsk:['سؤال حكيم','Hakim’s question'],
 challenge:['تحدّي نور','Noor’s challenge'],skip:['تخطّي','Skip'],yes:['صح','True'],no:['غلط','False'],listen:['اسمع مرة أخرى','Listen again'],
 readCard:['اسمع الكارت','Hear this card'],album:['ألبوم الكروت','Card album'],check:['لنراجع معًا','Let’s review'],ok:['رائع!','Great!'],end:['تمّ','Done'],card:['كارت جديد','New card'],
 bestStars:['أفضل نجومك','Your best stars'],
 starLabels:[['إكمال المرحلة','Finish the stage'],['من أول محاولة بلا مساعدة','First try, no help'],['كل إجابات نور صحيحة','All Noor answers correct']],
 reward:['أَتْمَمْنَا الْمَرْحَلَةَ! لِنَفْتَحْ كَارْتَ الْمَعْلُومَةِ مَعًا.','Stage complete! Let’s open our discovery card together.'],
 victory:['أَتْمَمْنَا الرِّحْلَةَ كُلَّهَا! هَذِهِ نُجُومُ التَّعَلُّمِ. أَحْسَنَّا جَمِيعًا!','We finished the whole journey! Here are our learning stars. Well done, everyone!'],
 noorIntro:['هَيَّا نَلْعَبْ! نَسْحَبُ لِلْيَمِينِ إِذَا كَانَتِ الْجُمْلَةُ صَحِيحَةً، وَلِلْيَسَارِ إِذَا كَانَتْ خَاطِئَةً.','Let’s play! Swipe right for true and left for false.'],
 facts:[
 ['نَنْوِي الْعُمْرَةَ عِنْدَ الْمِيقَاتِ، وَنُرَدِّدُ التَّلْبِيَةَ فِي الطَّرِيقِ إِلَى مَكَّةَ.','We intend to perform Umrah at the Miqat and recite the Talbiyah on our way to Makkah.'],
 ['نَدْخُلُ الْمَسْجِدَ بِالْقَدَمِ الْيُمْنَى، وَنَقُولُ شَيْئًا مِنْ دُعَاءِ الدُّخُولِ، مِثْلَ قَوْلِنَا، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.','We enter with our right foot and ask Allah to open the doors of His mercy for us.'],
 ['الْحَجَرُ الْأَسْوَدُ فِي رُكْنٍ مِنَ الْكَعْبَةِ. نَبْدَأُ كُلَّ شَوْطٍ مِنْ مُحَاذَاتِهِ دُونَ مُزَاحَمَةٍ.','The Black Stone is in a corner of the Kaaba. We begin each round in line with it, without pushing.'],
 ['نَطُوفُ سَبْعَةَ أَشْوَاطٍ، وَالْكَعْبَةُ عَلَى يَسَارِنَا. نَمُرُّ مِنْ خَارِجِ الْحِجْرِ ذِي الْجِدَارِ الْمُقَوَّسِ.','We walk seven rounds with the Kaaba on our left. We stay outside the curved wall of the Hijr.'],
 ['نُصَلِّي رَكْعَتَيْنِ خَلْفَ مَقَامِ إِبْرَاهِيمَ إِنْ تَيَسَّرَ، وَنَتْرُكُ الطَّرِيقَ لِلطَّائِفِينَ.','We pray two units behind the Station of Ibrahim if there is room, keeping the path clear.'],
 ['سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ سَبْعَ مَرَّاتٍ. وَرَزَقَهَا اللَّهُ وَابْنَهَا مَاءَ زَمْزَمَ.','Hajar went between Safa and Marwah seven times. Allah gave her and her son the water of Zamzam.'],
 ['فِي الْمَسْعَى نَبْدَأُ بِالصَّفَا. الذَّهَابُ إِلَى الْمَرْوَةِ شَوْطٌ، وَالْعَوْدَةُ شَوْطٌ آخَرُ.','We start at Safa. Walking to Marwah is one crossing. Coming back is another.'],
 ['بَعْدَ السَّعْيِ يَحْلِقُ الرَّجُلُ شَعْرَهُ أَوْ يُقَصِّرُهُ، وَتُقَصِّرُ الْمَرْأَةُ مِنْ أَطْرَافِ شَعْرِهَا.','After Sa’i, men shave or trim their hair. Women trim the ends of their hair.'],
 ['تَعَلَّمْنَا الْإِحْرَامَ وَالطَّوَافَ وَالسَّعْيَ وَالتَّحَلُّلَ. وَفِي كُلِّ خُطْوَةٍ نَرْفُقُ بِالنَّاسِ.','We learned about Ihram, Tawaf, Sa’i and leaving Ihram. We are kind to others at every step.']
 ],
 quiz:[
 ['نُحْرِمُ عِنْدَ الْمِيقَاتِ.','We enter Ihram at the Miqat.'],
 ['نُؤَخِّرُ الْإِحْرَامَ حَتَّى نَصِلَ إِلَى الْكَعْبَةِ.','We wait until we reach the Kaaba to enter Ihram.'],
 ['نُرَدِّدُ التَّلْبِيَةَ فِي الطَّرِيقِ إِلَى مَكَّةَ.','We recite the Talbiyah on our way to Makkah.'],
 ['نَدْفَعُ النَّاسَ إِذَا كَانَ الْمَكَانُ مُزْدَحِمًا.','We push people when it is crowded.'],
 ['نَبْقَى مَعَ أَهْلِنَا.','We stay with our family.'],
 ['نَدْخُلُ الْمَسْجِدَ بِالْقَدَمِ الْيُمْنَى.','We enter the mosque with our right foot.'],
 ['نَتَسَابَقُ عِنْدَ بَابِ الْمَسْجِدِ.','We race at the mosque door.'],
 ['نَبْدَأُ الطَّوَافَ مِنْ مُحَاذَاةِ الْحَجَرِ الْأَسْوَدِ.','We start Tawaf in line with the Black Stone.'],
 ['نَجْعَلُ الْكَعْبَةَ عَنْ يَمِينِنَا فِي الطَّوَافِ.','We keep the Kaaba on our right during Tawaf.'],
 ['نَطُوفُ سَبْعَةَ أَشْوَاطٍ.','Tawaf has seven rounds.'],
 ['نَطُوفُ مِنْ دَاخِلِ الْحِجْرِ.','We walk inside the Hijr during Tawaf.'],
 ['نُصَلِّي رَكْعَتَيْنِ بَعْدَ الطَّوَافِ.','We pray two units after Tawaf.'],
 ['نَقِفُ لِلصَّلَاةِ فِي طَرِيقِ الطَّائِفِينَ.','We stand in the path of people making Tawaf to pray.'],
 ['سَعَتْ هَاجَرُ بَيْنَ الصَّفَا وَالْمَرْوَةِ.','Hajar went between Safa and Marwah.'],
 ['سَعَتْ هَاجَرُ ثَلَاثَ مَرَّاتٍ فَقَطْ.','Hajar only went back and forth three times.'],
 ['نَبْدَأُ السَّعْيَ مِنَ الْمَرْوَةِ.','We begin Sa’i at Marwah.'],
 ['الرُّجُوعُ إِلَى الصَّفَا شَوْطٌ آخَرُ.','Returning to Safa counts as another crossing.'],
 ['تَحْلِقُ الْمَرْأَةُ شَعْرَهَا بَعْدَ السَّعْيِ.','Women shave their heads after Sa’i.'],
 ['يَجُوزُ لِلرَّجُلِ أَنْ يُقَصِّرَ شَعْرَهُ بَعْدَ السَّعْيِ.','Men may trim their hair after Sa’i.'],
 ['نَتَمَهَّلُ وَنَتْرُكُ مَسَافَةً لِلْآخَرِينَ.','We slow down and give others space.'],
 ['تَبْقَى الْكَعْبَةُ عَلَى يَسَارِنَا.','We keep the Kaaba on our left.']
 ],
 roundsTitle:['أَشْوَاطُ الطَّوَافِ','Tawaf rounds'],roundsQ:['كَمْ شَوْطًا طُفْنَا حَوْلَ الْكَعْبَةِ؟','How many rounds did we walk around the Kaaba?'],roundsHint:['لِنَعُدَّ الْحَبَّاتِ. أَتْمَمْنَا سَبْعَةَ أَشْوَاطٍ.','Let’s count the beads. We completed seven rounds.'],
 five:['خمسة أشواط','Five rounds'],seven:['سبعة أشواط','Seven rounds'],next:['المرحلة التالية','Next stage'],finish:['ملخّص الرحلة','Journey results'],toStory:['نسمع قصة هاجر','Hear Hajar’s story'],
 map:['خريطة الرحلة','Journey map'],short:['الخريطة','Map'],world:['رحلتي للعمرة','My Umrah journey'],
 levels:[['الإحرام','Ihram'],['دخول الحرم','Entering the Mosque'],['بداية الطواف','Starting Tawaf'],['الطواف','Tawaf'],['الركعتان وزمزم','Prayer and Zamzam'],['قصة السيدة هاجر','Hajar’s story'],['السعي','Sa’i'],['التحلّل','Leaving Ihram'],['العمرة كاملة','Full Umrah']],
 nextWorld:['الطهارة والصلاة','Purity and prayer'],soon:['قريبًا','Coming soon'],
 days:['أيام التعلّم المتتالية','Learning streak in days'],stars:['نجوم التعلّم','Learning stars'],
 passport:['جوازي','Passport'],locked:['مقفلة','Locked'],ready:['متاحة','Available'],again:['إعادة','Replay'],
 home:['الرئيسية','Home'],back:['رجوع','Back'],resume:['تابع','Resume'],help:['دليل الأهل','Parents'],
 fly:['هَيَّا نُكْمِلُ رِحْلَتَنَا!','Let’s keep going!'],
 mapCue:['هَذِهِ خَرِيطَةُ رِحْلَتِنَا. لِنَخْتَرِ الدَّائِرَةَ الْمُضِيئَةَ!','Here’s our journey map. Let’s choose the glowing circle!'],
 rules:['نجمة لإكمال المرحلة، ونجمة لإنجازها من أول محاولة دون طلب مساعدة أو تصحيح، ونجمة إذا أجبت عن كل أسئلة نور بشكل صحيح من أول محاولة. يمكنك إعادة التحدّي من الألبوم. وتبقى نجومك محفوظة حتى لو أعدت المرحلة.','Earn one star for finishing, one for completing the stage without help or corrections, and one for getting every answer in Noor’s challenge right on the first try. Retry from the album. You keep your best stars.']
}
function jt(key,index){
 const pair=index===undefined?journeyText[key]:journeyText[key][index]
 return pair[english?1:0]
}
for(const value of Object.values(journeyText)){
 if(typeof value[0]==='string')enText[value[0]]=value[1]
 else for(const [ar,en] of value)enText[ar]=en
}


// Grandpa's home. Each spoken pair is also used verbatim by the offline voice build.
// Wudu practice references: Qur'an 5:6, Bukhari 157, 159, 185 and Nasai 102.
// One complete wash per side in this exercise. The controls are not acts of worship.
const prayerCopy={
 girlAudio:{"0":"voice/arwudu-girl-0.mp3","2":"voice/arwudu-girl-2.mp3","3":"voice/arwudu-girl-3.mp3","4":"voice/arwudu-girl-4.mp3","14":"voice/arwudu-girl-14.mp3","15":"voice/arwudu-girl-15.mp3","16":"voice/arwudu-girl-16.mp3","17":"voice/arwudu-girl-17.mp3"},
 girlReady:['جاهزة','Ready'],girlSlide:['اتبعي القطرة بإصبعك','Follow the drop with your finger'],girlTap:['المسي الصنبور','Tap the handle'],girlWalk:['امشي نحو الحوض','Walk to the basin'],girlListen:['اسمعي هُدهُد','Listen to Hudhud'],girlWin:['أتممتِ تدريب الوضوء!','Wudu practice complete!'],
 girlLines:{
  0:['أهلًا بيكي! حَرِّكِي العصاية وامشي على السجّادة لحدّ الحوض.','Welcome to Grandpa Reda’s home! Use the stick to walk along the rug to the basin.'],
  2:['في البداية بنقول بسم الله. قولي معايا، بسم الله.','We begin by saying Bismillah. Say it with me. Bismillah.'],
  3:['المسي الحنفيّة عشان نفتح الميّه شوية.','Tap the handle to turn on a little water.'],
  4:['نغسل الكفّين وبين الأصابع تلات مرّات. حَرِّكِي نقطة الميّه من كفّ للتاني.','Wash both hands three times, including between the fingers. Slide the drop from hand to hand.'],
  14:['خلصنا! المسي الحنفيّة عشان نقفلها ونحافظ على الميّه.','All done! Tap the handle to turn off the water and save it.'],
  15:['برافو عليكي! كده خلّصتي تدريب الوضوء. دلوقتي تقدري تتوضّي مع أهلك.','Well done! You finished wudu practice. Now try it with your family at a real basin.'],
  16:['وصلنا للحوض! اضغطي عشان نبدأ تدريب الوضوء.','We’re here! Tap to start practising wudu.'],
  17:['حاولي تاني. ابدئي من نقطة الميّه اللي بتنور وامشي مع الخطّ.','Try again. Start at the glowing drop and follow the line.']
 },
 // REVIEW Bukhari 157, 159, 191. Muslim 226a. Abu Dawud 115. Nasai 102.
 washNote:['في الوضوء، المرة الواحدة التي تعمّ العضو بالماء تُجزئ، والثلاث سُنّة في الغسل. نتدرّب على مسح الرأس والأذنين مرة واحدة.','One complete wash of each part is sufficient. Washing three times is Sunnah. We practise wiping the head and ears once.'],
 washRef:['البخاري ١٥٧، ١٥٩، ١٩١ · مسلم ٢٢٦ · أبو داود ١١٥ · النسائي ١٠٢','Bukhari 157, 159, 191 · Muslim 226a · Abu Dawud 115 · Nasai 102'],
 washCount:['الغسلة','Wash'],wipeCount:['المسحة','Wipe'],
 open:['الوضوء','Wudu'],
 house:['بيت جدّو رضا','Grandpa Reda’s home'],
 choose:['مين هيتوضّى النهارده؟','Who’s practising wudu today?'],
 resume:['كمّل التدريب','Continue practice'],again:['من البداية','Start over'],
 go:['يلا نتوضّى','Let’s make wudu'],ready:['جاهز','Ready'],name:['بِسْمِ اللهِ','Bismillah'],
 tap:['المس الصنبور','Tap the handle'],slide:['اتبع القطرة بإصبعك','Follow the drop with your finger'],
 walk:['امشِ نحو الحوض','Walk to the basin'],listen:['اسمع هُدهُد','Listen to Hudhud'],
 win:['أتممت تدريب الوضوء!','Wudu practice complete!'],repeat:['نتدرّب تاني','Practise again'],
 home:['الرئيسية','Home'],count:['خطوة','Step'],more:['اقترب من الحوض أولًا','Move closer to the basin first'],
 titles:[
 ['بيت جدّو رضا','Grandpa Reda’s home'],['النيّة','Intention'],['التسمية','Bismillah'],['الصنبور','The tap'],
 ['الكفّان','Hands'],['المضمضة','Mouth'],['الاستنشاق والاستنثار','Nose'],['الوجه','Face'],
 ['اليد اليمنى','Right arm'],['اليد اليسرى','Left arm'],['مسح الرأس','Wipe the head'],['مسح الأذنين','Wipe the ears'],
 ['القَدَم اليمنى','Right foot'],['القَدَم اليسرى','Left foot'],['نحافظ على الماء','Save water'],['أحسنت!','Well done!']
 ],
 lines:[
 ['أهلًا بيك! حرّك العصاية وامشي على السجّادة لحدّ الحوض.','Welcome to Grandpa Reda’s home! Use the stick to walk along the rug to the basin.'],
 ['النيّة مكانها القلب. بننوي الوضوء لله. مش لازم ننطق بالنيّة.','We intend in our hearts to make wudu for Allah. We don’t say the intention out loud.'],
 ['في البداية بنقول بسم الله. قول معايا، بسم الله.','We begin by saying Bismillah. Say it with me. Bismillah.'],
 ['المس الحنفيّة عشان نفتح الميّه شوية.','Tap the handle to turn on a little water.'],
 // REVIEW Bukhari 159, 191, Muslim 226a, Abu Dawud 115, Nasai 102.
 ["نغسل الكفّين وبين الأصابع تلات مرّات. حرّك نقطة الميّه من كفّ للتاني.","Wash both hands three times, including between the fingers. Slide the drop from hand to hand."],
 ["ناخد شوية ميّه بإيدنا اليمين. نتمضمض ونطلّع الميّه من الفم. نكرّر ده تلات مرّات.","Use your right hand to bring water to your mouth. Swish it around and spit it out. Do this three times."],
 ["نسحب شوية ميّه بالأنف برفق، ونطلّعها بمساعدة إيدنا الشمال. نكرّر ده تلات مرّات.","Gently draw a little water into your nose, then blow it out using your left hand. Do this three times."],
 ["نغسل الوجه كلّه تلات مرّات. من مَنْبَت الشَّعر إلى الذَّقَن، ومن الأُذُن للأُذُن.","Wash your whole face three times, from your hairline to your chin and from ear to ear."],
 ["نغسل إيدنا اليمين من طَرَف الصوابع لحدّ المِرْفَق، ونغسل المِرْفَق كمان. نكرّر ده تلات مرّات.","Wash your right arm three times, from your fingertips up to and including the elbow."],
 ["بنفس الطريقة نغسل إيدنا الشمال مع المِرْفَق، تلات مرّات.","Now wash your left arm three times, from your fingertips up to and including the elbow."],
 ["بعد ما نبلّل إيدينا بالميّه، نمسح الرَّأْس مرّة واحدة. من الأمام للخلف، ونرجع للأمام.","With wet hands, wipe your head once. Go from front to back and return to the front."],
 ["نمسح وداننا مرّة واحدة. بالسَّبَّابَتَيْن من جوّه، وبالإبهامَيْن من ورا.","Wipe your ears once. Use your index fingers inside and your thumbs behind your ears."],
 ["نغسل رِجلنا اليمين تلات مرّات. نغسل الكعبين، وبين الصوابع، وما ننساش العَقِب.","Wash your right foot three times. Include both ankle bones, between the toes and around the heel."],
 ["نغسل رِجلنا الشمال تلات مرّات. نغسل الكعبين، وبين الصوابع، وما ننساش العَقِب.","Now wash your left foot three times. Include both ankle bones, between the toes and around the heel."],
 ['خلصنا! المس الحنفيّة عشان نقفلها ونحافظ على الميّه.','All done! Tap the handle to turn off the water and save it.'],
 ['أحسنت! خلّصت تدريب الوضوء. جرّب مع أهلك عند الحوض الحقيقي.','Well done! You finished wudu practice. Now try it with your family at a real basin.'],
 ['وصلنا للحوض! اضغط عشان نبدأ تدريب الوضوء.','We’re here! Tap to start practising wudu.'],
 ['جرّب تاني. ابدأ من نقطة الميّه اللي بتنور وامشي مع الخطّ.','Try again. Start at the glowing drop and follow the line.'],
 ['يلّا نختار الشخصيّة ونتعلّم الوضوء سوا.','Choose your character. Let’s visit Grandpa Reda and learn to make wudu.']
 ]
}

// REVIEW — Hajar's search and Zamzam. Sahih al-Bukhari 3364, Ibn Abbas.
// A starting point at Safa is not a crossing. Each arrival counts once.
const hajarCopy={
 ref:['صحيح البخاري ٣٣٦٤','Sahih al-Bukhari 3364'],
 safa:['الصفا','Safa'],marwa:['المروة','Marwah'],spring:['موضع زمزم','Site of Zamzam'],
 right:['السيدة هاجر','Hajar'],wrong:['السيدة مريم','Maryam'],
 source:['موضع النبع في القصة','The spring in the story'],
 lines:[
 ['نبدأ من الصفا. المس المروة، ثمّ الصفا، حتى نُكمل سبعة أشواط.','We start at Safa. Tap Marwah, then Safa, until we finish seven crossings.'],
 ['المس موضع النبع لنرى ماذا حدث.','Tap the spot on the ground to see what happened.'],
 ['السعي بيفكّرنا بمين؟','Who does Sa’i remind us of?'],
 ['نتذكّر السيدة هاجر، أمّ إسماعيل عليه السلام. اختَر هاجر.','We remember Hajar, the mother of Ismail, peace be upon him. Choose Hajar.'],
 ['اتبع النور إلى المروة.','Follow the light to Marwah.'],
 ['اتبع النور إلى الصفا.','Follow the light to Safa.'],
 ['سبعة أشواط! وصلنا إلى المروة.','Seven crossings! We reached Marwah.']
 ]
}

// Home, world picker and parent dashboard. All labels are local.
const parentGateCopy={
  ar:{title:'لِلْأَهْلِ فَقَطْ',ask:'اِخْتَرْ نَاتِجَ:',wrong:'حَاوِلْ مَرَّةً أُخْرَى',cancel:'رُجُوع'},
  en:{title:'Grown-ups only',ask:'Choose the answer to:',wrong:'Try again',cancel:'Back'}
 }
const hubCopy={
 albumTitle:['بطاقاتي المصوّرة','My illustrated cards'],emptyAlbum:['أكمل أول مرحلة لتحصل على بطاقتك!','Finish a stage to collect your first card!'],
 welcomeBack:['وحشتني يا','Welcome back,'],continueHere:['نكمّل من','Continue from'],
 upNext:['هُدهُد وجد المحطّة التالية','Hudhud found the next stop'],finishedMap:['اكتملت الرحلة! ماذا نستكشف الآن؟','Journey complete! Where to next?'],
 mapExplore:['اكتشف المرحلة','Explore stage'],loading:['نجهّز رحلتك…','Preparing your journey…'],
 teacherMedals:['أوسمة المعلّم الصغير','Little Teacher badges'],
 practice:['مراجعة سريعة','Quick review'],reviewDone:['أحسنت! اكتملت المراجعة','Well done! Review complete'],
 reviewAgain:['سنجرّب هذا السؤال معًا مرة أخرى.','We’ll practise this one again.'],
 nextWord:['ما الكلمة التالية؟','Which word comes next?'],firstWord:['ما الكلمة الأولى؟','Which word comes first?'],
 correctPick:['الإجابة الصحيحة','The correct answer'],goodPick:['أحسنت!','Well done!'],
 touchStar:['المس النجمة!','Tap the star!'],firstWin:['أحسنت! وجدت نجمتك الأولى','You found your first star!'],
 souvenir:['نجمة البداية','Welcome star'],skipStar:['تخطّي','Skip'],
 play:['العب','Play'],welcome:['أهلًا','Hello'],friend:['يا بطل','friend'],options:['الإعدادات','Settings'],
 worlds:['العوالم','Worlds'],discover:['استكشف','Explore'],passport:['جوازي','Passport'],adult:['الأهل','Parents'],
 header:['مغامرات','Adventures'],bird:['هُدهُد','Hudhud’s'],brand:['من أكاديمية فِطْرَة','From FITRA ACADEMY'],
 stars:['نجوم التعلّم','Learning stars'],days:['أيام متتالية','Day streak'],minutes:['دقيقة لعب','Minutes played'],
 again:['رحلة عمرة جديدة','New Umrah journey'],guide:['دليل الأهل','Parent guide'],help:['مراحل للمراجعة','Stages to revisit'],
 albums:['ألبوم الكروت','Discovery cards'],award:['بطاقة إنجاز العمرة','Umrah certificate'],level:['مرحلة','stage'],
 all:['خريطة العوالم','World map'],done:['مكتمل','Completed'],soon:['قريبًا','Coming soon'],
 building:['بنجهّز الجزيرة دي ليك، استنّاها قريب!','We’re getting this island ready for you. Come back soon!'],
 pick:['اختَر جزيرة لتبدأ مغامرتك','Choose an island to start your adventure'],
 fly:['الجولات والطيران','Tours and flying'],pano:['استكشف ٣٦٠°','Explore 360°'],photo:['ألبوم الصور','Photo album'],
 worldsList:[['رحلتي للعمرة','My Umrah journey'],['الطهارة والصلاة','Purity and prayer'],['قصص الأنبياء','Prophets’ stories'],['المدينة المنوّرة','Madinah'],['القدس والأقصى','Jerusalem and Al-Aqsa'],['السيرة في مكة','Seerah in Makkah'],['الهجرة','The Hijrah'],['أخلاقي','My manners']],
 prayer:[['الوضوء','Wudu'],['الأذان','Adhan'],['القبلة','Qibla']],
 greeting:[['أهلًا يا آدم!','Hello, Adam!'],['أهلًا يا مريم!','Hello, Maryam!'],['أهلًا يا زين!','Hello, Zain!'],['أهلًا يا جنى!','Hello, Jana!'],['يلا نبدأ المغامرة!','Let’s start our adventure!']],
 unlock:['أكمل مرحلة لفتح كارتها','Complete a stage to unlock its card'],
 continue:['آخر مغامرة','Last adventure'],first:['أول مغامرة','First adventure'],settingsVoice:['تغيير الصوت','Change sound'],later:['الرجوع إلى العوالم','Back to worlds']
}

// Integrated lesson text from the prayer scenes.
var prayerText={}
// Adhan stage: the muezzin calls, the child replies the way the Prophet ﷺ taught. Owner: Claude.
// Sources: replying to the adhan and «لا حول ولا قوة إلا بالله» at the two «حيّ على» — Sahih Muslim 385 (hadith of Umar).
// Dua after the adhan — Sahih al-Bukhari 614 (hadith of Jabir).
// REVIEW: scholar to confirm wording and diacritics before public release.
prayerText.adhan={
 ar:{
  title:'الْأَذَانُ',
  intro:'اِسْمَعِ الْمُؤَذِّنَ، وَقُلْ مِثْلَ مَا يَقُولُ.',
  says:'الْمُؤَذِّنُ يَقُولُ:',
  you:'وَأَنْتَ تَقُولُ؟',
  same:'نردّد نفس الكلام اللي بيقوله المؤذّن.',
  hawlaHint:'لما نسمع حَيَّ على الصَّلاة، أو حَيَّ على الفَلاح، بنقول لا حَوْلَ ولا قُوَّةَ إلّا بالله.',
  ruleRef:'صحيح مسلم',
  good:['أَحْسَنْتَ!','مَا شَاءَ اللَّهُ!','رَائِعٌ!','بَارَكَ اللَّهُ فِيكَ!'],
  duaTitle:'وَبَعْدَ الْأَذَانِ نَدْعُو:',
  dua:'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
  duaRef:'صحيح البخاري',
  done:'آمِين ✓',
  phrases:['اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ','أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ','أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ','حَيَّ عَلَى الصَّلَاةِ','حَيَّ عَلَى الْفَلَاحِ','اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ','لَا إِلَهَ إِلَّا اللَّهُ'],
  hawla:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'
 },
 en:{
  title:'The Adhan',
  intro:'Listen to the muezzin and say what he says.',
  says:'The muezzin says:',
  you:'And you say?',
  same:'We say the same words as the muezzin.',
  hawlaHint:'At “Hayya ʿala…” we say: La hawla wa la quwwata illa billah.',
  ruleRef:'Sahih Muslim',
  good:['Well done!','Masha’Allah!','Great!','Barakallahu feek!'],
  duaTitle:'After the adhan we make this dua:',
  dua:'Allahumma rabba hadhihid-daʿwatit-tammah, was-salatil-qa’imah, ati Muhammadan al-wasilata wal-fadilah, wabʿath-hu maqaman mahmudan alladhi waʿadtah',
  duaRef:'Sahih al-Bukhari',
  done:'Ameen ✓',
  phrases:['Allahu Akbar, Allahu Akbar','Ashhadu an la ilaha illallah','Ashhadu anna Muhammadan rasulullah','Hayya ʿalas-salah','Hayya ʿalal-falah','Allahu Akbar, Allahu Akbar','La ilaha illallah'],
  hawla:'La hawla wa la quwwata illa billah'
 }
}

// Qibla stage: the child turns around on a rooftop until facing the Kaaba. Owner: Claude.
// Verse: Al-Baqarah 2:144. Bearings are great-circle directions to Makkah (approx.): Cairo 136°, London 119°, Jakarta 295°.
// REVIEW: scholar to confirm the verse text (Uthmani spelling) before public release.
const qiblaHelp={
 destination:['وجهة القبلة · مكة المكرّمة','Qibla destination · Makkah'],
 left:['نلفّ ناحية اليسار ↺','Turn left ↺'],right:['نلفّ ناحية اليمين ↻','Turn right ↻'],
 near:['اقتربنا!','Getting closer!'],almost:['باقي لمسة!','One more tap!'],steady:['نثبّت السهم هنا','Hold it there'],
 found:['وَجَدْنَا الْقِبْلَةَ!','We found the qibla!']
}
prayerText.qibla={
 ar:{
  title:'الْقِبْلَةُ',
  intro:'القبلة هي الكعبة المشرّفة في مكّة.',
  verse:'﴿فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ﴾',
  verseRef:'البقرة: ١٤٤',
  turn:'نِسحب بإصبعنا أو نضغط على الأسهم.',
  cities:[
   {name:'إحنا في بيت جدّو في القاهرة',hint:'نلفّ لحدّ ما نور الكعبة يبقى قدّامنا.'},
   {name:'إحنا في لندن',hint:'القبلة ناحية الجنوب الشّرقي. نتبع العلامة اللي بتنور.'},
   {name:'إحنا في جاكرتا',hint:'نتّجه للغرب مع ميل بسيط ناحية الشَّمال. نتبع العلامة اللي بتنور.'}
  ],
  found:'لقينا اتّجاه القبلة!',
  next:'التَّالِي',
  end:'المسلمون في كلّ مكان بيتّجهوا ناحية الكعبة وقت الصلاة.',
  done:'هَيَّا نُصَلِّي ✓',
  left:'دُرْ يَسَارًا',right:'دُرْ يَمِينًا',
  dirs:['ش','ق','ج','غ']
 },
 en:{
  title:'The Qibla',
  intro:'The qibla is the Kaaba in Makkah. We face it in every prayer.',
  verse:'“So turn your face toward al-Masjid al-Haram.”',
  verseRef:'Al-Baqarah 2:144',
  turn:'Drag or tap the arrows to turn until you face the qibla.',
  cities:[
   {name:'From Grandpa’s house in Cairo',hint:'Can you see the Kaaba’s light? Turn until it is in front of you!'},
   {name:'From London',hint:'The qibla is to the south-east. Follow the shining mark on the compass.'},
   {name:'From Jakarta',hint:'The qibla is to the west. Follow the shining mark on the compass.'}
  ],
  found:'You found the qibla!',
  next:'Next',
  end:'Everywhere in the world, Muslims pray facing the Kaaba.',
  done:'Let’s pray ✓',
  left:'Turn left',right:'Turn right',
  dirs:['N','E','S','W']
 }
}

// Facts + Noor's true/false challenge for the adhan and qibla stages. Owner: Claude.
// Format matches worlds/prophets.js: facts[i], quiz[n] are [ar, en]; an item listed in
// corrections is FALSE and is corrected by the named fact. Indices below are local to this
// file: Codex maps them into prayer.js (wudu = level 0, adhan = level 1, qibla = level 2).
// REVIEW (scholar): wording, diacritics, and sources before public release.
// Sources: replying to the adhan and «لا حول ولا قوة إلا بالله» at «حيّ على» — Sahih Muslim 385.
// Dua after the adhan — Sahih al-Bukhari 614. Facing the Masjid al-Haram — Al-Baqarah 2:144.
const prayerQuiz={
 facts:{
  adhan:['بنردّد ورا المؤذّن. وعند حَيَّ على الصَّلاة، وحَيَّ على الفَلاح، بنقول لا حَوْلَ ولا قُوَّةَ إلّا بالله. وبعد الأذان بندعي.',
   'When we hear the adhan, we say what the muezzin says. At “Hayya ʿalas-salah” and “Hayya ʿalal-falah” we say: La hawla wa la quwwata illa billah. Then we make dua after the adhan.'],
  qibla:['القبلة هي الكعبة المشرّفة في مكّة. وقت الصلاة بنتّجه ناحيتها.',
   'The qibla is the Kaaba in Makkah. Muslims everywhere face it when they pray.'],
  // Correction-only lines (not shown as album cards)
  adhanEnd:['آخر جملة في الأذان هي لا إله إلّا الله.','The adhan ends with “La ilaha illallah”.'],
  qiblaCities:['اتّجاه القبلة بيختلف من مدينة للتانية. لكن كلّنا بنتّجه لنفس الكعبة.','The direction changes from city to city, but we all face the same Kaaba.']
 },
 quiz:{
  adhan:[
   ['لما بنسمع الأذان، بنعرف إن وقت الصلاة دخل.','The adhan tells us that prayer time has begun.'],
   ['وقت الأذان بنسكت، ومش بنردّد ورا المؤذّن.','When we hear the adhan, we stay silent and say nothing.'],
   ['لما نسمع حَيَّ على الصَّلاة، بنقول لا حَوْلَ ولا قُوَّةَ إلّا بالله.','At “Hayya ʿalas-salah” we say: La hawla wa la quwwata illa billah.'],
   ['لما المؤذّن يقول الله أكبر، بنقول الله أكبر.','At “Allahu Akbar” we say: Allahu Akbar.'],
   ['آخر جملة في الأذان هي حَيَّ على الفَلاح.','The adhan ends with “Hayya ʿalal-falah”.']
  ],
  qibla:[
   ['القبلة هي الكعبة في مكّة.','The qibla is the Kaaba in Makkah.'],
   ['كلّ المسلمين في الدنيا بيصلّوا ناحية الشَّمال.','All Muslims in the world pray facing north.'],
   ['السَّهم اللي على الشاشة بيساعدنا نعرف اتّجاه القبلة في اللعبة.','A compass helps us find the direction of the qibla.'],
   ['بنتّجه للقبلة في كلّ صلاة.','We face the qibla in every prayer.'],
   ['اتّجاه القبلة واحد في كلّ المدن.','The qibla is in the same direction from every city.']
  ]
 },
 // FALSE items → the fact that corrects them
 corrections:{adhan:{1:'adhan',4:'adhanEnd'},qibla:{1:'qibla',4:'qiblaCities'}},
 // Extra Noor items for the final «صلاة كاملة» stage (indices into quiz above)
 final:{adhan:[2,4],qibla:[1,4]}
}

// REVIEW: Al-Ma'idah 5:6, Bukhari 159 and 185, Nasai 102. Muslim 385, Bukhari 614. Al-Baqarah 2:144.
prayerText.adhan.ar.ruleRef='صحيح مسلم ٣٨٥'
prayerText.adhan.en.ruleRef='Sahih Muslim 385'
prayerText.adhan.ar.duaRef='صحيح البخاري ٦١٤'
prayerText.adhan.en.duaRef='Sahih al-Bukhari 614'
prayerText.adhan.ar.intro='تدرّب على الردّ على جُمَل الأذان.'
prayerText.adhan.en.intro='Practise responding to phrases from the adhan.'
prayerText.qibla.en.cities[2].hint='Face west and turn a little north. Follow the bright mark.'
prayerText.qibla.ar.done='أتممت التحدّي'
prayerText.qibla.en.done='Finish challenge'
const prayerLesson={
 levels:hubCopy.prayer,world:hubCopy.worldsList[1],
 facts:[
 ['بنغسل وشّنا وإيدينا مع المِرْفَقين، وبنمسح راسنا ووداننا، وبنغسل رِجلينا مع الكعبين.','We wash the face and arms including the elbows, wipe the head and ears, and wash the feet including the ankles.'],
 prayerQuiz.facts.adhan,prayerQuiz.facts.qibla,prayerQuiz.facts.adhanEnd,prayerQuiz.facts.qiblaCities],
 quiz:[
 ['بنغسل وشّنا في الوضوء.','We wash the face in wudu.'],
 ['بنسيب المِرْفَقين من غير ما نغسلهم.','We leave the elbows unwashed.'],
 ['بنمسح راسنا وإيدينا مبلولة.','We wipe the head with wet hands.'],
 ['بنغسل رِجلينا مع الكعبين.','We wash the feet including the ankles.'],
 ['في الترتيب اللي اتعلّمناه، بنغسل رِجلينا قبل وشّنا.','In the order we learned, we wash the feet before the face.'],
 ...prayerQuiz.quiz.adhan,...prayerQuiz.quiz.qibla],
 victory:['أحسنت! اتدرّبنا على الوضوء، والردّ على الأذان، ومعرفة اتّجاه القبلة.','Well done! You practised wudu, answering the adhan and finding the qibla.']
}
const prayerSpeech={
 ...Object.fromEntries(prayerLesson.facts.map((line,i)=>['facts'+i,line])),
 ...Object.fromEntries(prayerLesson.quiz.map((line,i)=>['quiz'+i,line])),
 victory:prayerLesson.victory,
 ...Object.fromEntries([0,1,2,3,4,6].map(i=>['call'+i,[prayerText.adhan.ar.phrases[i],prayerText.adhan.ar.phrases[i]]])),
 dua:[prayerText.adhan.ar.dua,prayerText.adhan.ar.dua],
 same:[prayerText.adhan.ar.same,prayerText.adhan.en.same],
 hawla:[prayerText.adhan.ar.hawlaHint,prayerText.adhan.en.hawlaHint],
 found:[prayerText.qibla.ar.found,prayerText.qibla.en.found],
 end:[prayerText.qibla.ar.end,prayerText.qibla.en.end],
 ...Object.fromEntries([0,1,2].map(i=>['city'+i,['ar','en'].map(lang=>{
  const s=prayerText.qibla[lang];return (i===0?s.intro+' ':'')+s.cities[i].name+'. '+s.cities[i].hint+' '+s.turn
 })]))
}

// Makkah stories. All script, titles, hints and sources are paired here for review.
// REVIEW Every source tag below covers the story and the corresponding album and quiz lines.
const seerahWorld=(()=>{
 const names=[['بناء الكعبة','Building the Kaaba'],['عام الفيل','Year of the Elephant'],['الصادق الأمين','Truthful and trusted'],['غار حراء و«اقرأ»','Hira and “Read”'],['الصبر','Patience'],['مكة كاملة','Makkah review']]
 const ids=['foundations','elephant','truth','hira','patience','makkah']
 const glyphs={
  stones:'M3 7h18v13H3zM3 13h18M9 7v6m6 0v7M3 7l9-4 9 4',
  flock:'M2 8q5-1 8 4 3-5 8-4M7 15q4-1 7 4 3-5 8-4',
  trueHeart:'M12 21 4 13C-2 6 7 1 12 7 17 1 26 6 20 13ZM8 12l3 3 5-5',
  cave:'M2 20 11 4l5 8 2-3 4 11ZM8 20l4-7 4 7',
  dawn:'M2 17h20M6 17a6 6 0 0 1 12 0M12 3v4M3 7l3 3m15-3-3 3M7 21h10',
  review:'M12 2l3 7 7 .6-5.5 5 1.5 7-6-4-6 4 1.5-7-5.5-5L9 9Z'
 }
 const levels=ids.map((id,i)=>({id,icon:Object.keys(glyphs)[i]}))
 // REVIEW Al-Baqarah 2:127 and Sahih al-Bukhari 3364
 const build=['البقرة ١٢٧ · البخاري ٣٣٦٤','Al-Baqarah 2:127 · Bukhari 3364']
 // REVIEW Al-Fil 105:1–5
 const fil=['سورة الفيل ١–٥','Al-Fil 105:1–5']
 // REVIEW Sahih al-Bukhari 4770
 const safa=['صحيح البخاري ٤٧٧٠','Bukhari 4770']
 // REVIEW Sahih al-Bukhari 3 and Al-‘Alaq 96:1–5
 const cave=['البخاري ٣ · العلق ١–٥','Bukhari 3 · Al-Alaq 96:1–5']
 // REVIEW Sahih al-Bukhari 3852, Ar-Rum 30:60 and Sunan Ibn Majah 150 (hasan)
 const sabr=['البخاري ٣٨٥٢ · الروم ٦٠','Bukhari 3852 · Ar-Rum 30:60']
 const bilal=['ابن ماجه ١٥٠ · حسن','Ibn Majah 150 · Hasan']
 const refs=[build,fil,safa,cave,sabr]
 const facts=[
  ['رَفَعَ إِبْرَاهِيمُ وَإِسْمَاعِيلُ عَلَيْهِمَا السَّلَامُ قَوَاعِدَ الْكَعْبَةِ، وَسَأَلَا اللَّهَ أَنْ يَتَقَبَّلَ مِنْهُمَا.','Ibrahim and Ismail, peace be upon them, raised the foundations of the Kaaba and asked Allah to accept their work.'],
  ['حَمَى اللَّهُ بَيْتَهُ، وَأَرْسَلَ عَلَى أَصْحَابِ الْفِيلِ طُيُورًا فِي جَمَاعَاتٍ.','Allah protected His House and sent flocks of birds against the people of the elephant.'],
  ['عَلَى الصَّفَا، شَهِدَ قَوْمُ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ لَهُ بِالصِّدْقِ.','At Safa, the people of the Prophet, peace be upon him, said that he had always told the truth.'],
  ['فِي غَارِ حِرَاءٍ نَزَلَتْ أَوَّلُ آيَاتِ سُورَةِ الْعَلَقِ. وَزِيَارَةُ الْغَارِ لَيْسَتْ مِنَ الْعُمْرَةِ.','The opening verses of Surah Al-Alaq were revealed in Hira. Visiting the cave is not part of Umrah.'],
  ['الصَّبْرُ أَنْ نَثْبُتَ عَلَى الْخَيْرِ. وَإِذَا آذَانَا أَحَدٌ، نَبْتَعِدُ وَنَطْلُبُ الْمُسَاعَدَةَ مِنْ كَبِيرٍ نَثِقُ بِهِ.','Patience means keeping to what is right. If someone hurts us, we move away and ask a trusted adult for help.'],
  ['مِنْ مَكَّةَ نَأْخُذُ إِلَى بُيُوتِنَا الصِّدْقَ وَالصَّبْرَ وَحُبَّ الْعِلْمِ.','We can bring honesty, patience and a love of learning home from Makkah.']
 ]
 const tell=(page,ar,en,ref)=>({type:'tell',page,text:[ar,en],ref})
 const tap=(page,target,count,ar,en,a,b)=>({type:'tap',page,target,count,text:[ar,en],help:[a,b]})
 const question=(page,q,yes,no,hint)=>({type:'choice',page,q,options:[yes,no],hint})
 const order=(page,words,ref,intro,meaning)=>({type:'order',page,words,ref,intro,meaning:[meaning]})
 const qa=[
  question(2,['مَنْ رَفَعَ قَوَاعِدَ الْكَعْبَةِ؟','Who raised the foundations of the Kaaba?'],['إبراهيم وإسماعيل','Ibrahim and Ismail'],['أصحاب الفيل','The people of the elephant'],facts[0]),
  question(2,['مَاذَا طَلَبَا مِنَ اللَّهِ؟','What did they ask Allah for?'],['أن يتقبّل عملهما','To accept their work'],['أن يمدحهما الناس','For people to praise them'],facts[0]),
  question(2,['مَنْ حَمَى الْكَعْبَةَ؟','Who protected the Kaaba?'],['الله','Allah'],['أصحاب الفيل','The people of the elephant'],facts[1]),
  question(2,['مَا مَعْنَى أَبَابِيلَ؟','What does ababil mean?'],['جماعات','Flocks'],['طائر واحد','One bird'],facts[1]),
  question(2,['كَسَرْتُ كُوبًا بِالْخَطَأِ، فَقُلْتُ الْحَقِيقَةَ. صَحٌّ أَمْ غَلَطٌ؟','I broke a cup by accident and told the truth. Right or wrong?'],['صح','Right'],['غلط','Wrong'],['أَقُولُ الْحَقِيقَةَ وَأَعْتَذِرُ، حَتَّى لَوْ خِفْتُ.','I can tell the truth and say sorry even when I feel scared.']),
  question(2,['نَسِيتُ وَاجِبِي فَلُمْتُ أَخِي. صَحٌّ أَمْ غَلَطٌ؟','I forgot my homework and blamed my brother. Right or wrong?'],['غلط','Wrong'],['صح','Right'],['أَتَحَمَّلُ مَسْؤُولِيَّتِي وَأَقُولُ إِنِّي نَسِيتُ.','I take responsibility and say I forgot.']),
  question(3,['بِأَيِّ كَلِمَةٍ تَبْدَأُ سُورَةُ الْعَلَقِ؟','Which word begins Surah Al-Alaq?'],['ٱقۡرَأۡ','Read'],['اكتب','Write'],['أَوَّلُ كَلِمَةٍ هِيَ اِقْرَأْ.','The first word is Read.']),
  question(3,['هَلْ زِيَارَةُ غَارِ حِرَاءٍ مِنْ مَنَاسِكِ الْعُمْرَةِ؟','Is visiting Hira part of Umrah?'],['لا','No'],['نعم','Yes'],facts[3]),
  question(2,['لَوْ آذَاكَ أَحَدٌ، مَاذَا تَفْعَلُ؟','What can you do if someone hurts you?'],['أبتعد وأخبر كبيرًا أثق به','Move away and tell a trusted adult'],['أؤذيه أيضًا','Hurt them back'],facts[4]),
  question(2,['صَعُبَتْ عَلَيَّ الْقِرَاءَةُ. كَيْفَ أَصْبِرُ؟','Reading feels hard. How can I practise patience?'],['أطلب المساعدة وأحاول','Ask for help and try again'],['أتوقّف عن التعلّم','Give up learning'],['يُمْكِنُنَا أَنْ نَتَعَلَّمَ كَلِمَةً كُلَّ يَوْمٍ.','We can learn one word each day.'])
 ]
 // REVIEW Uthmani passages for supervised listening and ordering. No verse numbers on the movable tiles.
 const verses=[
  ['رَبَّنَا','تَقَبَّلۡ','مِنَّآۖ'],
  ['أَلَمۡ تَرَ كَيۡفَ فَعَلَ رَبُّكَ بِأَصۡحَٰبِ ٱلۡفِيلِ','أَلَمۡ يَجۡعَلۡ كَيۡدَهُمۡ فِي تَضۡلِيلٖ','وَأَرۡسَلَ عَلَيۡهِمۡ طَيۡرًا أَبَابِيلَ','تَرۡمِيهِم بِحِجَارَةٖ مِّن سِجِّيلٖ','فَجَعَلَهُمۡ كَعَصۡفٖ مَّأۡكُولِۭ'],
  ['ٱقۡرَأۡ','بِٱسۡمِ','رَبِّكَ','ٱلَّذِي','خَلَقَ']
 ]
 const stories={
  foundations:[
   tell(0,'هَذَا وَادِي مَكَّةَ. هَلْ تَرَى الْحِجَارَةَ عِنْدَ قَوَاعِدِ الْبَيْتِ؟','Here is the valley of Makkah. Can you see the stones by the foundations of the House?',build),
   tell(1,'كَانَ إِسْمَاعِيلُ يُنَاوِلُ أَبَاهُ إِبْرَاهِيمَ الْحِجَارَةَ، وَإِبْرَاهِيمُ يَبْنِي. عَلَيْهِمَا السَّلَامُ.','Ismail passed stones to his father Ibrahim, who was building. Peace be upon them both.',build),
   tap(1,'row',5,'اِلْمَسِ الْحَجَرَ الْمُضِيءَ لِنَرْفَعَ الْجِدَارَ صَفًّا صَفًّا.','Touch the glowing stone to raise the wall one row at a time.','أضف صفًّا','Add a row'),
   tell(2,'وَهُمَا يَبْنِيَانِ، دَعَوَا اللَّهَ أَنْ يَتَقَبَّلَ عَمَلَهُمَا. وَنَحْنُ أَيْضًا نَدْعُوهُ عِنْدَمَا نَعْمَلُ خَيْرًا.','As they built, they asked Allah to accept their work. We can ask Him too when we do something good.',build),
   order(2,verses[0],['البقرة ١٢٧','Al-Baqarah 2:127'],['رَتِّبْ كَلِمَاتِ الدُّعَاءِ.','Put the words of the prayer in order.'],'Our Lord, accept this from us.'),qa[0],qa[1]],
  elephant:[
   tell(0,'جَاءَ أَصْحَابُ الْفِيلِ لِهَدْمِ الْكَعْبَةِ. تُرَى مَاذَا حَدَثَ لِخُطَّتِهِمْ؟','The people of the elephant came to destroy the Kaaba. What happened to their plan?',fil),
   tell(1,'أَبْطَلَ اللَّهُ خُطَّتَهُمْ، وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ، أَيْ جَمَاعَاتٍ.','Allah foiled their plan and sent birds in flocks.',fil),
   tap(1,'flock',3,'اِبْحَثْ عَنْ ثَلَاثَةِ أَسْرَابٍ فِي السَّمَاءِ وَالْمِسْهَا.','Find and touch three flocks in the sky.','أرِني سربًا','Find a flock'),
   tell(2,'رَمَتِ الطُّيُورُ أَصْحَابَ الْفِيلِ بِحِجَارَةٍ مِنْ سِجِّيلٍ، وَحَمَى اللَّهُ بَيْتَهُ.','The birds pelted the people of the elephant with stones of baked clay. Allah protected His House.',fil),
   order(2,verses[1],fil,['رَتِّبْ آيَاتِ سُورَةِ الْفِيلِ.','Put the verses of Surah Al-Fil in order.'],'Allah protected His House and foiled the plan of the people of the elephant.'),qa[2],qa[3]],
  truth:[
   tell(0,'هُنَا جَبَلُ الصَّفَا. صَعِدَهُ النَّبِيُّ مُحَمَّدٌ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَنَادَى قَوْمَهُ.','This is Safa. Prophet Muhammad, peace be upon him, climbed it and called his people.',safa),
   tell(1,'سَأَلَهُمْ إِنْ كَانُوا سَيُصَدِّقُونَهُ لَوْ أَخْبَرَهُمْ بِخَطَرٍ فِي الْوَادِي.','He asked if they would believe him if he told them of danger in the valley.',safa),
   tell(2,'قَالُوا إِنَّهُمْ لَمْ يَعْرِفُوا عَنْهُ إِلَّا الصِّدْقَ. وَالْآنَ، مَاذَا نَفْعَلُ نَحْنُ؟','They said they had only known him to tell the truth. Now, what would we do?',safa),
   qa[4],qa[5]],
  hira:[
   tell(0,'نَنْظُرُ إِلَى غَارِ حِرَاءٍ لِنَتَعَلَّمَ مِنَ السِّيرَةِ. زِيَارَتُهُ لَيْسَتْ مِنْ مَنَاسِكِ الْعُمْرَةِ.','We explore Hira to learn about the Prophet’s life. Visiting it is not part of Umrah.',cave),
   {type:'walk',page:1,count:3,text:['حَرِّكِ الْعَصَا لِلْأَمَامِ لِنَصْعَدَ الطَّرِيقَ نَحْوَ الْغَارِ.','Push the stick forward to climb the path to the cave.'],help:['خطوة للأمام','Step forward']},
   tell(2,'فِي غَارِ حِرَاءٍ، جَاءَ الْمَلَكُ إِلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، فَنَزَلَتْ أَوَّلُ آيَاتِ سُورَةِ الْعَلَقِ.','In Hira, the angel came to the Prophet, peace be upon him. The first verses of Surah Al-Alaq were revealed.',cave),
   order(2,verses[2],['العلق ١','Al-Alaq 96:1'],['رَتِّبْ كَلِمَاتِ الْآيَةِ الْأُولَى.','Put the words of the first verse in order.'],'Read in the name of your Lord who created.'),
   tell(3,'وَلَمَّا عَادَ إِلَى بَيْتِهِ، طَمْأَنَتْهُ خَدِيجَةُ رَضِيَ اللَّهُ عَنْهَا، وَذَكَّرَتْهُ بِمُسَاعَدَتِهِ لِلنَّاسِ.','When he came home, Khadijah, may Allah be pleased with her, comforted him and reminded him how he helped others.',cave),qa[6],qa[7]],
  patience:[
   tell(0,'فِي مَكَّةَ، شَكَا خَبَّابٌ وَأَصْحَابُهُ إِلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مَا لَقُوا مِنْ أَذًى.','In Makkah, Khabbab and his companions told the Prophet, peace be upon him, about the harm they faced.',sabr),
   tell(1,'بَشَّرَهُمُ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ بِأَنَّ اللَّهَ سَيُتِمُّ هَذَا الْأَمْرَ. وَثَبَتَ بِلَالٌ رَضِيَ اللَّهُ عَنْهُ وَهُوَ يَقُولُ أَحَدٌ أَحَدٌ.','The Prophet, peace be upon him, reassured them that Allah would bring His cause to completion. Bilal held firm, saying Allah is One.',[sabr[0].split(' · ')[0]+' · '+bilal[0],'Bukhari 3852 · Ibn Majah 150']),
   tell(2,'فَٱصۡبِرۡ إِنَّ وَعۡدَ ٱللَّهِ حَقّٞۖ','Be patient. Allah’s promise is true.',sabr),qa[8],qa[9]],
  makkah: [0,2,4,6,8].map((i,page)=>({...qa[i],page}))
 }

 // REVIEW Quiz and corrections draw on the same source labels as their story pages.
 const quiz=[
 ['رَفَعَ إِبْرَاهِيمُ وَإِسْمَاعِيلُ قَوَاعِدَ الْبَيْتِ.','Ibrahim and Ismail raised the foundations of the House.'],
 ['طَلَبَا مِنَ النَّاسِ أَنْ يَمْدَحُوهُمَا.','They asked people to praise them.'],
 ['نَسْأَلُ اللَّهَ أَنْ يَتَقَبَّلَ الْخَيْرَ مِنَّا.','We ask Allah to accept the good we do.'],
 ['كَانَ إِسْمَاعِيلُ يُنَاوِلُ أَبَاهُ الْحِجَارَةَ.','Ismail passed the stones to his father.'],
 ['الْكَعْبَةُ فِي مَكَّةَ.','The Kaaba is in Makkah.'],
 ['أَبَابِيلُ تَعْنِي طَائِرًا وَاحِدًا.','Ababil means just one bird.'],
 ['حَمَى اللَّهُ الْكَعْبَةَ.','Allah protected the Kaaba.'],
 ['جَاءَ ذِكْرُ الطَّيْرِ فِي سُورَةِ الْفِيلِ.','Surah Al-Fil mentions birds.'],
 ['نَجَحَ أَصْحَابُ الْفِيلِ فِي هَدْمِ الْكَعْبَةِ.','The people of the elephant destroyed the Kaaba.'],
 ['سُورَةُ الْفِيلِ خَمْسُ آيَاتٍ.','Surah Al-Fil has five verses.'],
 ['نَادَى النَّبِيُّ قَوْمَهُ عَلَى الصَّفَا.','The Prophet called his people from Safa.'],
 ['قَالَ قَوْمُهُ إِنَّهُ كَانَ يَكْذِبُ.','His people said he had lied to them.'],
 ['أَقُولُ الْحَقِيقَةَ إِذَا أَخْطَأْتُ.','I tell the truth when I make a mistake.'],
 ['الصِّدْقُ يَبْنِي الثِّقَةَ.','Telling the truth builds trust.'],
 ['إِذَا نَسِيتُ وَاجِبِي أَقُولُ إِنِّي نَسِيتُ.','If I forget my homework, I say I forgot.'],
 ['نَزَلَتْ أَوَّلُ آيَاتِ الْعَلَقِ فِي حِرَاءٍ.','The first verses of Al-Alaq were revealed in Hira.'],
 ['يَجِبُ أَنْ نَصْعَدَ إِلَى حِرَاءٍ لِنُتِمَّ الْعُمْرَةَ.','We must climb to Hira to complete Umrah.'],
 ['تَبْدَأُ سُورَةُ الْعَلَقِ بِكَلِمَةِ اِقْرَأْ.','Surah Al-Alaq starts with the word Read.'],
 ['طَمْأَنَتْ خَدِيجَةُ النَّبِيَّ عِنْدَ عَوْدَتِهِ.','Khadijah comforted the Prophet when he came home.'],
 ['أَتَعَلَّمُ مِنْ قِصَّةِ حِرَاءٍ حُبَّ الْقِرَاءَةِ.','The story of Hira inspires me to read.'],
 ['أَطْلُبُ الْمُسَاعَدَةَ إِذَا تَعَرَّضْتُ لِلْأَذَى.','I ask for help if someone hurts me.'],
 ['الصَّبْرُ يَعْنِي أَنْ أَسْكُتَ عَنِ الْأَذَى.','Patience means keeping quiet about being hurt.'],
 ['إِذَا صَعُبَ الدَّرْسُ أُحَاوِلُ مِنْ جَدِيدٍ.','If a lesson is difficult, I try again.'],
 ['ثَبَتَ بِلَالٌ عَلَى إِيمَانِهِ.','Bilal stayed firm in his faith.'],
 ['أَصْبِرُ وَأَثِقُ بِوَعْدِ اللَّهِ.','I am patient and trust Allah’s promise.']]
 return {id:'seerah',narrator:'fitra/characters/series/grandpa-reda-portrait.webp',levels,glyphs,stories,refs,
 text:{world:['السيرة في مكة','The Seerah in Makkah'],nextWorld:['الهجرة','The Hijrah'],levels:names,facts,quiz},
 quizzes:[0,1,2,3,4].map(i=>[0,1,2,3,4].map(j=>i*5+j)).concat([[3,5,10,16,20]]),
 corrections:{1:'facts0',5:'facts1',8:'facts1',11:'facts2',16:'facts3',21:'facts4'}}
})()

// Hijrah. REVIEW sources are attached to the corresponding pages and album cards.
const certificateFields={congratulate:['أحسنت يا ','Well done, '],name:['اكتب اسمك على البطاقة','Write your name on the certificate'],hint:['اسمك','Your name']}
const hijraWorld=(()=>{
 const names=[['غار ثور','The cave of Thawr'],['الطريق إلى المدينة','The road to Madinah'],['بناء المسجد النبوي','Building the mosque'],['المؤاخاة','Brotherhood'],['الهجرة كاملة','Hijrah review']]
 const glyphs={
  thawrMoon:'M2 21 9 9l5 8 3-5 5 9ZM7 21l2-4 2 4M19 3a4 4 0 1 0 3 5 5 5 0 0 1-3-5',
  coastPath:'M3 21c0-8 18-5 18-11S2 12 6 3M16 4l3-2 2 3M9 21c0-3 11-1 13-6',
  palmHall:'M3 20V9h18v11M2 20h20M8 9v11m8-11v11M2 8l10-5 10 5',
  sharing:'M12 14 6 8C2 3 9 0 12 5 15 0 22 3 18 8ZM2 13l6 7h8l6-7M8 15l4 3 4-3',
  hijraStar:'M12 2l3 7 7 .6-5.5 5 1.5 7-6-4-6 4 1.5-7-5.5-5L9 9Z'
 }
 const levels=['thawr','coast','masjid','brothers','migration'].map((id,i)=>({id,icon:Object.keys(glyphs)[i]}))
 // REVIEW At-Tawbah 9:40 (excerpt), Sahih al-Bukhari 3653 and 3905.
 const cave=['التوبة ٤٠ · البخاري ٣٦٥٣، ٣٩٠٥','At-Tawbah 9:40 · Bukhari 3653, 3905']
 const verse=['من سورة التوبة، الآية ٤٠','From At-Tawbah 9:40']
 // REVIEW Sahih al-Bukhari 3905, 3906.
 const road=['البخاري ٣٩٠٥، ٣٩٠٦','Bukhari 3905, 3906']
 // REVIEW Sahih al-Bukhari 428, 446 and 3906.
 const mosque=['البخاري ٤٢٨، ٤٤٦، ٣٩٠٦','Bukhari 428, 446, 3906']
 // REVIEW Sahih al-Bukhari 2049.
 const bond=['البخاري ٢٠٤٩','Bukhari 2049']
 const refs=[cave,road,mosque,bond]
 const facts=[
  ['كَانَ أَبُو بَكْرٍ مَعَ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فِي غَارِ ثَوْرٍ. وَزِيَارَةُ الْغَارِ لَيْسَتْ مِنَ الْعُمْرَةِ.','Abu Bakr was with the Prophet, peace be upon him, in the cave of Thawr. Visiting the cave is not part of Umrah.'],
  ['رَبَطَتْ أَسْمَاءُ كِيسَ الطَّعَامِ بِجُزْءٍ مِنْ نِطَاقِهَا. وَسَلَكَ الْمُهَاجِرَانِ طَرِيقَ السَّاحِلِ نَحْوَ الْمَدِينَةِ.','Asma tied the food bag with part of her belt. The two travellers took the coastal route towards Madinah.'],
  ['بُنِيَ الْمَسْجِدُ النَّبَوِيُّ مِنَ اللَّبِنِ، وَكَانَتْ أَعْمِدَتُهُ مِنْ جُذُوعِ النَّخْلِ وَسَقْفُهُ مِنْ جَرِيدِهِ.','The Prophet’s Mosque was built with mud bricks. Its pillars were palm trunks and its roof was made of palm branches.'],
  ['عَرَضَ سَعْدٌ أَنْ يُشَارِكَ عَبْدَ الرَّحْمَنِ مَالَهُ، فَدَعَا لَهُ عَبْدُ الرَّحْمَنِ بِالْبَرَكَةِ وَسَأَلَ عَنِ السُّوقِ.','Saad offered to share his wealth with Abdur-Rahman. Abdur-Rahman prayed for blessings for Saad and asked where the market was.'],
  ['مَاذَا سَتَأْخُذُ مَعَكَ مِنْ رِحْلَتِنَا؟ تَوَكَّلْ عَلَى اللَّهِ، وَخَطِّطْ، وَتَعَاوَنْ، وَشَارِكْ غَيْرَكَ.','What will you take home from our journey? Trust Allah, make a plan, work together and share with others.']
 ]
 const tell=(page,text,ref)=>({type:'tell',page,text,ref})
 const question=(page,q,yes,no,hint)=>({type:'choice',page,q,options:[yes,no],hint})
 const qa=[
  question(2,['مَنْ كَانَ مَعَ النَّبِيِّ فِي الْغَارِ؟','Who was with the Prophet in the cave?'],['أبو بكر','Abu Bakr'],['سُراقة','Suraqah'],facts[0]),
  question(2,['عِنْدَمَا تَخَافُ، مَاذَا تَفْعَلُ؟','What can you do when you feel afraid?'],['أتوكل على الله وأطلب المساعدة','Trust Allah and ask for help'],['أخفي خوفي دائمًا','Always hide my fear'],['أَسْتَعِينُ بِاللَّهِ وَأُخْبِرُ كَبِيرًا أَثِقُ بِهِ.','I ask Allah for help and tell an adult I trust.']),
  question(3,['كَيْفَ سَاعَدَتْ أَسْمَاءُ فِي الرِّحْلَةِ؟','How did Asma help on the journey?'],['ربطت كيس الطعام','She tied the food bag'],['بنت سفينة','She built a ship'],facts[1]),
  question(3,['أَيْنَ كَانَتْ وِجْهَةُ الرِّحْلَةِ؟','Where were the travellers headed?'],['المدينة','Madinah'],['الطائف','Taif'],facts[1]),
  question(2,['مِنْ أَيِّ شَيْءٍ صُنِعَتِ الْأَعْمِدَةُ؟','What were the pillars made of?'],['جذوع النخل','Palm trunks'],['الزجاج','Glass'],facts[2]),
  question(2,['نُرَتِّبُ فَصْلَنَا مَعًا. مَا دَوْرُكَ؟','We are tidying our classroom. How can you help?'],['أرتّب الكتب','Put away the books'],['أترك العمل لأصحابي','Leave it all to my friends'],['نَتَعَاوَنُ عِنْدَمَا يَعْمَلُ كُلُّ وَاحِدٍ مِنَّا مَا يَسْتَطِيعُ.','We work together when each of us does what we can.']),
  question(2,['عَنْ أَيِّ مَكَانٍ سَأَلَ عَبْدُ الرَّحْمَنِ؟','Which place did Abdur-Rahman ask about?'],['السوق','The market'],['الغار','The cave'],facts[3]),
  question(2,['زَمِيلٌ جَدِيدٌ لَا يَعْرِفُ مَكَانَ الْفَصْلِ. مَاذَا تَفْعَلُ؟','A new classmate cannot find our classroom. What can you do?'],['أدلّه على الفصل','Show him the way'],['أتركه يبحث وحده','Leave him to look alone'],['أُرَحِّبُ بِزَمِيلِي وَأَدُلُّهُ عَلَى الطَّرِيقِ.','I can welcome my classmate and show him the way.'])
 ]
 const stories={
  thawr:[
   tell(0,['تَخَيَّلْ لَيْلَ مَكَّةَ. هُنَا جَبَلُ ثَوْرٍ. فِي طَرِيقِ الْهِجْرَةِ لَجَأَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَأَبُو بَكْرٍ إِلَى غَارٍ فِيهِ.','Imagine a night in Makkah. This is Mount Thawr. On their journey, the Prophet, peace be upon him, and Abu Bakr took shelter in a cave here.'],cave),
   {...tell(1,['اِقْتَرَبَ الَّذِينَ يَبْحَثُونَ عَنْهُمَا. خَشِيَ أَبُو بَكْرٍ أَنْ يَرَوْهُمَا، فَطَمْأَنَهُ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.','The people looking for them came close. Abu Bakr worried that they might be seen. The Prophet, peace be upon him, reassured him.'],cave),footsteps:true},
   // REVIEW At-Tawbah 9:40. Preserve the Uthmani word boundaries and pause mark.
   {type:'order',page:1,words:['لَا','تَحۡزَنۡ','إِنَّ','ٱللَّهَ','مَعَنَاۖ'],ref:verse,intro:['اِسْتَمِعْ إِلَى هَذِهِ الْكَلِمَاتِ مِنْ سُورَةِ التَّوْبَةِ، ثُمَّ رَتِّبْهَا.','Listen to these words from Surah At-Tawbah, then put them in order.'],meaning:['Do not grieve. Allah is with us.']},
   tell(2,['نَتَعَلَّمُ مِنْ قِصَّةِ الْغَارِ أَنْ نَأْخُذَ بِالْأَسْبَابِ وَنَثِقَ بِاللَّهِ. وَزِيَارَةُ غَارِ ثَوْرٍ لَيْسَتْ مِنْ مَنَاسِكِ الْعُمْرَةِ.','The story of the cave teaches us to plan carefully and trust Allah. Visiting Thawr is not part of Umrah.'],cave),qa[0],qa[1]
  ],
  coast:[
   tell(0,['كَيْفَ حَمَلُوا طَعَامَ الرِّحْلَةِ؟ شَقَّتْ أَسْمَاءُ بِنْتُ أَبِي بَكْرٍ نِطَاقَهَا، وَرَبَطَتِ الْكِيسَ بِجُزْءٍ مِنْهُ. فَلُقِّبَتْ بِذَاتِ النِّطَاقَيْنِ.','How did they pack their food? Asma, the daughter of Abu Bakr, split her belt and used part of it to tie the bag. She became known as the woman of the two belts.'],road),
   {type:'walk',page:1,count:3,text:['أَخَذَ الدَّلِيلُ بِهِمْ طَرِيقَ السَّاحِلِ. حَرِّكِ الْعَصَا إِلَى الْأَمَامِ حَتَّى تَصِلَ إِلَى الْعَلَامَاتِ الْمُضِيئَةِ.','Their guide led them along the coast. Push the stick forward to reach the glowing markers.'],help:['تقدّم','Walk forward'],ref:road},
   {type:'tap',page:2,count:1,target:'sand',text:['لَحِقَ بِهِمْ سُرَاقَةُ. اِلْمَسِ الرَّمْلَ لِتَرَى مَا حَدَثَ لِقَائِمَتَيِ الْفَرَسِ الْأَمَامِيَّتَيْنِ.','Suraqah caught up with them. Touch the sand to see what happened to the horse’s front legs.'],help:['المس الرمل','Touch the sand'],ref:road},
   tell(3,['غَاصَتْ قَائِمَتَا الْفَرَسِ فِي الْأَرْضِ ثُمَّ خَرَجَتَا. وَحَفِظَ اللَّهُ نَبِيَّهُ وَصَاحِبَهُ حَتَّى وَصَلَا إِلَى قُبَاءٍ قُرْبَ الْمَدِينَةِ.','The horse’s front legs sank into the ground, then came free. Allah protected the Prophet and his companion. They reached Quba near Madinah.'],road),qa[2],qa[3]
  ],
  masjid:[
   tell(0,['فِي الْمَدِينَةِ، بَدَأَ الْمُسْلِمُونَ بِنَاءَ الْمَسْجِدِ النَّبَوِيِّ. وَشَارَكَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فِي حَمْلِ اللَّبِنِ، أَيْ طُوبِ الطِّينِ.','In Madinah, the Muslims began building the Prophet’s Mosque. The Prophet, peace be upon him, helped carry the mud bricks.'],mosque),
   {type:'tap',page:1,count:3,target:'build',text:['هَيَّا نَبْنِي نَمُوذَجًا مَعًا! اِلْمَسِ النُّورَ لِتَضَعَ الْأَعْمِدَةَ، ثُمَّ الْجُدْرَانَ، ثُمَّ السَّقْفَ.','Let’s build a model together! Tap the light to add the pillars, then the walls, then the roof.'],help:['ابنِ','Build'],actions:[['ضع الأعمدة','Add pillars'],['ضع الجدران','Add walls'],['ضع السقف','Add roof']],ref:mosque},
   tell(2,facts[2],mosque),qa[4],qa[5]
  ],
  brothers:[
   tell(0,['تَرَكَ الْمُهَاجِرُونَ دِيَارَهُمْ فِي مَكَّةَ. وَفِي الْمَدِينَةِ آخَى النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ بَيْنَ الْمُهَاجِرِينَ وَالْأَنْصَارِ.','The emigrants left their homes in Makkah. In Madinah, the Prophet, peace be upon him, joined the emigrants and their helpers in brotherhood.'],bond),
   tell(1,['كَانَ سَعْدُ بْنُ الرَّبِيعِ مِنَ الْأَنْصَارِ، وَعَبْدُ الرَّحْمَنِ بْنُ عَوْفٍ مِنَ الْمُهَاجِرِينَ. عَرَضَ سَعْدٌ عَلَيْهِ نِصْفَ مَالِهِ!','Saad ibn ar-Rabi was one of the helpers. Abdur-Rahman ibn Awf was an emigrant. Saad offered him half of what he owned!'],bond),
   tell(2,['دَعَا عَبْدُ الرَّحْمَنِ لِسَعْدٍ بِالْبَرَكَةِ، وَسَأَلَ عَنِ الطَّرِيقِ إِلَى السُّوقِ لِيَعْمَلَ. مَا أَجْمَلَ الْكَرَمَ وَالْعَمَلَ!','Abdur-Rahman prayed for blessings for Saad and asked the way to the market so he could work. One friend was generous and the other was eager to work.'],bond),qa[6],qa[7]
  ],
  migration:[0,2,4,6].map((q,page)=>({...qa[q],page,ref:refs[page]}))
 }
 const quiz=[
  ['كَانَ أَبُو بَكْرٍ مَعَ النَّبِيِّ فِي الْغَارِ.','Abu Bakr was with the Prophet in the cave.'],
  ['زِيَارَةُ غَارِ ثَوْرٍ مِنَ الْعُمْرَةِ.','Visiting Thawr is part of Umrah.'],
  ['طَمْأَنَ النَّبِيُّ صَاحِبَهُ.','The Prophet reassured his companion.'],
  ['كَانَ النَّبِيُّ وَحْدَهُ فِي الْغَارِ.','The Prophet was alone in the cave.'],
  ['أَتَوَكَّلُ عَلَى اللَّهِ وَآخُذُ بِالْأَسْبَابِ.','I trust Allah and plan carefully.'],
  ['سَاعَدَتْ أَسْمَاءُ فِي تَجْهِيزِ الطَّعَامِ.','Asma helped pack the food.'],
  ['رَبَطَتْ أَسْمَاءُ الْكِيسَ بِسِلْسِلَةٍ مِنْ ذَهَبٍ.','Asma tied the bag with a gold chain.'],
  ['مَرَّ الطَّرِيقُ بِالسَّاحِلِ.','The route went along the coast.'],
  ['كَانَتِ الرِّحْلَةُ إِلَى الطَّائِفِ.','The travellers were going to Taif.'],
  ['خَرَجَتْ قَائِمَتَا الْفَرَسِ مِنَ الْأَرْضِ.','The horse’s front legs came free.'],
  ['شَارَكَ النَّبِيُّ فِي بِنَاءِ الْمَسْجِدِ.','The Prophet helped build the mosque.'],
  ['صُنِعَتِ الْأَعْمِدَةُ مِنَ الزُّجَاجِ.','The pillars were made of glass.'],
  ['اِسْتُخْدِمَ طُوبُ الطِّينِ فِي الْبِنَاءِ.','They used mud bricks to build the mosque.'],
  ['كَانَ السَّقْفُ مِنَ الذَّهَبِ.','The roof was made of gold.'],
  ['يَسْهُلُ الْعَمَلُ عِنْدَمَا نَتَعَاوَنُ.','Working together makes a task easier.'],
  ['عَرَضَ سَعْدٌ أَنْ يُشَارِكَ مَالَهُ.','Saad offered to share his wealth.'],
  ['رَفَضَ سَعْدٌ أَنْ يُسَاعِدَ عَبْدَ الرَّحْمَنِ.','Saad refused to help Abdur-Rahman.'],
  ['سَأَلَ عَبْدُ الرَّحْمَنِ عَنِ السُّوقِ.','Abdur-Rahman asked about the market.'],
  ['طَلَبَ عَبْدُ الرَّحْمَنِ كُلَّ مَالِ سَعْدٍ.','Abdur-Rahman asked for all of Saad’s wealth.'],
  ['أُرَحِّبُ بِزَمِيلِي الْجَدِيدِ وَأُسَاعِدُهُ.','I welcome my new classmate and help them.']
 ]
 return {id:'hijra',narrator:'fitra/characters/series/grandpa-reda-portrait.webp',levels,glyphs,stories,refs,
 text:{world:['الهجرة','The Hijrah'],nextWorld:['المدينة المنوّرة','Madinah'],levels:names,facts,quiz},
 quizzes:[0,1,2,3].map(i=>[0,1,2,3,4].map(j=>i*5+j)).concat([[1,7,10,18,19]]),
 corrections:{1:'facts0',3:'facts0',6:'facts1',8:'facts1',11:'facts2',13:'facts2',16:'facts3',18:'facts3'}}
})()

const closetCopy={
 saveFailed:['لم يُحفظ الزيّ. راجع مساحة الجهاز مع أهلك.','Could not save. Ask a grown-up to check device storage.'],
 title:['دولاب شخصيّتي','My wardrobe'], colors:['لون الزيّ','Outfit colour'],items:['قطعة مميّزة','Accessories'],
 shades:[['الأصلي','Original'],['نعناع','Mint'],['توت','Berry'],['سماء','Sky'],['بنفسج','Violet'],['مانجو','Mango']],
 pieces:[['من غير إضافات','No extras'],['حزام','Belt'],['نجمة','Star'],['حقيبة','Backpack']],
 note:['الزيّ اليومي فقط. ملابس الإحرام تظلّ كما هي.','Everyday outfits only. Ihram stays the same.'],
 unlock:['تُفتح عند','Unlocks at'], keep:['نجومك تبقى معك!','You keep your stars!'],
 save:['احفظ الزيّ','Save outfit'], saved:['حفظنا الزيّ لـ','Outfit saved for'],
 back:['جوازي','Passport'], left:['لفّ لليسار','Turn left'],right:['لفّ لليمين','Turn right'],
 preview:['معاينة الزيّ','Outfit preview'],unavailable:['تعذّر عرض المجسّم هنا. يمكنك حفظ اختيارك.','3D preview unavailable. You can still save your outfit.']
}


const identityCopy={
 title:['أنا بطل الرحلة','My adventure'], edit:['اسمي وشكلي','My name and avatar'],
 name:['اسمي','My name'], prompt:['اختَر شكلك في اللعبة','Choose your look'],
 first:['الاسم الأول (اختياري)','First name (optional)'],hint:['اكتب اسمك هنا','Type your name here'],
 local:['اسمك محفوظ على الجهاز فقط.','Your name stays on this device.'],
 save:['احفظ','Save'], begin:['هيا نبدأ','Let’s start'],clear:['استخدم اسم الشخصية','Use character name'],
 hi:['أهلًا يا ','Hi, '],intro:['اسمع هُدهُد','Hear Hudhud'],choose:['اختَر شخصية أولًا','Choose a character first'],
 error:['تعذّر الحفظ على هذا الجهاز.','Could not save on this device.']
}


const progressLabels={
 all:['كل نجومي','All my stars'],stages:['مراحل','Stages'],
 umrah:['نجوم العمرة','Umrah stars'],prayer:['نجوم الصلاة','Prayer stars'],
 prophets:['نجوم القصص','Story stars'],seerah:['نجوم السيرة','Seerah stars'],hijra:['نجوم الهجرة','Hijra stars']
}


const moveCopy={
 tip:['المس سهمًا لخطوة، أو اسحب الدائرة للمشي','Tap for a step or drag the pad to walk'],
 directions:[['للأمام','Forward'],['للأمام يمينًا','Forward right'],['يمينًا','Right'],['للخلف يمينًا','Back right'],['للخلف','Back'],['للخلف يسارًا','Back left'],['يسارًا','Left'],['للأمام يسارًا','Forward left']],
 path:['اتّبع النور','Follow the light'],
 turn:['الطريق خلفك','Look behind you'],
 close:['اقترب من الحلقة الذهبية','Reach the golden ring'],
 reset:['وجّه الكاميرا نحو الطريق','Face the path'],
 left:['خلّي الكعبة على يسارك','Keep the Kaaba on your left']
}

// REVIEW الصلاة والطهارة: مسلم 224، إسلام ويب 13947، دار الإفتاء المصرية 15434.
// REVIEW الصلوات وعدد الركعات للمقيم: binbaz.org.sa/fatwas/17464، أذان الفجر 20403.
const cityCopy={
 visit:['رحلة المدينة المنوّرة','Madinah adventure'],
 preview:['٣ محطّات','3 stops'],
 title:['يوم في المسجد النبوي','A day at the Prophet’s Mosque'],
 sim:['اختار صلاة نعيش وقتها سوا. دي جولة تعليمية، مش مواقيت حقيقية.','Pick a prayer to explore together. This is a simulation, not local prayer times.'],
 names:[['الفجر','Fajr'],['الظهر','Dhuhr'],['العصر','Asr'],['المغرب','Maghrib'],['العشاء','Isha']],
 welcome:['حمدلله ع السلامة يا بطل. إحنا وصلنا المدينة. تعالى نمشي سوا على مهلنا.','We’re in Madinah. Let’s walk together, nice and slowly.'],
 welcomeGirl:['وصلنا المدينة. يلا نتمشّى سوا على مهلنا.','We’re in Madinah. Let’s walk together, nice and slowly.'],
 plaza:['شايفين القبة الخضرا؟ نمشي ناحية الباب أو نلفّ تحت المظلّات.','See the green dome? Walk to the door or explore the shaded courtyard.'],
 door:['ندخل بهدوء','Go inside quietly'],doorTarget:['باب المسجد','Mosque entrance'],
 sit:['نفتح المصحف','Open the Mushaf'],book:['حامل المصحف','Quran stand'],
 verse:['سورة الفاتحة','Surah Al-Fatihah'],next:['الآية التالية','Next verse'],previous:['الآية السابقة','Previous verse'],
 wudu:['نتوضّى سوا','Make wudu together'],ready:['أنا على وضوء','I have wudu'],
 pure:['قبل ما نمسك المصحف أو نصلّي، نتأكد إننا على وضوء.','Before handling the Mushaf or praying, let’s make sure we have wudu.'],
 back:['نرجع للجولة','Back to the walk'],pray:['نستعدّ للصلاة','Prepare for prayer'],row:['صفّ الصلاة','Prayer row'],
 start:['نقف في الصفّ','Stand in the row'],call:['الأذان','Adhan'],fajr:['مقطع من الأذان','Adhan excerpt'],
 listen:['نسمع الأذان بهدوء.','Let’s listen quietly.'],
 fajrNote:['دي بداية الأذان بس. في أذان الفجر بنسمع كمان «الصلاة خير من النوم».','Only the opening is played here. The dawn call also includes “Prayer is better than sleep.”'],
 count:['عدد ركعات الفرض للمقيم','Obligatory units for a resident'],
 learn:['نتعرّف على عدد الركعات مع بابا. تعلّم الصلاة عمليًا مع أهلك.','Count the units with Dad. Practise the prayer itself with your family.'],
 again:['إعادة الاستماع','Listen again'],turn:['وجّه الكاميرا للهدف','Face the destination'],out:['الساحات','Courtyard'],
 home:['الرئيسية','Home'],watch:['نستكشف المسجد ونقرب من المصحف.','Explore the prayer hall and find the Quran stand.'],
 // REVIEW سورة الفاتحة ١–٧، https://quran.com/al-fatihah — قراءة بصرية فقط، لا نطق آلي.
 verses:['بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ','ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ','ٱلرَّحْمَٰنِ ٱلرَّحِيمِ','مَٰلِكِ يَوْمِ ٱلدِّينِ','إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ','صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ']
}

// REVIEW تدريب ترتيب الحركات للمقيم، وليس شرحًا كاملًا لأحكام الصلاة.
// البخاري ٧٥٧ و٨٢٨ ومسلم ٤٩٨. لا يستعمل صوت الجهاز لتلاوة القرآن أو الأذكار.
const salahSteps={
 map:['الصلوات الخمس','Five prayers'],
 pick:['نختار صلاة ونراجع الحركات معًا. هذا تدريب، وتعلّم الصلاة يكون مع أهلنا.','Choose a prayer and review the movements. This is practice. Learn to pray with your family.'],
 try:['نتعلّم الحركات','Practise the movements'],
 back:['السابق','Back'],next:['التالي','Next'],close:['العودة للجولة','Back to the walk'],
 unit:['الركعة','Unit'],of:['من','of'],again:['استمع','Listen'],choose:['صلاة أخرى','Another prayer'],
 end:['انتهى التدريب. نراجع الصلاة مع أهلنا.','Practice complete. Review the prayer with your family.'],
 steps:{
  open:['بنبدأ الصلاة وإحنا واقفين. أوّل حاجة، تَكْبِيرَةُ الإِحْرَام.','Stand and begin with the opening takbir.'],
  stand:['وإحنا واقفين، بنقرأ سُورَة الفَاتِحَة.','Recite Al-Fatihah while standing.'],
  bow:['نركع، ونطْمَئِنّ في الرُّكوع.','Bow and pause calmly.'],
  rise:['نرفع من الرُّكوع ونقف مستقيمين، ونطْمَئِنّ.','Rise from bowing and stand upright.'],
  down:['نسجد السَّجْدة الأولى، ونطْمَئِنّ في السُّجود.','Make the first prostration calmly.'],
  sit:['نَجْلِسُ بَيْنَ السَّجْدَتَيْنِ بِطُمَأْنِينَة.','Sit calmly between the two prostrations.'],
  second:['نسجد السَّجْدة التانية، ونطْمَئِنّ في السُّجود.','Make the second prostration.'],
  first:['نجلس عشان نقرأ التَّشَهُّد الأوّل.','Sit for the first tashahhud.'],
  last:['نجلس للتَّشَهُّد الأخير، ونصلّي على النبيّ صلّى الله عليه وسلّم.','Sit for the final tashahhud and send blessings upon the Prophet.'],
  peace:['نختم الصلاة بالتَّسْليم.','Finish the prayer with the taslim.']
 }
}
