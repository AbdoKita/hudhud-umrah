'use strict'
// «قصص الأنبياء» told by Grandpa Reda. Scenes show places and nature only: no prophet is ever drawn.
// Every line is taken from the Qur'an (sura:aya given in ref) and checked against Fitra's
// "Prophet Stories for Kids". Weak or Isra'iliyyat details from the book were left out.
// REVIEW: send the Arabic lines and the verse spelling for a scholar's check before release.
const prophetsWorld={
 id:'prophets',
 narrator:'fitra/characters/series/grandpa-reda.webp',
 levels:[
  {id:'nuh',icon:'ark'},
  {id:'ibrahim',icon:'moon'},
  {id:'yusuf',icon:'wheat'},
  {id:'yunus',icon:'wave'},
  {id:'musa',icon:'sea'},
  {id:'sulayman',icon:'ant'},
  {id:'all',icon:'book'}
 ],
 quizzes:[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],[25,26,27,28,29],[7,11,17,21,28]],
 corrections:{1:'facts0',6:'facts1',11:'facts2',16:'facts3',21:'facts4',26:'facts5'},
 glyphs:{
  ark:'M2 14h20l-3 6H5zM6 14V9h12v5M9 9V6h6v3M12 3v3',
  moon:'M15 3a8 8 0 1 0 6 13A7 7 0 0 1 15 3zM5 5l1 2M3 9h2',
  wheat:'M12 22V8M12 8c-3-1-4-4-4-6 3 1 4 3 4 6zm0 0c3-1 4-4 4-6-3 1-4 3-4 6zM12 14c-3-1-4-4-4-6 3 1 4 3 4 6zm0 0c3-1 4-4 4-6-3 1-4 3-4 6z',
  wave:'M2 12q3-4 6 0t6 0 6 0M2 17q3-4 6 0t6 0 6 0M8 7a4 4 0 0 1 8 0',
  sea:'M2 8q3-3 6 0t6 0 6 0M2 20q3-3 6 0t6 0 6 0M10 9v10M14 9v10',
  ant:'M12 8a2 2 0 1 0 0-.1M12 10v8M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0M7 9l3 2M17 9l-3 2M7 17l3-2M17 17l-3-2M10 4 9 2M14 4l1-2',
  book:'M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14'
 },
 text:{
  world:['قصص الأنبياء','Prophets’ stories'],
  nextWorld:['قصص جديدة','More stories'],
  levels:[
   ['نوح عليه السلام','Nuh (peace be upon him)'],
   ['إبراهيم عليه السلام','Ibrahim (peace be upon him)'],
   ['يوسف عليه السلام','Yusuf (peace be upon him)'],
   ['يونس عليه السلام','Yunus (peace be upon him)'],
   ['موسى عليه السلام','Musa (peace be upon him)'],
   ['سليمان عليه السلام','Sulayman (peace be upon him)'],
   ['القصص كلها','All the stories']
  ],
  facts:[
   ['صَبَرَ نُوحٌ عَلَيْهِ السَّلَامُ وَدَعَا قَوْمَهُ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا، فَنَجَّاهُ اللَّهُ وَالْمُؤْمِنِينَ فِي السَّفِينَةِ.','Nuh, peace be upon him, called his people patiently for nine hundred and fifty years, and Allah saved him and the believers in the ship.']
,
   ['نَجَّى اللَّهُ إِبْرَاهِيمَ مِنَ النَّارِ فَكَانَتْ بَرْدًا وَسَلَامًا، وَبَنَى مَعَ ابْنِهِ إِسْمَاعِيلَ الْكَعْبَةَ.','Allah saved Ibrahim from the fire, which became cool and safe, and he built the Ka‘bah with his son Isma‘il.'],
   ['صَبَرَ يُوسُفُ وَكَانَ أَمِينًا، وَسَامَحَ إِخْوَتَهُ فَقَالَ: لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ.','Yusuf was patient and honest, and he forgave his brothers: “No blame on you today.”'],
   ['فِي الظُّلُمَاتِ دَعَا يُونُسُ: لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ، فَنَجَّاهُ اللَّهُ مِنَ الْغَمِّ.','In the darkness Yunus called: “There is no god but You, glory be to You,” and Allah saved him from his sorrow.'],
   ['عِنْدَ الْبَحْرِ قَالَ مُوسَى بِثِقَةٍ: كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ، فَانْفَلَقَ الْبَحْرُ بِأَمْرِ اللَّهِ.','At the sea Musa said with trust: “No! My Lord is with me, He will guide me,” and the sea parted by Allah’s command.'],
   ['تَبَسَّمَ سُلَيْمَانُ مِنْ قَوْلِ النَّمْلَةِ وَشَكَرَ اللَّهَ عَلَى نِعَمِهِ.','Sulayman smiled at the ant’s words and thanked Allah for His blessings.'],
   ['دَعَا الْأَنْبِيَاءُ إِلَى عِبَادَةِ اللَّهِ وَحْدَهُ، وَصَبَرُوا وَشَكَرُوا، فَنَصَرَهُمُ اللَّهُ.','The prophets called people to worship Allah alone. They were patient and thankful, and Allah helped them.']
  ],
  quiz:[
   ['دَعَا نُوحٌ قَوْمَهُ إِلَى عِبَادَةِ اللَّهِ وَحْدَهُ.','Nuh called his people to worship Allah alone.'],
   ['تَرَكَ نُوحٌ الدَّعْوَةَ بَعْدَ أَيَّامٍ قَلِيلَةٍ.','Nuh gave up after only a few days.'],
   ['صَنَعَ نُوحٌ السَّفِينَةَ بِأَمْرِ اللَّهِ.','Nuh built the ship because Allah commanded him.'],
   ['حَمَلَ نُوحٌ فِي السَّفِينَةِ مِنْ كُلِّ زَوْجَيْنِ اثْنَيْنِ.','Nuh carried a pair of every kind in the ship.'],
   ['اسْتَقَرَّتِ السَّفِينَةُ عَلَى جَبَلِ الْجُودِيِّ.','The ship came to rest on Mount Judi.'],
   ['عَرَفَ إِبْرَاهِيمُ أَنَّ اللَّهَ وَحْدَهُ هُوَ الرَّبُّ.','Ibrahim knew that Allah alone is the Lord.'],
   ['أَحْرَقَتِ النَّارُ إِبْرَاهِيمَ.','The fire burned Ibrahim.'],
   ['جَعَلَ اللَّهُ النَّارَ بَرْدًا وَسَلَامًا عَلَى إِبْرَاهِيمَ.','Allah made the fire cool and safe for Ibrahim.'],
   ['بَنَى إِبْرَاهِيمُ وَإِسْمَاعِيلُ الْكَعْبَةَ.','Ibrahim and Isma‘il built the Ka‘bah.'],
   ['الشَّمْسُ تَغِيبُ، فَلَا تَكُونُ رَبًّا.','The sun sets, so it cannot be a lord.'],
   ['رَأَى يُوسُفُ فِي مَنَامِهِ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ.','In his dream Yusuf saw eleven stars, the sun and the moon.'],
   ['انْتَقَمَ يُوسُفُ مِنْ إِخْوَتِهِ.','Yusuf took revenge on his brothers.'],
   ['فَسَّرَ يُوسُفُ رُؤْيَا الْمَلِكِ.','Yusuf explained the king’s dream.'],
   ['حَفِظَ النَّاسُ الْقَمْحَ فِي سُنْبُلِهِ لِسَنَوَاتِ الْقَحْطِ.','People kept the wheat in its ears for the dry years.'],
   ['سَامَحَ يُوسُفُ إِخْوَتَهُ.','Yusuf forgave his brothers.'],
   ['دَعَا يُونُسُ رَبَّهُ وَهُوَ فِي بَطْنِ الْحُوتِ.','Yunus called his Lord inside the whale.'],
   ['لَمْ يَسْمَعْ أَحَدٌ دُعَاءَ يُونُسَ فِي الظُّلُمَاتِ.','No one heard Yunus’s prayer in the darkness.'],
   ['نَجَّى اللَّهُ يُونُسَ مِنَ الْغَمِّ.','Allah saved Yunus from his sorrow.'],
   ['أَنْبَتَ اللَّهُ لِيُونُسَ شَجَرَةً مِنْ يَقْطِينٍ.','Allah made a gourd plant grow for Yunus.'],
   ['آمَنَ قَوْمُ يُونُسَ.','The people of Yunus believed.'],
   ['أَوْحَى اللَّهُ إِلَى أُمِّ مُوسَى أَنْ تَضَعَهُ فِي الْيَمِّ.','Allah inspired Musa’s mother to place him in the river.'],
   ['خَافَ مُوسَى عِنْدَ الْبَحْرِ وَيَئِسَ.','Musa lost hope at the sea.'],
   ['دَعَا مُوسَى: رَبِّ اشْرَحْ لِي صَدْرِي.','Musa prayed: “My Lord, open my heart for me.”'],
   ['انْفَلَقَ الْبَحْرُ بِأَمْرِ اللَّهِ.','The sea parted by Allah’s command.'],
   ['أَرْسَلَ اللَّهُ هَارُونَ مَعَ مُوسَى.','Allah sent Harun with Musa.'],
   ['عَلَّمَ اللَّهُ سُلَيْمَانَ مَنْطِقَ الطَّيْرِ.','Allah taught Sulayman the speech of birds.'],
   ['لَمْ يَهْتَمَّ سُلَيْمَانُ بِكَلَامِ النَّمْلَةِ.','Sulayman did not care about the ant’s words.'],
   ['جَاءَ الْهُدْهُدُ إِلَى سُلَيْمَانَ بِخَبَرٍ مِنْ سَبَإٍ.','The hoopoe brought Sulayman news from Saba.'],
   ['بَدَأَ سُلَيْمَانُ رِسَالَتَهُ بِبِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ.','Sulayman began his letter with “In the name of Allah, the Most Merciful.”'],
   ['شَكَرَ سُلَيْمَانُ اللَّهَ عَلَى نِعَمِهِ.','Sulayman thanked Allah for His blessings.']
  ]
 },
 // Steps: tell, choice, tap (touch glowing things in the scene) and order (build a verse word by word).
 stories:{
  nuh:[
   {type:'tell',page:0,text:['يَا أَحْفَادِي الْأَحِبَّاءَ، تَعَالَوْا أَحْكِ لَكُمْ قِصَّةَ نَبِيِّ اللَّهِ نُوحٍ عَلَيْهِ السَّلَامُ. كَانَ قَوْمُهُ قَدْ تَرَكُوا عِبَادَةَ اللَّهِ وَحْدَهُ، وَصَارُوا يَعْبُدُونَ أَصْنَامًا لَا تَسْمَعُ وَلَا تَنْفَعُ.','My dear grandchildren, come and let me tell you the story of Allah’s prophet Nuh, peace be upon him. His people had stopped worshipping Allah alone. They worshipped idols that could not hear and could not help.'],ref:['نوح: ٢٣','Nuh 71:23']},
   {type:'tell',page:0,text:['فَأَرْسَلَ اللَّهُ نُوحًا يَقُولُ لَهُمْ: اعْبُدُوا اللَّهَ وَحْدَهُ. وَظَلَّ يَدْعُوهُمْ لَيْلًا وَنَهَارًا، أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا، وَلَمْ يَيْأَسْ.','So Allah sent Nuh to tell them: worship Allah alone. He called them night and day for nine hundred and fifty years, and he never gave up.'],ref:['نوح: ٥ · العنكبوت: ١٤','Nuh 71:5 · Al-Ankabut 29:14']},
   {type:'choice',page:0,q:['كَمْ سَنَةً دَعَا نُوحٌ قَوْمَهُ؟','How long did Nuh call his people?'],options:[['أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا','950 years'],['عَشْرَ سَنَوَاتٍ','Ten years']],hint:['صَبَرَ نُوحٌ عَلَيْهِ السَّلَامُ زَمَنًا طَوِيلًا جِدًّا: أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا.','Nuh was patient for a very long time: nine hundred and fifty years.']},
   {type:'tell',page:1,text:['وَآمَنَ مَعَهُ عَدَدٌ قَلِيلٌ. فَأَمَرَهُ اللَّهُ أَنْ يَصْنَعَ سَفِينَةً كَبِيرَةً، وَعَلَّمَهُ كَيْفَ يَصْنَعُهَا.','Only a few people believed with him. Then Allah commanded him to build a big ship, and taught him how to build it.'],ref:['هود: ٣٧ و٤٠','Hud 11:37, 40']},
   {type:'tap',page:1,count:5,target:'plank',text:['هَيَّا نَرَى كَيْفَ ارْتَفَعَتِ السَّفِينَةُ! اضْغَطْ عَلَى أَلْوَاحِ الْخَشَبِ الْمُضِيئَةِ.','Let’s see the ship grow! Tap the glowing wooden planks.'],assisted:true,help:prophetAssist},
   {type:'tell',page:1,text:['وَكَانَ بَعْضُ قَوْمِهِ يَمُرُّونَ بِهِ فَيَسْخَرُونَ مِنْهُ، وَهُوَ صَابِرٌ يُكْمِلُ مَا أَمَرَهُ اللَّهُ بِهِ.','Some of his people passed by and made fun of him, but he stayed patient and kept doing what Allah had commanded.'],ref:['هود: ٣٨','Hud 11:38']},
   {type:'tell',page:2,text:['ثُمَّ جَاءَ أَمْرُ اللَّهِ، فَحَمَلَ نُوحٌ فِي السَّفِينَةِ مِنْ كُلِّ زَوْجَيْنِ اثْنَيْنِ، وَحَمَلَ مَعَهُ الْمُؤْمِنِينَ.','Then Allah’s command came. Nuh carried in the ship a pair of every kind, and the believers came with him.'],ref:['هود: ٤٠','Hud 11:40']},
   // REVIEW: Uthmani spelling of Hud 11:41, including the imala mark in مجراها.
   {type:'order',page:2,intro:['وَقَالَ نُوحٌ لِمَنْ مَعَهُ هَذِهِ الْكَلِمَاتِ الْجَمِيلَةَ. رَتِّبْ كَلِمَاتِ الْآيَةِ!','Nuh said these beautiful words to those with him. Put the words of the verse in order!'],words:['بِسْمِ','ٱللَّهِ','مَجْر۪ىٰهَا','وَمُرْسَىٰهَآ','إِنَّ رَبِّى','لَغَفُورٌ رَّحِيمٌ'],meaning:['In the name of Allah is its sailing and its anchoring. Indeed, my Lord is Forgiving and Merciful.'],ref:['هود: ٤١','Hud 11:41']},
   {type:'tell',page:3,text:['وَفَتَحَ اللَّهُ أَبْوَابَ السَّمَاءِ بِمَاءٍ كَثِيرٍ، وَتَفَجَّرَتِ الْأَرْضُ عُيُونًا، وَارْتَفَعَ الْمَاءُ عَالِيًا.','Allah opened the gates of the sky with pouring water, springs burst from the earth, and the water rose high.'],ref:['القمر: ١١-١٢','Al-Qamar 54:11-12']},
   {type:'tell',page:4,text:['وَجَرَتِ السَّفِينَةُ بِهِمْ فِي مَوْجٍ كَالْجِبَالِ، وَاللَّهُ يَحْفَظُهُمْ.','The ship sailed with them through waves like mountains, and Allah kept them safe.'],ref:['هود: ٤٢','Hud 11:42']},
   {type:'tell',page:5,text:['ثُمَّ أَمَرَ اللَّهُ الْأَرْضَ أَنْ تَبْلَعَ مَاءَهَا، وَالسَّمَاءَ أَنْ تَتَوَقَّفَ، وَاسْتَقَرَّتِ السَّفِينَةُ عَلَى جَبَلِ الْجُودِيِّ، وَنَزَلُوا بِسَلَامٍ وَبَرَكَاتٍ.','Then Allah commanded the earth to swallow its water and the sky to stop. The ship came to rest on Mount Judi, and they came down in peace and with blessings.'],ref:['هود: ٤٤ و٤٨','Hud 11:44, 48']},
   {type:'choice',page:5,q:['مَاذَا نَتَعَلَّمُ مِنْ نَبِيِّ اللَّهِ نُوحٍ؟','What do we learn from Allah’s prophet Nuh?'],options:[['نَصْبِرُ وَنَسْتَمِرُّ فِي الْخَيْرِ','We stay patient and keep doing good'],['نَتْرُكُ الْخَيْرَ إِذَا سَخِرَ مِنَّا أَحَدٌ','We stop doing good if someone laughs at us']],hint:['نُوحٌ عَلَيْهِ السَّلَامُ لَمْ يَتْرُكِ الْخَيْرَ أَبَدًا، وَصَبَرَ حَتَّى نَصَرَهُ اللَّهُ.','Nuh never stopped doing good. He was patient until Allah helped him.']}
  ],
  // REVIEW (all verses below): Uthmani spelling to be checked against a printed mushaf.
  ibrahim:[
   {type:'tell',page:0,text:['كَانَ إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ شَابًّا ذَكِيًّا، يَرَى قَوْمَهُ يَصْنَعُونَ تَمَاثِيلَ بِأَيْدِيهِمْ ثُمَّ يَعْبُدُونَهَا! فَسَأَلَهُمْ: مَا هَذِهِ التَّمَاثِيلُ الَّتِي أَنْتُمْ لَهَا عَاكِفُونَ؟','Ibrahim, peace be upon him, was a clever young man. He saw his people carve statues with their own hands and then worship them! He asked them: what are these statues you keep bowing to?'],ref:['الأنبياء: ٥٢','Al-Anbiya 21:52']},
   {type:'tell',page:1,text:['وَأَرَادَ أَنْ يُعَلِّمَ قَوْمَهُ. فَلَمَّا جَاءَ اللَّيْلُ رَأَى نَجْمًا، ثُمَّ الْقَمَرَ، ثُمَّ الشَّمْسَ. وَكُلَّمَا غَابَ وَاحِدٌ مِنْهَا قَالَ: لَا أُحِبُّ الْآفِلِينَ، الَّذِي يَغِيبُ لَا يَكُونُ رَبًّا!','He wanted to teach his people. When night came he saw a star, then the moon, then the sun. Each time one of them set, he said: I do not love things that disappear. Something that sets cannot be a lord!'],ref:['الأنعام: ٧٦-٧٨','Al-An‘am 6:76-78']},
   {type:'tap',page:1,count:3,target:'sky',text:['اضْغَطْ عَلَى النَّجْمِ ثُمَّ الْقَمَرِ ثُمَّ الشَّمْسِ، وَشَاهِدْ كَيْفَ يَغِيبُ كُلٌّ مِنْهَا.','Tap the star, then the moon, then the sun, and watch each one set.'],assisted:true,help:prophetAssist},
   {type:'choice',page:1,q:['مَنْ خَلَقَ النُّجُومَ وَالْقَمَرَ وَالشَّمْسَ؟','Who created the stars, the moon and the sun?'],options:[['اللَّهُ وَحْدَهُ','Allah alone'],['الْقَمَرُ','The moon']],hint:['قَالَ إِبْرَاهِيمُ: وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ. اللَّهُ هُوَ الَّذِي خَلَقَهَا كُلَّهَا.','Ibrahim said: I turn my face to the One who created the heavens and the earth. Allah created them all.']},
   {type:'tell',page:2,text:['وَخَرَجَ قَوْمُهُ يَوْمًا، فَكَسَّرَ إِبْرَاهِيمُ الْأَصْنَامَ إِلَّا كَبِيرَهَا. فَلَمَّا سَأَلُوهُ قَالَ: فَاسْأَلُوهُمْ إِنْ كَانُوا يَنْطِقُونَ! فَعَرَفُوا فِي أَنْفُسِهِمْ أَنَّهَا لَا تَتَكَلَّمُ وَلَا تَنْفَعُ.','One day his people went out, and Ibrahim broke the idols, all except the biggest one. When they asked him, he said: ask them, if they can speak! They knew inside that the idols could not talk or help.'],ref:['الأنبياء: ٥٨-٦٥','Al-Anbiya 21:58-65']},
   {type:'tell',page:3,text:['فَغَضِبُوا وَأَشْعَلُوا نَارًا كَبِيرَةً وَأَلْقَوْهُ فِيهَا. لَكِنَّ اللَّهَ أَمَرَ النَّارَ أَمْرًا عَجِيبًا!','They became angry, lit a huge fire and threw him into it. But Allah gave the fire an amazing command!'],ref:['الأنبياء: ٦٨','Al-Anbiya 21:68']},
   {type:'order',page:3,intro:['رَتِّبْ كَلِمَاتِ الْآيَةِ لِتَعْرِفَ مَاذَا قَالَ اللَّهُ لِلنَّارِ!','Put the words of the verse in order to learn what Allah said to the fire!'],words:['قُلْنَا','يَٰنَارُ','كُونِى','بَرْدًا','وَسَلَٰمًا','عَلَىٰٓ إِبْرَٰهِيمَ'],meaning:['We said: O fire, be coolness and safety for Ibrahim.'],ref:['الأنبياء: ٦٩','Al-Anbiya 21:69']},
   {type:'tell',page:4,text:['وَبَعْدَ سِنِينَ، بَنَى إِبْرَاهِيمُ مَعَ ابْنِهِ إِسْمَاعِيلَ الْكَعْبَةَ فِي مَكَّةَ، يَرْفَعَانِ حِجَارَتَهَا وَيَدْعُوَانِ: رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ.','Years later, Ibrahim and his son Isma‘il built the Ka‘bah in Makkah. As they raised its stones they prayed: Our Lord, accept this from us. You are the All-Hearing, the All-Knowing.'],ref:['البقرة: ١٢٧','Al-Baqarah 2:127']},
   {type:'choice',page:4,q:['مَاذَا قَالَ إِبْرَاهِيمُ وَإِسْمَاعِيلُ وَهُمَا يَبْنِيَانِ الْكَعْبَةَ؟','What did Ibrahim and Isma‘il say while building the Ka‘bah?'],options:[['رَبَّنَا تَقَبَّلْ مِنَّا','Our Lord, accept this from us'],['انْظُرُوا إِلَيْنَا','Look at us']],hint:['كَانَا يَعْمَلَانِ لِلَّهِ وَحْدَهُ، فَدَعَوَا: رَبَّنَا تَقَبَّلْ مِنَّا.','They worked for Allah alone, so they prayed: Our Lord, accept this from us.']}
  ],
  yusuf:[
   {type:'tell',page:0,text:['رَأَى يُوسُفُ عَلَيْهِ السَّلَامُ وَهُوَ صَغِيرٌ رُؤْيَا عَجِيبَةً: أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ يَسْجُدُونَ لَهُ! فَقَالَ لَهُ أَبُوهُ يَعْقُوبُ: لَا تَقْصُصْ رُؤْيَاكَ عَلَى إِخْوَتِكَ.','When Yusuf, peace be upon him, was young, he saw an amazing dream: eleven stars, the sun and the moon bowing to him! His father Ya‘qub told him: do not tell your dream to your brothers.'],ref:['يوسف: ٤-٥','Yusuf 12:4-5']},
   {type:'tap',page:0,count:11,target:'star',text:['هَيَّا نَعُدَّ الْكَوَاكِبَ! اضْغَطْ عَلَى النُّجُومِ الْمُضِيئَةِ حَتَّى تَصِلَ إِلَى أَحَدَ عَشَرَ.','Let’s count the stars! Tap the shining stars until you reach eleven.'],assisted:true,help:prophetAssist},
   {type:'tell',page:1,text:['وَحَسَدَهُ إِخْوَتُهُ فَأَلْقَوْهُ فِي بِئْرٍ، وَاللَّهُ مَعَهُ لَا يَنْسَاهُ. ثُمَّ مَرَّتْ قَافِلَةٌ فَأَخْرَجُوهُ، وَذَهَبُوا بِهِ إِلَى مِصْرَ.','His brothers were jealous and threw him into a well, but Allah was with him and never forgot him. Then a caravan passed by, took him out, and carried him to Egypt.'],ref:['يوسف: ١٥ و١٩-٢١','Yusuf 12:15, 19-21']},
   {type:'choice',page:1,q:['كَيْفَ كَانَ يُوسُفُ وَهُوَ بَعِيدٌ عَنْ أَهْلِهِ؟','How was Yusuf while he was far from his family?'],options:[['صَابِرًا أَمِينًا يَفْعَلُ الْخَيْرَ','Patient and honest, doing good'],['غَاضِبًا يَتْرُكُ الْخَيْرَ','Angry and stopped doing good']],hint:['صَبَرَ يُوسُفُ وَبَقِيَ أَمِينًا، وَلِذَلِكَ أَحَبَّهُ النَّاسُ.','Yusuf stayed patient and honest, and that is why people loved him.']},
   {type:'tell',page:2,text:['وَرَأَى مَلِكُ مِصْرَ سَبْعَ بَقَرَاتٍ سِمَانٍ تَأْكُلُهُنَّ سَبْعٌ عِجَافٌ، وَسَبْعَ سُنْبُلَاتٍ خُضْرٍ وَأُخَرَ يَابِسَاتٍ. فَفَسَّرَهَا يُوسُفُ: ازْرَعُوا سَبْعَ سِنِينَ، وَاتْرُكُوا الْقَمْحَ فِي سُنْبُلِهِ لِسَنَوَاتِ الْقَحْطِ.','The king of Egypt dreamed of seven fat cows eaten by seven thin ones, and seven green ears of grain and others dry. Yusuf explained it: plant for seven years, and keep the wheat in its ears for the dry years.'],ref:['يوسف: ٤٣ و٤٧-٤٨','Yusuf 12:43, 47-48']},
   {type:'tap',page:2,count:7,target:'wheat',text:['سَاعِدْ أَهْلَ مِصْرَ! اجْمَعْ سَبْعَ سَنَابِلَ ذَهَبِيَّةٍ لِلْمَخْزَنِ.','Help the people of Egypt! Gather seven golden ears of wheat for the storehouse.'],assisted:true,help:prophetAssist},
   {type:'tell',page:3,text:['وَجَعَلَهُ الْمَلِكُ عَلَى خَزَائِنِ الْأَرْضِ. وَجَاءَ إِخْوَتُهُ يَطْلُبُونَ الطَّعَامَ، فَعَرَفَهُمْ، وَلَمْ يَنْتَقِمْ مِنْهُمْ، بَلْ سَامَحَهُمْ.','The king put him in charge of the storehouses. His brothers came asking for food. He knew them, and instead of taking revenge, he forgave them.'],ref:['يوسف: ٥٥ و٥٨','Yusuf 12:55, 58']},
   {type:'order',page:3,intro:['رَتِّبْ كَلِمَاتِ يُوسُفَ الْجَمِيلَةَ لِإِخْوَتِهِ!','Put Yusuf’s beautiful words to his brothers in order!'],words:['لَا تَثْرِيبَ','عَلَيْكُمُ','ٱلْيَوْمَ','يَغْفِرُ','ٱللَّهُ','لَكُمْ'],meaning:['No blame upon you today. Allah will forgive you.'],ref:['يوسف: ٩٢','Yusuf 12:92']},
   {type:'tell',page:4,text:['ثُمَّ جَاءَ أَبُوهُ وَأَهْلُهُ كُلُّهُمْ إِلَى مِصْرَ، وَاجْتَمَعَتِ الْأُسْرَةُ مِنْ جَدِيدٍ، وَتَحَقَّقَتْ رُؤْيَا يُوسُفَ كَمَا رَآهَا وَهُوَ صَغِيرٌ.','Then his father and all his family came to Egypt. The family was together again, and Yusuf’s dream came true, just as he had seen it when he was young.'],ref:['يوسف: ٩٩-١٠٠','Yusuf 12:99-100']},
   {type:'choice',page:4,q:['مَاذَا فَعَلَ يُوسُفُ مَعَ إِخْوَتِهِ؟','What did Yusuf do with his brothers?'],options:[['سَامَحَهُمْ','He forgave them'],['عَاقَبَهُمْ','He punished them']],hint:['قَالَ يُوسُفُ: لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ. لَقَدْ سَامَحَهُمْ.','Yusuf said: no blame on you today. He forgave them.']}
  ],
  yunus:[
   {type:'tell',page:0,text:['أَرْسَلَ اللَّهُ يُونُسَ عَلَيْهِ السَّلَامُ إِلَى قَوْمِهِ، فَدَعَاهُمْ فَلَمْ يُؤْمِنُوا. فَغَضِبَ وَخَرَجَ مِنْ بَيْنِهِمْ قَبْلَ أَنْ يَأْذَنَ اللَّهُ لَهُ.','Allah sent Yunus, peace be upon him, to his people. He called them but they did not believe. He became upset and left them before Allah gave him permission.'],ref:['الأنبياء: ٨٧','Al-Anbiya 21:87']},
   {type:'tell',page:1,text:['فَرَكِبَ سَفِينَةً مَمْلُوءَةً، وَاضْطَرَبَ الْبَحْرُ، فَأُلْقِيَ يُونُسُ فِي الْمَاءِ، فَالْتَقَمَهُ حُوتٌ كَبِيرٌ!','He boarded a full ship. The sea grew rough, Yunus was cast into the water, and a huge whale swallowed him!'],ref:['الصافات: ١٤٠-١٤٢','As-Saffat 37:140-142']},
   {type:'tell',page:2,text:['وَفِي ظُلُمَاتِ بَطْنِ الْحُوتِ، وَظُلْمَةِ الْبَحْرِ، وَظُلْمَةِ اللَّيْلِ، لَمْ يَيْأَسْ يُونُسُ، بَلْ دَعَا رَبَّهُ دُعَاءً عَظِيمًا.','In the darkness of the whale, the darkness of the sea and the darkness of the night, Yunus did not lose hope. He called his Lord with a great prayer.'],ref:['الأنبياء: ٨٧','Al-Anbiya 21:87']},
   {type:'order',page:2,intro:['رَتِّبْ دُعَاءَ يُونُسَ، وَاحْفَظْهُ لِتَدْعُوَ بِهِ أَنْتَ أَيْضًا!','Put Yunus’s prayer in order, and learn it so you can say it too!'],words:['لَّآ إِلَٰهَ','إِلَّآ أَنتَ','سُبْحَٰنَكَ','إِنِّى كُنتُ','مِنَ ٱلظَّٰلِمِينَ'],meaning:['There is no god but You, glory be to You. I have done wrong.'],ref:['الأنبياء: ٨٧','Al-Anbiya 21:87']},
   {type:'tell',page:3,text:['فَاسْتَجَابَ اللَّهُ لَهُ وَنَجَّاهُ مِنَ الْغَمِّ، فَأَلْقَاهُ الْحُوتُ عَلَى الشَّاطِئِ وَهُوَ ضَعِيفٌ، وَأَنْبَتَ اللَّهُ عَلَيْهِ شَجَرَةً مِنْ يَقْطِينٍ تُظِلُّهُ.','Allah answered him and saved him from his sorrow. The whale put him on the shore, weak and tired, and Allah made a gourd plant grow over him to shade him.'],ref:['الأنبياء: ٨٨ · الصافات: ١٤٥-١٤٦','Al-Anbiya 21:88 · As-Saffat 37:145-146']},
   {type:'tap',page:3,count:5,target:'leaf',text:['اضْغَطْ عَلَى الْأَوْرَاقِ الْخَضْرَاءِ لِتَكْبُرَ شَجَرَةُ الْيَقْطِينِ.','Tap the green leaves to make the gourd plant grow.'],assisted:true,help:prophetAssist},
   {type:'tell',page:4,text:['ثُمَّ رَجَعَ يُونُسُ إِلَى قَوْمِهِ، فَوَجَدَهُمْ قَدْ آمَنُوا كُلُّهُمْ، وَكَانُوا مِئَةَ أَلْفٍ أَوْ يَزِيدُونَ!','Then Yunus went back to his people and found that they had all believed. They were a hundred thousand or more!'],ref:['الصافات: ١٤٧-١٤٨','As-Saffat 37:147-148']},
   {type:'choice',page:4,q:['مَاذَا نَفْعَلُ إِذَا ضَاقَ صَدْرُنَا أَوْ خِفْنَا؟','What do we do when we feel sad or scared?'],options:[['نَدْعُو اللَّهَ وَنَذْكُرُهُ','We call on Allah and remember Him'],['نَيْأَسُ وَنَبْكِي فَقَطْ','We give up and only cry']],hint:['يُونُسُ دَعَا اللَّهَ فِي أَشَدِّ الظُّلُمَاتِ، فَنَجَّاهُ اللَّهُ. وَقَالَ اللَّهُ: وَكَذَلِكَ نُنْجِي الْمُؤْمِنِينَ.','Yunus called Allah in the deepest darkness and Allah saved him. Allah said: and so We save the believers.']}
  ],
  musa:[
   {type:'tell',page:0,text:['وُلِدَ مُوسَى عَلَيْهِ السَّلَامُ فِي مِصْرَ، وَكَانَ فِرْعَوْنُ ظَالِمًا. فَأَوْحَى اللَّهُ إِلَى أُمِّهِ: ضَعِيهِ فِي صُنْدُوقٍ، وَأَلْقِيهِ فِي النَّهْرِ، وَلَا تَخَافِي وَلَا تَحْزَنِي، إِنَّا رَادُّوهُ إِلَيْكِ.','Musa, peace be upon him, was born in Egypt while Pharaoh was a cruel ruler. Allah inspired his mother: put him in a box and place him in the river. Do not fear and do not be sad. We will bring him back to you.'],ref:['القصص: ٧ · طه: ٣٩','Al-Qasas 28:7 · Ta-Ha 20:39']},
   {type:'tell',page:0,text:['وَحَمَلَ النَّهْرُ الصُّنْدُوقَ إِلَى قَصْرِ فِرْعَوْنَ، وَرَفَضَ الطِّفْلُ كُلَّ الْمُرْضِعَاتِ، حَتَّى رَدَّهُ اللَّهُ إِلَى أُمِّهِ كَمَا وَعَدَهَا.','The river carried the box to Pharaoh’s palace. The baby refused every nurse, until Allah returned him to his mother, just as He had promised.'],ref:['القصص: ٨ و١٢-١٣','Al-Qasas 28:8, 12-13']},
   {type:'choice',page:0,q:['مَنِ الَّذِي حَفِظَ مُوسَى فِي النَّهْرِ؟','Who kept Musa safe in the river?'],options:[['اللَّهُ','Allah'],['الصُّنْدُوقُ وَحْدَهُ','The box by itself']],hint:['اللَّهُ هُوَ الَّذِي حَفِظَ مُوسَى، وَوَفَّى بِوَعْدِهِ لِأُمِّهِ.','Allah kept Musa safe and kept His promise to his mother.']},
   {type:'tell',page:1,text:['وَلَمَّا كَبِرَ، كَلَّمَهُ اللَّهُ عِنْدَ جَبَلِ الطُّورِ، وَأَرْسَلَهُ مَعَ أَخِيهِ هَارُونَ إِلَى فِرْعَوْنَ، وَقَالَ لَهُمَا: قُولَا لَهُ قَوْلًا لَيِّنًا. فَدَعَا مُوسَى رَبَّهُ قَبْلَ هَذِهِ الْمُهِمَّةِ الْكَبِيرَةِ.','When he grew up, Allah spoke to him at Mount Tur and sent him with his brother Harun to Pharaoh, telling them: speak to him gently. Before this big task, Musa prayed to his Lord.'],ref:['طه: ١١-١٤ و٢٩-٣٠ و٤٤','Ta-Ha 20:11-14, 29-30, 44']},
   {type:'order',page:1,intro:['رَتِّبْ دُعَاءَ مُوسَى، وَقُلْهُ قَبْلَ أَيِّ أَمْرٍ صَعْبٍ!','Put Musa’s prayer in order, and say it before anything hard!'],words:['رَبِّ','ٱشْرَحْ لِى','صَدْرِى','وَيَسِّرْ لِىٓ','أَمْرِى'],meaning:['My Lord, open my heart for me, and make my task easy for me.'],ref:['طه: ٢٥-٢٦','Ta-Ha 20:25-26']},
   {type:'tell',page:2,text:['وَرَفَضَ فِرْعَوْنُ أَنْ يُؤْمِنَ. فَخَرَجَ مُوسَى بِالْمُؤْمِنِينَ لَيْلًا، فَتَبِعَهُمْ فِرْعَوْنُ وَجُنُودُهُ حَتَّى وَصَلُوا إِلَى الْبَحْرِ. فَقَالَ أَصْحَابُ مُوسَى: إِنَّا لَمُدْرَكُونَ! فَقَالَ مُوسَى: كَلَّا، إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ.','Pharaoh refused to believe. Musa left with the believers at night, and Pharaoh and his soldiers chased them to the sea. Musa’s people said: we will be caught! Musa said: No! My Lord is with me, He will guide me.'],ref:['الشعراء: ٥٢ و٦٠-٦٢','Ash-Shu‘ara 26:52, 60-62']},
   {type:'tell',page:3,text:['فَأَمَرَ اللَّهُ مُوسَى أَنْ يَضْرِبَ الْبَحْرَ بِعَصَاهُ، فَانْفَلَقَ، فَكَانَ كُلُّ جَانِبٍ كَالْجَبَلِ الْعَظِيمِ، وَظَهَرَ طَرِيقٌ يَابِسٌ فِي وَسَطِ الْبَحْرِ!','Allah commanded Musa to strike the sea with his staff, and it split apart. Each side stood like a great mountain, and a dry path appeared in the middle of the sea!'],ref:['الشعراء: ٦٣ · طه: ٧٧','Ash-Shu‘ara 26:63 · Ta-Ha 20:77']},
   {type:'tap',page:3,count:5,target:'stone',text:['اضْغَطْ عَلَى حِجَارَةِ الطَّرِيقِ الْمُضِيئَةِ لِيَعْبُرَ الْمُؤْمِنُونَ.','Tap the glowing stones on the path so the believers can cross.'],assisted:true,help:prophetAssist},
   {type:'tell',page:4,text:['فَعَبَرَ مُوسَى وَمَنْ مَعَهُ بِسَلَامٍ، وَلَمَّا دَخَلَ فِرْعَوْنُ وَجُنُودُهُ رَجَعَ الْمَاءُ عَلَيْهِمْ فَغَرِقُوا. وَنَجَّى اللَّهُ الْمُؤْمِنِينَ.','Musa and those with him crossed safely. When Pharaoh and his soldiers went in, the water closed over them and they drowned. Allah saved the believers.'],ref:['الشعراء: ٦٥-٦٦','Ash-Shu‘ara 26:65-66']},
   {type:'choice',page:4,q:['مَاذَا قَالَ مُوسَى عِنْدَ الْبَحْرِ؟','What did Musa say at the sea?'],options:[['كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ','No! My Lord is with me, He will guide me'],['لَا أَدْرِي مَاذَا أَفْعَلُ','I don’t know what to do']],hint:['كَانَ مُوسَى وَاثِقًا بِاللَّهِ، فَقَالَ: كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ.','Musa trusted Allah and said: No! My Lord is with me, He will guide me.']}
  ],
  sulayman:[
   {type:'tell',page:0,text:['آتَى اللَّهُ سُلَيْمَانَ عَلَيْهِ السَّلَامُ مُلْكًا عَظِيمًا، وَعَلَّمَهُ مَنْطِقَ الطَّيْرِ، وَسَخَّرَ لَهُ الرِّيحَ. وَكَانَ يَقُولُ: هَذَا مِنْ فَضْلِ رَبِّي.','Allah gave Sulayman, peace be upon him, a great kingdom. He taught him the speech of birds and made the wind serve him. Sulayman always said: this is from my Lord’s grace.'],ref:['النمل: ١٦ و٤٠ · الأنبياء: ٨١','An-Naml 27:16, 40 · Al-Anbiya 21:81']},
   {type:'tell',page:1,text:['وَخَرَجَ سُلَيْمَانُ بِجُنُودِهِ، حَتَّى أَتَوْا عَلَى وَادِي النَّمْلِ. فَقَالَتْ نَمْلَةٌ: يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ، لَا يَحْطِمَنَّكُمْ سُلَيْمَانُ وَجُنُودُهُ وَهُمْ لَا يَشْعُرُونَ.','Sulayman marched out with his army until they came to the valley of the ants. An ant said: O ants, go into your homes so Sulayman and his soldiers do not crush you without noticing.'],ref:['النمل: ١٧-١٨','An-Naml 27:17-18']},
   {type:'tap',page:1,count:6,target:'ant',text:['سَاعِدِ النَّمْلَ! اضْغَطْ عَلَى كُلِّ نَمْلَةٍ لِتَدْخُلَ بَيْتَهَا.','Help the ants! Tap each ant so it goes into its home.'],assisted:true,help:prophetAssist},
   {type:'tell',page:1,text:['فَسَمِعَهَا سُلَيْمَانُ، فَتَبَسَّمَ ضَاحِكًا مِنْ قَوْلِهَا، وَشَكَرَ اللَّهَ عَلَى نِعْمَتِهِ.','Sulayman heard her, smiled at her words, and thanked Allah for His blessing.'],ref:['النمل: ١٩','An-Naml 27:19']},
   {type:'order',page:1,intro:['رَتِّبْ دُعَاءَ سُلَيْمَانَ، دُعَاءَ الشُّكْرِ!','Put Sulayman’s prayer of thanks in order!'],words:['رَبِّ','أَوْزِعْنِىٓ','أَنْ أَشْكُرَ','نِعْمَتَكَ'],meaning:['My Lord, help me to be thankful for Your blessing.'],ref:['النمل: ١٩','An-Naml 27:19']},
   {type:'tell',page:2,text:['وَتَفَقَّدَ سُلَيْمَانُ الطَّيْرَ فَلَمْ يَجِدِ الْهُدْهُدَ! ثُمَّ جَاءَ الْهُدْهُدُ وَقَالَ: جِئْتُكَ مِنْ سَبَإٍ بِخَبَرٍ يَقِينٍ؛ وَجَدْتُ مَلِكَةً وَقَوْمَهَا يَسْجُدُونَ لِلشَّمْسِ مِنْ دُونِ اللَّهِ.','Sulayman checked on the birds and could not find the hoopoe! Then the hoopoe came and said: I bring you sure news from Saba. I found a queen and her people bowing to the sun instead of Allah.'],ref:['النمل: ٢٠-٢٤','An-Naml 27:20-24']},
   {type:'choice',page:2,q:['بِمَاذَا جَاءَ الْهُدْهُدُ إِلَى سُلَيْمَانَ؟','What news did the hoopoe bring Sulayman?'],options:[['قَوْمٌ يَسْجُدُونَ لِلشَّمْسِ','A people bowing to the sun'],['أَنَّ الْمَطَرَ نَزَلَ','That it had rained']],hint:['أَخْبَرَهُ الْهُدْهُدُ عَنْ قَوْمِ سَبَإٍ الَّذِينَ يَسْجُدُونَ لِلشَّمْسِ، فَغَارَ عَلَى التَّوْحِيدِ.','The hoopoe told him about the people of Saba who bowed to the sun. He cared that people worship Allah alone.']},
   {type:'tell',page:3,text:['فَأَرْسَلَ سُلَيْمَانُ رِسَالَةً تَبْدَأُ بِـ: بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. وَفِي النِّهَايَةِ قَالَتِ الْمَلِكَةُ: وَأَسْلَمْتُ مَعَ سُلَيْمَانَ لِلَّهِ رَبِّ الْعَالَمِينَ.','Sulayman sent a letter that began: In the name of Allah, the Most Merciful, the Most Kind. In the end the queen said: I submit, with Sulayman, to Allah, the Lord of all the worlds.'],ref:['النمل: ٣٠ و٤٤','An-Naml 27:30, 44']},
   {type:'choice',page:3,q:['مَاذَا فَعَلَ سُلَيْمَانُ حِينَ سَمِعَ النَّمْلَةَ؟','What did Sulayman do when he heard the ant?'],options:[['تَبَسَّمَ وَشَكَرَ اللَّهَ','He smiled and thanked Allah'],['لَمْ يَهْتَمَّ','He did not care']],hint:['تَبَسَّمَ سُلَيْمَانُ وَقَالَ: رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ.','Sulayman smiled and said: my Lord, help me be thankful for Your blessing.']}
  ],
  all:[
   {type:'tell',page:0,text:['أَحْسَنْتُمْ يَا أَحْفَادِي! سَمِعْتُمْ قِصَصَ سِتَّةٍ مِنْ أَنْبِيَاءِ اللَّهِ. هَيَّا نَرَى مَاذَا تَتَذَكَّرُونَ!','Well done, my grandchildren! You have heard the stories of six of Allah’s prophets. Let’s see what you remember!']},
   {type:'choice',page:0,q:['مَنْ صَنَعَ السَّفِينَةَ بِأَمْرِ اللَّهِ؟','Who built the ship by Allah’s command?'],options:[['نُوحٌ','Nuh'],['مُوسَى','Musa']],hint:['نُوحٌ عَلَيْهِ السَّلَامُ صَنَعَ السَّفِينَةَ، وَنَجَّاهُ اللَّهُ مِنَ الطُّوفَانِ.','Nuh built the ship, and Allah saved him from the flood.']},
   {type:'choice',page:1,q:['مَنْ جَعَلَ اللَّهُ النَّارَ عَلَيْهِ بَرْدًا وَسَلَامًا؟','For whom did Allah make the fire cool and safe?'],options:[['إِبْرَاهِيمُ','Ibrahim'],['سُلَيْمَانُ','Sulayman']],hint:['قَالَ اللَّهُ: يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَى إِبْرَاهِيمَ.','Allah said: O fire, be cool and safe for Ibrahim.']},
   {type:'choice',page:2,q:['مَنْ رَأَى أَحَدَ عَشَرَ كَوْكَبًا فِي مَنَامِهِ؟','Who saw eleven stars in a dream?'],options:[['يُوسُفُ','Yusuf'],['يُونُسُ','Yunus']],hint:['يُوسُفُ عَلَيْهِ السَّلَامُ رَأَى أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ.','Yusuf saw eleven stars, the sun and the moon.']},
   {type:'choice',page:3,q:['مَنْ دَعَا اللَّهَ فِي بَطْنِ الْحُوتِ؟','Who called on Allah inside the whale?'],options:[['يُونُسُ','Yunus'],['يُوسُفُ','Yusuf']],hint:['يُونُسُ دَعَا: لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.','Yunus prayed: there is no god but You, glory be to You, I have done wrong.']},
   {type:'choice',page:4,q:['مَنِ انْفَلَقَ لَهُ الْبَحْرُ بِأَمْرِ اللَّهِ؟','For whom did the sea part by Allah’s command?'],options:[['مُوسَى','Musa'],['نُوحٌ','Nuh']],hint:['ضَرَبَ مُوسَى الْبَحْرَ بِعَصَاهُ بِأَمْرِ اللَّهِ فَانْفَلَقَ.','Musa struck the sea with his staff by Allah’s command, and it parted.']},
   {type:'choice',page:5,q:['مَنْ سَمِعَ كَلَامَ النَّمْلَةِ فَتَبَسَّمَ؟','Who heard the ant and smiled?'],options:[['سُلَيْمَانُ','Sulayman'],['إِبْرَاهِيمُ','Ibrahim']],hint:['سُلَيْمَانُ عَلَيْهِ السَّلَامُ عَلَّمَهُ اللَّهُ مَنْطِقَ الطَّيْرِ، وَسَمِعَ النَّمْلَةَ فَتَبَسَّمَ.','Allah taught Sulayman the speech of birds. He heard the ant and smiled.']},
   {type:'tell',page:5,text:['كُلُّ الْأَنْبِيَاءِ دَعَوْا إِلَى عِبَادَةِ اللَّهِ وَحْدَهُ، وَصَبَرُوا وَشَكَرُوا. فَلْنَكُنْ مِثْلَهُمْ: نَصْبِرُ، وَنَشْكُرُ، وَنَدْعُو اللَّهَ دَائِمًا.','All the prophets called people to worship Allah alone. They were patient and thankful. Let us be like them: patient, thankful, and always calling on Allah.']}
  ]
 }
}
