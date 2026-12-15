// Short on-screen captions accompany the original voice tracks. Preserve the
// whole reading, including Quranic marks, in reading activities.
const littleReader=()=>ageBand()==='4-6'
const juniorCopy=(()=>{
 const stories={
  nuh:[
   ['كان قوم نوح يعبدون أصنامًا لا تسمعهم.','Nuh’s people worshipped idols that could not hear them.'],
   ['دعا نوح قومه لعبادة الله وحده ٩٥٠ سنة.','Nuh called his people to worship Allah alone for 950 years.'],
   ['أمر الله نوحًا أن يبني سفينة.','Allah told Nuh to build a ship.'],
   ['صبر نوح وهو يبني السفينة.','Nuh kept building patiently.'],
   ['ركب المؤمنون السفينة مع نوح.','The believers boarded the ship with Nuh.'],
   ['هطل المطر وارتفع الماء.','The rain poured down and the water rose.'],
   ['حفظ الله من في السفينة بين الأمواج.','Allah kept everyone on the ship safe.'],
   ['استقرّت السفينة على جبل الجوديّ.','The ship came to rest on Mount Judi.']],
  ibrahim:[
   ['سأل إبراهيم قومه عن الأصنام التي يعبدونها.','Ibrahim asked his people about their idols.'],
   ['علّم إبراهيم قومه أن الله وحده يستحقّ العبادة.','Ibrahim taught that only Allah deserves worship.'],
   ['عرف قوم إبراهيم أن الأصنام لا تتكلّم.','His people knew the idols could not speak.'],
   ['أنقذ الله إبراهيم من النار.','Allah saved Ibrahim from the fire.'],
   ['بنى إبراهيم وإسماعيل الكعبة ودعوا الله أن يتقبّل منهما.','Ibrahim and Ismail built the Kaaba and prayed together.']],
  yusuf:[
   ['رأى يوسف في منامه أحد عشر كوكبًا والشمس والقمر.','Yusuf dreamed of eleven stars, the sun and the moon.'],
   ['أخرجت قافلة يوسف من البئر وأخذته إلى مصر.','A caravan rescued Yusuf and took him to Egypt.'],
   ['نصح يوسف بحفظ القمح لسنوات الجفاف.','Yusuf advised saving wheat for the dry years.'],
   ['سامح يوسف إخوته حين جاءوا يطلبون الطعام.','Yusuf forgave his brothers when they came for food.'],
   ['اجتمع يوسف بأهله وتحقّق حلمه.','Yusuf’s family reunited and his dream came true.']],
  yunus:[
   ['غادر يونس قومه قبل أن يأذن الله له.','Yunus left his people before Allah gave permission.'],
   ['ابتلع حوت كبير يونس في البحر.','A great whale swallowed Yunus.'],
   ['دعا يونس ربّه في الظلام.','Yunus prayed to Allah in the darkness.'],
   ['أنقذ الله يونس وأنبت له شجرة يقطين.','Allah saved Yunus and grew a plant to shade him.'],
   ['آمن قوم يونس بالله.','The people of Yunus believed in Allah.']],
  musa:[
   ['وضعت أمّ موسى رضيعها في صندوق في النهر.','Musa’s mother placed him in a box in the river.'],
   ['أعاد الله موسى إلى أمّه.','Allah returned Musa to his mother.'],
   ['أرسل الله موسى وهارون إلى فرعون.','Allah sent Musa and Harun to Pharaoh.'],
   ['وثق موسى بالله عند البحر.','Musa trusted Allah by the sea.'],
   ['شقّ الله البحر لموسى ومن معه.','Allah parted the sea for Musa and his people.'],
   ['عبر موسى والمؤمنون بسلام.','Musa and the believers crossed safely.']],
  sulayman:[
   ['علّم الله سليمان لغة الطير.','Allah taught Sulayman the language of birds.'],
   ['حذّرت نملة أصحابها من الجيش.','An ant warned the others about the army.'],
   ['ابتسم سليمان وشكر الله.','Sulayman smiled and thanked Allah.'],
   ['أخبر الهدهد سليمان عن قوم يسجدون للشمس.','The hoopoe told Sulayman about people who worshipped the sun.'],
   ['أرسل سليمان رسالة بدأها بالبسملة.','Sulayman began his letter in Allah’s name.']],
  all:[['نفتكر قصص الأنبياء سوا.','Let’s remember the prophets’ stories.'],['دعا الأنبياء الناس لعبادة الله وحده.','The prophets called people to worship Allah alone.']],
  foundations:[['شايف الحجارة في وادي مكة؟','Can you spot the stones in Makkah?'],['ناول إسماعيل أباه إبراهيم الحجارة لبناء الكعبة.','Ismail passed stones to Ibrahim to build the Kaaba.'],['دعا إبراهيم وإسماعيل الله أن يتقبّل عملهما.','They asked Allah to accept their work.']],
  elephant:[['جاء أصحاب الفيل لهدم الكعبة.','The people of the elephant came to destroy the Kaaba.'],['أرسل الله طيورًا في جماعات.','Allah sent flocks of birds.'],['حمى الله بيته من أصحاب الفيل.','Allah protected the Kaaba.']],
  truth:[['صعد النبي ﷺ على الصفا.','The Prophet ﷺ climbed Safa.'],['سأل النبي ﷺ قومه إن كانوا يصدّقونه.','The Prophet ﷺ asked if they would believe him.'],['عرف الناس النبي ﷺ بصدقه.','People knew the Prophet ﷺ always told the truth.']],
  hira:[['زيارة غار حراء ليست من العمرة.','Visiting Hira is not part of Umrah.'],['في حراء نزلت أول آيات سورة العلق.','The first verses of Al-Alaq were revealed in Hira.'],['طمأنت خديجة رضي الله عنها النبي ﷺ.','Khadijah comforted the Prophet ﷺ.']],
  patience:[['حكى خبّاب وأصحابه للنبي ﷺ عن الأذى.','Khabbab and his friends told the Prophet ﷺ about their hardship.'],['ثبت بلال على إيمانه.','Bilal held on to his faith.'],null],
  thawr:[['احتمى النبي ﷺ وأبو بكر في غار ثور.','The Prophet ﷺ and Abu Bakr sheltered in Thawr cave.'],['طمأن النبي ﷺ أبا بكر في الغار.','The Prophet ﷺ reassured Abu Bakr in the cave.'],['نخطّط ونتوكّل على الله.','We plan carefully and trust Allah.']],
  coast:[['ربطت أسماء طعام الرحلة بجزء من نطاقها.','Asma tied the food bag with part of her belt.'],['حفظ الله النبي ﷺ وصاحبه حتى وصلا قباء.','Allah kept the travellers safe until they reached Quba.']],
  masjid:[['شارك النبي ﷺ في بناء المسجد النبوي.','The Prophet ﷺ helped build the mosque.'],['بنى المسلمون المسجد بالطوب وجذوع النخل.','The Muslims built with mud bricks and palm trunks.']],
  brothers:[['آخى النبي ﷺ بين المهاجرين والأنصار.','The Prophet ﷺ joined the emigrants and helpers in brotherhood.'],['عرض سعد نصف ماله على عبد الرحمن.','Saad offered Abdur-Rahman half his wealth.'],['سأل عبد الرحمن عن السوق ليعمل.','Abdur-Rahman asked the way to the market to work.']]
 }
 const tasks={
  row:['المس الحجر المضيء لبناء الجدار.','Tap the glowing stone to build the wall.'],
  flock:['المس أسراب الطيور الثلاثة.','Tap the three flocks of birds.'],
  plank:['المس الألواح لبناء السفينة.','Tap the planks to build the ship.'],
  sky:['المس النجم ثم القمر ثم الشمس.','Tap the star, the moon, then the sun.'],
  star:['المس الكواكب وعدّها.','Tap and count the stars.'],wheat:['اجمع سبع سنابل.','Collect seven ears of wheat.'],
  leaf:['المس الأوراق الخضراء.','Tap the green leaves.'],stone:['المس حجارة الطريق.','Tap the stones on the path.'],
  ant:['ساعد النمل بالضغط على كل نملة.','Tap each ant to help it.'],sand:['المس الرمل عند الفرس.','Touch the sand near the horse.'],
  build:['المس النور لنبني المسجد.','Tap the light to build the mosque.']
 }
 const hajar=[
  ['نفد الماء من هاجر وطفلها في مكة.','Hajar and her baby ran out of water.'],
  ['صعدت هاجر الصفا تبحث عن مساعدة.','Hajar climbed Safa to look for help.'],
  ['سعت هاجر بين الصفا والمروة سبع مرات.','Hajar crossed between Safa and Marwah seven times.'],
  ['نبع ماء زمزم بإذن الله.','By Allah’s permission, Zamzam water sprang up.']]
 const umrah={
  choose:['اختر شخصيتك لنبدأ.','Choose your character to begin.'],
  family:['مَن تحبّ يرافقك؟','Who would you like to bring?'],
  clothes:['ما اللباس المناسب للإحرام؟','What should we wear for Ihram?'],
  intent:['متى نُحرم للعمرة؟','When do we enter Ihram?'],
  enter:['بأيّ قدم ندخل المسجد؟','Which foot enters the mosque first?'],
  arrival:['نتأكد من الوضوء قبل الطواف.','Check your wudu before Tawaf.'],
  stone:['نبحث عن ركن الحجر الأسود من بعيد.','Find the Black Stone’s corner from a distance.'],
  align:['اتبع الأسهم إلى الدائرة الذهبية.','Follow the arrows to the golden circle.'],
  direction:['على أيّ جانب تكون الكعبة ونحن نطوف؟','Which side faces the Kaaba during Tawaf?'],
  pray:['أين نصلّي إذا كان المكان مزدحمًا؟','Where can we pray when it is crowded?'],
  water:['نتبع اللوحات إلى المسعى.','Follow the signs to the Sa’i walkway.'],
  done:['أحسنت إكمال رحلة العمرة!','Well done completing the Umrah journey!']
 }
 const facts=[
  ['ننوي العمرة عند الميقات.','We intend to perform Umrah at the Miqat.'],
  ['ندخل المسجد بالقدم اليمنى.','Enter the mosque with your right foot.'],
  ['نبدأ كل شوط بمحاذاة الحجر الأسود.','Begin each round in line with the Black Stone.'],
  ['نطوف سبعة أشواط والكعبة عن يسارنا.','Walk seven rounds with the Kaaba on your left.'],
  ['نصلّي ركعتين دون أن نغلق الطريق.','Pray two units without blocking the path.'],
  hajar[2],['من الصفا إلى المروة شوط واحد.','Safa to Marwah is one crossing.'],
  ['بعد السعي نتحلّل بالحلق أو التقصير للرجال والتقصير للنساء.','After Sa’i, men shave or trim and women trim their hair.'],
  ['نرفق بالناس في كل خطوة.','Be kind to others at every step.']]
 function story(cur,s){
  if(!littleReader())return
  const index=cur.steps.slice(0,cur.at).filter(x=>x.type==='tell').length
  if(s.type==='tell')return stories[cur.level.id]?.[index]
  if(s.type==='walk')return ['حرّك العصا للأمام.','Push the stick forward.']
  if(s.type==='tap')return tasks[s.target]||s.text
  if(s.type==='order')return ['رتّب مع أهلك.','Put these in order with your family.']
  if(s.q?.[1].startsWith('I broke a cup'))return ['كسرت كوبًا وقلت الحقيقة، هل أحسنت؟','Was it right to admit I broke a cup?']
 }
 const wudu=[
  ['امشِ على السجادة إلى الحوض.','Walk along the rug to the basin.'],
  ['ننوي الوضوء لله بقلوبنا.','In your heart, intend to make wudu for Allah.'],
  ['نبدأ بقول بسم الله.','Start by saying Bismillah.'],
  ['المس الحنفية لفتح قليل من الماء.','Tap the handle to turn on a little water.'],
  ['نغسل الكفّين وبين الأصابع ثلاث مرات.','Wash both hands and between your fingers three times.'],
  ['نتمضمض ونخرج الماء ثلاث مرات.','Rinse your mouth and spit out the water three times.'],
  ['ننظّف الأنف بالماء برفق ثلاث مرات.','Gently rinse your nose three times.'],
  ['نغسل الوجه كله ثلاث مرات.','Wash your whole face three times.'],
  ['نغسل الذراع اليمنى مع المرفق ثلاث مرات.','Wash your right arm including the elbow three times.'],
  ['نغسل الذراع اليسرى مع المرفق ثلاث مرات.','Wash your left arm including the elbow three times.'],
  ['نمسح الرأس بيدين مبلّلتين من الأمام للخلف ثم نعود.','Wipe your head from front to back and return.'],
  ['نمسح الأذنين مرة واحدة.','Wipe both ears once.'],
  ['نغسل القدم اليمنى مع الكعبين ثلاث مرات.','Wash your right foot including the ankles three times.'],
  ['نغسل القدم اليسرى مع الكعبين ثلاث مرات.','Wash your left foot including the ankles three times.'],
  ['نقفل الحنفية عشان نحافظ على الماء.','Turn off the tap to save water.'],
  ['جرّب الوضوء مع أهلك.','Try wudu with your family.'],
  ['اضغط لنبدأ الوضوء.','Tap to begin wudu.'],
  ['اتبع الخط من نقطة الماء المضيئة.','Follow the line from the glowing drop.'],
  ['اختر شخصيتك لنتعلّم الوضوء.','Choose your character to practise wudu.']]
 const laps={
  tawaf:[
   ['نتبع الأسهم والكعبة على يسارنا.','Follow the arrows with the Kaaba on your left.'],
   ['نكبّر ونواصل السير.','Say Allahu Akbar and keep walking.'],
   ['ندعو بما نحبّ.','Ask Allah for what you wish.'],
   ['نبقى خارج الجدار المقوّس.','Stay outside the curved wall.'],
   ['نترك مساحة للآخرين.','Give others space.'],
   ['ندعو لأهلنا وللمسلمين.','Pray for our families and all Muslims.'],
   ['ننهي الطواف عند محاذاة الحجر الأسود.','Finish in line with the Black Stone.']],
  sai:[
   ['نمشي من الصفا إلى المروة.','Walk from Safa to Marwah.'],
   ['نعود من المروة إلى الصفا.','Go back to Safa.'],
   ['نذكر الله وندعو.','Remember Allah and pray.'],
   ['نعود إلى الصفا مع أهلنا.','Go back to Safa with your family.'],
   ['نمشي برفق ونترك ممرًّا للآخرين.','Walk gently and leave space for others.'],
   ['نرجع إلى الصفا للمرة الأخيرة.','Return to Safa one last time.'],
   ['ننهي السعي عند المروة.','Finish at Marwah.']]
 }
 function fact(world,level,i,original){
  if(!littleReader())return original
  if(world==='umrah')return facts[i]?L(facts[i]):original
  if(world==='prayer')return L([
   ['نتوضأ قبل الصلاة.','Make wudu before praying.'],
   ['نستمع للأذان ونردّد ما تعلّمناه.','Listen and respond to the adhan.'],
   ['نستقبل القبلة في الصلاة.','Face the qibla when you pray.']][i])
  if(level==='makkah')return L(['نتعلّم الصدق والصبر.','We learn honesty and patience.'])
  if(level==='migration')return L(['نتعاون ونشارك ما نحب.','We help each other and share.'])
  if(level==='patience')return L(['لو حد آذاك، ابعد واطلب مساعدة كبير تثق به.','Move away and ask a trusted adult for help.'])
  const last=stories[level]?.at(-1)
  return last?L(last):original
 }
 function guide(text,step,round){
  if(!littleReader())return text
  if(laps[step]?.[round])return L(laps[step][round])
  if(text===hajarCopy.lines[0][0])return L(['المس المروة ثمّ الصفا.','Tap Marwah and then Safa.'])
  const j=journeyText.story.findIndex(pair=>pair.includes(text))
  if(j>=0&&hajar[j])return L(hajar[j])
  if(step==='rounds')return L(['كم شوطًا نطوف؟','How many rounds do we walk?'])
  if(step==='finish')return L(['كيف نتحلّل بمساعدة الكبار؟','How do we leave Ihram with a grown-up’s help?'])
  if(step==='safa')return (text.match(/﴿.*?﴾/)?.[0]||'')+' '+L(['من أين نبدأ السعي؟','Where does Sa’i begin?'])
  if(umrah[step])return L(umrah[step])
  return text
 }
 function hint(step,girl){
  if(!littleReader())return
  return {
   clothes:girl?['تختار المُحرمة لباسًا ساترًا.','Choose modest clothing for Ihram.']:['يلبس المُحرم إزارًا ورداءً.','Wear the two Ihram cloths.'],
   intent:['نُحرم عند الميقات.','Enter Ihram at the Miqat.'],
   enter:['ندخل بالقدم اليمنى.','Step in with the right foot.'],
   stone:['نبدأ عند محاذاة الحجر الأسود.','Start in line with the Black Stone.'],
   direction:['الكعبة على يسارنا.','Keep the Kaaba on your left.'],
   rounds:['نطوف سبعة أشواط.','Walk seven rounds.'],
   pray:['نصلّي دون أن نغلق الطريق.','Pray without blocking the path.'],
   safa:['نبدأ من الصفا.','Start at Safa.'],
   finish:girl?['تقصّر المرأة من أطراف شعرها.','Women trim the ends of their hair.']:['يحلق الرجل شعره أو يقصّره.','Men shave or trim their hair.']
  }[step]
 }
 return {story,guide,fact,wudu,hint}
})()
