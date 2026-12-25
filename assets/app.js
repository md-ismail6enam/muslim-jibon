/* কোরআন অ্যাপ — মূল স্ক্রিপ্ট (সব পেজের কাজ)।
   আগে এটি index.html-এর ভিতরে ছিল; পুরো ফাইলটি একসাথে ৬৫০KB-এর বেশি
   হওয়ায় ধীর নেটে চ্যাটের কার্ড খুলতে গিয়ে "Something went wrong"
   দেখাত। এখন index.html-এ শুধু হোম পেজ থাকে — সেটি আগে খোলে, তারপর
   এই ফাইলটি পেছনে লোড হয়। হোমে আগেই চাপ দেওয়া বাটনের কাজ লোড
   শেষ হলেই চলবে (index.html-এর ছোট্ট বুটস্ট্র্যাপ স্ক্রিপ্ট দেখুন)। */
/* =============== DATA =============== */
var SURAHS=[[1,"الفاتحة","আল-ফাতিহা","সূচনা",7,"মাক্কি"],[2,"البقرة","আল-বাকারা","গাভী",286,"মাদানি"],[3,"آل عمران","আলে ইমরান","ইমরানের পরিবার",200,"মাদানি"],[4,"النساء","আন-নিসা","নারীগণ",176,"মাদানি"],[5,"المائدة","আল-মায়িদা","খাদ্য পরিবেশিত টেবিল",120,"মাদানি"],[6,"الأنعام","আল-আনআম","গৃহপালিত পশু",165,"মাক্কি"],[7,"الأعراف","আল-আরাফ","উচু স্থানসমূহ",206,"মাক্কি"],[8,"الأنفال","আল-আনফাল","যুদ্ধলব্ধ সম্পদ",75,"মাদানি"],[9,"التوبة","আত-তাওবা","অনুশোচনা",129,"মাদানি"],[10,"يونس","ইউনুস","নবী ইউনুস (আ.)",109,"মাক্কি"],[11,"هود","হুদ","নবী হুদ (আ.)",123,"মাক্কি"],[12,"يوسف","ইউসুফ","নবী ইউসুফ (আ.)",111,"মাক্কি"],[13,"الرعد","আর-রাদ","বজ্রপাত",43,"মাদানি"],[14,"إبراهيم","ইবরাহিম","নবী ইবরাহিম (আ.)",52,"মাক্কি"],[15,"الحجر","আল-হিজর","পাথুরে ভূমি",99,"মাক্কি"],[16,"النحل","আন-নাহল","মৌমাছি",128,"মাক্কি"],[17,"الإسراء","আল-ইসরা","রাত্রির যাত্রা",111,"মাক্কি"],[18,"الكهف","আল-কাহফ","গুহা",110,"মাক্কি"],[19,"مريم","মারইয়াম","মারইয়াম (আ.)",98,"মাক্কি"],[20,"طه","ত্ব-হা","ত্ব-হা",135,"মাক্কি"],[21,"الأنبياء","আল-আম্বিয়া","নবীগণ",112,"মাক্কি"],[22,"الحج","আল-হাজ্জ","হজ",78,"মাদানি"],[23,"المؤمنون","আল-মুমিনুন","মুমিনগণ",118,"মাক্কি"],[24,"النور","আন-নূর","আলো",64,"মাদানি"],[25,"الفرقان","আল-ফুরকান","সত্য-মিথ্যার পার্থক্যকারী",77,"মাক্কি"],[26,"الشعراء","আশ-শুআরা","কবিগণ",227,"মাক্কি"],[27,"النمل","আন-নামল","পিপীলিকা",93,"মাক্কি"],[28,"القصص","আল-কাসাস","কাহিনী",88,"মাক্কি"],[29,"العنكبوت","আল-আনকাবুত","মাকড়সা",69,"মাক্কি"],[30,"الروم","আর-রূম","রোমানগণ",60,"মাক্কি"],[31,"لقمان","লুকমান","লুকমান (আ.)",34,"মাক্কি"],[32,"السجدة","আস-সাজদা","সিজদা",30,"মাক্কি"],[33,"الأحزاب","আল-আহযাব","জোটসমূহ",73,"মাদানি"],[34,"سبأ","সাবা","সাবা সম্প্রদায়",54,"মাক্কি"],[35,"فاطر","ফাতির","স্রষ্টা",45,"মাক্কি"],[36,"يس","ইয়াসিন","ইয়াসিন",83,"মাক্কি"],[37,"الصافات","আস-সাফফাত","সারিবদ্ধ ফেরেশতাগণ",182,"মাক্কি"],[38,"ص","সোয়াদ","সোয়াদ",88,"মাক্কি"],[39,"الزمر","আয-যুমার","দলসমূহ",75,"মাক্কি"],[40,"غافر","গাফির","ক্ষমাকারী",85,"মাক্কি"],[41,"فصلت","ফুসসিলাত","বিশদ বিবরণ",54,"মাক্কি"],[42,"الشورى","আশ-শুরা","পরামর্শ",53,"মাক্কি"],[43,"الزخرف","আয-যুখরুফ","সোনার অলংকার",89,"মাক্কি"],[44,"الدخان","আদ-দুখান","ধোঁয়া",59,"মাক্কি"],[45,"الجاثية","আল-জাসিয়া","হাঁটু গেড়ে বসা",37,"মাক্কি"],[46,"الأحقاف","আল-আহকাফ","বালির পাহাড়",35,"মাক্কি"],[47,"محمد","মুহাম্মদ","নবী মুহাম্মদ (সা.)",38,"মাদানি"],[48,"الفتح","আল-ফাতহ","বিজয়",29,"মাদানি"],[49,"الحجرات","আল-হুজুরাত","কক্ষসমূহ",18,"মাদানি"],[50,"ق","ক্বাফ","ক্বাফ",45,"মাক্কি"],[51,"الذاريات","আয-যারিয়াত","বিক্ষেপকারী বাতাস",60,"মাক্কি"],[52,"الطور","আত-তূর","তূর পাহাড়",49,"মাক্কি"],[53,"النجم","আন-নাজম","তারা",62,"মাক্কি"],[54,"القمر","আল-কামার","চাঁদ",55,"মাক্কি"],[55,"الرحمن","আর-রাহমান","পরম দয়াময়",78,"মাদানি"],[56,"الواقعة","আল-ওয়াকিয়া","অবশ্যম্ভাবী ঘটনা",96,"মাক্কি"],[57,"الحديد","আল-হাদিদ","লোহা",29,"মাদানি"],[58,"المجادلة","আল-মুজাদালা","বিতর্ককারিণী",22,"মাদানি"],[59,"الحشر","আল-হাশর","সমাবেশ",24,"মাদানি"],[60,"الممتحنة","আল-মুমতাহিনা","পরীক্ষিত নারী",13,"মাদানি"],[61,"الصف","আস-সফ","সারি",14,"মাদানি"],[62,"الجمعة","আল-জুমুআ","জুমার দিন",11,"মাদানি"],[63,"المنافقون","আল-মুনাফিকুন","মুনাফিকগণ",11,"মাদানি"],[64,"التغابن","আত-তাগাবুন","পারস্পরিক ক্ষতি",18,"মাদানি"],[65,"الطلاق","আত-তালাক","তালাক",12,"মাদানি"],[66,"التحريم","আত-তাহরিম","নিষেধকরণ",12,"মাদানি"],[67,"الملك","আল-মুলক","সার্বভৌমত্ব",30,"মাক্কি"],[68,"القلم","আল-কলম","কলম",52,"মাক্কি"],[69,"الحاقة","আল-হাক্কা","অবশ্যম্ভাবী সত্য",52,"মাক্কি"],[70,"المعارج","আল-মাআরিজ","আরোহণের সিঁড়ি",44,"মাক্কি"],[71,"نوح","নূহ","নবী নূহ (আ.)",28,"মাক্কি"],[72,"الجن","আল-জিন","জিন সম্প্রদায়",28,"মাক্কি"],[73,"المزمل","আল-মুযযাম্মিল","বস্ত্রাবৃত",20,"মাক্কি"],[74,"المدثر","আল-মুদ্দাসসির","চাদরাবৃত",56,"মাক্কি"],[75,"القيامة","আল-কিয়ামা","পুনরুত্থান",40,"মাক্কি"],[76,"الإنسان","আল-ইনসান","মানুষ",31,"মাদানি"],[77,"المرسلات","আল-মুরসালাত","প্রেরিত বাতাস",50,"মাক্কি"],[78,"النبأ","আন-নাবা","মহাসংবাদ",40,"মাক্কি"],[79,"النازعات","আন-নাযিআত","টেনে বেরকারীরা",46,"মাক্কি"],[80,"عبس","আবাসা","তিনি ভ্রুকুটি করলেন",42,"মাক্কি"],[81,"التكوير","আত-তাকউইর","গুটিয়ে নেওয়া",29,"মাক্কি"],[82,"الانفطار","আল-ইনফিতার","বিদীর্ণ হওয়া",19,"মাক্কি"],[83,"المطففين","আল-মুতাফফিফিন","ওজনে কম দানকারীরা",36,"মাক্কি"],[84,"الانشقاق","আল-ইনশিকাক","চিরে যাওয়া",25,"মাক্কি"],[85,"البروج","আল-বুরূজ","নক্ষত্রপুঞ্জ",22,"মাক্কি"],[86,"الطارق","আত-তারিক","রাতের আগন্তুক",17,"মাক্কি"],[87,"الأعلى","আল-আলা","সর্বোচ্চ",19,"মাক্কি"],[88,"الغاشية","আল-গাশিয়া","আচ্ছন্নকারী",26,"মাক্কি"],[89,"الفجر","আল-ফাজর","ভোর",30,"মাক্কি"],[90,"البلد","আল-বালাদ","নগর",20,"মাক্কি"],[91,"الشمس","আশ-শামস","সূর্য",15,"মাক্কি"],[92,"الليل","আল-লাইল","রাত",21,"মাক্কি"],[93,"الضحى","আদ-দুহা","পূর্বাহ্ণ",11,"মাক্কি"],[94,"الشرح","আশ-শারহ","প্রশস্তকরণ",8,"মাক্কি"],[95,"التين","আত-তীন","ডুমুর",8,"মাক্কি"],[96,"العلق","আল-আলাক","জমাট রক্ত",19,"মাক্কি"],[97,"القدر","আল-কদর","মহিমান্বিত রাত",5,"মাক্কি"],[98,"البينة","আল-বাইয়িনা","সুস্পষ্ট প্রমাণ",8,"মাদানি"],[99,"الزلزلة","আয-যালযালা","ভূমিকম্প",8,"মাদানি"],[100,"العاديات","আল-আদিয়াত","ধাবমান অশ্ব",11,"মাক্কি"],[101,"القارعة","আল-কারিয়া","মহাপ্রলয়",11,"মাক্কি"],[102,"التكاثر","আত-তাকাসুর","প্রাচুর্যের প্রতিযোগিতা",8,"মাক্কি"],[103,"العصر","আল-আসর","সময়",3,"মাক্কি"],[104,"الهمزة","আল-হুমাযা","নিন্দুক",9,"মাক্কি"],[105,"الفيل","আল-ফীল","হাতি",5,"মাক্কি"],[106,"قريش","কুরাইশ","কুরাইশ গোত্র",4,"মাক্কি"],[107,"الماعون","আল-মাউন","সাহায্য",7,"মাক্কি"],[108,"الكوثر","আল-কাউসার","প্রাচুর্য",3,"মাক্কি"],[109,"الكافرون","আল-কাফিরুন","অবিশ্বাসীগণ",6,"মাক্কি"],[110,"النصر","আন-নাসর","সাহায্য",3,"মাদানি"],[111,"المسد","আল-মাসাদ","খেজুরের রশি",5,"মাক্কি"],[112,"الإخلاص","আল-ইখলাস","আন্তরিকতা",4,"মাক্কি"],[113,"الفلق","আল-ফালাক","ভোরের আলো",5,"মাক্কি"],[114,"الناس","আন-নাস","মানবজাতি",6,"মাক্কি"]];
var JUZ=[[1,1,1],[2,2,142],[3,2,253],[4,3,93],[5,4,24],[6,4,148],[7,5,82],[8,6,111],[9,7,88],[10,8,41],[11,9,93],[12,11,6],[13,12,53],[14,15,1],[15,17,1],[16,18,75],[17,21,1],[18,23,1],[19,25,21],[20,27,56],[21,29,46],[22,33,31],[23,36,28],[24,39,32],[25,41,47],[26,46,1],[27,51,31],[28,58,1],[29,67,1],[30,78,1]];
/* পারার আরবি নাম — প্রতিটি পারার প্রথম আয়াতের শুরুর শব্দ (হরকতসহ), আর তার বাংলা উচ্চারণ */
var JUZ_PARA_AR=["الٓمٓ","سَيَقُولُ","تِلْكَ الرُّسُلُ","لَنْ تَنَالُوا","وَالْمُحْصَنَاتُ","لَا يُحِبُّ اللَّهُ","وَإِذَا سَمِعُوا","وَلَوْ أَنَّنَا","قَالَ الْمَلَأُ","وَاعْلَمُوا","يَعْتَذِرُونَ","وَمَا مِنْ دَابَّةٍ","وَمَا أُبَرِّئُ","رُبَمَا","سُبْحَانَ الَّذِي","قَالَ أَلَمْ","اقْتَرَبَ","قَدْ أَفْلَحَ","وَقَالَ الَّذِينَ","أَمَّنْ خَلَقَ","اتْلُ مَا أُوحِيَ","وَمَنْ يَقْنُتْ","وَمَا لِيَ","فَمَنْ أَظْلَمُ","إِلَيْهِ يُرَدُّ","حم","قَالَ فَمَا خَطْبُكُمْ","قَدْ سَمِعَ اللَّهُ","تَبَارَكَ الَّذِي","عَمَّ يَتَسَاءَلُونَ"];
var JUZ_PARA_BN=["আলিফ লাম মীম","সায়াকুলু","তিলকার রুসুল","লান তানালু","ওয়াল মুহসানাত","লা ইউহিব্বুল্লাহ","ওয়া ইযা সামিউ","ওয়া লাও আন্নানা","কালাল মালাউ","ওয়ালামু","ইয়াতাযিরুন","ওয়া মা মিন দাব্বাহ","ওয়া মা উবার্রিউ","রুবামা","সুবহানাল্লাযি","কালা আলাম","ইকতারাবা","কাদ আফলাহা","ওয়া কালাল্লাযিনা","আম্মান খালাকা","উতলু মা উহিয়া","ওয়া মাইয়াকনুত","ওয়া মা লিয়া","ফামান আযলাম","ইলাইহি ইউরাদ্দু","হা মীম","কালা ফামা খাতবুকুম","কাদ সামিআল্লাহু","তাবারাকাল্লাযি","আম্মা ইয়াতাসাআলুন"];
var RECITERS=[["ar.alafasy","মিশারি রশিদ আল-আফাসি"],["ar.abdulbasitmurattal","আব্দুল বাসিত (মুরাত্তাল)"],["ar.abdullahbasfar","আব্দুল্লাহ বাসফার"],["ar.ahmedajamy","আহমদ ইবনে আলী আল-আজামি"]];
/* দোয়ার পুরো তালিকা assets/dua-data.js ফাইলে — হোম পেজ হালকা রাখতে আলাদা করা হয়েছে;
   দোয়া পেজে গেলেই/পেছনে লোড হয়ে DUA_GROUPS তৈরি হয় (ensureDuaData) */
/* সার্চের জন্য লেখা সরল করা — আরবি হরকত বাদ দিয়ে মিল খোঁজা হয়, যাতে হরকত ছাড়া লিখলেও পাওয়া যায়;
   বাংলা শব্দের শেষের বিভক্তি (খানার→খানা, বাথরুমে→বাথরুম) থাকলেও শব্দের শুরু মিলিয়ে পাওয়া যায়;
   প্রচলিত বানান-ভিন্নতাও এক করা হয় (উঠা→ওঠা, ঢুকা→ঢোকা), যাতে "নৌকায় উঠার দোয়া" লিখলেও নৌকায় ওঠার দোয়াটাই আসে */
/* হিন্দি (দেবনাগরী) হরফে লিখলেও যেন দোয়া পাওয়া যায় — দেবনাগরী অক্ষরগুলো সমতুল্য বাংলা অক্ষরে বদলে নেওয়া হয়:
   खाना→খানা, मस्जिद→মসজিদ, नमाज़→নামাজ। মিশ্র লেখা (যেমন "खाना খাওয়ার দোয়া") হলেও প্রতিটি শব্দ মিলবে। */
function devToBn(s){
  s=(s||"").replace(/ड़/g,"ড়").replace(/ढ़/g,"ঢ়").replace(/़/g,"");
  var m={"क":"ক","ख":"খ","ग":"গ","घ":"ঘ","ङ":"ঙ","च":"চ","छ":"ছ","ज":"জ","झ":"ঝ","ञ":"ঞ","ट":"ট","ठ":"ঠ","ड":"ড","ढ":"ঢ","ण":"ণ","त":"ত","थ":"থ","द":"দ","ध":"ধ","न":"ন","प":"প","फ":"ফ","ब":"ব","भ":"ভ","म":"ম","य":"য","र":"র","ल":"ল","व":"ও","श":"শ","ष":"ষ","स":"স","ह":"হ","अ":"অ","आ":"আ","इ":"ই","ई":"ঈ","उ":"উ","ऊ":"ঊ","ऋ":"ঋ","ए":"এ","ऐ":"ঐ","ओ":"ও","औ":"ঔ","ा":"া","ि":"ি","ी":"ী","ु":"ু","ू":"ূ","ृ":"ৃ","े":"ে","ै":"ৈ","ो":"ো","ौ":"ৌ","ं":"ং","ः":"ঃ","ँ":"ঁ","्":"্","०":"০","१":"১","२":"২","३":"৩","४":"৪","५":"৫","६":"৬","७":"৭","८":"৮","९":"৯"};
  return s.replace(/[ऀ-ॏ]/g,function(c){return m[c]||""});
}
function duaNorm(s){return devToBn(s||"").toLowerCase().replace(/উঠ/g,"ওঠ").replace(/ঢুক/g,"ঢোক").replace(/্/g,"").replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[?।,;:!]/g," ").replace(/\s+/g," ").trim()}
var DUA_STOP=["দোয়া","দোয়ার","দোয়াটি","দোয়াগুলো","দুআ","দোআ","দুয়ার","dua","করবো","করব","করুন","করে","করতে","চাই","প্রশ্ন","জন্য","টা","টি","টির","কী","কি","আছে","আছ","বলুন","বলো","দিন","দাও","দেখাও","জানতে","হয়","হবে","দরকার","প্রয়োজন","এর","এই","সেই","এবং","ও","the","for","of","a"];
function duaTokMatch(hay,hayWords,t){
  if(hay.indexOf(t)>=0)return true;
  if(t.length>=3)for(var i=0;i<hayWords.length;i++){var w=hayWords[i];if(w.length>=3&&(t.indexOf(w)===0||w.indexOf(t)===0))return true}
  return false;
}
function renderDuas(){
  if(typeof DUA_GROUPS==="undefined"||!DUA_GROUPS){
    var dl=document.getElementById("duaList");
    if(dl&&!dl.innerHTML)dl.innerHTML='<div class="card"><p style="margin:0">দোয়ার তালিকা লোড হচ্ছে…</p></div>';
    ensureDuaData(function(ok){
      if(ok)renderDuas();
      else if(dl)dl.innerHTML='<div class="card"><p style="margin:0">দোয়ার তালিকা এখন লোড করা যায়নি — ইন্টারনেট চালু করে আবার এই পেজে আসুন।</p></div>';
    });
    return;
  }
  var inp=document.getElementById("duaSearch");
  var q=duaNorm(inp?inp.value:"");
  var toks=q.split(" ").filter(function(t){return t&&DUA_STOP.indexOf(t)<0});
  var parts=DUA_GROUPS.map(function(gr){
    var hay=duaNorm(gr.g+" "+gr.k+" "+gr.items.map(function(d){return d[0]+" "+d[1]+" "+d[2]+" "+(d[3]||"")}).join(" "));
    return {gr:gr,hay:hay,words:hay.split(" ")};
  });
  /* প্রতিটি গ্রুপে কয়টি শব্দ মিলল তা গুনে সেরা মিলগুলো দেখানো হয় — সব শব্দ মেলা গ্রুপ আগে;
     কোনো শব্দ অচেনা হরফে/ভুল বানানে থাকলেও বাকি শব্দের সেরা মিলের গ্রুপটাই আসবে, ফল খালি থাকবে না */
  var scored=parts.map(function(p){
    var n=0,e=0;
    toks.forEach(function(t){
      if(duaTokMatch(p.hay,p.words,t))n++;
      for(var i=0;i<p.words.length;i++){if(p.words[i]===t||(t.length>=3&&p.words[i].indexOf(t)===0)){e++;break}}
    });
    return {p:p,n:n,e:e};
  });
  var showList;
  if(!toks.length){ showList=scored; }
  else{
    var full=scored.filter(function(s){return s.n===toks.length});
    if(full.length){
      var fE=0; full.forEach(function(s){if(s.e>fE)fE=s.e});
      showList=fE>0?full.filter(function(s){return s.e===fE}):full;
    }
    else{
      var best=0; scored.forEach(function(s){if(s.n>best)best=s.n});
      var cand=best>0?scored.filter(function(s){return s.n===best}):[];
      /* সমান মিলে যে গ্রুপে শব্দটি আস্ত শব্দ হিসেবে আছে (যেমন খানা), সেটাই আগে — অন্য শব্দের ভেতরে থাকলে (পায়খানা) নয় */
      var bestE=0; cand.forEach(function(s){if(s.e>bestE)bestE=s.e});
      if(bestE>0)cand=cand.filter(function(s){return s.e===bestE});
      showList=cand;
    }
  }
  var html="";
  showList.forEach(function(s){
    html+='<div class="sec-title">'+s.p.gr.g+'</div>';
    s.p.gr.items.forEach(function(d){html+='<div class="card"><h2 style="margin-bottom:6px">'+d[0]+'</h2><p class="dua-ar arabic">'+d[1]+'</p><p style="margin:6px 0 0">'+d[2]+'</p></div>'});
  });
  if(!html)html='<div class="card"><p style="margin:0">এই নামে কোনো দোয়া পাওয়া যায়নি। অন্যভাবে লিখে দেখুন — যেমন: খানা, মসজিদ, বাথরুম, ঘুম, অজু, সফর, গাড়ি, নৌকা, বৃষ্টি, রোগী, কবর, নবীদের দোয়া, রাব্বানা, রব্বি, রুকইয়াহ, শিফা, বুখারি, মুসলিম, সকাল-সন্ধ্যা, ক্ষমা…</p></div>';
  document.getElementById("duaList").innerHTML=html;
}
var DAILY_MSG=["সৎকর্মই জীবনের প্রকৃত সফলতা।","নামাজ মুমিনের মিরাজ।","ধৈর্য ধরুন — আল্লাহ ধৈর্যশীলদের ভালোবাসেন।","আজ অন্তত এক পৃষ্ঠা কুরআন পড়ুন।","সদকা সম্পদ কমায় না, বরকত বাড়ায়।","মা-বাবার সেবা জান্নাতের সহজ পথ।","ইস্তিগফার রিজিক ও প্রশান্তি বাড়ায়।"];
var DHIKR_AR={"সুবহানাল্লাহ":"سُبْحَانَ اللَّهِ","আলহামদুলিল্লাহ":"الْحَمْدُ لِلَّهِ","আল্লাহু আকবার":"اللَّهُ أَكْبَرُ","লা ইলাহা ইল্লাল্লাহ":"لَا إِلَهَ إِلَّا اللَّهُ","আস্তাগফিরুল্লাহ":"أَسْتَغْفِرُ اللَّهَ","সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম":"صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ"};
/* =============== জায়গা: দেশ ও জেলা/শহর (লাইভ ঘড়ি + নামাজের সময়ের জন্য) ===============
   method/fajr/isha = আল-আধান হিসাব-পদ্ধতি (অফলাইন আনুমানিক হিসাবেও একই কোণ ব্যবহার হয়);
   ishaMin থাকলে ইশা = মাগরিব + তত মিনিট (মক্কা/উপসাগরীয় পদ্ধতি)। */
var LOC_COUNTRIES={
"BD":{bn:"বাংলাদেশ",api:"Bangladesh",method:1,fajr:18,isha:18},
"IN":{bn:"ভারত",api:"India",method:1,fajr:18,isha:18},
"PK":{bn:"পাকিস্তান",api:"Pakistan",method:1,fajr:18,isha:18},
"SA":{bn:"সৌদি আরব",api:"Saudi Arabia",method:4,fajr:18.5,ishaMin:90},
"AE":{bn:"সংযুক্ত আরব আমিরাত",api:"United Arab Emirates",method:16,fajr:18.5,ishaMin:90},
"GB":{bn:"যুক্তরাজ্য",api:"United Kingdom",method:3,fajr:18,isha:17},
"US":{bn:"যুক্তরাষ্ট্র",api:"United States",method:2,fajr:15,isha:15},
"MY":{bn:"মালয়েশিয়া",api:"Malaysia",method:17,fajr:20,isha:18},
"ID":{bn:"ইন্দোনেশিয়া",api:"Indonesia",method:20,fajr:20,isha:18},
"TR":{bn:"তুরস্ক",api:"Turkey",method:13,fajr:18,isha:17},
"QA":{bn:"কাতার",api:"Qatar",method:10,fajr:18,ishaMin:90},
"KW":{bn:"কুয়েত",api:"Kuwait",method:9,fajr:18,ishaMin:90},
"OM":{bn:"ওমান",api:"Oman",method:8,fajr:18,ishaMin:90},
"BH":{bn:"বাহরাইন",api:"Bahrain",method:8,fajr:18,ishaMin:90},
"NP":{bn:"নেপাল",api:"Nepal",method:1,fajr:18,isha:18},
"LK":{bn:"শ্রীলঙ্কা",api:"Sri Lanka",method:1,fajr:18,isha:18},
"MM":{bn:"মিয়ানমার",api:"Myanmar",method:1,fajr:18,isha:18}};
/* শহর: [বাংলা নাম, আল-আধান API-র ইংরেজি নাম, অক্ষাংশ, দ্রাঘিমাংশ, IANA টাইমজোন] */
var LOC_CITIES={
"Sylhet":["সিলেট","Sylhet",24.9045,91.8611,"Asia/Dhaka"],"Dhaka":["ঢাকা","Dhaka",23.8103,90.4125,"Asia/Dhaka"],"Chattogram":["চট্টগ্রাম","Chattogram",22.3569,91.7832,"Asia/Dhaka"],"Khulna":["খুলনা","Khulna",22.8456,89.5403,"Asia/Dhaka"],"Rajshahi":["রাজশাহী","Rajshahi",24.3745,88.6042,"Asia/Dhaka"],"Barishal":["বরিশাল","Barishal",22.7010,90.3535,"Asia/Dhaka"],"Rangpur":["রংপুর","Rangpur",25.7439,89.2752,"Asia/Dhaka"],"Mymensingh":["ময়মনসিংহ","Mymensingh",24.7471,90.4203,"Asia/Dhaka"],
"Cumilla":["কুমিল্লা","Cumilla",23.4607,91.1809,"Asia/Dhaka"],"Narayanganj":["নারায়ণগঞ্জ","Narayanganj",23.6238,90.5000,"Asia/Dhaka"],"Gazipur":["গাজীপুর","Gazipur",24.0023,90.4264,"Asia/Dhaka"],"CoxsBazar":["কক্সবাজার","Cox's Bazar",21.4272,92.0058,"Asia/Dhaka"],"Noakhali":["নোয়াখালী","Noakhali",22.8696,91.0994,"Asia/Dhaka"],"Dinajpur":["দিনাজপুর","Dinajpur",25.6217,88.6355,"Asia/Dhaka"],"Jashore":["যশোর","Jashore",23.1697,89.2137,"Asia/Dhaka"],"Bogura":["বগুড়া","Bogura",24.8510,89.3711,"Asia/Dhaka"],"Faridpur":["ফরিদপুর","Faridpur",23.6071,89.8429,"Asia/Dhaka"],"Tangail":["টাঙ্গাইল","Tangail",24.2513,89.9163,"Asia/Dhaka"],"Kishoreganj":["কিশোরগঞ্জ","Kishoreganj",24.4449,90.7821,"Asia/Dhaka"],"Moulvibazar":["মৌলভীবাজার","Moulvibazar",24.4829,91.7777,"Asia/Dhaka"],"Habiganj":["হবিগঞ্জ","Habiganj",24.3840,91.4155,"Asia/Dhaka"],"Sunamganj":["সুনামগঞ্জ","Sunamganj",25.0658,91.3950,"Asia/Dhaka"],"Brahmanbaria":["ব্রাহ্মণবাড়িয়া","Brahmanbaria",23.9571,91.1119,"Asia/Dhaka"],"Chandpur":["চাঁদপুর","Chandpur",23.2320,90.6632,"Asia/Dhaka"],"Lakshmipur":["লক্ষ্মীপুর","Lakshmipur",22.9446,90.8282,"Asia/Dhaka"],"Feni":["ফেনী","Feni",23.0159,91.3976,"Asia/Dhaka"],"Pabna":["পাবনা","Pabna",24.0064,89.2372,"Asia/Dhaka"],"Natore":["নাটোর","Natore",24.4206,89.0003,"Asia/Dhaka"],"Sirajganj":["সিরাজগঞ্জ","Sirajganj",24.4534,89.7086,"Asia/Dhaka"],"Jamalpur":["জামালপুর","Jamalpur",24.9375,89.9378,"Asia/Dhaka"],"Sherpur":["শেরপুর","Sherpur",25.0205,90.0153,"Asia/Dhaka"],"Netrokona":["নেত্রকোণা","Netrokona",24.8804,90.7272,"Asia/Dhaka"],"Kurigram":["কুড়িগ্রাম","Kurigram",25.8072,89.6295,"Asia/Dhaka"],"Lalmonirhat":["লালমনিরহাট","Lalmonirhat",25.9165,89.4500,"Asia/Dhaka"],"Gaibandha":["গাইবান্ধা","Gaibandha",25.3288,89.5437,"Asia/Dhaka"],"Thakurgaon":["ঠাকুরগাঁও","Thakurgaon",26.0337,88.4617,"Asia/Dhaka"],"Panchagarh":["পঞ্চগড়","Panchagarh",26.3354,88.5517,"Asia/Dhaka"],"Nilphamari":["নীলফামারী","Nilphamari",25.9318,88.8560,"Asia/Dhaka"],"Naogaon":["নওগাঁ","Naogaon",24.7936,88.9318,"Asia/Dhaka"],"Chapainawabganj":["চাঁপাইনবাবগঞ্জ","Chapainawabganj",24.5965,88.2775,"Asia/Dhaka"],"Joypurhat":["জয়পুরহাট","Joypurhat",25.0968,89.0222,"Asia/Dhaka"],"Meherpur":["মেহেরপুর","Meherpur",23.7623,88.6318,"Asia/Dhaka"],"Chuadanga":["চুয়াডাঙ্গা","Chuadanga",23.6401,88.8418,"Asia/Dhaka"],"Jhenaidah":["ঝিনাইদহ","Jhenaidah",23.5450,89.1726,"Asia/Dhaka"],"Kushtia":["কুষ্টিয়া","Kushtia",23.9013,89.1199,"Asia/Dhaka"],"Magura":["মাগুরা","Magura",23.4873,89.4199,"Asia/Dhaka"],"Narail":["নড়াইল","Narail",23.1720,89.5127,"Asia/Dhaka"],"Satkhira":["সাতক্ষীরা","Satkhira",22.7185,89.0705,"Asia/Dhaka"],"Bagerhat":["বাগেরহাট","Bagerhat",22.6517,89.7859,"Asia/Dhaka"],"Pirojpur":["পিরোজপুর","Pirojpur",22.5796,89.9759,"Asia/Dhaka"],"Patuakhali":["পটুয়াখালী","Patuakhali",22.3596,90.3298,"Asia/Dhaka"],"Bhola":["ভোলা","Bhola",22.6859,90.6435,"Asia/Dhaka"],"Barguna":["বরগুনা","Barguna",22.0953,90.1121,"Asia/Dhaka"],"Jhalokati":["ঝালকাঠি","Jhalokati",22.6406,90.1987,"Asia/Dhaka"],"Shariatpur":["শরীয়তপুর","Shariatpur",23.2423,90.4348,"Asia/Dhaka"],"Gopalganj":["গোপালগঞ্জ","Gopalganj",23.0051,89.8266,"Asia/Dhaka"],"Madaripur":["মাদারীপুর","Madaripur",23.1641,90.1897,"Asia/Dhaka"],"Rajbari":["রাজবাড়ী","Rajbari",23.7574,89.6444,"Asia/Dhaka"],"Munshiganj":["মুন্সিগঞ্জ","Munshiganj",23.5422,90.5305,"Asia/Dhaka"],"Manikganj":["মানিকগঞ্জ","Manikganj",23.8617,90.0003,"Asia/Dhaka"],"Narsingdi":["নরসিংদী","Narsingdi",23.9322,90.7151,"Asia/Dhaka"],"Bandarban":["বান্দরবান","Bandarban",22.1953,92.2184,"Asia/Dhaka"],"Rangamati":["রাঙামাটি","Rangamati",22.6574,92.1753,"Asia/Dhaka"],"Khagrachhari":["খাগড়াছড়ি","Khagrachhari",23.1193,91.9847,"Asia/Dhaka"],
"Delhi":["দিল্লি","Delhi",28.6139,77.2090,"Asia/Kolkata"],"Mumbai":["মুম্বাই","Mumbai",19.0760,72.8777,"Asia/Kolkata"],"Kolkata":["কলকাতা","Kolkata",22.5726,88.3639,"Asia/Kolkata"],"Chennai":["চেন্নাই","Chennai",13.0827,80.2707,"Asia/Kolkata"],"Bengaluru":["বেঙ্গালুরু","Bengaluru",12.9716,77.5946,"Asia/Kolkata"],"Hyderabad":["হায়দরাবাদ","Hyderabad",17.3850,78.4867,"Asia/Kolkata"],"Lucknow":["লখনউ","Lucknow",26.8467,80.9462,"Asia/Kolkata"],"Patna":["পাটনা","Patna",25.5941,85.1376,"Asia/Kolkata"],"Guwahati":["গুয়াহাটি","Guwahati",26.1445,91.7362,"Asia/Kolkata"],"Jaipur":["জয়পুর","Jaipur",26.9124,75.7873,"Asia/Kolkata"],"Ahmedabad":["আহমেদাবাদ","Ahmedabad",23.0225,72.5714,"Asia/Kolkata"],"Kochi":["কোচি","Kochi",9.9312,76.2673,"Asia/Kolkata"],
"Karachi":["করাচি","Karachi",24.8608,67.0011,"Asia/Karachi"],"Lahore":["লাহোর","Lahore",31.5204,74.3587,"Asia/Karachi"],"Islamabad":["ইসলামাবাদ","Islamabad",33.7294,73.0931,"Asia/Karachi"],"Rawalpindi":["রাওয়ালপিন্ডি","Rawalpindi",33.5651,73.0169,"Asia/Karachi"],"Faisalabad":["ফয়সালাবাদ","Faisalabad",31.4504,73.1350,"Asia/Karachi"],"Multan":["মুলতান","Multan",30.1575,71.5249,"Asia/Karachi"],"Peshawar":["পেশোয়ার","Peshawar",34.0151,71.5805,"Asia/Karachi"],"Quetta":["কোয়েটা","Quetta",30.1798,66.9750,"Asia/Karachi"],
"Makkah":["মক্কা","Makkah",21.3891,39.8579,"Asia/Riyadh"],"Madinah":["মদিনা","Madinah",24.5247,39.5692,"Asia/Riyadh"],"Riyadh":["রিয়াদ","Riyadh",24.7136,46.6753,"Asia/Riyadh"],"Jeddah":["জেদ্দা","Jeddah",21.4858,39.1925,"Asia/Riyadh"],"Dammam":["দাম্মাম","Dammam",26.4349,50.1033,"Asia/Riyadh"],"Taif":["তায়েফ","Taif",21.2703,40.4158,"Asia/Riyadh"],"Tabuk":["তাবুক","Tabuk",28.3838,36.5550,"Asia/Riyadh"],"Abha":["আবহা","Abha",18.2465,42.5117,"Asia/Riyadh"],
"Dubai":["দুবাই","Dubai",25.2048,55.2708,"Asia/Dubai"],"Abu Dhabi":["আবুধাবি","Abu Dhabi",24.4539,54.3773,"Asia/Dubai"],"Sharjah":["শারজাহ","Sharjah",25.3463,55.4209,"Asia/Dubai"],"Ajman":["আজমান","Ajman",25.4052,55.5136,"Asia/Dubai"],"Ras Al Khaimah":["রাস আল খাইমাহ","Ras Al Khaimah",25.8007,55.9762,"Asia/Dubai"],"Fujairah":["ফুজাইরাহ","Fujairah",25.1288,56.3265,"Asia/Dubai"],"Al Ain":["আল আইন","Al Ain",24.2459,55.7933,"Asia/Dubai"],
"London":["লন্ডন","London",51.5074,-0.1278,"Europe/London"],"Birmingham":["বার্মিংহাম","Birmingham",52.4862,-1.8904,"Europe/London"],"Manchester":["ম্যানচেস্টার","Manchester",53.4808,-2.2426,"Europe/London"],"Bradford":["ব্র্যাডফোর্ড","Bradford",53.7960,-1.7594,"Europe/London"],"Glasgow":["গ্লাসগো","Glasgow",55.8642,-4.2518,"Europe/London"],"Edinburgh":["এডিনবরা","Edinburgh",55.9533,-3.1883,"Europe/London"],"Cardiff":["কার্ডিফ","Cardiff",51.4816,-3.1791,"Europe/London"],"Leeds":["লিডস","Leeds",53.8008,-1.5491,"Europe/London"],
"New York":["নিউ ইয়র্ক","New York",40.7128,-74.0060,"America/New_York"],"Los Angeles":["লস অ্যাঞ্জেলেস","Los Angeles",34.0522,-118.2437,"America/Los_Angeles"],"Chicago":["শিকাগো","Chicago",41.8781,-87.6298,"America/Chicago"],"Houston":["হিউস্টন","Houston",29.7604,-95.3698,"America/Chicago"],"Miami":["মায়ামি","Miami",25.7617,-80.1918,"America/New_York"],"Washington":["ওয়াশিংটন ডিসি","Washington",38.9072,-77.0369,"America/New_York"],"Dallas":["ডালাস","Dallas",32.7767,-96.7970,"America/Chicago"],"San Francisco":["সান ফ্রান্সিসকো","San Francisco",37.7749,-122.4194,"America/Los_Angeles"],
"Kuala Lumpur":["কুয়ালালামপুর","Kuala Lumpur",3.1390,101.6869,"Asia/Kuala_Lumpur"],"Johor Bahru":["জোহর বাহরু","Johor Bahru",1.4927,103.7414,"Asia/Kuala_Lumpur"],"George Town":["জর্জ টাউন (পেনাং)","George Town",5.4141,100.3288,"Asia/Kuala_Lumpur"],"Ipoh":["ইপোহ","Ipoh",4.5975,101.0901,"Asia/Kuala_Lumpur"],"Shah Alam":["শাহ আলম","Shah Alam",3.0851,101.5324,"Asia/Kuala_Lumpur"],"Kuching":["কুচিং","Kuching",1.5533,110.3592,"Asia/Kuching"],"Kota Kinabalu":["কোটা কিনাবালু","Kota Kinabalu",5.9804,116.0735,"Asia/Kuching"],
"Jakarta":["জাকার্তা","Jakarta",-6.2088,106.8456,"Asia/Jakarta"],"Surabaya":["সুরাবায়া","Surabaya",-7.2575,112.7521,"Asia/Jakarta"],"Bandung":["বান্দুং","Bandung",-6.9175,107.6191,"Asia/Jakarta"],"Medan":["মেদান","Medan",3.5952,98.6722,"Asia/Jakarta"],"Semarang":["সেমারাং","Semarang",-6.9667,110.4167,"Asia/Jakarta"],"Makassar":["মাকাসার","Makassar",-5.1477,119.4327,"Asia/Makassar"],"Palembang":["পালেমবাং","Palembang",-2.9761,104.7754,"Asia/Jakarta"],"Denpasar":["দেনপাসার","Denpasar",-8.6705,115.2126,"Asia/Makassar"],
"Istanbul":["ইস্তাম্বুল","Istanbul",41.0082,28.9784,"Europe/Istanbul"],"Ankara":["আঙ্কারা","Ankara",39.9334,32.8597,"Europe/Istanbul"],"Izmir":["ইজমির","Izmir",38.4237,27.1428,"Europe/Istanbul"],"Bursa":["বুরসা","Bursa",40.1885,29.0610,"Europe/Istanbul"],"Antalya":["আন্তালিয়া","Antalya",36.8841,30.7056,"Europe/Istanbul"],"Konya":["কোনিয়া","Konya",37.8746,32.4932,"Europe/Istanbul"],"Gaziantep":["গাজিয়ানতেপ","Gaziantep",37.0662,37.3833,"Europe/Istanbul"],"Trabzon":["ত্রাবজোন","Trabzon",41.0027,39.7168,"Europe/Istanbul"],
"Doha":["দোহা","Doha",25.2854,51.5310,"Asia/Qatar"],"Al Rayyan":["আল রায়য়ান","Al Rayyan",25.2919,51.4244,"Asia/Qatar"],"Al Wakrah":["আল ওয়াকরাহ","Al Wakrah",25.1659,51.6067,"Asia/Qatar"],"Lusail":["লুসাইল","Lusail",25.4182,51.5079,"Asia/Qatar"],
"Kuwait City":["কুয়েত সিটি","Kuwait City",29.3759,47.9774,"Asia/Kuwait"],"Hawalli":["হাওয়াল্লি","Hawalli",29.3329,48.0292,"Asia/Kuwait"],"Ahmadi":["আহমাদি","Al Ahmadi",29.0772,48.0839,"Asia/Kuwait"],"Farwaniya":["ফারওয়ানিয়া","Al Farwaniyah",29.2775,47.9586,"Asia/Kuwait"],
"Muscat":["মাস্কাট","Muscat",23.5880,58.3829,"Asia/Muscat"],"Salalah":["সালালাহ","Salalah",17.0151,54.0924,"Asia/Muscat"],"Sohar":["সোহার","Sohar",24.3643,56.7469,"Asia/Muscat"],"Nizwa":["নিজওয়া","Nizwa",22.9333,57.5333,"Asia/Muscat"],"Seeb":["সীব","Seeb",23.6677,58.1892,"Asia/Muscat"],
"Manama":["মানামা","Manama",26.2285,50.5860,"Asia/Bahrain"],"Muharraq":["মুহাররাক","Muharraq",26.2572,50.6111,"Asia/Bahrain"],"Riffa":["রিফা","Riffa",26.1300,50.5550,"Asia/Bahrain"],"Isa Town":["ইসা টাউন","Isa Town",26.1736,50.5478,"Asia/Bahrain"],
"Kathmandu":["কাঠমান্ডু","Kathmandu",27.7103,85.3222,"Asia/Kathmandu"],"Pokhara":["পোখারা","Pokhara",28.2096,83.9856,"Asia/Kathmandu"],"Biratnagar":["বিরাটনগর","Biratnagar",26.4525,87.2718,"Asia/Kathmandu"],"Lalitpur":["ললিতপুর","Lalitpur",27.6588,85.3247,"Asia/Kathmandu"],"Bhaktapur":["ভক্তপুর","Bhaktapur",27.6710,85.4298,"Asia/Kathmandu"],
"Colombo":["কলম্বো","Colombo",6.9271,79.8612,"Asia/Colombo"],"Kandy":["ক্যান্ডি","Kandy",7.2906,80.6337,"Asia/Colombo"],"Galle":["গল","Galle",6.0535,80.2210,"Asia/Colombo"],"Jaffna":["জাফনা","Jaffna",9.6615,80.0255,"Asia/Colombo"],"Negombo":["নেগম্বো","Negombo",7.2083,79.8358,"Asia/Colombo"],
"Yangon":["ইয়াঙ্গুন","Yangon",16.8409,96.1735,"Asia/Yangon"],"Mandalay":["মান্দালয়","Mandalay",21.9162,96.0844,"Asia/Yangon"],"Naypyidaw":["নেপিদো","Naypyidaw",19.7633,96.1546,"Asia/Yangon"],"Bago":["বাগো","Bago",17.3350,96.4810,"Asia/Yangon"],"Mawlamyine":["মাওলামাইন","Mawlamyine",16.4900,97.6260,"Asia/Yangon"]};
/* প্রতিটি দেশের শহরের ক্রম (ড্রপডাউনে এই ক্রমেই আসবে) */
var LOC_ORDER={
"BD":["Sylhet","Dhaka","Chattogram","Khulna","Rajshahi","Barishal","Rangpur","Mymensingh","Cumilla","Narayanganj","Gazipur","CoxsBazar","Noakhali","Dinajpur","Jashore","Bogura","Faridpur","Tangail","Kishoreganj","Moulvibazar","Habiganj","Sunamganj","Brahmanbaria","Chandpur","Lakshmipur","Feni","Pabna","Natore","Sirajganj","Jamalpur","Sherpur","Netrokona","Kurigram","Lalmonirhat","Gaibandha","Thakurgaon","Panchagarh","Nilphamari","Naogaon","Chapainawabganj","Joypurhat","Meherpur","Chuadanga","Jhenaidah","Kushtia","Magura","Narail","Satkhira","Bagerhat","Pirojpur","Patuakhali","Bhola","Barguna","Jhalokati","Shariatpur","Gopalganj","Madaripur","Rajbari","Munshiganj","Manikganj","Narsingdi","Bandarban","Rangamati","Khagrachhari"],
"IN":["Delhi","Mumbai","Kolkata","Chennai","Bengaluru","Hyderabad","Lucknow","Patna","Guwahati","Jaipur","Ahmedabad","Kochi"],
"PK":["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta"],
"SA":["Makkah","Madinah","Riyadh","Jeddah","Dammam","Taif","Tabuk","Abha"],
"AE":["Dubai","Abu Dhabi","Sharjah","Ajman","Ras Al Khaimah","Fujairah","Al Ain"],
"GB":["London","Birmingham","Manchester","Bradford","Glasgow","Edinburgh","Cardiff","Leeds"],
"US":["New York","Los Angeles","Chicago","Houston","Miami","Washington","Dallas","San Francisco"],
"MY":["Kuala Lumpur","Johor Bahru","George Town","Ipoh","Shah Alam","Kuching","Kota Kinabalu"],
"ID":["Jakarta","Surabaya","Bandung","Medan","Semarang","Makassar","Palembang","Denpasar"],
"TR":["Istanbul","Ankara","Izmir","Bursa","Antalya","Konya","Gaziantep","Trabzon"],
"QA":["Doha","Al Rayyan","Al Wakrah","Lusail"],
"KW":["Kuwait City","Hawalli","Ahmadi","Farwaniya"],
"OM":["Muscat","Salalah","Sohar","Nizwa","Seeb"],
"BH":["Manama","Muharraq","Riffa","Isa Town"],
"NP":["Kathmandu","Pokhara","Biratnagar","Lalitpur","Bhaktapur"],
"LK":["Colombo","Kandy","Galle","Jaffna","Negombo"],
"MM":["Yangon","Mandalay","Naypyidaw","Bago","Mawlamyine"]};
/* পুরনো কোডের জন্য (কিবলা/আনুমানিক হিসাব) — সব শহর থেকে তৈরি */
var CITY_COORDS={},CITY_BN={},CITY_COUNTRY={};
Object.keys(LOC_ORDER).forEach(function(cc){LOC_ORDER[cc].forEach(function(k){var c=LOC_CITIES[k];if(!c)return;CITY_COORDS[k]=[c[2],c[3]];CITY_BN[k]=c[0];CITY_COUNTRY[k]=cc})});
var LOC_PREF_KEY="quranAppLocV1";
function curLoc(){
  var cc=state.prayer.country||"BD",k=state.prayer.city,c=LOC_CITIES[k];
  if(!c||CITY_COUNTRY[k]!==cc){k=LOC_ORDER[cc][0];c=LOC_CITIES[k]}
  var co=LOC_COUNTRIES[cc];
  return{key:k,bn:c[0],api:c[1],lat:c[2],lng:c[3],tz:c[4],country:cc,countryBn:co.bn,apiCountry:co.api,method:co.method,fajr:co.fajr,isha:co.isha||0,ishaMin:co.ishaMin||0};
}
/* বেছে নেওয়া জায়গার টাইমজোন অনুযায়ী “এখন” — Date-এর লোকাল ফিল্ডগুলোতেই সেই জায়গার দেয়াল-ঘড়ির সময় থাকে */
function tzParts(tz,date){
  var parts=new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(date),o={};
  for(var i=0;i<parts.length;i++)o[parts[i].type]=parts[i].value;
  return o;
}
function locNow(){
  var now=new Date();
  try{
    var o=tzParts(curLoc().tz,now);
    return new Date(+o.year,+o.month-1,+o.day,(+o.hour)%24,+o.minute,+o.second);
  }catch(e){return now}
}
function tzOffsetHours(tz,date){
  try{
    var o=tzParts(tz,date);
    var asUTC=Date.UTC(+o.year,+o.month-1,+o.day,(+o.hour)%24,+o.minute,+o.second);
    return Math.round(((asUTC-Math.floor(date.getTime()/1000)*1000)/3600000)*4)/4;
  }catch(e){return 6}
}
/* লাইভ ঘড়ি — প্রতি সেকেন্ডে tickCountdown থেকে ডাকা হয় */
var _clockMin=-1;
function updateClock(){
  var el=document.getElementById("liveClock");
  var hel=document.getElementById("homeLiveClock");
  if(!el&&!hel)return;
  var loc=curLoc(),n=locNow();
  var h=n.getHours(),ap=h>=12?"PM":"AM";h=h%12||12;
  function p2(x){return bn(String(x).padStart(2,"0"))}
  var timeStr=p2(h)+":"+p2(n.getMinutes())+":"+p2(n.getSeconds());
  if(el)el.textContent=timeStr;
  if(hel)hel.textContent=timeStr;
  var apEl=document.getElementById("clockAmPm");if(apEl)apEl.textContent=ap;
  var hapEl=document.getElementById("homeClockAmPm");if(hapEl)hapEl.textContent=ap;
  var pl=document.getElementById("clockPlace");if(pl)pl.textContent=loc.bn+", "+loc.countryBn;
  var hpl=document.getElementById("homeClockPlace");if(hpl)hpl.textContent=loc.bn+", "+loc.countryBn;
  if(n.getMinutes()!==_clockMin){
    _clockMin=n.getMinutes();
    var dt=document.getElementById("clockDate");
    if(dt){try{dt.textContent=new Intl.DateTimeFormat("bn",{timeZone:loc.tz,weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date())}catch(e){dt.textContent=""}}
  }
}
function fillCountrySelect(){
  var html=Object.keys(LOC_COUNTRIES).map(function(cc){return '<option value="'+cc+'">'+LOC_COUNTRIES[cc].bn+"</option>"}).join("");
  ["setCountry","homeCountry"].forEach(function(id){
    var sel=document.getElementById(id);if(!sel)return;
    sel.innerHTML=html;sel.value=state.prayer.country;
  });
}
function fillCitySelect(){
  var cc=state.prayer.country;
  var html=LOC_ORDER[cc].map(function(k){return '<option value="'+k+'">'+LOC_CITIES[k][0]+"</option>"}).join("");
  ["setCity","homeCity"].forEach(function(id){
    var sel=document.getElementById(id);if(!sel)return;
    sel.innerHTML=html;sel.value=state.prayer.city;
  });
  var q=document.getElementById("qiblaCity");
  if(q){var has=false;for(var i=0;i<q.options.length;i++)if(q.options[i].value===state.prayer.city)has=true;if(has)q.value=state.prayer.city}
}
function saveLocPref(){try{localStorage.setItem(LOC_PREF_KEY,JSON.stringify({country:state.prayer.country,city:state.prayer.city}))}catch(e){}}
function loadLocPref(){
  try{
    var raw=localStorage.getItem(LOC_PREF_KEY);if(!raw)return;
    var p=JSON.parse(raw);
    if(p&&LOC_COUNTRIES[p.country]&&LOC_CITIES[p.city]&&CITY_COUNTRY[p.city]===p.country){state.prayer.country=p.country;state.prayer.city=p.city}
  }catch(e){}
}
function setPrayerCountry(cc){
  if(!LOC_COUNTRIES[cc])return;
  state.prayer.country=cc;state.prayer.city=LOC_ORDER[cc][0];
  ["setCountry","homeCountry"].forEach(function(id){var s=document.getElementById(id);if(s)s.value=cc});
  fillCitySelect();saveLocPref();updateQibla();updateClock();loadPrayer();
  toast("দেশ: "+LOC_COUNTRIES[cc].bn+" · শহর: "+CITY_BN[state.prayer.city]);
}
var BN_NUM="০১২৩৪৫৬৭৮৯";
function bn(n){return String(n).replace(/[0-9]/g,function(d){return BN_NUM[+d]})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

/* =============== STATE (in-session) =============== */
var state={mode:"only",reading:{showTrans:true,defaultMeaning:false,mushafSize:30},audio:{reciter:"ar.alafasy",autoNext:false,ayahRepeat:false,speed:1,currentSurah:null},prayer:{city:"Sylhet",country:"BD",asr:1,showSunrise:true,timings:null,loadFailed:false,source:"live"},tasbih:{count:0,round:0,target:33,vibrate:true},bookmarks:[],lastRead:null,currentSurah:null};
var deferredPrompt=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredPrompt=e;if(typeof refreshInstallUI==="function")refreshInstallUI();});
window.addEventListener("appinstalled",function(){deferredPrompt=null;if(typeof refreshInstallUI==="function")refreshInstallUI();toast("✅ কোরআন অ্যাপ ইনস্টল হয়ে গেছে — হোম স্ক্রিন থেকে খুলুন");});

function toast(msg){var t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},2400)}
/* =============== ধাপে ধাপে ব্যাক নেভিগেশন ===============
   নিয়ম: প্রতিটি ব্যাক চাপে ঠিক এক ধাপই পেছনে যাওয়া হবে — কোনো পেজ থেকে
   এক চাপে সরাসরি হোমে বা অ্যাপের বাইরে নয়।
   আগের পদ্ধতিতে প্রতিটি পেজের জন্য আলাদা হিস্ট্রি এন্ট্রি বসানো হতো এবং
   ব্যাক এলে পৌঁছানো এন্ট্রির নম্বর (qi) ধরে পুরো স্ট্যাক মিলিয়ে দেওয়া
   হতো। ওয়েবভিউতে এক চাপে একাধিক এন্ট্রি পেরিয়ে গেলে (বা গার্ড ধাপের
   নম্বর হোমের সমান থাকায়) সেই এক চাপেই অ্যাপ সরাসরি হোমে চলে যেত বা
   বের হয়ে যেত — এটাই ছিল "ডিরেক্ট ব্যাক" সমস্যার কারণ।
   এখন পাহারা-ধাপ (সেন্টিনেল) পদ্ধতি: হিস্ট্রিতে সবসময় একটিমাত্র বাড়তি
   ধাপ রাখা হয়, কোন পেজে আছি তা সেই ধাপে লেখা থাকে না। ফোনের/ব্রাউজারের
   ব্যাক সেই ধাপটিই খরচ করে; popstate এলে অ্যাপ নিজের স্ট্যাক থেকে ঠিক
   এক ধাপ পেছনে যায় এবং পাহারা-ধাপটি আবার বসিয়ে দেয়। ব্রাউজার নিজে
   থেকে কখনোই একাধিক ধাপ যেতে পারে না, তাই প্রতিটি চাপে এক ধাপই ফেরে।
   পেজের ভেতরের ‹ বোতামও একই এক-ধাপ পথ ব্যবহার করে — স্টেট মোডে তা
   হিস্ট্রিতে হাতই দেয় না (পাহারা-ধাপ পেজ-নিরপেক্ষ বলে আগের মতোই থাকে),
   তাই সেখানে দেরিতে আসা popstate-এর কারণে দ্বিতীয়বার পেছনে যাওয়ার
   (ডাবল-স্টেপ) সুযোগও নেই।
   হোমে থাকলে প্রথম ব্যাকে "বের হতে আবার ব্যাক চাপুন" বার্তা আসে, আর
   পাহারা-ধাপটি ইচ্ছে করেই আর বসানো হয় না — তাই ঠিক পরের ব্যাকেই
   ব্রাউজার/খোলস অ্যাপ থেকে বের হতে পারে (তৃতীয় চাপ লাগে না)। সতর্ক
   বার্তার পর কয়েক সেকেন্ড পেরিয়ে গেলে বা অন্য পেজে গেলে সতর্ক ধাপটি
   আবার নতুন করে প্রস্তুত হয়ে যায়।
   স্ট্যাক কোনো কারণে আসল খোলা পেজের সাথে না মিললে (স্ক্রিপ্ট দেরিতে
   লোড, খোলস পেজ ফিরিয়ে আনা ইত্যাদি) ব্যাকের মুহূর্তেই স্ট্যাকটি খোলা
   পেজ অনুযায়ী মিলিয়ে নেওয়া হয় — ভেতরের পেজ থেকে ব্যাক কখনোই
   সরাসরি বাইরে যেতে পারে না, আগে তার আগের পেজেই ফেরে। হোম বোতামে
   হোমে এলে স্ট্যাক গোড়ায় ফিরে যায়, যাতে হোম থেকে ব্যাক চাপলে আবার
   ভেতরের পেজে ফিরে না যায়।
   যেসব পরিবেশে history.pushState কাজ করে না (কিছু অ্যাপের ভিতরের
   ওয়েবভিউতে হিস্ট্রি API বন্ধ থাকে) সেখানে হ্যাশ-ভিত্তিক হিস্ট্রি চলে —
   প্রতিটি পেজ বদলে #v=পেজ এন্ট্রি তৈরি হয়; সেখানেও প্রতিটি ব্যাকে
   স্ট্যাক থেকে এক ধাপই পেছনে যাওয়া হয়, পৌঁছানো হ্যাশ যাই হোক না কেন।
   বাড়তি যাচাই: কোনো কোনো ওয়েবভিউতে pushState ত্রুটি না দিয়েও হিস্ট্রিতে
   এন্ট্রি তৈরি করে না — তাই পাহারা-ধাপ বসানোর পর প্রতিবারই history.state
   দেখে যাচাই হয় ধাপটি সত্যিই বর্তমান এন্ট্রিতে আছে কিনা। আগে শুধু
   history.length বেড়েছে কিনা দেখা হতো, আর হিস্ট্রি লম্বা (৪৫+) হলে সেই
   যাচাই বাদই পড়ে যেত — তখন পাহারা-ধাপ না থাকলেও আছে বলে ধরে নেওয়া হতো,
   আর ভেতরের পেজ থেকে ব্যাক চাপলেই অ্যাপ সরাসরি বের হয়ে যেত। ধাপ সত্যিই
   না বসলে সাথে সাথে হ্যাশ মোডে চলে যাওয়া হয়।
   আরও দুটি পাহারা: popstate এলে পেজ বদলানোর আগেই নতুন পাহারা-ধাপ বসানো
   হয়, আর পেজ বদলানো ও নেটিভ হুকের ভিতরের যেকোনো ত্রুটি গিলে ফেলা হয় —
   যাতে একটি পেজের ত্রুটির কারণে পাহারা ভেঙে না যায়, বা খোলস ভুল করে
   "ব্যাক সামলানো হয়নি" ধরে নিয়ে ভেতরের পেজ থেকেই বের হয়ে না যায়। */
var navStack=["home"];
var navMode="state";
var navArmed=false; /* পাহারা-ধাপ বসানো আছে কিনা */
var navArmVerified=false;
var navBackPending=0; /* হ্যাশ মোডে goBack-এর নিজে-করা ধাপের পর দেরিতে আসা hashchange উপেক্ষার চিহ্ন */
var homeGuardUsed=false; /* হোমে পৌঁছে প্রথম ব্যাকের সতর্ক ধাপ একবার ব্যবহৃত হয়েছে কিনা */
var homeGuardAt=0; /* সতর্ক বার্তা কখন দেখানো হয়েছে — পুরানো হয়ে গেলে আবার সতর্ক করা হয় */
function homeGuardFresh(){
  return homeGuardUsed&&(Date.now()-homeGuardAt<4000);
}
function navCurrentView(){
  var a=document.querySelector(".view.active");
  return a?a.id.replace("view-",""):null;
}
/* স্ট্যাকের মাথা আসল খোলা পেজের সাথে না মিললে স্ট্যাক মিলিয়ে নেওয়া হয়:
   হোম → (আগের পেজ) → খোলা পেজ। এতে স্ট্যাক যেভাবেই এলোমেলো হোক,
   ভেতরের পেজ থেকে ব্যাক আগে আগের পেজেই ফিরবে, সরাসরি বাইরে নয়। */
function navHealStack(){
  var cur=navCurrentView();
  if(!cur)return;
  if(navStack[navStack.length-1]===cur)return;
  if(cur==="home"){navStack=["home"];return}
  var parent=(cur==="reader"||cur==="mushabbah")?"quran":"home";
  navStack=parent==="home"?["home",cur]:["home",parent,cur];
}
function navHashView(){
  var m=/^#v=([a-z-]+)$/.exec(location.hash||"");
  return m?m[1]:null;
}
function navSetHash(id){
  try{location.hash="v="+id}catch(e){}
}
function navGuardInPlace(){
  try{var s=history.state;return !!(s&&s.qv==="guard")}catch(e){return false}
}
function navArm(){
  if(navMode!=="state")return;
  if(navGuardInPlace()){navArmed=true;navArmVerified=true;return} /* পাহারা-ধাপ সত্যিই জায়গায় আছে */
  navArmed=false;
  try{history.pushState({qv:"guard"},"")}
  catch(e){navMode="hash";navSetHash(navStack[navStack.length-1]);return}
  if(navGuardInPlace()){
    navArmed=true;navArmVerified=true;
  }else{
    /* pushState ত্রুটি না দিলেও পাহারা-ধাপ বসেনি (কোনো কোনো ওয়েবভিউতে এমন
       হয়) — আগে একবার বসে থাকলেও এখন ধাপটি নেই, তাই এই অবস্থায় স্টেট
       মোডে থেকে গেলে পরের ব্যাকেই ভেতরের পেজ থেকে সরাসরি বের হয়ে যেত।
       সাথে সাথে হ্যাশ মোডে চলে যাওয়া হয়, যেখানে প্রতিটি পেজের হ্যাশ
       এন্ট্রিই ব্যাক ধরে রাখে। */
    navMode="hash";navSetHash(navStack[navStack.length-1]);
  }
}
try{
  if(navGuardInPlace()){
    /* index.html-এর হালকা শুরুর স্ক্রিপ্ট মূল স্ক্রিপ্ট লোডের আগেই
       পাহারা-ধাপ বসিয়ে রেখেছে — সেটাই গ্রহণ করা হয়, বাড়তি ধাপ নয় */
    navMode="state";navArmed=true;navArmVerified=true;
  }else{
    history.replaceState({qv:"home"},"");navMode="state";
    navArm(); /* হোমের উপরেই পাহারা-ধাপ বসানো হয় */
  }
}
catch(e){
  navMode="hash";
  if(navHashView()!=="home")navSetHash("home");
}
/* আপডেট বারের জায়গা: হোমে থাকলে বারটি হিরোর ভিতরে ডান-উপরের চিহ্নিত
   জায়গায় ছোট বাক্স হয়ে বসে (উপরে লম্বা বার নয়), অন্য যেকোনো পেজে গেলে
   একই বারটিই পেজের একদম উপরে (স্টিকি) ফিরে যায় — এলিমেন্ট একটাই বলে তার
   অবস্থা, অটো-চেকবক্স ও বোতাম সব আগের মতোই থাকে */
function placeUpdateBar(id){
  var bar=document.getElementById("updateBar");if(!bar)return;
  var tg=document.getElementById("themeToggle");
  if(id==="home"){
    var hero=document.querySelector("#view-home .hero");
    if(hero&&bar.parentNode!==hero)hero.appendChild(bar);
    /* চাঁদ বোতামটিও হোমে ফ্রেমের ভিতরে হিরোর বাম-উপরে বসে — নিচের কর্নারে নয় */
    var frame=document.querySelector("#view-home .home-frame");
    if(frame&&tg&&tg.parentNode!==frame)frame.insertBefore(tg,frame.querySelector(".hero"));
  }else{
    var homeView=document.getElementById("view-home");
    if(homeView&&bar.parentNode!==document.body)document.body.insertBefore(bar,homeView);
    /* চাঁদ (থিম) বোতামটি এখন শুধু হোম স্ক্রিনেই থাকে: অন্য পেজে গেলে ওটাকে
       body-তে ফিরিয়ে আনা হয় না — হোম ফ্রেমের ভিতরেই রয়ে যায়, তাই তিলাওয়াত /
       হাফেজি মুসহাফসহ অন্য কোনো পেজের উপরে আর দেখায় না */
    var frame2=document.querySelector("#view-home .home-frame");
    if(frame2&&tg&&tg.parentNode!==frame2)frame2.insertBefore(tg,frame2.querySelector(".hero"));
  }
}
/* আসল visible উচ্চতা --app-h-তে রাখা হয়: APK-র ফুলস্ক্রিন ওয়েবভিউতে
   100dvh আসল দেখা-যাওয়া জায়গার চেয়ে বড় হয়ে যায়, তাতে হোম লম্বা
   হয়ে স্ক্রিনের উপরে উঠে যেত। visualViewport.height-ই আসল মাপ —
   হোম-লকের উচ্চতা সেখান থেকেই নেয়, তাই হোম ঠিক স্ক্রিনের ভিতরে থাকে। */
function setAppH(){try{var h=window.visualViewport?window.visualViewport.height:window.innerHeight;if(h&&h>0){var cur=parseFloat(document.documentElement.style.getPropertyValue("--app-h"))||0;/* ডিরেক্ট আয়াতের সার্চ বক্সে লিখতে গিয়ে কীবোর্ড উঠলে visualViewport ছোট হয়ে যায় — তখন উচ্চতা ছোট করলে পুরো পেজটা উপরে উঠে ওঠানামা করত। লেখার সময় তাই আগের পুরো উচ্চতাই থাকে, পেজ এক জায়গায় স্থির থাকে; লেখা শেষে (blur) আবার আসল মাপ বসে। */if(document.body.classList.contains("direct-lock")&&document.activeElement&&document.activeElement.id==="mushDirectQuery"&&cur&&h<cur)return;document.documentElement.style.setProperty("--app-h",Math.round(h)+"px")}}catch(e){}}
setAppH();
window.addEventListener("resize",setAppH);
window.addEventListener("orientationchange",function(){setTimeout(setAppH,80)});
if(window.visualViewport)window.visualViewport.addEventListener("resize",setAppH);
document.addEventListener("focusout",function(e){if(e.target&&e.target.id==="mushDirectQuery")setTimeout(setAppH,80)});
/* হোম ফ্রেম এখন CSS-এর flex নিয়মেই পুরো স্ক্রিন জুড়ে থাকে (ফুল স্ক্রিন) —
   আগের কন্টেন্ট-মাপে আটকানোর পাহারা ফ্রেমটিকে স্ক্রিনের মাঝখানে ছোট করে
   ভাসিয়ে রাখত, তাই তা তুলে দেওয়া হয়েছে। এই ফাংশনটি এখন শুধু আগের
   সংস্করণের বসানো কোনো ইনলাইন height থাকলে তা মুছে দেয়, যাতে ফ্রেম
   সবসময় CSS-এর মাপেই (পুরো স্ক্রিন) থাকে। ভিতরের বাড়তি জায়গা
   wrap-এর space-between দিয়ে অংশগুলোর মাঝে ভাগ হয়ে যায় — টাইলের
   নিচে একটানা ফাঁকা থাকে না, টাইলও লম্বা হয় না। */
function hugHomeFrame(){
  try{
    var f=document.querySelector("#view-home .home-frame");if(!f)return;
    if(f.style.height)f.style.height="";
  }catch(e){}
}
var __hugT=0;
function scheduleHugHomeFrame(){
  if(window.requestAnimationFrame)requestAnimationFrame(hugHomeFrame);else hugHomeFrame();
  clearTimeout(__hugT);__hugT=setTimeout(hugHomeFrame,450);
}
window.addEventListener("resize",scheduleHugHomeFrame);
window.addEventListener("orientationchange",function(){setTimeout(scheduleHugHomeFrame,120)});
if(window.visualViewport)window.visualViewport.addEventListener("resize",scheduleHugHomeFrame);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){scheduleHugHomeFrame()});
(function(){var a=document.querySelector(".view.active");var id0=a?a.id.replace("view-",""):"home";placeUpdateBar(id0);document.body.classList.toggle("home-lock",id0==="home");document.documentElement.classList.toggle("home-lock",id0==="home");scheduleHugHomeFrame()})();
function go(id,fromPop){
  if(id!=="reader")document.body.classList.remove("mushaf-fs");
  document.querySelectorAll(".view").forEach(function(v){v.classList.remove("active")});
  document.getElementById("view-"+id).classList.add("active");
  placeUpdateBar(id);
  /* হোমে থাকলে পেজ ঠিক ডিসপ্লের উচ্চতায় আটকে থাকে (লম্বা হয় না, স্ক্রল হয় না);
     অন্য পেজে গেলে লক উঠে গিয়ে স্বাভাবিক স্ক্রল ফিরে আসে */
  document.body.classList.toggle("home-lock",id==="home");
  document.documentElement.classList.toggle("home-lock",id==="home");
  /* ডিরেক্ট আয়াত মোডে থাকা অবস্থায় অন্য পেজে গেলে এক-স্ক্রিন লক উঠে যায়,
     ফিরে এলে আবার বসে — মোডটা বেছে রাখা অবস্থাতেই থাকে */
  syncDirectLock();
  setAppH();
  scheduleHugHomeFrame();
  ["home","quran","audio","bookmarks","settings"].forEach(function(n){var b=document.getElementById("nav-"+n);if(b)b.classList.toggle("on",n===id||((id==="reader"||id==="mushabbah")&&n==="quran"))});
  if(id==="bookmarks")renderBookmarks();
  if(id==="calendar")renderCalendar();
  if(id==="mushabbah")initMushabbah();
  if(id==="names")renderNames(true);
  if(id==="dua")renderDuas();
  if(id==="ramadan"&&typeof qaRenderList==="function")qaRenderList();
  if(id==="qibla")startCompass();else stopCompass();
  if(id==="audio"){if(!tilawatResume)loadTilawatResume();renderResumeCard();if(typeof refreshOfflineUI==="function")refreshOfflineUI()}
  window.scrollTo({top:0});
  if(!fromPop){
    if(id==="home"&&navMode==="state"){
      /* হোম বোতাম/টাইলে হোমে এলে স্ট্যাক গোড়ায় ফিরে যায় — হোম থেকে
         ব্যাক চাপলে আবার ভেতরের পেজে ফেরা নয়, সতর্ক বার্তার পর বের হওয়া।
         (হ্যাশ মোডে প্রতিটি পেজের আলাদা এন্ট্রি থাকে বলে সেখানে হোমও
         একটি ধাপ হিসেবেই বসে, ব্যাক সেই ধাপগুলো ধরেই ফেরে।) */
      navStack=["home"];homeGuardUsed=false;
      navArm();
    }else if(navStack[navStack.length-1]!==id){
      homeGuardUsed=false; /* অন্য পেজে গেলে হোমের সতর্ক ধাপ আবার নতুন করে প্রস্তুত থাকে */
      navStack.push(id);
      /* পেজ বদলে হিস্ট্রিতে নতুন এন্ট্রি লাগে না — পাহারা-ধাপই সব ব্যাক সামলায়।
         হ্যাশ মোডে শুধু প্রতিটি পেজের জন্য একটি করে হ্যাশ এন্ট্রি তৈরি হয় */
      if(navMode==="state")navArm();
      else if(navMode==="hash")navSetHash(id);
    }else if(navMode==="state"){
      navArm(); /* একই পেজে আবার এলেও পাহারা-ধাপ জায়গায় আছে কিনা যাচাই হয় */
    }
  }
}
window.addEventListener("popstate",function(e){
  if(navMode==="hash"){navHashSync();return} /* হ্যাশ মোডে মূল খবর hashchange দেয়; কোনো ওয়েবভিউ শুধু popstate পাঠালে তা দিয়েও এক ধাপ মেলানো হয় */
  var st=e&&e.state;
  if(st&&st.qv==="guard"){navArmed=true;homeGuardUsed=false;return} /* ফরোয়ার্ড চেপে পাহারা-ধাপে ফিরে এসেছে — কোনো পেজ বদল নয় */
  /* পাহারা-ধাপ খরচ হয়েছে — এখন স্ট্যাক থেকে ঠিক এক ধাপই পেছনে যাওয়া হয়,
     পৌঁছানো এন্ট্রি যাই হোক; তারপর পাহারা-ধাপ আবার বসানো হয় */
  navArmed=false;
  navHealStack(); /* স্ট্যাক এলোমেলো থাকলেও খোলা পেজের আগের পেজেই ফেরা হয় */
  if(navStack.length>1){
    navStack.pop();
    var navTarget=navStack[navStack.length-1];
    navArm(); /* পাহারা-ধাপ আগে বসানো হয় — পেজ বদলানোর ভিতরে কোনো ত্রুটি
                 হলেও পাহারা থেকে যায়, পরের ব্যাক সরাসরি বের হতে পারে না */
    try{go(navTarget,true)}catch(err){}
  }else if(!homeGuardFresh()){
    /* হোমে থাকা অবস্থায় প্রথম ব্যাক: সরাসরি বেরিয়ে না গিয়ে সতর্ক বার্তা।
       পাহারা-ধাপ আর বসানো হয় না, তাই ঠিক পরের ব্যাকেই বের হওয়া যায় */
    homeGuardUsed=true;homeGuardAt=Date.now();
    toast("আপনি হোমে আছেন — বের হতে চাইলে আবার ব্যাক চাপুন");
  }
  /* হোমে সতর্ক ধাপ ব্যবহার হয়ে গেলে পাহারা-ধাপ আর বসানো হয় না */
});
/* হ্যাশ মোডে ফোনের ব্যাক/ফরোয়ার্ডে ঠিকানার #v= অংশ বদলায় — পৌঁছানো হ্যাশ
   যাই হোক, প্রতিবার স্ট্যাক থেকে ঠিক এক ধাপই পেছনে যাওয়া হয় */
function navHashSync(){
  if(navMode!=="hash")return;
  var v=navHashView();
  if(navBackPending&&Date.now()-navBackPending<1200){navBackPending=0;return} /* goBack নিজে ধাপ নিয়ে নিয়েছে — দেরিতে আসা এই বদলটি তারই প্রতিধ্বনি */
  navHealStack(); /* স্ট্যাক এলোমেলো থাকলেও খোলা পেজের আগের পেজেই ফেরা হয় */
  var top=navStack[navStack.length-1];
  if(v===top)return; /* নিজের বসানো হ্যাশ বা বর্তমান পেজেরই হ্যাশ — কিছু করার নেই */
  if(navStack.length>1){
    navStack.pop();
    var nt=navStack[navStack.length-1];
    try{go(nt,true)}catch(err){}
    if(navHashView()!==nt)navSetHash(nt); /* বর্তমান ধাপে নতুন টপের হ্যাশ বসিয়ে হিস্ট্রি মেলানো হয় */
  }else if(!homeGuardFresh()){
    /* হোমে থাকা অবস্থায় ব্যাক: সরাসরি বেরিয়ে না গিয়ে সতর্ক বার্তা।
       নতুন হ্যাশ এন্ট্রি বসানো হয় না (বসালে ব্যাক ঘুরে ঘুরে একই জায়গায়
       ফিরত) — ঠিক পরের ব্যাকেই হিস্ট্রি শেষ হয়ে বের হওয়া যায় */
    homeGuardUsed=true;homeGuardAt=Date.now();
    toast("আপনি হোমে আছেন — বের হতে চাইলে আবার ব্যাক চাপুন");
  }
}
window.addEventListener("hashchange",navHashSync);
/* পেজ আবার সামনে এলে (খোলস পেজটি ফিরিয়ে আনলে বা পেজ পুনরুদ্ধার হলে)
   পাহারা-ধাপ সত্যিই জায়গায় আছে কিনা আবার যাচাই হয় — ওয়েবভিউ কোনো
   কারণে ধাপটি হারিয়ে থাকলে তা আবার বসে যায়, যাতে ভেতরের পেজ থেকে
   ব্যাক চাপলে সরাসরি বাইরে যাওয়া না যায় */
window.addEventListener("pageshow",function(){navRearmIfNeeded()});
/* পাহারা-ধাপ কোনো কারণে হারিয়ে গেলে পরের ছোঁয়া/ফোকাসেই আবার বসে যায় —
   যাতে ভেতরের পেজ থেকে ফোনের ব্যাক চাপলে সরাসরি বাইরে যাওয়া না যায়।
   হোমে সতর্ক বার্তা সদ্য দেখানো হয়ে থাকলে আর বসানো হয় না, নইলে বের
   হওয়ার পথটাই আটকে যেত; বার্তাটি পুরানো হয়ে গেলে আবার বসে, যাতে
   অনেক পরে ব্যাক চাপলে আবার সতর্ক বার্তা দিয়েই বের হতে হয়। */
function navRearmIfNeeded(){
  if(navMode!=="state")return;
  navHealStack();
  if(navStack.length>1||!homeGuardFresh())navArm();
}
document.addEventListener("visibilitychange",function(){if(!document.hidden)navRearmIfNeeded()});
window.addEventListener("focus",navRearmIfNeeded);
document.addEventListener("pointerdown",navRearmIfNeeded,{passive:true});
/* পেজের ভেতরের ‹ বোতাম: ফোনের ব্যাকের মতোই এক ধাপ পেছনে যায় */
function goBack(fallback){
  navHealStack(); /* স্ট্যাক এলোমেলো থাকলেও খোলা পেজের আগের পেজেই ফেরা হয় */
  if(navStack.length>1){
    if(navMode==="hash"){
      /* হ্যাশ মোডে প্রতিটি পেজের আলাদা এন্ট্রি আছে — history.back() এক ধাপই ফেরে */
      var before=navStack.length,topView=navStack[navStack.length-1];
      try{history.back()}catch(e){}
      setTimeout(function(){
        /* hashchange না এলে (যেমন প্রিভিউতে হিস্ট্রি ব্লক থাকলে) নিজে এক ধাপ ফেরা হয় */
        if(navStack.length===before&&navStack[navStack.length-1]===topView){
          navBackPending=Date.now();
          navStack.pop();
          var top=navStack[navStack.length-1];
          go(top,true);
          navSetHash(top);
        }
      },600);
    }else{
      /* স্টেট মোডে হিস্ট্রিতে হাত দেওয়ার দরকার নেই — পাহারা-ধাপ পেজ-নিরপেক্ষ,
         তাই সরাসরি স্ট্যাক থেকে এক ধাপ ফিরলেই হয়; দেরিতে আসা popstate
         দ্বিতীয় ধাপ নেওয়ার কোনো সুযোগই পায় না */
      navStack.pop();
      navArm(); /* পাহারা-ধাপ জায়গায় আছে কিনা যাচাই — না থাকলে আবার বসে */
      try{go(navStack[navStack.length-1],true)}catch(err){}
    }
  }else if(fallback&&navStack[navStack.length-1]!==fallback){
    go(fallback);
  }
}
/* APK খোলসের নেটিভ ব্যাক হুক — খোলস ব্যাক চাপটি ওয়েব স্তরে পাঠালে
   (Cordova-স্টাইলের "backbutton" ইভেন্ট অথবা window.QuranAppGoBack() কল)
   অ্যাপের ভিতরেই এক ধাপ পেছনে যাওয়া হয়। হোমে থাকলে প্রথম ব্যাকে সতর্ক
   বার্তা দিয়ে true ফেরে; তার পরের ব্যাকে false ফেরে — তখনই কেবল খোলস
   অ্যাপ থেকে বের হতে পারে, মাঝের কোনো পেজ থেকে বা প্রথম চাপে নয়। */
function quranAppStepBack(){
  navHealStack(); /* স্ট্যাক এলোমেলো থাকলেও খোলা পেজের আগের পেজেই ফেরা হয় */
  if(navStack.length>1){
    /* ভিতরে কোনো ত্রুটি হলেও তা খোলসের কাছে পৌঁছাতে দেওয়া হয় না — ত্রুটি
       পৌঁছালে খোলস "ব্যাক সামলানো হয়নি" ধরে নিয়ে ভেতরের পেজ থেকেই সরাসরি
       অ্যাপ থেকে বের হয়ে যেত। ধাপটি নেওয়ার চেষ্টা হয়েছে বলেই true ফেরে */
    try{goBack()}catch(e){}
    return true;
  }
  /* হোমে থাকলে প্রথম ব্যাকে সরাসরি বের হতে দেওয়া হয় না — সতর্ক বার্তার
     এক ধাপ পরেই কেবল false ফেরে, তখন খোলস বের হতে পারে */
  if(!homeGuardFresh()){
    homeGuardUsed=true;homeGuardAt=Date.now();
    try{toast("আপনি হোমে আছেন — বের হতে চাইলে আবার ব্যাক চাপুন")}catch(e){}
    return true;
  }
  return false;
}
window.QuranAppGoBack=quranAppStepBack;
document.addEventListener("backbutton",function(ev){
  if(quranAppStepBack()&&ev&&ev.preventDefault)ev.preventDefault();
},false);

/* =============== QURAN LIST =============== */
function quranMode(m){
  state.mode=m;
  document.getElementById("tabOnly").classList.toggle("on",m==="only");
  document.getElementById("tabMeaning").classList.toggle("on",m==="meaning");
  document.getElementById("tabPara").classList.toggle("on",m==="para");
  document.getElementById("surahListWrap").style.display=m==="para"?"none":"block";
  document.getElementById("paraList").style.display=m==="para"?"block":"none";
  document.getElementById("surahSearch").style.display=m==="para"?"none":"block";
  if(m==="para")renderPara();else renderSurahList();
}
function renderSurahList(){
  var q=(document.getElementById("surahSearch").value||"").trim();
  var filtered=[];
  SURAHS.forEach(function(s){
    if(q && !(s[2].indexOf(q)>-1||s[3].indexOf(q)>-1||String(s[0])===q||s[1].indexOf(q)>-1))return;
    filtered.push(s);
  });
  var list=document.getElementById("surahList");
  var countLine=document.getElementById("surahCountLine");
  if(countLine)countLine.textContent=q?("খুঁজে পাওয়া গেছে "+bn(filtered.length)+"টি সূরা"):("মোট "+bn(filtered.length)+"টি সূরা — যেকোনো সূরায় চাপ দিলেই পড়া শুরু হবে");
  if(!filtered.length){
    list.innerHTML='<div class="surah-list-empty">কোনো সূরা পাওয়া যায়নি<br><span style="font-size:14px">অন্য নাম বা নম্বর দিয়ে খুঁজুন</span></div>';
    return;
  }
  var isMeaning=state.mode==="meaning";
  list.innerHTML=filtered.map(function(s){
    var sub=bn(s[4])+" আয়াত · "+esc(s[5])+(isMeaning?(" · অর্থ: "+esc(s[3])):"");
    return '<button class="surah-row" onclick="openSurah('+s[0]+')" aria-label="সূরা '+esc(s[2])+'">'
      +'<span class="num-badge"><span>'+bn(s[0])+'</span></span>'
      +'<span class="nm"><b>'+bn(s[0])+'. '+esc(s[2])+'</b><small>'+sub+'</small></span>'
      +'<span class="ar arabic">'+esc(s[1])+'</span>'
      +'<span class="chev" aria-hidden="true">›</span>'
      +'</button>';
  }).join("");
}
function renderPara(){
  var html='<p class="surah-count-line">মোট '+bn(30)+'টি পারা — প্রতিটি পারার নাম তার প্রথম আয়াতের শুরুর শব্দে (আরবিতে)</p>';
  JUZ.forEach(function(j){
    var s=SURAHS[j[1]-1];
    var arName=JUZ_PARA_AR[j[0]-1]||"";
    var bnName=JUZ_PARA_BN[j[0]-1]||"";
    html+='<button class="surah-row para-row" onclick="openSurah('+j[1]+','+j[2]+')" aria-label="পারা '+bn(j[0])+' '+esc(bnName)+'"><span class="num-badge"><span>'+bn(j[0])+'</span></span><span class="nm"><b>পারা '+bn(j[0])+' · '+esc(bnName)+'</b><small>শুরু: সূরা '+esc(s[2])+', আয়াত '+bn(j[2])+'</small></span><span class="ar arabic" lang="ar" dir="rtl">'+esc(arName)+'</span><span class="chev" aria-hidden="true">›</span></button>';
  });
  document.getElementById("paraList").innerHTML=html;
}

/* =============== READER =============== */
var ayahAudio=new Audio();
function isBookmarked(sn,an){return state.bookmarks.some(function(b){return b.s===sn&&b.a===an})}
function toggleBookmark(sn,an,btn){
  var i=state.bookmarks.findIndex(function(b){return b.s===sn&&b.a===an});
  if(i>-1){state.bookmarks.splice(i,1);btn.classList.remove("marked");btn.textContent="🔖 বুকমার্ক";toast("বুকমার্ক সরানো হয়েছে")}
  else{state.bookmarks.push({s:sn,a:an});btn.classList.add("marked");btn.textContent="✓ বুকমার্ক হয়েছে";toast("বুকমার্ক যোগ হয়েছে")}
}
var ayahObjUrl=null;
function playAyah(globalNo,btn){
  var url="https://cdn.islamic.network/quran/audio/128/"+state.audio.reciter+"/"+globalNo+".mp3";
  saveAyahPosition(globalNo);
  function start(src,offline){
    if(ayahObjUrl){try{URL.revokeObjectURL(ayahObjUrl)}catch(e){}ayahObjUrl=null}
    if(offline)ayahObjUrl=src;
    ayahAudio.src=src;ayahAudio.playbackRate=state.audio.speed;
    var pr=ayahAudio.play();if(pr&&pr.catch)pr.catch(function(){});
    if(btn){var old=btn.textContent;btn.textContent=offline?"📴 অফলাইন থেকে চলছে…":"🔊 চলছে…";ayahAudio.onended=function(){btn.textContent=old}}
  }
  /* ডাউনলোড করা সূরার আয়াত-অডিও প্রথমে ফোনের ক্যাশে খোঁজা হয় — পাওয়া গেলে অফলাইনেই চলে */
  if("caches" in window){
    caches.open(AUDIO_CACHE_NAME).then(function(c){return c.match(url)}).then(function(resp){
      if(!resp){start(url,false);return}
      resp.blob().then(function(b){start(URL.createObjectURL(b),true)}).catch(function(){start(url,false)});
    }).catch(function(){start(url,false)});
  }else start(url,false);
}
/* পুরো কুরআনের লেখা অ্যাপের ভেতরেই রাখা আছে (assets/quran-ar.js, assets/quran-bn.js) —
   আয়াত পড়তে ইন্টারনেট লাগে না; API শুধু ব্যাকআপ হিসেবে থাকে। */
var fileLoading={};
function loadDataFile(src,globalName,cb){
  if(window[globalName]){cb(true);return}
  if(fileLoading[globalName]){fileLoading[globalName].push(cb);return}
  fileLoading[globalName]=[cb];
  var sc=document.createElement("script");
  sc.src=src;
  var done=false;
  function finish(ok){if(done)return;done=true;var cbs=fileLoading[globalName]||[];delete fileLoading[globalName];cbs.forEach(function(f){f(ok)})}
  sc.onload=function(){finish(!!window[globalName])};
  sc.onerror=function(){finish(false)};
  document.head.appendChild(sc);
}
function loadQuranFile(kind,cb){loadDataFile("assets/quran-"+kind+".js",kind==="bn"?"QURAN_BN":"QURAN_AR",cb)}
/* হোম পেজ হালকা রাখতে দোয়া, প্রশ্ন-উত্তর ও নামের তালিকা আলাদা ফাইলে রাখা —
   সংশ্লিষ্ট পেজে গেলেই লোড হয়, আর হোম খোলার পর পেছনেও একে একে লোড হয়ে
   থাকে; অফলাইনে সার্ভিস ওয়ার্কারের ক্যাশ থেকে আসে */
function ensureDuaData(cb){loadDataFile("assets/dua-data.js","DUA_GROUPS",cb)}
function ensureQaData(cb){loadDataFile("assets/qa-data.js","QA_DATA",cb)}
function ensureNameData(cb){loadDataFile("assets/name-data.js","NAME_DATA",cb)}
function renderAyahs(num,ar,tr,startAyah){
  var body=document.getElementById("readerBody");
  body.textContent="";
  if(num!==1&&num!==9){var bis=document.createElement("div");bis.className="bismillah-reader arabic";bis.textContent="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";body.appendChild(bis)}
  ar.forEach(function(a,idx){
    var marked=isBookmarked(num,a.numberInSurah);
    var card=document.createElement("div");card.className="ayah";card.id="ayah-"+a.numberInSurah;
    var arDiv=document.createElement("div");arDiv.className="ar-txt arabic";
    var no=document.createElement("span");no.className="ayah-no";no.textContent=bn(a.numberInSurah);arDiv.appendChild(no);
    arDiv.appendChild(document.createTextNode(a.text));card.appendChild(arDiv);
    if(tr){var trDiv=document.createElement("div");trDiv.className="tr-txt";trDiv.textContent=tr[idx].text;card.appendChild(trDiv)}
    var tools=document.createElement("div");tools.className="ayah-tools";
    var pb=document.createElement("button");pb.textContent="▶ অডিও";pb.addEventListener("click",function(){playAyah(a.number,pb)});tools.appendChild(pb);
    if(state.audio.ayahRepeat){var rb=document.createElement("button");rb.textContent="🔁 রিপিট";rb.addEventListener("click",function(){playAyah(a.number,rb)});tools.appendChild(rb)}
    var bb=document.createElement("button");if(marked)bb.className="marked";bb.textContent=marked?"✓ বুকমার্ক হয়েছে":"🔖 বুকমার্ক";
    (function(snum,anum,btn){btn.addEventListener("click",function(){toggleBookmark(snum,anum,btn)})})(num,a.numberInSurah,bb);
    tools.appendChild(bb);card.appendChild(tools);body.appendChild(card);
  });
  /* সূরা শেষ হলে পরের সূরায় যাওয়ার পথ — তালিকায় ফিরে যেতে হবে না */
  var navRow=document.createElement("div");navRow.className="surah-nav-row";
  if(num>1){var pv=document.createElement("button");pv.className="surah-nav-btn";pv.textContent="‹ আগের সূরা: "+SURAHS[num-2][2];(function(n){pv.addEventListener("click",function(){openSurah(n)})})(num-1);navRow.appendChild(pv)}
  if(num<114){var nx=document.createElement("button");nx.className="surah-nav-btn";nx.textContent="পরের সূরা: "+SURAHS[num][2]+" ›";(function(n){nx.addEventListener("click",function(){openSurah(n)})})(num+1);navRow.appendChild(nx)}
  else{var dn=document.createElement("div");dn.className="surah-nav-done";dn.textContent="আলহামদুলিল্লাহ — সম্পূর্ণ কুরআনের শেষ সূরা পড়া শেষ হলো";navRow.appendChild(dn)}
  body.appendChild(navRow);
  updateSurahFixedNav();
  if(startAyah&&startAyah>1){var el=document.getElementById("ayah-"+startAyah);if(el)setTimeout(function(){el.scrollIntoView({block:"center"})},80)}
}
/* =============== MUSHAF — হাফেজি কোরআন শরীফ (ইন্দো-পাক ১৫ লাইন, ৬১০ পৃষ্ঠা) ===============
   পৃষ্ঠা ও লাইনের ভাঙন ছাপা হাফেজি মুসহাফের হুবহু (তাজ কোম্পানির ছাপা, DigitalKhatt ইন্দো-পাক পাঠ):
   প্রতিটি পৃষ্ঠার লাইনগুলো assets/quran-hafizi.js-তে ছাপার মতো করেই সাজানো আছে — এখানে নতুন করে মোড়ানো হয় না। */
var AR_NUM="٠١٢٣٤٥٦٧٨٩";
var JUZ_NAMES=["الم","سيقول","تلك الرسل","لن تنالوا","والمحصنات","لا يحب الله","وإذا سمعوا","ولو أننا","قال الملأ","واعلموا","يعتذرون","وما من دابة","وما أبرئ","ربما","سبحان الذي","قال ألم","اقترب","قد أفلح","وقال الذين","أمن خلق","اتل ما أوحي","ومن يقنت","وما لي","فمن أظلم","إليه يرد","حم","قال فما خطبكم","قد سمع الله","تبارك الذي","عم يتساءلون"];
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return AR_NUM[+d]})}
var SURAH_FIRST_GLOBAL=[];(function(){var acc=1;SURAHS.forEach(function(s){SURAH_FIRST_GLOBAL.push(acc);acc+=s[4]})})();
function surahOfGlobal(g){var sn=1;for(var i=0;i<114;i++){if(g>=SURAH_FIRST_GLOBAL[i])sn=i+1;else break}return sn}
function pageOfGlobal(g){
  var st=window.HAFIZI_PAGE_STARTS;if(!st)return 1;
  var lo=0,hi=st.length-1,ans=0;
  while(lo<=hi){var mid=(lo+hi)>>1;if(st[mid]<=g){ans=mid;lo=mid+1}else{hi=mid-1}}
  return ans+1;
}
var mushaf={page:1,target:0,tick:0,bound:false,segMarks:null,segTickKey:"",segPages:null};
/* খোঁজা অংশের মার্ক মুছে ফেলা — সাধারণ পড়ায় বা অন্য পৃষ্ঠায় গেলে আগের টিক থাকে না */
function clearMushafSeg(){mushaf.segMarks=null;mushaf.segTickKey="";mushaf.segPages=null}
function showReaderUI(mushafOn){
  document.getElementById("mushafWrap").style.display=mushafOn?"block":"none";
  document.getElementById("readerBody").style.display=mushafOn?"none":"block";
  /* মুসহাফ খুললেই ফুল-স্ক্রিন: স্ক্রিনে শুধু কুরআনের পৃষ্ঠা, স্ক্রল বন্ধ */
  document.body.classList.toggle("mushaf-fs",!!mushafOn);
  var sf=document.getElementById("surahFixedNav");if(sf)sf.style.display="none";
}
/* অর্থসহ পড়ায় সবসময় স্ক্রিনের নিচে ভাসমান আগের/পরের সূরার বার — শেষ পর্যন্ত স্ক্রল না করলেও পাওয়া যাবে */
function updateSurahFixedNav(){
  var nav=document.getElementById("surahFixedNav");if(!nav)return;
  var n=state.currentSurah;
  if(!n||document.getElementById("mushafWrap").style.display!=="none"){nav.style.display="none";return}
  document.getElementById("sfLabel").textContent="সূরা "+bn(n)+" / "+bn(114);
  document.getElementById("sfNext").disabled=n>=114;
  document.getElementById("sfPrev").disabled=n<=1;
  nav.style.display="flex";
}
function sfMove(dir){
  var n=(state.currentSurah||1)+dir;
  if(n<1||n>114)return;
  /* নতুন সূরা পাশ থেকে সরে এসে বসে — মুসহাফের মতোই আরবি নিয়মে পরের সূরা বাম দিক থেকে */
  var rb=document.getElementById("readerBody");
  if(rb&&document.getElementById("mushafWrap").style.display==="none"){
    rb.classList.remove("turn-next","turn-prev");void rb.offsetWidth;
    rb.classList.add(dir>0?"turn-next":"turn-prev");
  }
  openSurah(n);
}
/* অর্থসহ পড়ার পৃষ্ঠায় পাশে স্লাইড — ডানে টান দিলে পরের সূরা (বাম দিক থেকে
   আসে), বামে টান দিলে আগের সূরা। উপর-নিচ পড়ার স্ক্রলে হাত দেওয়া হয় না:
   শুধু স্পষ্ট আড়াআড়ি টান (কমপক্ষে ৬৪px, খাড়া নড়াচড়ার দেড় গুণের বেশি)
   হলেই সূরা বদলায়, আর সেটা ধরা হয় আঙুল তোলার মুহূর্তে — স্ক্রল চলাকালে নয়। */
var readerSwipe={bound:false,x:0,y:0,active:false,lastTouchEnd:0};
function bindReaderSwipe(){
  var body=document.getElementById("readerBody");
  if(!body||readerSwipe.bound)return;readerSwipe.bound=true;
  function start(x,y,tgt){
    if(tgt&&tgt.closest&&tgt.closest("button,a,input,select,textarea,audio,label")){readerSwipe.active=false;return}
    readerSwipe.x=x;readerSwipe.y=y;readerSwipe.active=true;
  }
  function end(x,y,fromTouch){
    if(!readerSwipe.active)return;readerSwipe.active=false;
    if(fromTouch)readerSwipe.lastTouchEnd=Date.now();
    else if(Date.now()-readerSwipe.lastTouchEnd<700)return;
    if(!document.getElementById("view-reader").classList.contains("active"))return;
    if(document.getElementById("mushafWrap").style.display!=="none")return;
    var dx=x-readerSwipe.x,dy=y-readerSwipe.y;
    if(Math.abs(dx)<64||Math.abs(dx)<Math.abs(dy)*1.5)return;
    sfMove(dx>0?1:-1);
  }
  body.addEventListener("touchstart",function(e){var t=e.changedTouches[0];start(t.clientX,t.clientY,e.target)},{passive:true});
  body.addEventListener("touchend",function(e){var t=e.changedTouches[0];end(t.clientX,t.clientY,true)},{passive:true});
  body.addEventListener("touchcancel",function(){readerSwipe.active=false},{passive:true});
  body.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse")start(e.clientX,e.clientY,e.target)});
  body.addEventListener("pointerup",function(e){if(e.pointerType==="mouse")end(e.clientX,e.clientY,false)});
}
function openMushaf(globalNo){
  showReaderUI(true);
  document.getElementById("mushafPageHost").innerHTML='<div class="loading">হাফেজি মুসহাফের পাতা তৈরি হচ্ছে…</div>';
  bindMushafSwipe();
  loadDataFile("assets/quran-hafizi.js","HAFIZI_LINES",function(){
    if(!window.HAFIZI_LINES||!window.HAFIZI_PAGE_STARTS){
      var sn=surahOfGlobal(globalNo);
      openSurahList(sn,globalNo-SURAH_FIRST_GLOBAL[sn-1]+1);
      return;
    }
    mushaf.target=globalNo;mushaf.tick=0;clearMushafSeg();
    renderMushafPage(pageOfGlobal(globalNo),0);
  });
}
/* লাইনের ধরন: সূরার হেডার / বিসমিল্লাহ / পাঠ — হরকত ছাড়া শুধু অক্ষর মিলিয়ে চেনা হয় */
var HF_MARKS=/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]/g;
function hfLetters(s){return s.replace(HF_MARKS,"")}
function hfLineType(line){
  var L=hfLetters(line);
  /* সূরার হেডার মাত্র ২–৩ শব্দের হয়; "সূরা" শব্দ দিয়ে শুরু হওয়া আয়াতের
     লাইন (যেমন আন-নূর ১, আত-তাওবা ১২৭) হেডার নয়, আয়াতেরই লেখা */
  if(L.indexOf("سورة")===0&&line.split(" ").length<=4)return "header";
  if(L.indexOf("بسماللهالرحمن")===0)return "bismillah";
  return "text";
}
var HF_LETTER=/[\u0620-\u064A\u066E-\u06D3\u06FA-\u06FC\u06FF]/;
function hfLineTokens(line){
  var toks=line.split(" "),out=[];
  toks.forEach(function(t){
    if(!t)return;
    if(out.length&&!HF_LETTER.test(t))out[out.length-1]+=" "+t;else out.push(t);
  });
  return out;
}
function hfLineHtml(line,page,li,joiner){
  /* খোঁজা অংশের শব্দগুলো হাইলাইট হয়, আর অংশটার ঠিক শুরুতেই (প্রথম শব্দের
     আগে) সবুজ ✓ টিক-মার্ক বসে — অংশটা আয়াতের মাঝখানে হলেও টিক সেখানেই */
  return hfLineTokens(line).map(function(t,ti){
    var key=page+":"+li+":"+ti;
    var marked=mushaf.segMarks&&mushaf.segMarks[key];
    var badge=(mushaf.segMarks&&mushaf.segTickKey===key)
      ?'<span class="hf-seg-tick" aria-label="আপনার খোঁজা অংশটি এখান থেকে শুরু — টিক-মার্ক">✓</span>':"";
    return badge+'<span class="hf-w'+(marked?" tgt":"")+'">'+esc(t)+'</span>';
  }).join(joiner||"");
}
/* পৃষ্ঠা গণনা সূরা ফাতিহা থেকে নয় — সূরা বাকারার প্রথম পৃষ্ঠাই ১ নম্বর পৃষ্ঠা।
   মুসহাফের ছাপা পৃষ্ঠা ২ (বাকারার শুরু) = এই গণনায় ১; ফাতিহার পৃষ্ঠা (ছাপা ১)
   গণনার বাইরে, তাই তাতে কোনো পৃষ্ঠা নম্বর বসে না। পারা ধরা হয় ছাপা মুসহাফের
   আসল জুজ সীমানা অনুযায়ী এবং পারার পৃষ্ঠা গণনাও বাকারার পৃষ্ঠা থেকে শুরু:
   ১ম পারা ঠিক ২০ পৃষ্ঠা, বেশিরভাগ পারা ২০ পৃষ্ঠা, শেষের দিকে ২৯তম পারা
   ২৪ পৃষ্ঠা ও ৩০তম পারা ২৫ পৃষ্ঠা — প্রতিটি পারা যত পৃষ্ঠার, গণনা ততদূর যায়। */
function hfJuzStartPage(juz){
  var M=window.HAFIZI_PAGE_META;
  for(var p=0;p<M.length;p++){if(M[p][0]===juz)return p+1}
  return 1;
}
function hfJuzPageCount(juz){
  var M=window.HAFIZI_PAGE_META,c=0;
  for(var p=0;p<M.length;p++){if(M[p][0]===juz)c++}
  return c;
}
function hfPageNumbers(page,juz){
  var disp=page-1; /* বাকারার প্রথম পৃষ্ঠা = ১; ফাতিহার পৃষ্ঠায় ০ → নম্বর দেখানো হয় না */
  var paraPage,paraCount;
  if(juz===1){
    /* ১ম পারায় ফাতিহার পৃষ্ঠা গণনায় নেই — পারার পৃষ্ঠা ১ = বাকারার প্রথম পৃষ্ঠা */
    paraPage=page-1;paraCount=hfJuzPageCount(1)-1;
  }else{
    paraPage=page-hfJuzStartPage(juz)+1;paraCount=hfJuzPageCount(juz);
  }
  return {disp:disp,paraPage:paraPage,paraCount:paraCount};
}
function buildMushafPageHtml(page){
  var total=window.HAFIZI_LINES.length;
  var lines=window.HAFIZI_LINES[page-1];
  var meta=window.HAFIZI_PAGE_META[page-1];
  var juz=meta[0],manzil=meta[1],firstSn=meta[2],lastSn=meta[3];
  var tgtLine=-1;
  if(mushaf.target&&window.HAFIZI_AYAH_LINE&&!mushaf.segMarks){
    var tl=window.HAFIZI_AYAH_LINE[mushaf.target];
    if(tl&&tl[0]===page)tgtLine=tl[1];
  }
  /* শুধু প্রথম দুই পৃষ্ঠা (সূরা ফাতিহা ও সূরা বাকারার প্রথম পৃষ্ঠা) ছাপা
     নমুনার হুবহু same-to-same: বসের দেওয়া ছাপা পৃষ্ঠার ছবিই পৃষ্ঠা হয়ে
     বসে — লেখা, ফন্টের ডিজাইন, নকশাদার ফ্রেম, ফ্রেমের ভিতরের প্রস্থ-
     উচ্চতার অনুপাত ও প্রতি লাইনের উচ্চতা নমুনার মাপেই থাকে, কোনো
     বদল হয় না। বাকি সব পৃষ্ঠা আগের মতোই লেখা দিয়ে সাজানো। খোঁজা
     আয়াত এই পৃষ্ঠায় থাকলে সবুজ ✓ টিক-মার্কটি সেই লাইনের ধারে বসে। */
  if(page===1||page===2){
    var pp=hfPageNumbers(page,juz);
    var tickLine=-1;
    if(mushaf.tick&&mushaf.tick===mushaf.target&&tgtLine>=0)tickLine=tgtLine;
    else if(mushaf.segTickKey){
      var sp=mushaf.segTickKey.split(":");
      if(+sp[0]===page)tickLine=+sp[1];
    }
    var tickTops=[30,42.9,50.3,58,65.7,73.3,81.2];
    var printTick=tickLine>=0
      ?'<span class="hf-print-tick" style="top:'+(tickTops[tickLine]||50)+'%" aria-label="আপনার খোঁজা আয়াতটি এই লাইনে আছে">✓</span>':"";
    var printHtml='<div class="hf-page hf-print"><img src="assets/'
      +(page===1?"hf-print-fatiha.jpg":"hf-print-baqara.jpg")
      +'" alt="'+(page===1?"সূরা আল-ফাতিহা — ছাপা হাফেজি মুসহাফের পৃষ্ঠা":"সূরা আল-বাকারার প্রথম পৃষ্ঠা — ছাপা হাফেজি মুসহাফের পৃষ্ঠা")
      +'" width="692" height="1400" draggable="false">'+printTick+'</div>';
    return {html:printHtml,firstSn:firstSn,juz:juz,paraNo:juz,paraPage:pp.paraPage,paraCount:pp.paraCount,dispPage:pp.disp};
  }
  var rowsHtml="";
  /* এই পৃষ্ঠা থেকে নতুন পারা (জুজ) শুরু হলে তার প্রথম আয়াত-লাইন বোল্ড হবে */
  var isJuzStart=page===1||!window.HAFIZI_PAGE_META[page-2]||window.HAFIZI_PAGE_META[page-2][0]!==juz;
  var juzBoldUsed=false;
  lines.forEach(function(line,li){
    var type=hfLineType(line);
    if(type==="header"){
      rowsHtml+='<div class="hf-banner arabic"><span class="arch"><span>'+esc(line)+'</span></span></div>';
    }else if(type==="bismillah"){
      rowsHtml+='<div class="hf-bismillah arabic"><span class="hf-line-in">'+hfLineHtml(line,page,li)+'</span></div>';
    }else{
      var nextType=li+1<lines.length?hfLineType(lines[li+1]):"";
      var centered=lines.length<15||nextType==="header"||page===total&&li===lines.length-1;
      var juzCls=(isJuzStart&&!juzBoldUsed)?" juz-start":"";
      if(juzCls)juzBoldUsed=true;
      var tickHtml=(li===tgtLine&&mushaf.tick&&mushaf.tick===mushaf.target)?'<span class="hf-tick" aria-label="আপনার খোঁজা আয়াতটি এই লাইনে আছে">✓</span>':"";
      /* শব্দগুলো ভিতরের একটা সারিতে একসাথে থাকে — fitMushafPage() সেই
         সারিটাকেই কাশিদার মতো আড়াআড়ি মাপে ধার থেকে ধারে মেলায়, লাইনের
         দাগ আর হাইলাইট পুরো চওড়া জুড়েই থাকে */
      rowsHtml+='<div class="hf-line arabic'+(centered?" ctr":"")+(li===tgtLine?" tgt-line":"")+juzCls+'"><span class="hf-line-in">'+hfLineHtml(line,page,li)+'</span>'+tickHtml+'</div>';
    }
  });
  var rukuHtml="";
  var rukus=(window.HAFIZI_RUKU&&window.HAFIZI_RUKU[page])||[];
  rukus.forEach(function(r){
    var top=((r[0]+0.5)/lines.length*100).toFixed(1);
    rukuHtml+='<div class="hf-ruku" style="top:'+top+'%" title="রুকু — সূরায় '+bn(r[1])+'তম, পারায় '+bn(r[2])+'তম, এই রুকুতে '+bn(r[3])+' আয়াত"><span class="rk-num">'+arNum(r[1])+'</span><span class="rk-sign">ع</span><span class="rk-num">'+arNum(r[2])+'</span><span class="rk-ayat">'+arNum(r[3])+'</span></div>';
  });
  var juzName=JUZ_NAMES[juz-1]||"";
  var headSurah="سُورَةُ "+SURAHS[firstSn-1][1]+" "+arNum(firstSn);
  /* পৃষ্ঠার উপরে দুটি সংখ্যা: (১) পুরো কুরআনের পৃষ্ঠা নম্বর — সূরা বাকারার প্রথম
     পৃষ্ঠা থেকে ১ ধরে শেষ পৃষ্ঠা (৬০৯) পর্যন্ত একটানা, ফাতিহার পৃষ্ঠায় নম্বর নেই;
     (২) পারার ভিতরের পৃষ্ঠা নম্বর — আসল পারা সীমানা অনুযায়ী পারার প্রথম পৃষ্ঠায়
     ১ থেকে শুরু করে পারার শেষ পৃষ্ঠা পর্যন্ত (বেশিরভাগ পারা ২০ পৃষ্ঠা, ২৯তম
     পারা ২৪ ও ৩০তম পারা ২৫ পৃষ্ঠা)। */
  var paraNo=juz;
  var pnums=hfPageNumbers(page,juz);
  var paraPage=pnums.paraPage,paraCount=pnums.paraCount,dispPage=pnums.disp;
  var numHtml=dispPage>0?arNum(dispPage):"";
  var paraHtml=paraPage>0
    ?'পারার পৃষ্ঠা <span class="arabic hf-pp-num">'+arNum(paraPage)+'</span> · পারা '+bn(paraNo)
    :'পারা '+bn(paraNo);
  var html='<div class="hf-page">'
    +'<div class="hf-head"><span class="hf-side arabic">'+esc(headSurah)+'</span><span class="hf-nums"><span class="hf-pagenum arabic">'+numHtml+'</span><span class="hf-parapage">'+paraHtml+'</span></span><span class="hf-side arabic">'+esc(juzName)+' '+arNum(juz)+'</span></div>'
    +'<div class="hf-body"><div class="hf-frame"><div class="hf-sheet"><div class="hf-lines'+(lines.length<15?" hf-short":"")+'" style="font-size:'+((state.reading.mushafSize||30)/2)+'px">'
    +rowsHtml
    +'</div></div></div>'
    +'<div class="hf-margin"><div class="hf-side-note arabic">الجزء '+arNum(juz)+' · '+esc(juzName)+'</div>'+rukuHtml+'</div></div>'
    +'<div class="hf-manzil arabic">منزل '+arNum(manzil)+'</div>'
    +'</div>';
  return {html:html,firstSn:firstSn,juz:juz,paraNo:paraNo,paraPage:paraPage,paraCount:paraCount,dispPage:dispPage};
}
function renderMushafPage(page,dir){
  var total=window.HAFIZI_LINES.length;
  page=Math.max(1,Math.min(total,page));
  mushaf.page=page;
  var built=buildMushafPageHtml(page);
  var firstSn=built.firstSn,juz=built.juz;
  /* স্লাইড পেজার — আরবি (ডান-থেকে-বাম) বিন্যাস: পরের · বর্তমান · আগের — পরের
     পৃষ্ঠা বাম দিকে বসে, আগের পৃষ্ঠা ডান দিকে, বর্তমানটি মাঝখানে। তিনটি
     পৃষ্ঠা একটা ৩০০%-চওড়া ট্র্যাকে বসে; ট্র্যাকের transform সরিয়ে বর্তমান
     পৃষ্ঠা দেখানো হয় (মাঝখানে বসাতে translateX(-১০০%) — ট্র্যাকের নিজের
     চওড়ার হিসাবে -৩৩.৩৩৩%)। কোনো স্ক্রল বা স্ন্যাপ নেই, তাই স্ন্যাপে আটকে
     পৃষ্ঠা না-বদলানোর সুযোগ নেই। */
  var pages=[];
  if(page<total)pages.push(page+1);
  pages.push(page);
  if(page>1)pages.push(page-1);
  mushaf.pagerPages=pages;
  mushaf.pagerIndex=pages.indexOf(page);
  var host=document.getElementById("mushafPageHost");
  host.innerHTML='<div class="hf-track" id="mushafTrack">'+pages.map(function(p){
    return '<div class="hf-slide">'+(p===page?built.html:buildMushafPageHtml(p).html)+'</div>';
  }).join("")+'</div>';
  mushafSetTrack(0,false);
  var mc=document.getElementById("mushafCounter");
  if(mc)mc.textContent=page>1
    ?"পৃষ্ঠা "+bn(built.dispPage)+" / "+bn(total-1)+" · পারা "+bn(built.paraNo)+" · পারার পৃষ্ঠা "+bn(built.paraPage)+" / "+bn(built.paraCount)
    :"সূরা আল-ফাতিহা · পারা "+bn(built.paraNo);
  state.currentSurah=firstSn;
  var startG=window.HAFIZI_PAGE_STARTS[page-1];
  state.lastRead={s:firstSn,a:startG-SURAH_FIRST_GLOBAL[firstSn-1]+1};
  document.getElementById("lastRead").textContent=page>1
    ?"শেষ পড়া: সূরা "+SURAHS[firstSn-1][2]+", হাফেজি মুসহাফ পৃষ্ঠা "+bn(built.dispPage)
    :"শেষ পড়া: সূরা "+SURAHS[firstSn-1][2];
  saveReadPos({mode:"only",page:page,s:firstSn,a:state.lastRead.a});
  document.getElementById("readerTitle").textContent="হাফেজি মুসহাফ · সূরা "+SURAHS[firstSn-1][2];
  document.getElementById("readerSub").textContent=page>1
    ?"হাফেজি কোরআন শরীফ · ইন্দো-পাক লিপি · প্রতি পৃষ্ঠায় ১৫ লাইন · পৃষ্ঠা "+bn(built.dispPage)+" / "+bn(total-1)+" · পারা "+bn(built.paraNo)+" · পারার পৃষ্ঠা "+bn(built.paraPage)+" / "+bn(built.paraCount)
    :"হাফেজি কোরআন শরীফ · ইন্দো-পাক লিপি · প্রতি পৃষ্ঠায় ১৫ লাইন · সূরা আল-ফাতিহা · পারা "+bn(built.paraNo);
  fitMushafPage();
  /* ইন্দো-পাক ফন্ট দেরিতে লোড হলে লাইনের চওড়া বদলে যায় — ফন্ট এসে
     গেলেই আবার ফিট করা হয়, নইলে লেখা পৃষ্ঠার ধার ছাড়িয়ে যেতে পারে */
  if(document.fonts&&document.fonts.load){
    document.fonts.load('30px "DKIndoPak"').then(function(){
      if(document.getElementById("mushafWrap").style.display!=="none")fitMushafPage();
    }).catch(function(){});
  }
  window.scrollTo({top:0});
}
function fitMushafPage(){
  /* ছাপা হাফিজি পৃষ্ঠার মতো মাপ — লেখা একসাথে, ফাঁক নেই, লাইন ধার থেকে
     ধারে ভরা। ছাপায় প্রতিটি লাইন কাশিদা টেনে দুই ধার মেলানো হয়; এখানে
     শব্দ স্বাভাবিক ছোট ফাঁকে একসাথে রেখে প্রতিটি লাইনের সারিকে আড়াআড়ি
     মাপে (scaleX) ধার থেকে ধারে মেলানো হয় — লম্বা লাইন সামান্য চেপে,
     ছোট লাইন সামান্য টেনে। তাই সবচেয়ে লম্বা লাইন আঁটাতে হরফ ছোট করতে
     হয় না: হরফ বড় থাকে, লাইনের উচ্চতা ভরে থাকে, শব্দের মাঝে বড় ফাঁক
     পড়ে না। হরফের মাপ লেখার চওড়া থেকে আসে (সেটিংসের সাইজ তার
     গুণক), পৃষ্ঠা লম্বা খাড়াই থাকে — ছোট হলে পার্শ্ব থেকে ছোট হয়।
     তিনটি স্লাইডের পৃষ্ঠাতেই একই হরফ-মাপ বসে, স্লাইডে লেখা লাফ দেয় না। */
  var pageEls=document.querySelectorAll("#mushafPageHost .hf-page");
  if(!pageEls.length)pageEls=document.querySelectorAll(".hf-page");
  if(!pageEls.length)return;
  var firstLines=pageEls[0].querySelector(".hf-lines");
  if(!firstLines)return;
  var lineW=firstLines.clientWidth||300;
  var userScale=(state.reading.mushafSize||30)/30;
  /* ছাপা নমুনার মাপা অনুপাতে হরফ: নমুনায় প্রতি লাইনের উচ্চতা ভিতরের
     প্রস্থের ১৩.৬% আর কালি সেই উচ্চতার প্রায় ৯১% ভরে থাকে। এই ফন্টে
     কালির উচ্চতা হরফ-মাপের প্রায় ১.১৮ গুণ, তাই হরফ ভিতরের প্রস্থের
     প্রায় ১০.২% হলেই কালি লাইনের উচ্চতা ভরে (আগে ছিল ৭.২%, কালি
     লাইনের মাত্র ~৬৬% ভরত — লেখা ছোট-পাতলা লাগত)। লাইন ধার থেকে
     ধারে মেলাতে আড়াআড়ি চাপ (scaleX) ছাপা ইন্দো-পাক লিপির মতোই
     বেশি পড়ে, তাতে হরফ লম্বা-ঘন দেখায়, লাইন ভরা থাকে। */
  var maxSize=Math.min(46,lineW*0.108*Math.max(1,userScale));
  var size=Math.max(12,Math.min(maxSize,lineW*0.102*userScale));
  function apply(){
    for(var k=0;k<pageEls.length;k++){
      var le=pageEls[k].querySelector(".hf-lines");if(le)le.style.fontSize=size+"px";
    }
  }
  /* সব পৃষ্ঠার ভরা লাইনগুলোর স্বাভাবিক চওড়া মাপা — কোন লাইন কতটা
     চাপতে/টানতে হবে (scale) তার হিসাব */
  function scales(){
    var out=[];
    for(var k=0;k<pageEls.length;k++){
      var rows=pageEls[k].querySelectorAll(".hf-line:not(.ctr) .hf-line-in");
      for(var i=0;i<rows.length;i++){
        var row=rows[i].parentNode;
        var natural=rows[i].offsetWidth;
        if(natural>0)out.push((row.clientWidth-8)/natural);
      }
    }
    return out;
  }
  /* লেখা ফ্রেমের ভিতরের উচ্চতা ছাড়িয়ে গেছে কি না — পৃষ্ঠার উচ্চতা এখন
     নমুনার অনুপাতে (প্রস্থের ২.০৪ গুণ) বাঁধা, হরফ ছোট করলে পৃষ্ঠা
     ছোট হয় না; তাই "পৃষ্ঠা স্ক্রিনের চেয়ে লম্বা" দেখে হরফ ছোট করা
     যাবে না (খোলসের ভিতরে সামান্য লম্বা হলেই লুপ থামত না, লেখা
     ছোট হয়ে যেত)। হরফ ছোট হয় শুধু লেখা নিজে ফ্রেম ছাড়ালে —
     কম লাইনের পৃষ্ঠায় (ফাতিহা/বাকারার শুরু) সেটা হতে পারে। */
  function contentOverflow(){
    for(var k=0;k<pageEls.length;k++){
      var le=pageEls[k].querySelector(".hf-lines");
      if(le&&le.classList.contains("hf-short")&&le.scrollHeight>le.clientHeight+2)return true;
    }
    return false;
  }
  apply();
  var guard=0;
  while(guard<40){
    var sc=scales();
    if(!sc.length){
      if(contentOverflow()&&size>9){size-=0.5;apply();guard++;continue}
      break;
    }
    var sorted=sc.slice().sort(function(a,b){return a-b});
    var minScale=sorted[0],medianScale=sorted[Math.floor(sorted.length/2)];
    /* কোনো লাইনকে অতিরিক্ত চাপতে হলে (হরফ বিকৃত হবে) বা লেখা ফ্রেম
       ছাড়ালে হরফ একটু ছোট হয়; লাইনগুলো ধার পর্যন্ত না পৌঁছালে
       (টানতে হচ্ছে) হরফ একটু বড় হয় — মাঝামাঝি মাপেই থামে */
    if((minScale<0.50||contentOverflow())&&size>9){size-=0.5;apply();guard++;continue}
    if(medianScale>0.74&&size<maxSize&&!contentOverflow()){size+=0.5;apply();guard++;continue}
    break;
  }
  /* প্রতিটি লাইন ধার থেকে ধারে মেলানো — মাঝখানে বসা ছোট লাইন (ফাতিহা,
     সূরার আগের শেষ লাইন) শুধু ধার ছাড়ালে চেপে আঁটে, টেনে ভরা হয় না */
  for(var k=0;k<pageEls.length;k++){
    var inners=pageEls[k].querySelectorAll(".hf-line-in");
    for(var i=0;i<inners.length;i++){
      var row=inners[i].parentNode;
      var natural=inners[i].offsetWidth;
      if(!natural){inners[i].style.transform="";continue}
      var target=row.clientWidth-8;
      var scale=target/natural;
      if(row.classList.contains("ctr")||row.classList.contains("hf-bismillah")){
        scale=Math.min(1,scale);
      }else{
        scale=Math.max(0.50,Math.min(1.05,scale));
      }
      inners[i].style.transform=scale===1?"":"scaleX("+scale.toFixed(4)+")";
    }
    /* সূরার হেডার ব্যানার ধার ছাড়ালে চেপে আঁটে */
    var archs=pageEls[k].querySelectorAll(".hf-banner .arch");
    for(var a=0;a<archs.length;a++){
      var brow=archs[a].parentNode;
      var bw=archs[a].offsetWidth;
      var bs=bw?Math.min(1,(brow.clientWidth-12)/bw):1;
      archs[a].style.transform=bs===1?"":"scaleX("+bs.toFixed(4)+")";
    }
  }
}
function mushafMove(dir){
  var total=window.HAFIZI_LINES?window.HAFIZI_LINES.length:610;
  var np=mushaf.page+dir;
  if(np<1||np>total)return;
  /* খোঁজা অংশটা পরের পৃষ্ঠাতেও চললে (লম্বা আয়াত পৃষ্ঠা পেরিয়ে গেলে) পৃষ্ঠা
     উল্টালেও সেই অংশের হাইলাইট থাকে; অংশের বাইরের পৃষ্ঠায় গেলে মার্ক মুছে যায় */
  if(!(mushaf.segPages&&mushaf.segPages[np])){mushaf.target=0;mushaf.tick=0;clearMushafSeg()}
  renderMushafPage(np,dir);
}
function mushafFont(d){
  var v=(state.reading.mushafSize||30)+d;
  v=Math.max(18,Math.min(40,v));
  state.reading.mushafSize=v;
  var snEl=document.getElementById("mushafSizeNow");if(snEl)snEl.textContent=bn(v);
  document.getElementById("mushafSizeLabel").textContent=bn(v);
  renderMushafPage(mushaf.page,0);
}
function setMushafSize(v){
  state.reading.mushafSize=+v;
  document.getElementById("mushafSizeLabel").textContent=bn(v);
  var now=document.getElementById("mushafSizeNow");if(now)now.textContent=bn(v);
  if(document.getElementById("mushafWrap").style.display!=="none"&&window.HAFIZI_LINES)renderMushafPage(mushaf.page,0);
}
/* ট্র্যাকটাকে বর্তমান পৃষ্ঠায় বসানো — dxPx হলো আঙুলের টানে অতিরিক্ত সরণ
   (পিক্সেলে)। animate=true হলে মসৃণভাবে সরে বসে। */
function mushafSetTrack(dxPx,animate){
  var track=document.getElementById("mushafTrack");if(!track)return;
  var host=document.getElementById("mushafPageHost");
  var w=host?host.clientWidth:0;
  var base=-w*(mushaf.pagerIndex||0);
  track.style.transition=animate?"transform .22s ease":"none";
  track.style.transform="translateX("+(base+(dxPx||0))+"px)";
}
function bindMushafSwipe(){
  if(mushaf.bound)return;mushaf.bound=true;
  /* পৃষ্ঠা বদলের পথ, সবই একই জায়গায় এসে মেশে (স্ক্রিনের ধারে কোনো
     তীর বোতাম নেই — সরাসরি স্ক্রিনেই টানা/ট্যাপ হয়):
     ১) টেনে স্লাইড — পয়েন্টার ইভেন্টে ট্র্যাক আঙুলের সঙ্গে সরে, ছাড়লেই
        পাশের পৃষ্ঠা এসে বসে (ট্রান্সফর্ম-ভিত্তিক, স্ক্রল/স্ন্যাপ নেই)।
     ২) ট্যাপ — পৃষ্ঠার বাম তৃতীয়াংশে ট্যাপ = পরের পৃষ্ঠা, ডান তৃতীয়াংশে
        ট্যাপ = আগের পৃষ্ঠা (পয়েন্টার না চললে টাচ/ক্লিক পথেও ধরা হয়)।
     ৩) টাচ-ব্যাকআপ — পয়েন্টার ইভেন্ট কোনো ওয়েবভিউতে না পৌঁছালে শুধু
        touchstart/touchend-এর দূরত্ব দেখে স্লাইড ধরা হয়।
     একই নড়াচড়া দুই পথে ধরা পড়লে যাতে পৃষ্ঠা দুবার না বদলায়, প্রতিটি
     সফল বদলের পর ৪০০ms লক থাকে। */
  var host=document.getElementById("mushafPageHost");
  function mushafVisible(){
    var w=document.getElementById("mushafWrap");
    return document.getElementById("view-reader").classList.contains("active")&&w&&w.style.display!=="none";
  }
  function navLocked(){return mushaf.navLockUntil&&Date.now()<mushaf.navLockUntil}
  function goPage(dir){
    if(navLocked())return;
    var total=window.HAFIZI_LINES?window.HAFIZI_LINES.length:610;
    var np=mushaf.page+dir;
    if(np<1||np>total)return;
    mushaf.navLockUntil=Date.now()+400;
    mushafMove(dir);
  }
  /* --- পথ ১+২: পয়েন্টার ড্র্যাগ ও ট্যাপ --- */
  var drag=null;
  host.addEventListener("pointerdown",function(e){
    if(!mushafVisible())return;
    drag={x:e.clientX,y:e.clientY,dx:0,dy:0,id:e.pointerId,t:Date.now(),active:true};
    try{host.setPointerCapture(e.pointerId)}catch(err){}
  });
  host.addEventListener("pointermove",function(e){
    if(!drag||!drag.active||e.pointerId!==drag.id)return;
    drag.dx=e.clientX-drag.x;drag.dy=e.clientY-drag.y;
    if(Math.abs(drag.dx)>Math.abs(drag.dy)*0.6)mushafSetTrack(drag.dx,false);
  });
  function dragEnd(e){
    if(!drag||!drag.active||(e.pointerId!==undefined&&e.pointerId!==drag.id))return;
    drag.active=false;
    var dx=drag.dx,dy=drag.dy,x=drag.x,w=host.clientWidth;
    /* সোয়াইপের শর্ত (১.৩.২৫-এ শিথিল করা): আগে কমপক্ষে ৪৮px ও প্রায় সোজা
       আড়াআড়ি টান লাগত — ফোনে স্বাভাবিক ছোট ঝাঁকুনি বা কোণাকুণি (থাম্বের
       ধনুকের মতো) টানে পৃষ্ঠা বদলাত না, ট্র্যাক ফিরে যেত। এখন ৩০px হলেই
       চলে এবং আড়াআড়ি নড়াচড়া খাড়া নড়াচড়ার ০.৬ গুণ হলেই পৃষ্ঠা বদলায়;
       মূলত খাড়া টান (০.৬ গুণের কম) আগের মতোই বাদ থাকে। */
    if(Math.abs(dx)>=30&&Math.abs(dx)>Math.abs(dy)*0.6){
      /* আরবি নিয়ম: আঙুল ডানে টানলে (dx>0) বাম দিক থেকে পরের পৃষ্ঠা আসে */
      var dir=dx>0?1:-1;
      var total=window.HAFIZI_LINES?window.HAFIZI_LINES.length:610;
      var np=mushaf.page+dir;
      if(np>=1&&np<=total&&!navLocked()){
        mushaf.navLockUntil=Date.now()+450;
        mushafSetTrack(dir>0?w:-w,true);
        setTimeout(function(){mushafMove(dir)},235);
      }else mushafSetTrack(0,true);
    }else if(Math.abs(dx)<=10&&Math.abs(dy)<=10&&Date.now()-drag.t<500){
      /* ট্যাপ: বাম তৃতীয়াংশ = পরের পৃষ্ঠা, ডান তৃতীয়াংশ = আগের পৃষ্ঠা */
      var r=host.getBoundingClientRect();
      var fx=(x-r.left)/Math.max(1,r.width);
      mushafSetTrack(0,false);
      if(fx<0.3)goPage(1);else if(fx>0.7)goPage(-1);
    }else mushafSetTrack(0,true);
    drag=null;
  }
  host.addEventListener("pointerup",dragEnd);
  host.addEventListener("pointercancel",function(){drag=null;mushafSetTrack(0,true)});
  /* --- পথ ৩: টাচ-ব্যাকআপ (পয়েন্টার না চললে) --- */
  var touch=null,lastTouchEnd=0;
  host.addEventListener("touchstart",function(e){
    var t=e.changedTouches[0];touch={x:t.clientX,y:t.clientY};
  },{passive:true});
  host.addEventListener("touchend",function(e){
    lastTouchEnd=Date.now();
    if(!touch||!mushafVisible()){touch=null;return}
    var t=e.changedTouches[0];
    var dx=t.clientX-touch.x,dy=t.clientY-touch.y;touch=null;
    /* পয়েন্টার পথে ইতিমধ্যে বদলে গেলে লক এটাকে আটকে দেবে */
    if(Math.abs(dx)>=32&&Math.abs(dx)>Math.abs(dy)*0.6)goPage(dx>0?1:-1);
  },{passive:true});
  host.addEventListener("touchcancel",function(){touch=null},{passive:true});
  /* মাউস-ক্লিক ব্যাকআপ — ট্যাপের বদলে শুধু click পৌঁছালে (ডেস্কটপ/কিছু
     ওয়েবভিউ) ধারের ক্লিকে পৃষ্ঠা বদলায়; টাচের পরের সিন্থেটিক click বাদ। */
  host.addEventListener("click",function(e){
    if(Date.now()-lastTouchEnd<700||!mushafVisible())return;
    if(drag)return;
    var r=host.getBoundingClientRect();
    var fx=(e.clientX-r.left)/Math.max(1,r.width);
    if(fx<0.22)goPage(1);else if(fx>0.78)goPage(-1);
  });
  /* আরবি ফন্ট দেরিতে লোড হলে লাইনের উচ্চতা বদলায় — তখন পৃষ্ঠা আবার স্ক্রিনে ফিট করো */
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(mushafVisible())fitMushafPage()});
  document.addEventListener("keydown",function(e){
    if(e.altKey||e.metaKey||e.ctrlKey)return; /* Alt+← ব্রাউজারের ব্যাক — পৃষ্ঠা উল্টানো নয় */
    if(!document.getElementById("view-reader").classList.contains("active"))return;
    if(document.getElementById("mushafWrap").style.display==="none")return;
    if(e.key==="ArrowLeft")mushafMove(1);else if(e.key==="ArrowRight")mushafMove(-1);
  });
  window.addEventListener("resize",function(){
    if(document.getElementById("mushafWrap").style.display!=="none"){
      fitMushafPage();
      mushafSetTrack(0,false);
    }
  });
}

function openSurah(num,startAyah){
  var s=SURAHS[num-1];state.currentSurah=num;state.lastRead={s:num,a:startAyah||1};
  document.getElementById("lastRead").textContent="শেষ পড়া: সূরা "+s[2]+", আয়াত "+bn(startAyah||1);
  if(state.mode==="meaning")saveReadPos({mode:"meaning",s:num,a:startAyah||1});
  document.getElementById("readerTitle").textContent=bn(num)+". "+s[2];
  document.getElementById("readerSub").textContent=s[5]+" · "+bn(s[4])+" আয়াত"+(state.mode==="meaning"?" · অর্থসহ":" · শুধু আরবি");
  go("reader");
  if(state.mode!=="meaning"){openMushaf(SURAH_FIRST_GLOBAL[num-1]+(startAyah||1)-1);return}
  openSurahList(num,startAyah);
}
function openSurahList(num,startAyah){
  showReaderUI(false);
  bindReaderSwipe();
  var body=document.getElementById("readerBody");
  body.innerHTML='<div class="loading">আয়াত লোড হচ্ছে…</div>';
  var showTr=state.mode==="meaning"&&state.reading.showTrans;
  function fromLocal(){
    if(!window.QURAN_AR||!window.QURAN_AR[num])return false;
    if(showTr&&(!window.QURAN_BN||!window.QURAN_BN[num]))return false;
    var ar=window.QURAN_AR[num].map(function(x,i){return{number:x[0],numberInSurah:i+1,text:x[1]}});
    var tr=showTr?window.QURAN_BN[num].map(function(x,i){return{number:x[0],numberInSurah:i+1,text:x[1]}}):null;
    renderAyahs(num,ar,tr,startAyah);
    return true;
  }
  function fromApi(){
    var url="https://api.alquran.cloud/v1/surah/"+num+"/editions/quran-uthmani"+(showTr?",bn.bengali":"");
    fetch(url).then(function(r){return r.json()}).then(function(j){
      renderAyahs(num,j.data[0].ayahs,showTr?j.data[1].ayahs:null,startAyah);
    }).catch(function(){
      body.innerHTML='<div class="card"><p>⚠️ আয়াত লোড করা যায়নি। আবার চেষ্টা করুন।</p><button class="btn" onclick="openSurah('+num+')">আবার চেষ্টা করুন</button></div>';
    });
  }
  if(fromLocal())return;
  loadQuranFile("ar",function(okAr){
    if(!okAr){fromApi();return}
    if(!showTr){if(!fromLocal())fromApi();return}
    loadQuranFile("bn",function(){if(!fromLocal())fromApi()});
  });
}
function playSurahFromReader(){if(state.currentSurah){document.getElementById("audioSurahSel").value=state.currentSurah;go("audio");playAudioSurah()}}
function renderBookmarks(){
  var el=document.getElementById("bookmarkList");
  if(!state.bookmarks.length){el.innerHTML='<div class="empty">📖 এখনো কোনো বুকমার্ক নেই।<br>সূরা পড়ার সময় যেকোনো আয়াতে “বুকমার্ক” চাপ দিন।</div>';return}
  el.innerHTML=state.bookmarks.map(function(b){var s=SURAHS[b.s-1];return '<button class="surah-row" onclick="openSurah('+b.s+','+b.a+')"><span class="num-badge"><span>🔖</span></span><span class="nm"><b>সূরা '+s[2]+'</b><small>আয়াত '+bn(b.a)+'</small></span><span class="ar arabic">'+s[1]+'</span></button>'}).join("");
}
function clearBookmarks(){state.bookmarks=[];toast("সব বুকমার্ক মোছা হয়েছে")}

/* =============== MUSHABBAH SEARCH — মুশাব্বাহ আয়াত (একই শব্দের সব আয়াত) ===============
   পুরো কুরআনের ৬,২৩৬ আয়াত অ্যাপের ভেতরের ফাইলেই আছে (assets/quran-ar.js / quran-bn.js),
   তাই সার্চ সম্পূর্ণ অফলাইনে চলে। হরকত/তাশকিল ছাড়াও মিল পাওয়ার জন্য খোঁজার শব্দ আর
   প্রতিটি আয়াত — দুটোই একই নিয়মে হরকত-মুক্ত করে মেলানো হয়: হরকত, তানউইন, শাদ্দা,
   দাগার আলিফ (ٰ) ও ওয়াকফের চিহ্ন বাদ যায়; ٱ/آ/أ/إ → ا, ى → ي, ة → ه, ؤ → و, ئ → ي। */
function normalizeArabic(s){
  if(!s)return "";
  return s
    .replace(/[ً-ٰٟۖ-ۭـٴ-ٷ،؛؟]/g,"")
    .replace(/[ٱآأإ]/g,"ا")
    .replace(/ى/g,"ي")
    .replace(/ة/g,"ه")
    .replace(/ؤ/g,"و")
    .replace(/ئ/g,"ي")
    .replace(/\s+/g," ")
    .trim();
}
/* হাইলাইটের জন্য: হরকত-মুক্ত লেখার প্রতিটি অক্ষর মূল লেখার কোন অবস্থানে আছে তার মানচিত্র */
function normalizeWithMap(s){
  var norm="",map=[];
  for(var i=0;i<s.length;i++){
    var code=s.charCodeAt(i),ch=s[i];
    if((code>=0x064B&&code<=0x065F)||code===0x0670||(code>=0x06D6&&code<=0x06ED)||code===0x0640||(code>=0x0674&&code<=0x0677)||code===0x060C||code===0x061B||code===0x061F)continue;
    if(code===0x0671||code===0x0622||code===0x0623||code===0x0625)ch="ا";
    else if(code===0x0649||code===0x0626)ch="ي";
    else if(code===0x0629)ch="ه";
    else if(code===0x0624)ch="و";
    else if(/\s/.test(ch)){if(norm.length&&norm[norm.length-1]!==" "){norm+=" ";map.push(i)}continue}
    norm+=ch;map.push(i);
  }
  if(norm.length&&norm[norm.length-1]===" "){norm=norm.slice(0,-1);map.pop()}
  return{norm:norm,map:map};
}
var MUSH_POPULAR=["الحمد لله","الحمد","الرحمن","الرحيم","الله","الجنة","النار"];
var MUSH_BATCH=100;
var mushIndex=null,mushResults=[],mushShown=0,mushQueryNorm="",mushTimer=null,mushLoading=false;
function initMushabbah(){
  /* ভয়েসে সার্চ করে পৃষ্ঠা/ফলাফল চেক করে ফিরে এলে আগের ভয়েসের লেখা
     নিজে নিজেই মুছে যায় — নতুন করে ভয়েস দিতে হাতে কাটতে হয় না */
  clearVoiceSearchIfPending("mush");
  clearVoiceSearchIfPending("direct");
  var chips=document.getElementById("mushChips");
  if(chips&&!chips.children.length){
    chips.innerHTML=MUSH_POPULAR.map(function(w){return '<button class="chip arabic" onclick="mushChip(this)">'+esc(w)+"</button>"}).join("");
  }
  /* পারা+পৃষ্ঠা অপশনের পারা/পৃষ্ঠার তালিকা আগেভাগে তৈরি করে রাখা */
  fillMushParaSelects();
  /* কুরআনের লেখা আগেভাগে তৈরি করে রাখা — প্রথম সার্চেই যেন দেরি না হয় */
  ensureMushIndex(function(){});
}
function buildMushIndex(){
  mushIndex=[];
  for(var s=1;s<=114;s++){
    var arArr=window.QURAN_AR[s]||[];
    var bnArr=(window.QURAN_BN&&window.QURAN_BN[s])||[];
    for(var i=0;i<arArr.length;i++){
      mushIndex.push({s:s,a:i+1,g:arArr[i][0],ar:arArr[i][1],bn:bnArr[i]?bnArr[i][1]:"",norm:normalizeArabic(arArr[i][1])});
    }
  }
}
function ensureMushIndex(cb){
  if(mushIndex){cb(true);return}
  if(mushLoading){var iv=setInterval(function(){if(!mushLoading){clearInterval(iv);cb(!!mushIndex)}},120);return}
  mushLoading=true;
  loadQuranFile("ar",function(){
    if(!window.QURAN_AR){mushLoading=false;cb(false);return}
    loadQuranFile("bn",function(){
      buildMushIndex();mushLoading=false;cb(true);
    });
  });
}
function mushInput(){clearTimeout(mushTimer);mushTimer=setTimeout(runMushSearch,300)}
function mushChip(btn){
  var inp=document.getElementById("mushQuery");
  inp.value=btn.textContent;
  runMushSearch();
}
/* =============== মুশাব্বাহ সার্চ বক্সে মাইক্রোফোন — ভয়েসে আয়াত বলা ===============
   টাইপিং আগের মতোই থাকে; বক্সের ভিতরের মাইক্রোফোনে চাপ দিলে ভয়েস শোনা শুরু হয়।
   শোনা হয় আরবি ভাষায় (ar-SA) — উর্দুতে নয়, তাই লেখা আসে আরবি হরফেই। তারপর
   শোনা কথাটা পুরো কুরআনের ৬,২৩৬ আয়াতের সাথে মিলিয়ে দেখা হয়: যেভাবেই বলা
   হোক, বক্সে বসে কুরআনের হুবহু লেখা — জের-জবর-নুক্তা (হরকত) সবসহ, অস্পষ্ট
   কিছু নয়। পুরো আয়াত বললে পুরো আয়াতটাই বসে; শব্দ/বাক্যাংশ বললে সেই অংশটুকু
   কুরআনের মূল লেখা থেকে হরকতসহ কেটে বসানো হয়। মিল একদম না পেলে বক্সে অস্পষ্ট লেখা বসানো হয় না,
   শুধু আবার স্পষ্ট করে বলতে বলা হয়। */
var mushRec=null,mushListening=false,mushVoiceDone=false,mushVoiceErrored=false;
/* একবার চাপেই চালু — চেপে ধরে রাখতে হয় না। বলা থামলে নিজে নিজেই শেষ হয়ে
   সার্চ হবে; চাইলে আবার মাইক্রোফোনে চাপ দিলে বা “খুঁজুন” চাপলেও তখনই শেষ হয়ে সার্চ হবে। */
var mushHeardParts=[],mushHeardInterim="",mushLastAlts=[],mushSilenceTimer=null,mushVoiceApplied=false;
/* কোন বক্সের মাইক্রোফোন চলছে — "mush" = মুশাব্বাহ সার্চ বক্স, "direct" = ডিরেক্ট
   আয়াতের বক্স। দুই জায়গাতেই একইভাবে কাজ করে: একবার চাপেই চালু, চেপে ধরে
   রাখতে হয় না; বলা থামলে নিজে নিজে শেষ হয়, আবার মাইকে বা খোঁজার/পৃষ্ঠা
   খোলার বাটনে চাপ দিলেও তখনই শেষ হয়ে কাজ হয়। */
var mushVoiceTarget="mush";
/* ডিরেক্ট আয়াতে ভয়েসে বলা অংশটা মনে রাখা — বক্সে পুরো আয়াত বসলেও টিক-মার্ক
   বসবে ঠিক যেই অংশটা তেলাওয়াত করা হয়েছে সেখানেই, আয়াতের শুরুতে নয় */
var directVoiceSeg=null,directLastQuery="",directLastVoiceSeg=null,directSegCache={};
/* ভয়েসে দেওয়া সার্চ চেক করে ফিরলে নিজে নিজে মুছে যাবে — কোন বক্সে ভয়েসের
   লেখা আছে তা এখানে মনে রাখা হয়। ভয়েস সফল হলেই true হয়; মুশাব্বাহ পেজে
   ফিরে এলেই (initMushabbah) বা অন্য অপশনে গেলেই সেই বক্স ফাঁকা হয়ে যায়,
   যাতে পুরানো/ভুল ভয়েসের লেখা রয়ে না যায় আর হাতে কেটে নতুন ভয়েস দিতে
   না হয়। লিখে করা সার্চে এটি বসে না — লেখা সার্চ আগের মতোই থাকে। */
var voicePendingClear={mush:false,direct:false};
var MUSH_MIC_HINT="🎙️ লিখেও খুঁজতে পারবেন, আবার মাইক্রোফোন বাটনে একবার চাপ দিয়ে আয়াত বললেও হবে — চেপে ধরে রাখতে হবে না। বলা শেষ হলে নিজে নিজেই হয়ে যাবে; চাইলে আবার মাইক্রোফোনে বা “খুঁজুন”-এ চাপ দিলেও হবে। বলা আয়াত কুরআনের হুবহু লেখায় জের-জবর-নুক্তাসহ বসবে। পৃষ্ঠা/ফলাফল দেখে ফিরলে পুরানো ভয়েসের লেখা নিজে নিজে মুছে যাবে — নতুন ভয়েসের আগে কাটতে হবে না। (ভয়েসে আয়াত বলতে ইন্টারনেট লাগবে)";
var DIRECT_MIC_HINT="🎙️ লিখেও খুঁজতে পারবেন, আবার মাইক্রোফোন বাটনে একবার চাপ দিয়ে আয়াত বললেও হবে — চেপে ধরে রাখতে হবে না। বলা শেষ হলে নিজে নিজেই আয়াতের পৃষ্ঠা খুলে যাবে; চাইলে আবার মাইক্রোফোনে বা “আয়াতের পৃষ্ঠাটি খুলুন”-এ চাপ দিলেও হবে। বলা আয়াত কুরআনের হুবহু লেখায় জের-জবর-নুক্তাসহ বসবে। পৃষ্ঠা/ফলাফল দেখে ফিরলে পুরানো ভয়েসের লেখা নিজে নিজে মুছে যাবে — নতুন ভয়েসের আগে কাটতে হবে না। (ভয়েসে আয়াত বলতে ইন্টারনেট লাগবে)";
function mushVoiceStatus(msg){
  var el=document.getElementById(mushVoiceTarget==="direct"?"mushDirectVoiceStatus":"mushVoiceStatus");
  if(el)el.textContent=msg;
}
/* একটি বক্সের পুরানো সার্চ পুরোপুরি মুছে ফাঁকা করা — লেখা, ফলাফল/তালিকা ও
   অবস্থা-লাইন সবই, যাতে নতুন ভয়েস একদম পরিষ্কার বক্সে শুরু হয় */
function clearVoiceSearch(target){
  if(typeof voicePendingClear!=="undefined"&&voicePendingClear)voicePendingClear[target]=false;
  if(target==="direct"){
    var dinp=document.getElementById("mushDirectQuery");if(dinp)dinp.value="";
    directVoiceSeg=null;directLastQuery="";directLastVoiceSeg=null;directSegCache={};
    var info=document.getElementById("mushDirectInfo");if(info)info.textContent="";
    var dbox=document.getElementById("mushDirectResults");if(dbox)dbox.innerHTML="";
    var dst=document.getElementById("mushDirectVoiceStatus");if(dst)dst.textContent=DIRECT_MIC_HINT;
  }else{
    clearTimeout(mushTimer);
    var inp=document.getElementById("mushQuery");if(inp)inp.value="";
    mushResults=[];mushShown=0;mushQueryNorm="";
    var cnt=document.getElementById("mushCount");if(cnt)cnt.textContent="";
    var box=document.getElementById("mushResults");
    if(box)box.innerHTML='<div class="surah-list-empty">উপরে আরবি শব্দ বা বাক্যাংশ লিখুন — যেমন <span class="arabic" style="font-size:19px">الحمد لله</span><br><span style="font-size:14px">পুরো কুরআনের ৬,২৩৬ আয়াতের ভেতর থেকে সেই শব্দ আছে এমন সব আয়াত এখানে এক লিস্টে আসবে। যেকোনো ফলাফলে চাপ দিলে সেই সূরার সেই আয়াতে নিয়ে যাওয়া হবে।</span></div>';
    var more=document.getElementById("mushMore");if(more)more.style.display="none";
    var st=document.getElementById("mushVoiceStatus");if(st)st.textContent=MUSH_MIC_HINT;
  }
}
/* ভয়েসের লেখা থাকলেই কেবল মোছা হয় — লিখে করা সার্চ ছোঁয়া হয় না */
function clearVoiceSearchIfPending(target){
  if(typeof voicePendingClear!=="undefined"&&voicePendingClear&&voicePendingClear[target])clearVoiceSearch(target);
}
function setMushMicUI(on){
  /* শুধু যে বক্সের মাইক্রোফোন চলছে সেটির বাটনই লাল/শুনছি হবে, অন্যটি আগের মতো */
  var sets=[
    {target:"mush",btn:"mushMicBtn",big:"mushMicBigBtn",lbl:"mushMicBigLabel",finish:"খুঁজুন"},
    {target:"direct",btn:"mushDirectMicBtn",big:"mushDirectMicBigBtn",lbl:"mushDirectMicBigLabel",finish:"আয়াতের পৃষ্ঠাটি খুলুন"}
  ];
  sets.forEach(function(s){
    var active=on&&mushVoiceTarget===s.target;
    var btn=document.getElementById(s.btn);
    if(btn){
      btn.classList.toggle("listening",active);
      btn.setAttribute("aria-pressed",active?"true":"false");
      btn.setAttribute("aria-label",active?("শোনা শেষ করে "+s.finish):"মাইক্রোফোনে আয়াত বলুন — একবার চাপ দিলেই চালু হবে");
      btn.title=active?("শোনা শেষ করে "+s.finish):"মাইক্রোফোনে আয়াত বলুন";
    }
    var big=document.getElementById(s.big),lbl=document.getElementById(s.lbl);
    if(big){
      big.classList.toggle("listening",active);
      big.setAttribute("aria-pressed",active?"true":"false");
      big.setAttribute("aria-label",active?"শুনছি — বলা শেষ হলে আবার চাপ দিন":"মাইক্রোফোনে আয়াত বলুন — একবার চাপ দিলেই চালু হবে");
    }
    if(lbl)lbl.textContent=active
      ?("🔴 শুনছি… আয়াতটি বলুন — বলা শেষ হলে আবার এই বাটনে বা “"+s.finish+"”-এ চাপ দিন (থামলেই নিজে নিজেও হয়ে যাবে)")
      :"🎙️ মাইক্রোফোনে আয়াত বলুন — একবার চাপ দিলেই চালু হবে, চেপে ধরে রাখতে হবে না";
  });
}
/* শোনা লেখা পরিষ্কার করা: উর্দু হরফ থাকলে আরবি হরফে বদলে দেওয়া, বাকি সব বাদ */
function cleanVoiceArabic(s){
  if(!s)return "";
  return s
    .replace(/ھ/g,"ه").replace(/ی/g,"ي").replace(/ے/g,"ي")
    .replace(/ک/g,"ك").replace(/ۃ/g,"ة").replace(/ؤ/g,"ؤ")
    .replace(/[گچپژڑٹڈڧڨ]/g,"")
    .replace(/[^ء-يً-ٰٟٱ-ۓ\s]/g," ")
    .replace(/\s+/g," ")
    .trim();
}
/* ভয়েসে শোনা বানান সাধারণ আরবি বানানে আসে (العالمين، الصابرين، الرحمان),
   কিন্তু কুরআনের উসমানি বানানে সেখানে দাগার আলিফ থাকে (العلمين، الصبرين، الرحمن)।
   তাই মেলানোর সময় দুই পক্ষ থেকেই আলিফ বাদ দিয়ে মেলানো হয় — তখন যেভাবেই
   বলা হোক, হুবহু আয়াতটাই পাওয়া যায়। الصلاة/الصلوة-এর মতো ওয়াও-আলিফ
   ভিন্নতার জন্য শেষ ধাপে ওয়াওও বাদ দিয়ে মেলানো হয় (শুধু একাধিক শব্দে)। */
function voiceNormStr(q,removeWaw){
  var v=q.replace(/[اء]/g,"");
  if(removeWaw)v=v.replace(/و/g,"");
  return v.replace(/\s+/g," ").trim();
}
function ayahVoiceNorm(e,removeWaw,removeSpaces){
  var key=removeSpaces?"_vs":(removeWaw?"_vw":"_v");
  if(e[key])return e[key];
  var nm=normalizeWithMap(e.ar),v="",map=[];
  for(var i=0;i<nm.norm.length;i++){
    var ch=nm.norm[i];
    if(ch==="ا"||ch==="ء")continue;
    if(removeWaw&&ch==="و")continue;
    if(removeSpaces&&ch===" ")continue;
    if(ch===" "&&(v.length===0||v[v.length-1]===" "))continue;
    v+=ch;map.push(nm.map[i]);
  }
  if(v.length&&v[v.length-1]===" "){v=v.slice(0,-1);map.pop()}
  e[key]={norm:v,map:map};
  return e[key];
}
function voiceSlice(e,map,idx,len){
  var start=map[idx],end=map[idx+len-1]+1;
  /* প্রথম ও শেষ শব্দ পুরোটা নেওয়া — যেন আধা-শব্দ না আসে (যেমন إِنَّ-এর إ বাদ না পড়ে) */
  while(start>0){
    var pc=e.ar.charCodeAt(start-1);
    if((pc>=0x0621&&pc<=0x065F)||pc===0x0670||(pc>=0x0671&&pc<=0x06D3))start--;else break;
  }
  while(end<e.ar.length){
    var c=e.ar.charCodeAt(end);
    if((c>=0x0621&&c<=0x065F)||c===0x0670||(c>=0x0671&&c<=0x06D3))end++;else break;
  }
  return e.ar.slice(start,end);
}
function voiceWordMatch(a,b){
  if(a===b)return true;
  if(Math.min(a.length,b.length)>=3&&Math.abs(a.length-b.length)<=1&&(a.indexOf(b)>-1||b.indexOf(a)>-1))return true;
  if(Math.abs(a.length-b.length)>2||a[0]!==b[0])return false;
  /* ছোট সম্পাদনা-দূরত্ব — শোনায় এক-দুই হরফের ভুল হলেও শব্দ মিলবে */
  var prev=[],cur=[],i,j;
  for(j=0;j<=b.length;j++)prev[j]=j;
  for(i=1;i<=a.length;i++){
    cur[0]=i;
    for(j=1;j<=b.length;j++){
      cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    }
    var tmp=prev;prev=cur;cur=tmp;
  }
  return prev[b.length]<=Math.max(1,Math.floor(Math.max(a.length,b.length)/4));
}
/* শোনা কথার সাথে মিলিয়ে কুরআনের হুবহু লেখা (হরকতসহ) বের করা।
   ফেরত: {text, exact} অথবা মিল না পেলে null */
function mushVoiceExactText(transcripts){
  var best=null;
  for(var t=0;t<transcripts.length;t++){
    var q=normalizeArabic(cleanVoiceArabic(transcripts[t]));
    /* তিলাওয়াতের শুরুতে বিসমিল্লাহ/আউযুবিল্লাহ বললে সেটা বাদ দিয়ে মূল আয়াত খোঁজা */
    var prefixes=["بسم الله الرحمن الرحيم","اعوذ بالله من الشيطان الرجيم"];
    for(var p=0;p<prefixes.length;p++){
      if(q.indexOf(prefixes[p]+" ")===0)q=q.slice(prefixes[p].length+1);
    }
    if(q.length>20&&q.slice(-15)===" صدق الله العظيم")q=q.slice(0,-15);
    if(q.length<2)continue;
    var words=q.split(" ");
    var i,e;
    /* ১) হুবহু মিল, ধাপে ধাপে: যেমন আছে তেমন → আলিফ বাদ দিয়ে → আলিফ+ওয়াও বাদ
       দিয়ে → ফাঁক (স্পেস) বাদ দিয়েও (يَٰٓأَيُّهَا বনাম يا ايها-এর মতো জোড়া লেখা) */
    var spaceless=words.length>=2?voiceNormStr(q,true).replace(/\s/g,""):"";
    var tiers=[
      {qv:q,mode:0,base:300},
      {qv:voiceNormStr(q,false),mode:1,base:200},
      {qv:words.length>=2?voiceNormStr(q,true):"",mode:2,base:150},
      {qv:spaceless.length>=8?spaceless:"",mode:3,base:120}
    ];
    var exactBest=null;
    for(var ti=0;ti<tiers.length&&!exactBest;ti++){
      var tier=tiers[ti];
      if(tier.qv.length<2)continue;
      for(i=0;i<mushIndex.length;i++){
        e=mushIndex[i];
        var vn=tier.mode===0?{norm:e.norm,map:null}:ayahVoiceNorm(e,tier.mode>=2,tier.mode===3);
        var idx=vn.norm.indexOf(tier.qv);
        if(idx>-1){
          var coverage=tier.qv.length/vn.norm.length;
          var score=tier.base+coverage*10;
          if(!exactBest||score>exactBest.score){
            var map=vn.map||normalizeWithMap(e.ar).map;
            var sliceText=voiceSlice(e,map,idx,tier.qv.length);
            var text;
            if(coverage>=0.7){
              text=e.ar; /* প্রায় পুরো আয়াত বলা হয়েছে — বক্সে পুরো আয়াতটাই হরকতসহ */
            }else{
              /* শব্দ/বাক্যাংশ — মূল আয়াত থেকে সেই অংশটুকু হরকতসহ কেটে নেওয়া */
              text=sliceText;
            }
            /* বক্সে পুরো আয়াত বসলেও মনে রাখা হয় ঠিক কোন অংশটা বলা হয়েছে —
               ডিরেক্ট আয়াতে টিক-মার্ক বসবে সেই বলা অংশের উপরেই */
            exactBest={text:text,exact:true,score:score,segG:e.g,segPhrase:sliceText};
          }
        }else if(vn.norm.length>=8&&tier.qv.indexOf(vn.norm)>-1){
          /* পুরো আয়াতটাই বলা কথার ভিতরে আছে (আগে-পরে বাড়তি কথা থাকলেও) */
          var score2=tier.base+Math.min(vn.norm.length,80)/8;
          if(!exactBest||score2>exactBest.score)exactBest={text:e.ar,exact:true,score:score2,segG:e.g,segPhrase:e.ar};
        }
      }
    }
    if(exactBest){
      if(!best||exactBest.score>best.score)best=exactBest;
      continue;
    }
    /* ২) কাছাকাছি মিল — শোনায় সামান্য ভুল হলেও পরপর বেশিরভাগ শব্দ মিললে সেই আয়াতটাই */
    if(words.length<2)continue;
    var qw=voiceNormStr(q,false).split(" ");
    var fuzzyBest=null;
    for(i=0;i<mushIndex.length;i++){
      e=mushIndex[i];
      var ew=ayahVoiceNorm(e,false).norm.split(" ");
      var matched=0,run=0,bestRun=0,used={},loW=-1,hiW=-1;
      for(var w=0;w<qw.length;w++){
        var hit=-1;
        for(var k=0;k<ew.length;k++){
          if(used[k])continue;
          if(voiceWordMatch(qw[w],ew[k])){hit=k;break}
        }
        if(hit>-1){matched++;used[hit]=1;run++;if(run>bestRun)bestRun=run;if(loW<0||hit<loW)loW=hit;if(hit>hiW)hiW=hit}
        else run=0;
      }
      var ratio=matched/qw.length;
      if(!((matched>=3&&(ratio>=0.6||bestRun>=3))||(matched===qw.length&&bestRun===qw.length)))continue;
      var lenRatio=Math.min(q.length,e.norm.length)/Math.max(q.length,e.norm.length);
      var fscore=ratio*70+(bestRun/qw.length)*30+lenRatio*5;
      if(!fuzzyBest||fscore>fuzzyBest.score){
        var arWords=e.ar.split(" ").filter(function(wd){return normalizeArabic(wd)});
        var segPhrase=(loW>-1&&hiW<arWords.length)?arWords.slice(loW,hiW+1).join(" "):e.ar;
        fuzzyBest={text:e.ar,exact:false,score:fscore,segG:e.g,segPhrase:segPhrase};
      }
    }
    if(fuzzyBest&&(!best||fuzzyBest.score>best.score))best=fuzzyBest;
  }
  return best;
}
function applyMushVoice(transcripts){
  var cleaned=[];
  for(var i=0;i<transcripts.length;i++){
    var c=cleanVoiceArabic(transcripts[i]);
    if(c)cleaned.push(c);
  }
  if(!cleaned.length){
    mushVoiceStatus("🎙️ কথাটা বোঝা যায়নি — মাইক্রোফোনে আবার চাপ দিয়ে ধীরে-স্পষ্ট করে আয়াতটি বলুন।");
    return;
  }
  var target=mushVoiceTarget;
  ensureMushIndex(function(ok){
    var inp=document.getElementById(target==="direct"?"mushDirectQuery":"mushQuery");
    if(ok&&mushIndex){
      var best=mushVoiceExactText(cleaned);
      if(best){
        inp.value=best.text;
        /* এই লেখাটা ভয়েসের — পৃষ্ঠা/ফলাফল চেক করে ফিরলেই নিজে নিজে মুছে যাবে */
        voicePendingClear[target]=true;
        if(target==="direct")directVoiceSeg=best.segPhrase?{boxText:best.text,phrase:best.segPhrase,g:best.segG}:null;
        mushVoiceStatus(best.exact
          ?"✓ আয়াতটি কুরআনের হুবহু লেখায় জের-জবর-নুক্তাসহ বসানো হয়েছে।"
          :"✓ সবচেয়ে কাছের আয়াতটি কুরআনের হুবহু লেখায় জের-জবর-নুক্তাসহ বসানো হয়েছে — মিলিয়ে দেখুন।");
        /* ডিরেক্ট আয়াতের বক্সে বললে সরাসরি সেই আয়াতের পৃষ্ঠা (টিক-মার্কসহ) খুলবে;
           মুশাব্বাহ বক্সে বললে আগের মতোই মুশাব্বাহ সার্চ চলবে */
        if(target==="direct")openDirectAyah();else runMushSearch();
        return;
      }
    }
    /* মিল না পেলে হরকতছাড়া/অস্পষ্ট লেখা বক্সে বসানো হয় না — বক্সে সবসময়
       কুরআনের হুবহু হরকতসহ লেখাই থাকে; শুধু আবার স্পষ্ট করে বলতে বলা হয় */
    mushVoiceStatus("🎙️ কথাটা কোনো আয়াতের সাথে স্পষ্ট মেলেনি, তাই বক্সে কিছু বসানো হয়নি। মাইক্রোফোনে আবার চাপ দিয়ে ধীরে-স্পষ্ট করে আয়াতটি বলুন — হুবহু আয়াত জের-জবরসহ বসবে।");
  });
}
/* শোনা কথার সম্ভাব্য রূপগুলো — মূলটা আগে, তারপর শেষ অংশের বিকল্প শোনাগুলো */
function mushHeardCandidates(){
  var base=mushHeardParts.join(" ").trim();
  var full=(base+" "+mushHeardInterim).trim();
  var out=[];
  if(full)out.push(full);
  if(mushLastAlts.length>1&&mushHeardParts.length){
    var head=mushHeardParts.slice(0,-1).join(" ").trim();
    for(var i=1;i<mushLastAlts.length;i++){
      var v=(head+" "+mushLastAlts[i]).trim();
      if(v&&out.indexOf(v)===-1)out.push(v);
    }
  }
  return out;
}
/* =============== মাইক্রোফোন কেন কাজ করছিল না — মূল কারণ ও সমাধান ===============
   (১) ইনস্টল করা APK অ্যাপের ভিতরের WebView-তে ব্রাউজারের ভয়েস-শোনার
       সুবিধা (webkitSpeechRecognition) থাকেই না, আর APK-তে মাইক্রোফোনের
       অনুমতিও (RECORD_AUDIO) নেই — তাই অ্যাপের ভিতরে মাইকে চাপ দিলে কিছুই
       হতো না। সেখানে এখন পরিষ্কার বার্তাসহ Chrome-এ খোলার বাটন আসে
       (Chrome-এ ভয়েস শোনা যায়), আর ভবিষ্যতের APK-তে নেটিভ ভয়েস ব্রিজ
       (window.QuranAppNative.startVoice) থাকলে এই পেজ নিজে থেকেই সেটা
       ব্যবহার করবে — তখন অ্যাপের ভিতরেই মাইক চলবে।
   (২) Chrome-এও শোনা মাঝপথে নিজে নিজে বন্ধ হয়ে যেত: continuous=true
       দিলেও Android Chrome এক বাক্য পরেই, বা বলা শুরু করতে একটু দেরি
       হলেই (no-speech) শোনা শেষ করে দিত, আর পেজ নীরবে আগের অবস্থায়
       ফিরে যেত — আয়াত বলা হলেও কিছুই উঠত না। এখন একবার চাপ দিলে
       পুরো একটি "শোনার সেশন" খোলে: ব্রাউজার মাঝপথে থামিয়ে দিলে শোনা
       নিজে নিজে আবার চালু হয়, বলা থামলে (২.৬ সেকেন্ড চুপ) বা আবার
       মাইক/খুঁজুনে চাপ দিলেই শেষ হয়ে আয়াত বসে সার্চ/পৃষ্ঠা খোলে। */
var mushVoiceSession=0;      /* প্রতিটি শোনার সেশনের নম্বর — পুরনো ইভেন্ট বাদ দিতে */
var mushVoiceOpen=false;     /* সেশন খোলা আছে কিনা (ব্রাউজার থামলেও সেশন থাকে) */
var mushVoiceDeadline=0;     /* এই সময়ের পর আর নিজে নিজে আবার চালু হবে না */
var mushVoiceRestarts=0;     /* সেশনের ভিতরে কতবার নিজে নিজে আবার চালু হলো */
var mushVoiceNetRetries=0;   /* network ত্রুটিতে কতবার আবার চেষ্টা হলো */
var mushVoicePendingError="";/* onerror-এ পাওয়া ত্রুটি — onend-এ সিদ্ধান্ত হয় */
var mushVoiceRestartTimer=null;
/* =============== ভয়েস সার্চ — অনলাইনে শোনা ===============
   মুশাব্বাহর সব নতুন ফিচার (পারা+পৃষ্ঠা, ডিরেক্ট আয়াত টিক-মার্কসহ,
   অটো-মোছা, মাইক্রোফোনে আয়াত বলা) অনলাইনেই চলবে — অফলাইন ভয়েস প্যাক
   নামানো বা ফোনের ভিতরে শোনার ব্যবস্থা রাখা হয়নি, যাতে আগের ভালো চলা
   অবস্থাটাই থাকে। ভয়েস শুনতে ইন্টারনেট লাগবে; লিখে খোঁজা আগের মতোই। */
var mushVoiceLocal=false;       /* সবসময় false — শোনা অনলাইনেই হয় */
function mushVoiceOfflineMsg(){
  if(navigator.onLine===false){
    return "🎙️ এখন ইন্টারনেট নেই — ভয়েসে আয়াত বলতে ইন্টারনেট লাগবে। ইন্টারনেট চালু করে আবার মাইক্রোফোনে চাপ দিন, অথবা আয়াতটি লিখে খুঁজুন।";
  }
  return "🎙️ ভয়েস শোনা যাচ্ছে না — ইন্টারনেট সংযোগটা দেখে আবার মাইক্রোফোনে চাপ দিয়ে চেষ্টা করুন। অথবা আয়াতটি লিখে খুঁজুন।";
}
function mushListeningStatus(){
  var head="🎙️ শুনছি… ";
  mushVoiceStatus(mushVoiceTarget==="direct"
    ?head+"আয়াতটি বলুন। চেপে ধরে রাখতে হবে না — বলা শেষ হলে নিজে নিজেই বসে আয়াতের পৃষ্ঠা খুলে যাবে; চাইলে আবার মাইক্রোফোনে বা “আয়াতের পৃষ্ঠাটি খুলুন”-এ চাপ দিন।"
    :head+"আয়াতটি বলুন। চেপে ধরে রাখতে হবে না — বলা শেষ হলে নিজে নিজেই বসে সার্চ হবে; চাইলে আবার মাইক্রোফোনে বা “খুঁজুন”-এ চাপ দিন।");
}
function mushVoiceCleanupUI(){
  mushListening=false;setMushMicUI(false);
}
/* শোনা শেষ করা — তিনভাবেই হয়: (১) বলা থামলে নিজে নিজে, (২) আবার মাইক্রোফোনে
   চাপ দিলে, (৩) “খুঁজুন”-এ চাপ দিলে। শেষ হলেই শোনা আয়াত বসে সার্চ চলে। */
function finishMushVoice(){
  if(!mushListening&&!mushVoiceOpen)return;
  mushVoiceOpen=false;
  clearTimeout(mushSilenceTimer);mushSilenceTimer=null;
  clearTimeout(mushVoiceRestartTimer);mushVoiceRestartTimer=null;
  mushVoiceCleanupUI();
  if(mushRec)try{mushRec.stop()}catch(e){}
  if(window.QuranAppNative&&typeof window.QuranAppNative.stopVoice==="function"){
    try{window.QuranAppNative.stopVoice()}catch(e){}
  }
  var cands=mushHeardCandidates();
  if(cands.length&&!mushVoiceApplied){
    mushVoiceApplied=true;mushVoiceDone=true;
    applyMushVoice(cands);
  }else if(!cands.length&&!mushVoiceErrored){
    mushVoiceStatus("🎙️ কিছু শোনা যায়নি — মাইক্রোফোনে একবার চাপ দিয়ে আয়াতটি বলুন। চেপে ধরে রাখতে হবে না।");
  }
}
/* অপশন বদলালে শোনা পুরোপুরি বন্ধ — অন্য প্যানেলে গিয়ে হঠাৎ সার্চ হবে না */
function cancelMushVoice(){
  mushVoiceOpen=false;mushVoiceSession++;
  clearTimeout(mushSilenceTimer);mushSilenceTimer=null;
  clearTimeout(mushVoiceRestartTimer);mushVoiceRestartTimer=null;
  mushVoiceApplied=true;mushVoiceDone=true;
  mushVoiceCleanupUI();
  if(mushRec)try{mushRec.abort()}catch(e){}
  if(window.QuranAppNative&&typeof window.QuranAppNative.stopVoice==="function"){
    try{window.QuranAppNative.stopVoice()}catch(e){}
  }
}
/* শোনা অংশ জমা করা — Android Chrome মাঝে মাঝে একই অংশ দুইবার পাঠায়,
   তাই হুবহু একই অংশ আবার এলে দ্বিতীয়বার জমা হয় না */
function mushHeardPush(text){
  var t=(text||"").trim();if(!t)return;
  var last=mushHeardParts.length?mushHeardParts[mushHeardParts.length-1].trim():"";
  if(cleanVoiceArabic(t)&&cleanVoiceArabic(t)===cleanVoiceArabic(last))return;
  mushHeardParts.push(t);
}
function mushHeardShown(){
  var heard=cleanVoiceArabic((mushHeardParts.join(" ")+" "+mushHeardInterim).trim());
  if(heard)mushVoiceStatus("🎙️ শুনছি… "+heard);
  /* কিছু শোনা গেলেই সেশনের সময় বাড়ে — লম্বা আয়াত মাঝপথে কেটে যাবে না */
  mushVoiceDeadline=Math.max(mushVoiceDeadline,Date.now()+30000);
  clearTimeout(mushSilenceTimer);
  mushSilenceTimer=setTimeout(finishMushVoice,2600);
}
/* APK-র নেটিভ ভয়েস ব্রিজ (ভবিষ্যৎ APK-তে থাকলে): পেজ
   QuranAppNative.startVoice("mush"|"direct") ডাকে, নেটিভ দিক
   QuranAppVoiceResult(লেখা, isFinal) / QuranAppVoiceError(কোড) ডাকে */
window.QuranAppVoiceResult=function(text,isFinal){
  if(!mushVoiceOpen)return;
  if(isFinal){mushHeardPush(text);mushHeardInterim=""}
  else mushHeardInterim=text||"";
  mushHeardShown();
};
window.QuranAppVoiceError=function(code){
  if(!mushVoiceOpen)return;
  mushVoiceOpen=false;mushVoiceErrored=true;mushVoiceCleanupUI();
  if(code==="not-allowed"||code==="permission"){
    mushVoiceStatus("🎙️ মাইক্রোফোনের অনুমতি দেওয়া হয়নি — অনুমতি চাইলে “Allow” চাপ দিন, তারপর আবার মাইক্রোফোনে একবার চাপ দিয়ে আয়াত বলুন।");
  }else if(code==="network"){
    mushVoiceStatus(mushVoiceOfflineMsg());
  }else{
    mushVoiceStatus("🎙️ ভয়েস শোনা যায়নি — আরেকবার মাইক্রোফোনে চাপ দিয়ে চেষ্টা করুন, অথবা লিখে খুঁজুন।");
  }
};
/* এই ব্রাউজার/অ্যাপের ভিতরে ভয়েস শোনার সুবিধা না থাকলে (যেমন APK-র
   WebView) মৃত বার্তা না দিয়ে Chrome-এ খোলার বাটন দেখানো হয় — Chrome-এ
   একই পেজে মাইক্রোফোন কাজ করে, সরাসরি মুশাব্বাহ পেজেই খুলবে */
function showMicChromeFallback(){
  mushVoiceStatus("🎙️ এই অ্যাপ/ব্রাউজারের ভিতরে ভয়েস শোনার সুবিধা নেই, তাই এখানে মাইক্রোফোন চলবে না। নিচের বাটনে চাপ দিলে একই অ্যাপ Chrome ব্রাউজারে খুলবে — সেখানে মাইক্রোফোনে আয়াত বলা যাবে। লিখে খোঁজা এখানেই আগের মতো চলবে।");
  var btn=document.getElementById(mushVoiceTarget==="direct"?"mushDirectChromeBtn":"mushChromeBtn");
  if(btn)btn.style.display="flex";
}
function openMicInChrome(){
  var url=(window.LIVE_APP_URL||"https://md-ismail6enam.github.io/muslim-jibon")
    +"/#v="+(mushVoiceTarget==="direct"?"mushabbah-direct":"mushabbah");
  try{location.href="googlechrome://navigate?url="+encodeURIComponent(url)}catch(e){}
  setTimeout(function(){
    if(document.visibilityState==="visible"){
      mushVoiceStatus("🎙️ Chrome নিজে থেকে না খুললে Chrome ব্রাউজার খুলে এই লিংকটি লিখুন: "+url+" — সেখানে মুশাব্বাহ পেজে মাইক্রোফোনে আয়াত বলা যাবে।");
    }
  },1600);
}
function startMushRec(session){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR||session!==mushVoiceSession||!mushVoiceOpen)return;
  mushVoicePendingError="";
  var rec=new SR();mushRec=rec;
  rec.lang="ar-SA"; /* আরবি — উর্দু নয় */
  /* শোনা অনলাইনেই হবে — ফোনের ভিতরে (অফলাইন) শোনা বন্ধ */
  try{rec.processLocally=false}catch(e){}
  rec.interimResults=true;
  rec.continuous=true; /* একবার চাপেই চলতে থাকবে — চেপে ধরে রাখতে হবে না */
  rec.maxAlternatives=5;
  rec.onstart=function(){
    if(session!==mushVoiceSession||!mushVoiceOpen)return;
    mushListening=true;setMushMicUI(true);
    if(!mushHeardParts.length&&!mushHeardInterim)mushListeningStatus();
  };
  rec.onresult=function(ev){
    if(session!==mushVoiceSession||!mushVoiceOpen)return;
    var interim="";
    for(var i=ev.resultIndex;i<ev.results.length;i++){
      var r=ev.results[i];
      if(r.isFinal){
        mushHeardPush(r[0].transcript);
        mushLastAlts=[];
        for(var j=0;j<r.length;j++)mushLastAlts.push(r[j].transcript);
      }else{
        interim+=r[0].transcript;
      }
    }
    mushHeardInterim=interim;
    /* শোনার মাঝের লেখা বক্সে বসে না (হরকতছাড়া থাকে বলে) — শুধু অবস্থা লাইনে দেখায়,
       বলা শেষ হলে বক্সে কুরআনের হুবহু হরকতসহ আয়াতই বসে */
    mushHeardShown();
  };
  rec.onerror=function(ev){
    if(session!==mushVoiceSession)return;
    mushVoicePendingError=ev.error||"";
  };
  rec.onend=function(){
    if(session!==mushVoiceSession)return;
    if(!mushVoiceOpen||mushVoiceApplied||mushVoiceDone)return;
    var err=mushVoicePendingError;mushVoicePendingError="";
    /* অফলাইন (ফোনের ভিতরে) শোনা চালু করা গেল না — প্যাক নেই/চলছে না।
       অনলাইনে থাকলে সাথে সাথে সাধারণভাবে শোনা চালু হয় আর প্যাকটি
       পেছনে নেমে যায়; অফলাইনে থাকলে প্যাক নামানোর পথ দেখানো হয়। */
    if(mushVoiceLocal&&(err==="service-not-allowed"||err==="language-not-supported")&&!mushHeardCandidates().length){
      mushVoiceLocal=false;
      if(navigator.onLine!==false&&Date.now()<mushVoiceDeadline){
        mushVoiceRestartTimer=setTimeout(function(){startMushRec(session)},350);
        return;
      }
      mushVoiceOpen=false;mushVoiceErrored=true;mushVoiceCleanupUI();
      mushVoiceStatus(mushVoiceOfflineMsg());
      return;
    }
    if(err==="not-allowed"||err==="service-not-allowed"){
      mushVoiceOpen=false;mushVoiceErrored=true;mushVoiceCleanupUI();
      mushVoiceStatus("🎙️ মাইক্রোফোনের অনুমতি দেওয়া হয়নি — অনুমতি চাইলে “Allow” চাপ দিন। আগে “Block” করে থাকলে Chrome-এর সাইট সেটিংস থেকে মাইক্রোফোন Allow করে আবার মাইকে চাপ দিন।");
      return;
    }
    if(err==="network"){
      mushVoiceNetRetries++;
      if(mushVoiceNetRetries>3){
        mushVoiceOpen=false;mushVoiceErrored=true;mushVoiceCleanupUI();
        if(mushHeardCandidates().length){finishMushVoice();return}
        mushVoiceStatus(mushVoiceOfflineMsg());
        return;
      }
    }
    /* ব্রাউজার নিজে থামিয়ে দিলেও সেশন শেষ নয় — সময় থাকলে শোনা নিজে
       নিজে আবার চালু হয় (বলা শুরু করতে দেরি হলেও, মাঝপথে থামলেও)।
       বলা থামার টাইমার (২.৬ সেকেন্ড) চলতেই থাকে, সেটাই শেষে সার্চ করবে। */
    if(Date.now()<mushVoiceDeadline&&mushVoiceRestarts<60){
      mushVoiceRestarts++;
      clearTimeout(mushVoiceRestartTimer);
      mushVoiceRestartTimer=setTimeout(function(){startMushRec(session)},err==="network"?900:350);
      return;
    }
    /* সময় শেষ — যা শোনা গেছে তা দিয়েই সার্চ, কিছুই না শোনা গেলে বার্তা */
    mushVoiceOpen=false;
    if(mushHeardCandidates().length){mushListening=true;finishMushVoice()}
    else{
      mushVoiceCleanupUI();
      mushVoiceStatus("🎙️ কিছু শোনা যায়নি — মাইক্রোফোনে একবার চাপ দিয়ে আয়াতটি বলুন। চেপে ধরে রাখতে হবে না।");
    }
  };
  try{rec.start()}catch(e){
    /* আগের শোনা পুরোপুরি শেষ হওয়ার আগেই চালু চেষ্টা হলে একটু পরে আবার */
    if(mushVoiceOpen&&Date.now()<mushVoiceDeadline&&mushVoiceRestarts<60){
      mushVoiceRestarts++;
      clearTimeout(mushVoiceRestartTimer);
      mushVoiceRestartTimer=setTimeout(function(){startMushRec(session)},600);
    }else{
      mushVoiceOpen=false;mushVoiceCleanupUI();
      mushVoiceStatus("🎙️ ভয়েস চালু করা যায়নি — আরেকবার চেষ্টা করুন, অথবা লিখে খুঁজুন।");
    }
  }
}
function toggleMushVoice(target){
  /* শুনতে থাকলে আবার চাপ = বলা শেষ, তখনই আয়াত বসে সার্চ/পৃষ্ঠা খোলা হবে */
  if(mushListening||mushVoiceOpen){finishMushVoice();return}
  mushVoiceTarget=target==="direct"?"direct":"mush";
  var chromeBtn=document.getElementById(mushVoiceTarget==="direct"?"mushDirectChromeBtn":"mushChromeBtn");
  if(chromeBtn)chromeBtn.style.display="none";
  mushVoiceDone=false;mushVoiceErrored=false;mushVoiceApplied=false;
  mushHeardParts=[];mushHeardInterim="";mushLastAlts=[];
  clearTimeout(mushSilenceTimer);mushSilenceTimer=null;
  clearTimeout(mushVoiceRestartTimer);mushVoiceRestartTimer=null;
  /* APK-তে নেটিভ ভয়েস ব্রিজ থাকলে সেটাই — অ্যাপের ভিতরেই মাইক চলবে */
  if(window.QuranAppNative&&typeof window.QuranAppNative.startVoice==="function"){
    /* নতুন ভয়েস শুরুর আগেই পুরানো লেখা/ফলাফল অটোমেটিক কেটে ফাঁকা বক্স */
    clearVoiceSearch(mushVoiceTarget);
    mushVoiceSession++;mushVoiceOpen=true;
    mushVoiceDeadline=Date.now()+45000;
    mushVoiceLocal=false;
    mushListening=true;setMushMicUI(true);mushListeningStatus();
    /* নেটিভ দিককেও অনলাইন শোনার কথা জানানো হয় — অফলাইন ভয়েস বন্ধ।
       পুরনো APK বাড়তি মানটি না বুঝলে আগের মতোই এক মান দিয়ে ডাকা হয়। */
    try{
      if(typeof window.QuranAppNative.setVoiceOffline==="function"){
        try{window.QuranAppNative.setVoiceOffline(false)}catch(e2){}
      }
      window.QuranAppNative.startVoice(mushVoiceTarget);
    }catch(e){
      try{window.QuranAppNative.startVoice(mushVoiceTarget)}
      catch(e3){mushVoiceOpen=false;mushVoiceCleanupUI();showMicChromeFallback()}
    }
    return;
  }
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){showMicChromeFallback();return}
  /* অনলাইনে শোনা — অফলাইন প্যাকের যাচাই/নামানো নেই, চাপ দিলেই শোনা শুরু */
  beginMushVoiceSession(false);
}
function beginMushVoiceSession(local){
  mushVoiceLocal=!!local;
  /* নতুন ভয়েস শুরুর আগেই পুরানো লেখা/ফলাফল অটোমেটিক কেটে ফাঁকা বক্স —
     পুরানো ভুল ভয়েসের লেখা রয়ে যাবে না, হাতে কাটতেও হবে না */
  clearVoiceSearch(mushVoiceTarget);
  mushVoiceSession++;
  mushVoiceOpen=true;
  mushVoiceRestarts=0;mushVoiceNetRetries=0;mushVoicePendingError="";
  /* বলা শুরু করতে ৪৫ সেকেন্ড পর্যন্ত অপেক্ষা — এর মধ্যে ব্রাউজার যতবারই
     থামাক, শোনা নিজে নিজে আবার চালু হবে; কিছু শোনা গেলে সময় আরও বাড়ে */
  mushVoiceDeadline=Date.now()+45000;
  /* চাপের সাথে সাথেই লাল “শুনছি” অবস্থা — ব্রাউজারের onstart-এর অপেক্ষা নয় */
  mushListening=true;setMushMicUI(true);mushListeningStatus();
  startMushRec(mushVoiceSession);
}
/* Chrome-এ খোলা লিংক (#v=mushabbah / #v=mushabbah-direct) সরাসরি
   মুশাব্বাহ পেজেই আসে, যাতে মাইক্রোফোনের জন্য আবার খুঁজতে না হয় */
document.addEventListener("DOMContentLoaded",function(){
  var h=location.hash||"";
  if(h==="#v=mushabbah"||h==="#v=mushabbah-direct"){
    try{
      go("mushabbah");
      if(h==="#v=mushabbah-direct"){
        var sel=document.getElementById("mushModeSel");
        if(sel)sel.value="directAyah";
        setMushMode("directAyah");
      }
    }catch(e){}
  }
});
function runMushSearch(){
  /* শুনতে থাকা অবস্থায় “খুঁজুন” চাপলে শোনা শেষ হয়ে বলা আয়াতটাই বসে সার্চ হবে */
  if(mushListening){finishMushVoice();return}
  var raw=(document.getElementById("mushQuery").value||"").trim();
  var cnt=document.getElementById("mushCount"),box=document.getElementById("mushResults"),more=document.getElementById("mushMore");
  if(!raw){cnt.textContent="";more.style.display="none";mushResults=[];box.innerHTML='<div class="surah-list-empty">উপরে আরবি শব্দ বা বাক্যাংশ লিখুন — যেমন <span class="arabic" style="font-size:19px">الحمد لله</span><br><span style="font-size:14px">পুরো কুরআনের ৬,২৩৬ আয়াতের ভেতর থেকে সেই শব্দ আছে এমন সব আয়াত এখানে এক লিস্টে আসবে। যেকোনো ফলাফলে চাপ দিলে সেই সূরার সেই আয়াতে নিয়ে যাওয়া হবে।</span></div>';return}
  if(!mushIndex){
    cnt.textContent="";box.innerHTML='<div class="loading">কুরআনের লেখা তৈরি হচ্ছে…</div>';more.style.display="none";
    ensureMushIndex(function(ok){
      if(!ok){box.innerHTML='<div class="surah-list-empty">কুরআনের লেখা লোড করা যায়নি<br><span style="font-size:14px">আবার চেষ্টা করুন</span></div>';return}
      if((document.getElementById("mushQuery").value||"").trim()===raw)doMushSearch(raw);
    });
    return;
  }
  doMushSearch(raw);
}
function doMushSearch(raw){
  var cnt=document.getElementById("mushCount"),box=document.getElementById("mushResults"),more=document.getElementById("mushMore");
  var q=normalizeArabic(raw);
  if(q.length<2){
    cnt.textContent="";mushResults=[];
    box.innerHTML='<div class="surah-list-empty">অন্তত দুই অক্ষরের আরবি শব্দ লিখুন<br><span style="font-size:14px">হরকত ছাড়া লিখলেও চলবে — যেমন: الحمد</span></div>';
    more.style.display="none";return;
  }
  mushQueryNorm=q;
  mushResults=mushIndex.filter(function(e){return e.norm.indexOf(q)>-1});
  mushShown=0;
  if(!mushResults.length){
    cnt.innerHTML="“<span class=\"arabic\">"+esc(raw)+"</span>” — কোনো আয়াত পাওয়া যায়নি";
    box.innerHTML='<div class="surah-list-empty">এই শব্দটি দিয়ে কোনো আয়াত পাওয়া যায়নি।<br><span style="font-size:14px">বানান ঠিক করে আবার লিখুন — হরকত ছাড়া লিখলেও ফলাফল আসবে।</span></div>';
    more.style.display="none";return;
  }
  cnt.innerHTML="“<span class=\"arabic\">"+esc(raw)+"</span>” — মোট "+bn(mushResults.length)+"টি আয়াতে পাওয়া গেছে";
  renderMushBatch(false);
}
function mushHighlight(e){
  var nm=normalizeWithMap(e.ar);
  var idx=nm.norm.indexOf(mushQueryNorm);
  if(idx<0||idx+mushQueryNorm.length>nm.map.length)return esc(e.ar);
  var start=nm.map[idx],end=nm.map[idx+mushQueryNorm.length-1]+1;
  return esc(e.ar.slice(0,start))+"<mark>"+esc(e.ar.slice(start,end))+"</mark>"+esc(e.ar.slice(end));
}
function renderMushBatch(more){
  var box=document.getElementById("mushResults");
  var end=Math.min(mushResults.length,mushShown+MUSH_BATCH);
  var html="";
  for(var i=mushShown;i<end;i++){
    var e=mushResults[i],s=SURAHS[e.s-1];
    html+='<button class="mush-result" onclick="openMushResult('+e.s+","+e.a+')" aria-label="সূরা '+esc(s[2])+", আয়াত "+bn(e.a)+'">'
      +'<span class="mr-head"><b>'+bn(e.s)+". "+esc(s[2])+'</b><span class="mr-ayah">আয়াত '+bn(e.a)+"</span></span>"
      +'<span class="mr-ar arabic">'+mushHighlight(e)+"</span>"
      +"</button>";
  }
  if(more)box.insertAdjacentHTML("beforeend",html);else box.innerHTML=html;
  mushShown=end;
  var moreEl=document.getElementById("mushMore");
  if(mushShown<mushResults.length){
    moreEl.style.display="block";
    moreEl.querySelector("button").textContent="আরও ফলাফল দেখুন ↓ (বাকি "+bn(mushResults.length-mushShown)+"টি)";
  }else moreEl.style.display="none";
}
function openMushResult(s,a){
  if(state.mode!=="meaning")quranMode("meaning");
  openSurah(s,a);
  setTimeout(function(){
    var el=document.getElementById("ayah-"+a);
    if(el){el.classList.add("tgt-flash");el.scrollIntoView({block:"center"})}
  },200);
}

/* =============== মুশাব্বাহর ভিতরের অপশন — মুশাব্বাহ আয়াত / পারা+পৃষ্ঠা / ডিরেক্ট আয়াত ===============
   তাসবিহ পেজের জিকির বেছে নেওয়ার বক্সের মতোই উপরে একটি অপশন-বক্স: চাপ দিলেই
   অপশনগুলো আসে। "মুশাব্বাহ আয়াত" বেছে নিলে আগের আরবি শব্দের সার্চই থাকে;
   "পারা + পৃষ্ঠা" বেছে নিলে পারা ও সেই পারার পৃষ্ঠা বেছে সরাসরি হাফেজি
   মুসহাফের সেই পৃষ্ঠাটি সামনে খুলে যায় (যেমন ৩ নম্বর পারা, ১১ নম্বর পৃষ্ঠা)।
   পৃষ্ঠা গণনা মুসহাফের ছাপা গণনার মতোই: ১ম পারার ১ নম্বর পৃষ্ঠা = সূরা বাকারার
   প্রথম পৃষ্ঠা (ফাতিহার পৃষ্ঠা গণনার বাইরে)। প্রতিটি পারায় কত পৃষ্ঠা আছে তা
   ছাপা পারা-সীমানা অনুযায়ী — বেশিরভাগ পারা ২০ পৃষ্ঠা, কোনোটি ১৯/২১,
   ২৯তম পারা ২৪ ও ৩০তম পারা ২৫ পৃষ্ঠা; হাফেজি ডেটা লোড হয়ে গেলে সংখ্যাগুলো
   সেখান থেকেই নেওয়া হয়, তার আগে নিচের যাচাই করা তালিকা থেকে। */
var MUSH_PARA_PAGES=[20,20,21,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,19,21,19,20,20,20,20,20,24,25];
var MUSH_PARA_START=[2,22,42,63,82,102,122,142,162,182,202,222,242,262,282,302,322,342,362,382,403,422,443,462,482,502,522,542,562,586];
function mushParaPageCount(para){
  if(window.HAFIZI_PAGE_META&&typeof hfJuzPageCount==="function"){
    var c=hfJuzPageCount(para);if(para===1)c-=1;if(c>0)return c;
  }
  return MUSH_PARA_PAGES[para-1]||20;
}
function mushParaInternalPage(para,page){
  if(window.HAFIZI_PAGE_META&&typeof hfJuzStartPage==="function"){
    var st=hfJuzStartPage(para);if(para===1)st+=1;return st+page-1;
  }
  return MUSH_PARA_START[para-1]+page-1;
}
/* ডিরেক্ট আয়াত সার্চ পেজ এক স্ক্রিনে আটকে রাখা: মুশাব্বাহ পেজ খোলা আর
   ডিরেক্ট আয়াত মোড বেছে থাকলেই body-তে direct-lock ক্লাস বসে (CSS দেখুন)
   — পেজ স্ক্রল হয় না, সার্চ বক্সে চাপ দিলেও ওঠানামা করে না। অন্য মোড বা
   অন্য পেজে গেলেই ক্লাস উঠে যায়, সেখানে আগের মতোই স্ক্রল চলে। */
function syncDirectLock(){
  var sel=document.getElementById("mushModeSel");
  var view=document.getElementById("view-mushabbah");
  var on=!!(view&&view.classList.contains("active")&&sel&&sel.value==="directAyah");
  document.body.classList.toggle("direct-lock",on);
  document.documentElement.classList.toggle("direct-lock",on);
  if(on){setAppH();window.scrollTo({top:0})}
}
function setMushMode(mode){
  /* শুনতে থাকা অবস্থায় অপশন বদলালে শোনা বন্ধ হয়ে যাবে — অন্য প্যানেলে গিয়ে
     হঠাৎ সার্চ/পৃষ্ঠা খুলে যাবে না */
  if(mushListening||mushVoiceOpen)cancelMushVoice();
  /* অন্য অপশনে গেলে আগের অপশনের ভয়েস-সার্চ মুছে যায় — ফিরে এলে ফাঁকা বক্স */
  if(mode!=="ayah")clearVoiceSearchIfPending("mush");
  if(mode!=="directAyah")clearVoiceSearchIfPending("direct");
  document.getElementById("mushAyahPanel").style.display=mode==="ayah"?"block":"none";
  document.getElementById("mushParaPanel").style.display=mode==="paraPage"?"block":"none";
  document.getElementById("mushDirectPanel").style.display=mode==="directAyah"?"block":"none";
  if(mode==="paraPage"){
    fillMushParaSelects();
    /* হাফেজি পাতা আগেভাগে তৈরি করে রাখা — "পৃষ্ঠাটি খুলুন" চাপলেই যেন সরাসরি আসে */
    loadDataFile("assets/quran-hafizi.js","HAFIZI_LINES",function(){});
  }
  if(mode==="directAyah"){
    /* কুরআনের লেখা ও হাফেজি পাতা আগেভাগে তৈরি করে রাখা — আয়াত লিখলেই যেন সরাসরি পৃষ্ঠা আসে */
    ensureMushIndex(function(){});
    loadDataFile("assets/quran-hafizi.js","HAFIZI_LINES",function(){});
  }
  syncDirectLock();
}
function fillMushParaSelects(){
  var ps=document.getElementById("mushParaSel");if(!ps)return;
  if(!ps.children.length){
    var html="";
    for(var i=1;i<=30;i++){
      var nm=(typeof JUZ_PARA_BN!=="undefined"&&JUZ_PARA_BN[i-1])?(" · "+JUZ_PARA_BN[i-1]):"";
      html+='<option value="'+i+'">'+bn(i)+" নম্বর পারা"+esc(nm)+"</option>";
    }
    ps.innerHTML=html;ps.value="1";
  }
  fillMushPageSelect();
}
function fillMushPageSelect(){
  var ps=document.getElementById("mushParaSel"),gs=document.getElementById("mushPageSel");
  if(!ps||!gs)return;
  var para=+ps.value||1,count=mushParaPageCount(para),keep=+gs.value||1;
  var html="";
  for(var i=1;i<=count;i++)html+='<option value="'+i+'">'+bn(i)+" নম্বর পৃষ্ঠা</option>";
  gs.innerHTML=html;
  gs.value=String(Math.min(keep,count));
  updateMushParaInfo();
}
function updateMushParaInfo(){
  var ps=document.getElementById("mushParaSel"),gs=document.getElementById("mushPageSel"),info=document.getElementById("mushParaInfo");
  if(!ps||!gs||!info)return;
  var para=+ps.value||1,page=+gs.value||1;
  info.textContent="পারা "+bn(para)+" · পারার পৃষ্ঠা "+bn(page)+" / "+bn(mushParaPageCount(para))+" · পুরো কুরআনের পৃষ্ঠা "+bn(mushParaInternalPage(para,page)-1);
}
function openMushParaPage(){
  var para=+document.getElementById("mushParaSel").value||1;
  var page=+document.getElementById("mushPageSel").value||1;
  page=Math.max(1,Math.min(mushParaPageCount(para),page));
  var internal=mushParaInternalPage(para,page);
  go("reader");
  showReaderUI(true);
  document.getElementById("mushafPageHost").innerHTML='<div class="loading">হাফেজি মুসহাফের পাতা তৈরি হচ্ছে…</div>';
  bindMushafSwipe();
  loadDataFile("assets/quran-hafizi.js","HAFIZI_LINES",function(){
    if(!window.HAFIZI_LINES||!window.HAFIZI_PAGE_STARTS){
      toast("পৃষ্ঠাটি খোলা যায়নি — আবার চেষ্টা করুন");
      goBack("mushabbah");
      return;
    }
    mushaf.target=0;mushaf.tick=0;clearMushafSeg();
    renderMushafPage(internal,0);
  });
}


/* =============== ডিরেক্ট আয়াত → পৃষ্ঠা (টিক-মার্কসহ) ===============
   মুশাব্বাহ না — পুরো একটি আয়াত, অথবা লম্বা আয়াতের মাঝখানের যেই অংশটা
   লেখা/তেলাওয়াত করা হয়েছে সেই অংশটা দিলেই সেই আয়াত/অংশটি যে পারা ও
   পৃষ্ঠায় আছে, হাফেজি মুসহাফের সেই পৃষ্ঠাটিই সরাসরি সামনে খুলে যায়।
   টিক-মার্ক বসে ঠিক খোঁজা অংশটার শুরুতেই আর অংশটার শব্দগুলো হাইলাইট হয় —
   অংশটা আয়াতের শুরু থেকে না হয়ে মাঝখান থেকে হলেও টিক সেখানেই বসে,
   আয়াতের শুরুতে নয়; অংশটা অন্য পৃষ্ঠায় থাকলে সেই পৃষ্ঠাটাই খোলে।
   মেলানো হয় মুশাব্বাহর একই হরকত-মুক্ত নিয়মে, তাই হরকত ছাড়া লিখলেও
   চলে। একই আয়াত/অংশ একাধিক জায়গায় থাকলে (যেমন আর-রাহমানের পুনরাবৃত্ত
   আয়াত) সবগুলো পারা-পৃষ্ঠাসহ তালিকায় আসে — যেটিতে চাপ দেওয়া হবে সেই
   পৃষ্ঠাটি খুলবে। হুবহু মিল না পেলে কাছাকাছি আয়াত দেখানো হয়, নিজে
   থেকে ভুল পৃষ্ঠা খোলা হয় না। */
function directNorm(raw){
  return normalizeArabic(raw).replace(/[0-9٠-٩۝﴿﴾()]/g," ").replace(/\s+/g," ").trim();
}
/* সাধারণ বানানে লিখলেও যেন মিলে: মুসহাফে দাগার আলিফওয়ালা শব্দ (ٱلْعَٰلَمِينَ,
   مَٰلِكِ) হরকত বাদ দিলে "العلمين/ملك" হয়, অথচ সবাই লেখে "العالمين/مالك" —
   তাই দ্বিতীয় ধাপে আলিফ ও একক হামজা (ء) বাদ দিয়ে, তৃতীয় ধাপে ফাঁকও বাদ
   দিয়ে (يٰأيها বনাম يا أيها) আবার মেলানো হয়। */
function directLoose(raw){
  return directNorm(raw).replace(/[اء]/g,"").replace(/وو/g,"و").replace(/يي/g,"ي").replace(/\s+/g," ").trim();
}
function findDirectExact(q,normFn){
  var nq=normFn(q);
  return mushIndex.filter(function(e){return normFn(e.ar)===nq});
}
function findDirectContains(q,normFn){
  var nq=normFn(q);
  return mushIndex.filter(function(e){
    var n=normFn(e.ar);
    return n.indexOf(nq)>-1||(n.length>=12&&nq.indexOf(n)>-1);
  });
}
function directPageInfo(g,pageOverride){
  if(!window.HAFIZI_PAGE_META||!window.HAFIZI_PAGE_STARTS)return null;
  var page=pageOverride||pageOfGlobal(g);
  var juz=window.HAFIZI_PAGE_META[page-1][0];
  var pn=hfPageNumbers(page,juz);
  return {page:page,para:juz,paraPage:pn.paraPage,paraCount:pn.paraCount,dispPage:pn.disp};
}
function directInfoText(e,pageOverride){
  var s=SURAHS[e.s-1];
  var t="সূরা "+s[2]+" · আয়াত "+bn(e.a);
  var pi=directPageInfo(e.g,pageOverride);
  if(pi){
    t+=" · পারা "+bn(pi.para);
    if(pi.dispPage>0)t+=" · পৃষ্ঠা "+bn(pi.dispPage)+" (পারার পৃষ্ঠা "+bn(pi.paraPage)+"/"+bn(pi.paraCount)+")";
  }
  return t;
}
/* ---- খোঁজা অংশটা আয়াতের ভিতরে ঠিক কোথায়, আর মুসহাফের পৃষ্ঠায় কোন
   শব্দগুলোতে আছে তা বের করা ----
   পৃষ্ঠার লেখা ইন্দো-পাক লিপিতে, আয়াতের লেখা উসমানি লিপিতে — বানানের
   ছোটখাটো তফাত (দাগার আলিফ, ى/ي, ة/ه, বাড়তি ওয়াকফ-চিহ্ন) থাকায় দুই
   পক্ষকেই ধাপে ধাপে সরল করে মেলানো হয়: (০) হরকত-চিহ্ন বাদ, (১) আলিফ ও
   একক হামজাও বাদ, (২) ওয়াও/ইয়াও বাদ দিয়ে শুধু ব্যঞ্জন-কাঠামো (যেমন
   إبراهيم বনাম ابرٰهم)। ফাঁক (স্পেস) বাদ দিয়ে মেলানো হয়, তাই শব্দ জোড়া/
   আলাদা লেখা থাকলেও (يا أيها বনাম يٰأيها) অংশটা পাওয়া যায়। */
function segNorm(s,tier){
  var v=(s||"")
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0674-\u0677\u0614-\u0617\u08D3-\u08FF\u034F\u061C\u200E\u200F\u202A-\u202E]/g,"")
    .replace(/[ٱآأإ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
    .replace(/[^ء-ي]/g,"");
  if(tier>=1)v=v.replace(/[اء]/g,"");
  if(tier>=2)v=v.replace(/[وي]/g,"").replace(/ه/g,"ت");
  return v;
}
function segCollapse(str,keys){
  var out="",ok=[];
  for(var i=0;i<str.length;i++){
    var ch=str[i];
    if((ch==="و"||ch==="ي")&&out.length&&out[out.length-1]===ch)continue;
    out+=ch;if(keys)ok.push(keys[i]);
  }
  return keys?{str:out,keys:ok}:out;
}
function ayahWordList(e){
  return e.ar.split(" ").filter(function(w){return directNorm(w)});
}
/* খোঁজা লেখাটা এই আয়াতের ঠিক কোন শব্দগুলো — সেই অংশটুকু আয়াতের মূল
   লেখা থেকে কেটে ফেরত দেওয়া হয়, যাতে পৃষ্ঠায় ঠিক সেই অংশেই টিক বসে।
   ভয়েসে বললে বলা অংশটাই সরাসরি আসে (বক্সে পুরো আয়াত বসলেও)। */
function segmentPhraseFor(e,q,voiceSeg){
  if(voiceSeg&&voiceSeg.g===e.g&&voiceSeg.phrase)return voiceSeg.phrase;
  var words=ayahWordList(e);
  var fns=[directNorm,directLoose,function(s){return segNorm(s,2)}];
  for(var f=0;f<fns.length;f++){
    var fn=fns[f],str="",widx=[];
    words.forEach(function(w,wi){
      var n=fn(w).replace(/ /g,"");
      for(var i=0;i<n.length;i++){str+=n[i];widx.push(wi)}
    });
    var c=segCollapse(str,widx);str=c.str;widx=c.keys;
    var qn=segCollapse(fn(q).replace(/ /g,""));
    if(qn.length<3)continue;
    var idx=str.indexOf(qn);
    if(idx>-1)return words.slice(widx[idx],widx[idx+qn.length-1]+1).join(" ");
    if(str.length>=12&&qn.indexOf(str)>-1)return e.ar;
  }
  /* বানানে সামান্য ভুল থাকলে কাছাকাছি শব্দ মিলিয়ে অংশটা আন্দাজ করা —
     তালিকা থেকে আয়াত বেছে নিলেও টিকটা খোঁজা অংশের কাছেই বসবে */
  var qw=directLoose(q).split(" ").filter(function(w){return w});
  var ew=words.map(function(w){return directLoose(w)});
  var used={},matched=0,lo=-1,hi=-1;
  qw.forEach(function(w){
    for(var k=0;k<ew.length;k++){
      if(used[k])continue;
      if(voiceWordMatch(w,ew[k])){used[k]=1;matched++;if(lo<0||k<lo)lo=k;if(k>hi)hi=k;break}
    }
  });
  if(matched>=2&&qw.length&&matched/qw.length>=0.5&&lo>-1)return words.slice(lo,hi+1).join(" ");
  return "";
}
function segFindInLine(page,li,phrase,tier,fromTok,last){
  var toks=hfLineTokens(window.HAFIZI_LINES[page-1][li]);
  var str="",keys=[];
  toks.forEach(function(t,ti){
    if(fromTok&&ti<fromTok)return;
    var n=segNorm(t,tier);
    for(var i=0;i<n.length;i++){str+=n[i];keys.push(ti)}
  });
  var c=segCollapse(str,keys);str=c.str;keys=c.keys;
  var pn=segCollapse(segNorm(phrase,tier));
  if(!pn)return -1;
  var idx=last?str.lastIndexOf(pn):str.indexOf(pn);
  return idx>-1?keys[idx]:-1;
}
function segMarkerTok(page,li,ayahNo){
  var toks=hfLineTokens(window.HAFIZI_LINES[page-1][li]);
  var pat="۝"+arNum(ayahNo);
  for(var i=0;i<toks.length;i++){
    var idx=toks[i].indexOf(pat);
    if(idx>-1&&!/[٠-٩]/.test(toks[i].charAt(idx+pat.length)))return i;
  }
  return -1;
}
/* অংশটা মুসহাফের কোন পৃষ্ঠার কোন লাইনের কোন শব্দগুলোতে আছে তা বের করা।
   খোঁজা হয় শুধু এই আয়াতের সীমানার ভিতরে (আয়াত শুরুর লাইন থেকে পরের
   আয়াত শুরুর লাইন পর্যন্ত), যাতে একই অংশ অন্য আয়াতে থাকলেও ভুল জায়গায়
   টিক না বসে। ফেরত: {marks, tickKey, page, pages} অথবা না পেলে null। */
function locateSegmentMarks(e,phrase){
  if(!phrase||!window.HAFIZI_LINES||!window.HAFIZI_AYAH_LINE||!mushIndex)return null;
  var startLoc=window.HAFIZI_AYAH_LINE[e.g];
  if(!startLoc)return null;
  var endLoc=e.g<6236?window.HAFIZI_AYAH_LINE[e.g+1]:[610,window.HAFIZI_LINES[609].length-1];
  var p0=startLoc[0],p1=endLoc[0],effLine=startLoc[1];
  /* সূরার প্রথম আয়াতের লেখায় বিসমিল্লাহও থাকে — পৃষ্ঠায় সেটা আলাদা লাইনে,
     তাই খোঁজার সীমানা বিসমিল্লাহর লাইন থেকে শুরু হয় */
  if(e.a===1){
    while(effLine>0){
      var lt=hfLineType(window.HAFIZI_LINES[p0-1][effLine-1]);
      if(lt==="bismillah"||lt==="header")effLine--;else break;
    }
  }
  for(var tier=0;tier<=2;tier++){
    var pn=segCollapse(segNorm(phrase,tier));
    if(pn.length<(tier===2?4:3))continue;
    /* আয়াত শুরুর শব্দের অবস্থান — একই লাইনে আগের আয়াতের শেষাংশ থাকলে
       সেটা বাদ দিয়ে, যাতে অংশটা আগের আয়াতে মিলে না যায় */
    var startTok=-1;
    if(e.a>1&&e.g>1){
      var pm=segMarkerTok(p0,effLine,mushIndex[e.g-2].a);
      if(pm>-1&&segFindInLine(p0,effLine,ayahWordList(e).slice(0,2).join(" "),tier,pm+1,false)===pm+1)startTok=pm+1;
    }
    if(startTok<0)startTok=segFindInLine(p0,effLine,ayahWordList(e).slice(0,3).join(" "),tier,0,false);
    /* আয়াত শেষের সীমানা — পরের আয়াতের শব্দ যেন অংশের ভিতরে না আসে */
    var endTok=-1;
    if(e.g<6236){
      var ne=mushIndex[e.g];
      var em=segMarkerTok(endLoc[0],endLoc[1],e.a);
      if(em>-1&&(em+1>=hfLineTokens(window.HAFIZI_LINES[endLoc[0]-1][endLoc[1]]).length
        ||segFindInLine(endLoc[0],endLoc[1],ayahWordList(ne).slice(0,2).join(" "),tier,em+1,false)===em+1))endTok=em+1;
      else endTok=segFindInLine(endLoc[0],endLoc[1],ayahWordList(ne).slice(0,3).join(" "),tier,0,true);
    }
    var str="",keys=[];
    for(var p=p0;p<=p1;p++){
      var lines=window.HAFIZI_LINES[p-1];
      for(var li=0;li<lines.length;li++){
        if(p===p0&&li<effLine)continue;
        if(p===p1&&li>endLoc[1])continue;
        if(hfLineType(lines[li])==="header")continue;
        var toks=hfLineTokens(lines[li]);
        for(var ti=0;ti<toks.length;ti++){
          if(p===p0&&li===effLine&&startTok>-1&&ti<startTok)continue;
          if(e.g<6236&&p===endLoc[0]&&li===endLoc[1]&&endTok>-1&&ti>=endTok)continue;
          var n=segNorm(toks[ti],tier);
          for(var i=0;i<n.length;i++){str+=n[i];keys.push(p+":"+li+":"+ti)}
        }
      }
    }
    var c=segCollapse(str,keys);str=c.str;keys=c.keys;
    var idx=str.indexOf(pn);
    if(idx>-1){
      var marks={},pages={};
      for(var j=idx;j<idx+pn.length;j++){marks[keys[j]]=1;pages[keys[j].split(":")[0]]=1}
      return {marks:marks,tickKey:keys[idx],page:+keys[idx].split(":")[0],pages:pages};
    }
  }
  return null;
}
function openDirectAyah(){
  /* শুনতে থাকা অবস্থায় “আয়াতের পৃষ্ঠাটি খুলুন” চাপলে শোনা শেষ হয়ে বলা
     আয়াত/অংশটাই বসে সরাসরি তার পৃষ্ঠা খুলবে — মুশাব্বাহর “খুঁজুন”-এর মতোই */
  if(mushListening&&mushVoiceTarget==="direct"){finishMushVoice();return}
  var raw=(document.getElementById("mushDirectQuery").value||"").trim();
  var info=document.getElementById("mushDirectInfo"),box=document.getElementById("mushDirectResults");
  box.innerHTML="";
  if(!raw){info.textContent="আগে উপরের বক্সে আয়াতটি বা লম্বা আয়াতের যেই অংশটা খুঁজছেন সেটা আরবিতে লিখুন, অথবা মাইক্রোফোনে সেই অংশটা তেলাওয়াত করে বলুন।";return}
  var q=directNorm(raw);
  if(q.replace(/ /g,"").length<4){info.textContent="আরেকটু পুরো করে লিখুন/বলুন — অন্তত কয়েকটি শব্দ হলেই ঠিক অংশটা টিক-মার্কসহ পাওয়া যাবে।";return}
  /* ভয়েসে বলা অংশটা তখনই ব্যবহার হবে যখন বক্সের লেখা বদলানো হয়নি —
     লেখা বদলে ফেললে টিক বসবে নতুন লেখা অংশ অনুযায়ীই */
  var voiceSeg=(directVoiceSeg&&directVoiceSeg.boxText===raw)?directVoiceSeg:null;
  if(!voiceSeg)directVoiceSeg=null;
  info.textContent="আয়াত/অংশটি খুঁজছি…";
  ensureMushIndex(function(ok){
    if(!ok){info.textContent="কুরআনের লেখা লোড করা যায়নি — আবার চেষ্টা করুন।";return}
    loadDataFile("assets/quran-hafizi.js","HAFIZI_LINES",function(){
      doDirectAyahSearch(q,info,box,voiceSeg);
    });
  });
}
function doDirectAyahSearch(q,info,box,voiceSeg){
  directLastQuery=q;directLastVoiceSeg=voiceSeg||null;directSegCache={};
  /* আগে হুবহু পুরো আয়াতের মিল (সব ধাপে), তারপর আংশিক মিল — নইলে পুরো
     আয়াতুল কুরসি লিখলেও তার শুরুর অংশটুকুই যে আয়াত (আলে ইমরান ২) সেটি
     আগে এসে ভুল পৃষ্ঠা খুলে যেত। আংশিক মিল মানেই লম্বা আয়াতের মাঝখানের
     অংশ — তখন টিক বসবে ঠিক সেই অংশের উপরেই। */
  var spaceless=function(s){return directLoose(s).replace(/ /g,"")};
  var hits=findDirectExact(q,directNorm);
  if(!hits.length)hits=findDirectExact(q,directLoose);
  if(!hits.length)hits=findDirectExact(q,spaceless);
  if(!hits.length)hits=findDirectContains(q,directNorm);
  if(!hits.length)hits=findDirectContains(q,directLoose);
  if(!hits.length)hits=findDirectContains(q,spaceless);
  /* শেষ ধাপে শুধু ব্যঞ্জন-কাঠামো মিলিয়ে — সাধারণ বানানে লেখা মাঝখানের
     অংশও (যেমন إحداهما বনাম মুসহাফের إِحْدَىٰهُمَا) যেন সরাসরি মিলে যায় */
  if(!hits.length&&segNorm(q,2).length>=12)hits=findDirectContains(q,function(x){return segNorm(x,2)});
  if(hits.length===1){info.textContent="";openDirectAyahPage(hits[0],segmentPhraseFor(hits[0],q,voiceSeg));return}
  if(hits.length>1){
    info.textContent="এই আয়াত/অংশটি কুরআনে "+bn(hits.length)+" জায়গায় আছে — কোনটির পৃষ্ঠা খুলবেন, বেছে নিন:";
    renderDirectResults(hits.slice(0,60),box);
    return;
  }
  /* হুবহু মিল না পেলে কাছাকাছি আয়াতগুলো দেখানো — ভুল পৃষ্ঠা নিজে থেকে খোলা হয় না */
  var qw=directLoose(q).split(" "),scored=[];
  mushIndex.forEach(function(e){
    var ew=directLoose(e.ar).split(" ");
    var set={};ew.forEach(function(w){set[w]=1});
    var hit=0;qw.forEach(function(w){if(set[w])hit++});
    var score=hit/Math.max(qw.length,ew.length);
    if(score>=0.55)scored.push({e:e,score:score});
  });
  scored.sort(function(x,y){return y.score-x.score});
  if(scored.length){
    info.textContent="হুবহু এই আয়াত/অংশটি পাওয়া যায়নি — বানান মিলিয়ে দেখুন। কাছাকাছি আয়াতগুলো থেকে বেছে নিলে সেই পৃষ্ঠায় খোঁজা অংশে টিক-মার্কসহ খুলবে:";
    renderDirectResults(scored.slice(0,12).map(function(x){return x.e}),box);
  }else{
    info.textContent="এই আয়াত/অংশটি পাওয়া যায়নি — বানান ঠিক করে আবার লিখুন বা বলুন। হরকত ছাড়া লিখলেও চলবে, লম্বা আয়াতের মাঝখানের অংশ হলেও চলবে।";
  }
}
function renderDirectResults(list,box){
  box.innerHTML=list.map(function(e){
    var s=SURAHS[e.s-1];
    /* তালিকাতেই খোঁজা অংশটা যে পৃষ্ঠায় আছে সেই পৃষ্ঠা দেখানো হয় —
       অংশটা আয়াতের শুরুর পৃষ্ঠা থেকে অন্য পৃষ্ঠায় হলেও */
    var phrase=segmentPhraseFor(e,directLastQuery,directLastVoiceSeg);
    var loc=(phrase&&window.HAFIZI_LINES)?locateSegmentMarks(e,phrase):null;
    directSegCache[e.g]={phrase:phrase,loc:loc};
    var info=directInfoText(e,loc?loc.page:null);
    return '<button class="mush-result" onclick="openDirectAyahByGlobal('+e.g+')" aria-label="'+esc(info)+'">'
      +'<span class="mr-head"><b>'+bn(e.s)+". "+esc(s[2])+'</b><span class="mr-ayah">আয়াত '+bn(e.a)+'</span></span>'
      +'<span class="mr-ar arabic">'+esc(e.ar)+'</span>'
      +'<span class="mr-meta">✓ '+esc(info)+'</span>'
      +'</button>';
  }).join("");
}
function openDirectAyahByGlobal(g){
  for(var i=0;i<mushIndex.length;i++){
    if(mushIndex[i].g===g){
      var c=directSegCache[g];
      if(c)openDirectAyahPage(mushIndex[i],c.phrase,c.loc,true);
      else openDirectAyahPage(mushIndex[i],segmentPhraseFor(mushIndex[i],directLastQuery,directLastVoiceSeg));
      return;
    }
  }
}
function openDirectAyahPage(e,phrase,loc,locReady){
  go("reader");
  showReaderUI(true);
  document.getElementById("mushafPageHost").innerHTML='<div class="loading">হাফেজি মুসহাফের পাতা তৈরি হচ্ছে…</div>';
  bindMushafSwipe();
  loadDataFile("assets/quran-hafizi.js","HAFIZI_LINES",function(){
    if(!window.HAFIZI_LINES||!window.HAFIZI_PAGE_STARTS){
      toast("পৃষ্ঠাটি খোলা যায়নি — আবার চেষ্টা করুন");
      goBack("mushabbah");
      return;
    }
    /* টিক-মার্ক খোঁজা অংশের উপরেই: অংশটা যে পৃষ্ঠায় শুরু হয়েছে সেই
       পৃষ্ঠাটাই খোলে (আয়াতের শুরুর পৃষ্ঠা নয়), অংশের শব্দগুলো হাইলাইট
       হয় আর অংশের শুরুতেই ✓ টিক বসে। অংশটা কোনো কারণে পৃষ্ঠায় না
       মিললে আগের মতো আয়াতের লাইনে টিক বসে। */
    var segLoc=locReady?loc:(phrase?locateSegmentMarks(e,phrase):null);
    mushaf.target=e.g;
    mushaf.tick=e.g;
    var page;
    if(segLoc){
      mushaf.segMarks=segLoc.marks;mushaf.segTickKey=segLoc.tickKey;mushaf.segPages=segLoc.pages;
      page=segLoc.page;
    }else{
      clearMushafSeg();
      page=pageOfGlobal(e.g);
    }
    renderMushafPage(page,0);
    toast("✓ "+directInfoText(e,segLoc?segLoc.page:null)
      +(segLoc&&phrase&&phrase!==e.ar?" · খোঁজা অংশে ✓ টিক-মার্ক":""));
  });
}

/* =============== AUDIO =============== */
function fillAudioSelects(){
  var r=document.getElementById("reciterSel"),r2=document.getElementById("setReciter");
  RECITERS.forEach(function(x){r.innerHTML+='<option value="'+x[0]+'">'+x[1]+'</option>';r2.innerHTML+='<option value="'+x[0]+'">'+x[1]+'</option>'});
  var sel=document.getElementById("audioSurahSel");
  SURAHS.forEach(function(s){sel.innerHTML+='<option value="'+s[0]+'">'+bn(s[0])+'. '+s[2]+' ('+bn(s[4])+' আয়াত)</option>'});
}
function syncReciter(){document.getElementById("reciterSel").value=state.audio.reciter;document.getElementById("setReciter").value=state.audio.reciter;if(typeof refreshOfflineUI==="function")refreshOfflineUI()}
/* =============== তিলাওয়াত যেখানে থেমেছিল — মনে রাখা ও সেখান থেকে আবার চালু ===============
   সূরার অডিও চলাকালীন কোন সূরায়, কত সেকেন্ডে (আনুমানিক কোন আয়াতে) থেমেছিল, তা ফোনে
   সংরক্ষিত থাকে (নামাজের সংরক্ষিত সময়ের মতোই)। আয়াত-অডিও শুনলে সেই আয়াতটাই সংরক্ষিত হয়।
   অ্যাপ বন্ধ করে বেরিয়ে গেলেও ফিরে এলে তিলাওয়াত পেইজে “চালিয়ে যান” কার্ডে সেই জায়গা দেখাবে। */
var TILAWAT_KEY="quranAppTilawatResumeV1";
var tilawatResume=null;
var tilawatLastSave=0;
var tilawatPendingSeek=0;
function fmtClock(sec){
  sec=Math.max(0,Math.floor(sec||0));
  var m=Math.floor(sec/60),s=sec%60;
  return bn(m)+":"+(s<10?"০":"")+bn(s);
}
function loadTilawatResume(){
  try{
    var raw=localStorage.getItem(TILAWAT_KEY);if(!raw){tilawatResume=null;return null}
    var r=JSON.parse(raw);
    if(!r||!r.surah||r.surah<1||r.surah>114){tilawatResume=null;return null}
    tilawatResume=r;return r;
  }catch(e){tilawatResume=null;return null}
}
function storeTilawatResume(updateUI){
  try{localStorage.setItem(TILAWAT_KEY,JSON.stringify(tilawatResume))}catch(e){}
  if(updateUI)renderResumeCard();
}
function saveSurahPosition(force,updateUI){
  var p=document.getElementById("surahPlayer");if(!p)return;
  var n=state.audio.currentSurah;if(!n){
    var sel=document.getElementById("audioSurahSel");if(sel&&sel.value)n=+sel.value;else return;
  }
  var t=p.currentTime||0,d=p.duration||0;
  if(d&&t>=d-1.5)return;
  if(t<1&&!force)return;
  var now=Date.now();
  if(!force&&now-tilawatLastSave<2500)return;
  tilawatLastSave=now;
  var total=SURAHS[n-1][4];
  var ayahEst=d?Math.min(total,Math.floor(t/d*total)+1):null;
  tilawatResume={type:"surah",surah:n,ayah:ayahEst,time:Math.round(t*10)/10,duration:d||0,reciter:state.audio.reciter,updatedAt:now};
  storeTilawatResume(updateUI);
}
function saveAyahPosition(globalNo){
  if(typeof SURAH_FIRST_GLOBAL==="undefined"||!SURAH_FIRST_GLOBAL.length)return;
  var sn=surahOfGlobal(globalNo);
  var an=globalNo-SURAH_FIRST_GLOBAL[sn-1]+1;
  tilawatResume={type:"ayah",surah:sn,ayah:an,globalNo:globalNo,time:0,duration:0,reciter:state.audio.reciter,updatedAt:Date.now()};
  tilawatLastSave=Date.now();
  storeTilawatResume(true);
}
function clearTilawatResume(notify){
  tilawatResume=null;tilawatPendingSeek=0;
  try{localStorage.removeItem(TILAWAT_KEY)}catch(e){}
  renderResumeCard();
  if(notify)toast("থেমে থাকা তিলাওয়াতের জায়গা মোছা হয়েছে");
}
function renderResumeCard(){
  var card=document.getElementById("resumeCard");if(!card)return;
  var r=tilawatResume;
  if(!r){card.style.display="none";return}
  if(r.type==="surah"&&(!r.time||r.time<5)){card.style.display="none";return}
  var s=SURAHS[r.surah-1];if(!s){card.style.display="none";return}
  var rec=RECITERS.filter(function(x){return x[0]===r.reciter})[0];
  var detail=document.getElementById("resumeDetail");
  var meta=document.getElementById("resumeMeta");
  if(r.type==="ayah"){
    detail.textContent="সূরা "+s[2]+" · আয়াত "+bn(r.ayah||1)+" — এই আয়াত থেকে থেমেছিলে।";
  }else{
    detail.textContent="সূরা "+s[2]+" · "+fmtClock(r.time)+" মিনিটে থেমেছিলে"+(r.ayah?(" · আনুমানিক আয়াত "+bn(r.ayah)):"")+"।";
  }
  meta.textContent=(rec?("কারি: "+rec[1]+" · "):"")+"জায়গাটা এই ডিভাইসে সংরক্ষিত আছে — চালিয়ে যান চাপলেই ঠিক সেখান থেকে তিলাওয়াত শুরু হবে।";
  card.style.display="block";
}
function resumeTilawat(){
  var r=tilawatResume||loadTilawatResume();
  if(!r){toast("সংরক্ষিত কোনো জায়গা পাওয়া যায়নি");return}
  if(r.reciter){state.audio.reciter=r.reciter;syncReciter();var rs=document.getElementById("reciterSel");if(rs)rs.value=r.reciter}
  if(r.type==="ayah"&&r.globalNo){
    openSurah(r.surah,r.ayah||1);
    toast("যেখানে থেমেছিলে — সূরা "+SURAHS[r.surah-1][2]+", আয়াত "+bn(r.ayah||1)+" থেকে চালু হচ্ছে");
    setTimeout(function(){playAyah(r.globalNo,null)},700);
    return;
  }
  var sel=document.getElementById("audioSurahSel");if(sel)sel.value=r.surah;
  tilawatPendingSeek=r.time||0;
  playAudioSurah(true);
}
/* =============== অফলাইন অডিও — সূরাভিত্তিক ডাউনলোড ===============
   পুরো কুরআনের অডিও একসাথে অনেক বড়, তাই প্রতিটি সূরার অডিও আলাদা করে ডাউনলোড হয়।
   একবার ডাউনলোডে দুই ধাপে নামে: প্রথমে পুরো সূরার তিলাওয়াত ফাইল, তারপর সেই সূরার
   প্রতিটি আয়াতের ছোট অডিও ফাইল — ফলে তিলাওয়াত ও আয়াত-বাই-আয়াত অডিও দুটোই অফলাইনে চলে।
   ইন্টারনেট থাকতে ডাউনলোড চাপলে অডিও ফাইলগুলো ব্রাউজার/অ্যাপের ক্যাশ স্টোরেজে এই ফোনেই
   সংরক্ষিত থাকে; পরে প্লেয়ারে সেই সূরা চালালে বা পড়ার পেইজে আয়াতের অডিও চাপলে প্রথমে
   ক্যাশ খোঁজা হয় — পাওয়া গেলে ইন্টারনেট ছাড়াই অফলাইন কপি থেকে চলে। কোন সূরাগুলো
   ডাউনলোড করা আছে তার তালিকা (কারি + সূরা + আকার) localStorage-এ থাকে, আর ডাউনলোড করা
   সূরায় “✓ অফলাইন” চিহ্ন দেখায় — ড্রপডাউন, বেছে-নেওয়া সূরার বাক্স ও নিচের তালিকা,
   তিন জায়গাতেই। */
var AUDIO_CACHE_NAME="quran-surah-audio-v1";
var OFFLINE_AUDIO_KEY="quranAppOfflineAudioV1";
var offlineManifest={};
var currentPlayKey=null,currentObjUrl=null;
var dlState=null;
function surahAudioUrl(reciter,n){return "https://cdn.islamic.network/quran/audio-surah/128/"+reciter+"/"+n+".mp3"}
/* ডাউনলোডের উৎস: islamic.network-এর CDN ব্রাউজারকে ফাইলের বাইট পড়তে দেয় না (CORS নেই),
   তাই ডাউনলোড আসে CORS-অনুমতিপ্রাপ্ত আয়না (mirror) থেকে — একই কারি, একই সূরা।
   যাচাই করা (নভেম্বর ২০২৬): প্রতিটি ঠিকানা থেকে আসল MP3 পাওয়া গেছে। ক্যাশে ফাইলটি
   surahAudioUrl ঠিকানার নামেই রাখা হয়, যাতে প্লেয়ারের বাকি হিসাব একই থাকে। */
var RECITER_DL={"ar.alafasy":"https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/","ar.abdulbasitmurattal":"https://download.quranicaudio.com/quran/abdul_basit_murattal/","ar.abdullahbasfar":"https://download.quranicaudio.com/quran/abdullaah_basfar/","ar.ahmedajamy":"https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/"};
function pad3(n){return ("00"+n).slice(-3)}
function surahDownloadUrl(reciter,n){var base=RECITER_DL[reciter];return base?(base+pad3(n)+".mp3"):surahAudioUrl(reciter,n)}
/* আয়াত-বাই-আয়াত অডিওর ডাউনলোড উৎস: everyayah.com (CORS-অনুমতিপ্রাপ্ত, যাচাই করা নভেম্বর ২০২৬) —
   প্রতিটি কারির আলাদা ফোল্ডার, ফাইলের নাম SSSAAA.mp3 (সূরা ও আয়াতের ৩-অঙ্কের নম্বর)।
   ক্যাশে ফাইলটি আয়াতের মূল CDN ঠিকানার নামেই রাখা হয়, যাতে প্লেয়ারের হিসাব একই থাকে। */
var RECITER_AYAH_DL={"ar.alafasy":"https://everyayah.com/data/Alafasy_128kbps/","ar.abdulbasitmurattal":"https://everyayah.com/data/Abdul_Basit_Murattal_64kbps/","ar.abdullahbasfar":"https://everyayah.com/data/Abdullah_Basfar_64kbps/","ar.ahmedajamy":"https://everyayah.com/data/Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net/"};
function ayahAudioUrl(reciter,globalNo){return "https://cdn.islamic.network/quran/audio/128/"+reciter+"/"+globalNo+".mp3"}
function ayahDownloadUrl(reciter,surah,ayah){var base=RECITER_AYAH_DL[reciter];return base?(base+pad3(surah)+pad3(ayah)+".mp3"):ayahAudioUrl(reciter,SURAH_FIRST_GLOBAL[surah-1]+ayah-1)}
function offlineKey(reciter,n){return reciter+"|"+n}
function loadOfflineManifest(){try{var m=JSON.parse(localStorage.getItem(OFFLINE_AUDIO_KEY)||"{}");offlineManifest=(m&&typeof m==="object")?m:{}}catch(e){offlineManifest={}}}
function saveOfflineManifest(){try{localStorage.setItem(OFFLINE_AUDIO_KEY,JSON.stringify(offlineManifest))}catch(e){}}
loadOfflineManifest();
function isDownloaded(n,reciter){return !!offlineManifest[offlineKey(reciter||state.audio.reciter,n)]}
function fmtSize(bytes){if(!bytes)return"";var mb=bytes/1048576;return bn(mb>=100?String(Math.round(mb)):String(Math.round(mb*10)/10))+" MB"}
function offlineSupport(){return ("caches" in window)&&("fetch" in window)}
function getOfflineObjectUrl(reciter,n){
  return new Promise(function(resolve){
    if(!isDownloaded(n,reciter)||!("caches" in window)){resolve(null);return}
    if(currentPlayKey===offlineKey(reciter,n)&&currentObjUrl){resolve(currentObjUrl);return}
    caches.open(AUDIO_CACHE_NAME).then(function(cache){return cache.match(surahAudioUrl(reciter,n))}).then(function(resp){
      if(!resp){resolve(null);return}
      resp.blob().then(function(blob){resolve(URL.createObjectURL(blob))}).catch(function(){resolve(null)});
    }).catch(function(){resolve(null)});
  });
}
function setDlProgress(pct,text){
  var wrap=document.getElementById("dlProg"),bar=document.getElementById("dlProgBar"),tx=document.getElementById("dlProgText");
  if(pct==null){if(wrap)wrap.style.display="none";if(bar)bar.style.width="0%";if(tx)tx.textContent=text||"";return}
  if(wrap)wrap.style.display="block";if(bar)bar.style.width=pct+"%";if(tx)tx.textContent=text||"";
  if(dlState){
    var rb=document.getElementById("dlBtn-"+dlState.n);if(rb)rb.textContent="⏳ "+bn(pct)+"%";
    var sel=document.getElementById("audioSurahSel"),sb=document.getElementById("selDlBtn");
    if(sb&&sel&&+sel.value===dlState.n&&state.audio.reciter===dlState.reciter){sb.textContent="⏳ ডাউনলোড হচ্ছে… "+bn(pct)+"%";sb.disabled=true}
  }
}
function downloadSurahAudio(n){
  var reciter=state.audio.reciter,key=offlineKey(reciter,n),url=surahAudioUrl(reciter,n);
  if(isDownloaded(n,reciter)){toast("এই সূরাটি আগেই ডাউনলোড করা আছে — অফলাইনেই শোনা যাবে");return}
  if(dlState){toast("একটি ডাউনলোড চলছে — শেষ হলে আবার চাপ দিন");return}
  if(!offlineSupport()){toast("এই ব্রাউজারে অফলাইন ডাউনলোড হয় না — Chrome বা অ্যাপে খুলে চেষ্টা করুন");return}
  if(navigator.onLine===false){toast("এখন ইন্টারনেট নেই — ইন্টারনেট থাকতে ডাউনলোড করুন");return}
  dlState={n:n,reciter:reciter,pct:0};
  refreshOfflineUI();
  setDlProgress(0,"ডাউনলোড শুরু হচ্ছে: সূরা "+SURAHS[n-1][2]+"…");
  function fetchAudioBlob(srcUrl){
    return fetch(srcUrl).then(function(resp){
      if(!resp.ok)throw new Error("http "+resp.status);
      var total=+resp.headers.get("Content-Length")||0;
      if(!resp.body||!resp.body.getReader){return resp.blob()}
      var reader=resp.body.getReader();var chunks=[];var received=0;var lastUi=0;
      function pump(){
        return reader.read().then(function(r){
          if(r.done)return new Blob(chunks,{type:"audio/mpeg"});
          chunks.push(r.value);received+=r.value.length;
          var pct=total?Math.min(99,Math.floor(received/total*100)):0;
          var disp=Math.floor(pct/2);
          if(dlState)dlState.pct=disp;
          var now=Date.now();
          if(now-lastUi>150){lastUi=now;setDlProgress(disp,"ডাউনলোড হচ্ছে (তিলাওয়াত): সূরা "+SURAHS[n-1][2]+" — মোট "+bn(disp)+"%"+(total?(" ("+fmtSize(received)+" / "+fmtSize(total)+")"):""))}
          return pump();
        });
      }
      return pump();
    });
  }
  var dlUrl=surahDownloadUrl(reciter,n);
  fetchAudioBlob(dlUrl).catch(function(){return fetchAudioBlob(url)}).then(function(blob){
    if(!blob||blob.size<10000)throw new Error("empty");
    return caches.open(AUDIO_CACHE_NAME).then(function(cache){
      return cache.put(url,new Response(blob,{headers:{"Content-Type":"audio/mpeg"}})).then(function(){
        return downloadAyahSet(cache,reciter,n,blob.size);
      });
    }).then(function(res){
      offlineManifest[key]={size:res.total,ayahs:res.ok,at:Date.now()};
      saveOfflineManifest();
      dlState=null;setDlProgress(null,"");
      refreshOfflineUI();
      toast("✓ ডাউনলোড হয়েছে — সূরা "+SURAHS[n-1][2]+"-এর তিলাওয়াত ও আয়াত-অডিও এখন ইন্টারনেট ছাড়াই চলবে"+(res.ok<res.count?(" (আয়াত-অডিও "+bn(res.ok)+"/"+bn(res.count)+")"):""));
    });
  }).catch(function(){
    dlState=null;setDlProgress(null,"");
    refreshOfflineUI();
    toast("ডাউনলোড হয়নি — ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন");
  });
}
/* ডাউনলোডের দ্বিতীয় ধাপ: সূরার প্রতিটি আয়াতের ছোট অডিও ফাইলও একই ক্যাশে রাখা হয়, যাতে
   পড়ার পেইজের আয়াত-বাই-আয়াত অডিও অফলাইনেও চলে। কোনো একটি ফাইল না নামলে সেটি বাদ দিয়ে
   বাকিগুলো চলতে থাকে — অনলাইনে থাকলে সেই আয়াতটি আগের মতো স্ট্রিমিংয়েই শোনা যাবে। */
function downloadAyahSet(cache,reciter,n,baseSize){
  var count=SURAHS[n-1][4],first=SURAH_FIRST_GLOBAL[n-1],ok=0,total=baseSize,done=0,lastUi=0;
  var chain=Promise.resolve();
  function step(a){
    chain=chain.then(function(){
      var keyUrl=ayahAudioUrl(reciter,first+a-1);
      return cache.match(keyUrl).then(function(hit){
        if(hit){ok++;return null}
        return fetch(ayahDownloadUrl(reciter,n,a)).then(function(resp){
          if(!resp.ok)throw new Error("http "+resp.status);
          return resp.blob();
        }).then(function(b){
          if(!b||b.size<2000)throw new Error("empty");
          total+=b.size;ok++;
          return cache.put(keyUrl,new Response(b,{headers:{"Content-Type":"audio/mpeg"}}));
        }).catch(function(){});
      }).then(function(){
        done++;
        var now=Date.now();
        if(now-lastUi>200||done===count){lastUi=now;var disp=50+Math.floor(done/count*50);if(dlState)dlState.pct=disp;setDlProgress(disp,"ডাউনলোড হচ্ছে (আয়াত-অডিও "+bn(done)+"/"+bn(count)+"): সূরা "+SURAHS[n-1][2]+" — মোট "+bn(disp)+"%")}
      });
    });
  }
  for(var a=1;a<=count;a++)step(a);
  return chain.then(function(){return{ok:ok,count:count,total:total}});
}
function deleteSurahAudio(n,reciter){
  reciter=reciter||state.audio.reciter;
  var key=offlineKey(reciter,n),url=surahAudioUrl(reciter,n);
  function done(){delete offlineManifest[key];saveOfflineManifest();refreshOfflineUI();toast("সূরা "+SURAHS[n-1][2]+"-এর অফলাইন অডিও মোছা হয়েছে")}
  if("caches" in window){
    caches.open(AUDIO_CACHE_NAME).then(function(c){
      var jobs=[c.delete(url)];
      var first=SURAH_FIRST_GLOBAL[n-1],count=SURAHS[n-1][4];
      for(var a=1;a<=count;a++)jobs.push(c.delete(ayahAudioUrl(reciter,first+a-1)));
      return Promise.all(jobs);
    }).then(done).catch(done);
  }
  else done();
}
function deleteAllOffline(){
  if(!Object.keys(offlineManifest).length){toast("কোনো অফলাইন অডিও ডাউনলোড করা নেই");return}
  function done(){offlineManifest={};saveOfflineManifest();refreshOfflineUI();toast("সব অফলাইন অডিও মোছা হয়েছে")}
  if("caches" in window){caches.delete(AUDIO_CACHE_NAME).then(done).catch(done)}
  else done();
}
function downloadSelectedSurah(){downloadSurahAudio(+document.getElementById("audioSurahSel").value)}
function deleteSelectedSurah(){deleteSurahAudio(+document.getElementById("audioSurahSel").value)}
function playDownloadedSurah(n){
  document.getElementById("audioSurahSel").value=n;updateSelDlUI();
  window.scrollTo({top:0,behavior:"smooth"});
  playAudioSurah();
}
function updateSelDlUI(){
  var sel=document.getElementById("audioSurahSel");if(!sel||!sel.value)return;
  var n=+sel.value,reciter=state.audio.reciter;
  var btn=document.getElementById("selDlBtn"),del=document.getElementById("selDlDel"),badge=document.getElementById("selDlBadge"),st=document.getElementById("selDlStatus");
  if(!btn||!st)return;
  var info=offlineManifest[offlineKey(reciter,n)];
  var busy=!!(dlState&&dlState.n===n&&dlState.reciter===reciter);
  if(info){
    btn.style.display="none";del.style.display="";badge.style.display="";
    st.textContent="এই সূরাটি এই ফোনে সংরক্ষিত আছে ("+fmtSize(info.size)+") — পুরো তিলাওয়াত ও আয়াত-বাই-আয়াত অডিও ইন্টারনেট ছাড়াই শোনা যাবে।";
  }else{
    btn.style.display="";del.style.display="none";badge.style.display="none";
    btn.disabled=!!dlState;
    btn.textContent=busy?("⏳ ডাউনলোড হচ্ছে… "+bn(dlState.pct||0)+"%"):"⬇ অফলাইনের জন্য ডাউনলোড";
    st.textContent="ইন্টারনেট থাকতে ডাউনলোড করে রাখলে এই সূরার পুরো তিলাওয়াত ও আয়াত-বাই-আয়াত অডিও — দুটোই পরে ইন্টারনেট ছাড়াই শোনা যাবে।";
  }
}
function refreshOfflineUI(){
  updateSelDlUI();
  var sel=document.getElementById("audioSurahSel");
  if(sel){for(var i=0;i<sel.options.length;i++){var s=SURAHS[i];if(!s)continue;sel.options[i].textContent=bn(s[0])+". "+s[2]+" ("+bn(s[4])+" আয়াত)"+(isDownloaded(s[0])?" ✓ অফলাইন":"")}}
  renderOfflineList();
}
function renderOfflineList(){
  var list=document.getElementById("dlList");if(!list)return;
  var reciter=state.audio.reciter;
  var count=0,total=0;
  Object.keys(offlineManifest).forEach(function(k){if(k.indexOf(reciter+"|")===0){count++;total+=offlineManifest[k].size||0}});
  var sum=document.getElementById("dlSummary");
  if(sum)sum.textContent=count?("বর্তমান কারির কণ্ঠে "+bn(count)+"টি সূরা অফলাইনে আছে · মোট "+fmtSize(total)):("বর্তমান কারির কণ্ঠে এখনো কোনো সূরা ডাউনলোড হয়নি।");
  var delAll=document.getElementById("dlDeleteAll");if(delAll)delAll.style.display=Object.keys(offlineManifest).length?"":"none";
  list.innerHTML=SURAHS.map(function(s){
    var n=s[0],info=offlineManifest[offlineKey(reciter,n)];
    var busy=!!(dlState&&dlState.n===n&&dlState.reciter===reciter);
    var right;
    if(info){
      right='<span class="dl-badge">✓ অফলাইন</span><span class="dl-actions"><button class="dl-btn ghost" onclick="playDownloadedSurah('+n+')">▶ শুনুন</button><button class="dl-btn danger" onclick="deleteSurahAudio('+n+')">মুছুন</button></span>';
    }else{
      right='<span class="dl-actions"><button class="dl-btn" id="dlBtn-'+n+'"'+(dlState?" disabled":"")+' onclick="downloadSurahAudio('+n+')">'+(busy?("⏳ "+bn(dlState.pct||0)+"%"):"⬇ অফলাইনের জন্য ডাউনলোড")+'</button></span>';
    }
    return '<div class="dl-row"><span class="num-badge"><span>'+bn(n)+'</span></span><span class="nm"><b>'+bn(n)+'. '+esc(s[2])+'</b><small>'+bn(s[4])+' আয়াত · '+esc(s[5])+(info?(" · "+fmtSize(info.size)+(info.ayahs?" · আয়াত-অডিওসহ":"")):"")+'</small></span>'+right+'</div>';
  }).join("");
}
/* ক্যাশ থেকে কোনো ফাইল মুছে গিয়ে থাকলে তালিকা থেকে তার “অফলাইন” চিহ্নও সরিয়ে ফেলা */
function verifyOfflineCache(){
  if(!("caches" in window))return;
  var keys=Object.keys(offlineManifest);if(!keys.length)return;
  caches.open(AUDIO_CACHE_NAME).then(function(cache){
    var missing=[];
    return Promise.all(keys.map(function(k){
      var parts=k.split("|");
      return cache.match(surahAudioUrl(parts[0],+parts[1])).then(function(r){if(!r){delete offlineManifest[k];missing.push(parts)}});
    })).then(function(){
      /* পুরো সূরার ফাইল না থাকলে তার আয়াত-ফাইলগুলোও ক্যাশ থেকে সরিয়ে ফেলা হয় */
      var jobs=[];
      missing.forEach(function(parts){
        var n=+parts[1],first=SURAH_FIRST_GLOBAL[n-1],count=SURAHS[n-1][4];
        for(var a=1;a<=count;a++)jobs.push(cache.delete(ayahAudioUrl(parts[0],first+a-1)));
      });
      return Promise.all(jobs);
    });
  }).then(function(){saveOfflineManifest();refreshOfflineUI()}).catch(function(){});
}
function playAudioSurah(fromResume){
  var n=+document.getElementById("audioSurahSel").value;state.audio.currentSurah=n;
  var p=document.getElementById("surahPlayer");
  var seekTo=fromResume?(tilawatPendingSeek||0):0;
  tilawatPendingSeek=0;
  if(!fromResume){tilawatLastSave=0}
  var reciter=state.audio.reciter;
  var url=surahAudioUrl(reciter,n);
  var key=offlineKey(reciter,n);
  var rec=RECITERS.filter(function(x){return x[0]===reciter})[0];
  function startWith(src,isOffline){
    document.getElementById("nowPlaying").textContent=(isOffline?"📴 অফলাইন থেকে চলছে: ":"এখন চলছে: ")+(fromResume&&seekTo>0?("যেখানে থেমেছিলে সেখান থেকে ("+fmtClock(seekTo)+") — "):"")+"সূরা "+SURAHS[n-1][2]+" — "+(rec?rec[1]:"");
    function seekAndPlay(){
      if(seekTo>0&&p.duration&&seekTo<p.duration-1){try{p.currentTime=seekTo}catch(e){}}
      else if(seekTo===0&&p.readyState>=1){try{p.currentTime=0}catch(e){}}
      p.playbackRate=state.audio.speed;
      var pr=p.play();if(pr&&pr.catch)pr.catch(function(){});
      if(seekTo>0){tilawatResume={type:"surah",surah:n,ayah:tilawatResume&&tilawatResume.surah===n?tilawatResume.ayah:null,time:seekTo,duration:p.duration||0,reciter:reciter,updatedAt:Date.now()};storeTilawatResume(false)}
    }
    var reuse=currentPlayKey===key&&p.src&&p.readyState>=1&&((isOffline&&!!currentObjUrl)||(!isOffline&&!currentObjUrl));
    if(reuse){seekAndPlay();return}
    if(currentObjUrl){try{URL.revokeObjectURL(currentObjUrl)}catch(e){}currentObjUrl=null}
    currentPlayKey=key;
    if(isOffline)currentObjUrl=src;
    p.src=src;p.playbackRate=state.audio.speed;
    if(seekTo>0){
      var done=false;
      var onMeta=function(){if(done)return;done=true;p.removeEventListener("loadedmetadata",onMeta);seekAndPlay()};
      p.addEventListener("loadedmetadata",onMeta);
      setTimeout(function(){if(!done){done=true;p.removeEventListener("loadedmetadata",onMeta);seekAndPlay()}},4000);
    }else{
      var pr2=p.play();if(pr2&&pr2.catch)pr2.catch(function(){});
    }
  }
  /* প্রথমে অফলাইন কপি খোঁজা হয় — ডাউনলোড করা থাকলে ইন্টারনেট ছাড়াই চলবে */
  getOfflineObjectUrl(reciter,n).then(function(objUrl){
    if(objUrl)startWith(objUrl,true);else startWith(url,false);
  });
}
function setSpeed(v){state.audio.speed=+v;document.getElementById("speedLabel").textContent=v+"x";document.getElementById("surahPlayer").playbackRate=+v;ayahAudio.playbackRate=+v}
document.addEventListener("DOMContentLoaded",function(){
  var player=document.getElementById("surahPlayer");
  player.addEventListener("timeupdate",function(){saveSurahPosition(false,false)});
  player.addEventListener("pause",function(){saveSurahPosition(true,true)});
  player.addEventListener("seeked",function(){saveSurahPosition(true,false)});
  player.addEventListener("ended",function(){
    if(state.audio.autoNext&&state.audio.currentSurah&&state.audio.currentSurah<114){
      document.getElementById("audioSurahSel").value=state.audio.currentSurah+1;playAudioSurah();
    }else{
      clearTilawatResume(false);
      document.getElementById("nowPlaying").textContent="তিলাওয়াত শেষ হয়েছে — সূরা "+(state.audio.currentSurah?SURAHS[state.audio.currentSurah-1][2]:"");
    }
  });
  document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")saveSurahPosition(true,false)});
  window.addEventListener("pagehide",function(){saveSurahPosition(true,false)});
  window.addEventListener("beforeunload",function(){saveSurahPosition(true,false)});
});

/* =============== শেষ পড়া পৃষ্ঠা — মনে রাখা, কিন্তু অ্যাপ খুললে হোম পেইজ ===============
   হাফেজি মুসহাফে একটানা পড়তে পড়তে বেরিয়ে গেলেও শেষ পড়া পৃষ্ঠা (ও সূরা) ফোনে সংরক্ষিত
   থাকে (নামাজের সংরক্ষিত সময়ের মতোই)। তবে অ্যাপ আবার খুললে নিজে থেকে পড়ার পৃষ্ঠা
   খোলে না — প্রথমে হোম পেইজই দেখায়। হোমের “কুরআন পড়ুন” কার্ডে শেষ পড়ার জায়গা
   লেখা থাকে, “পড়া চালিয়ে যান” চাপলেই তখন সেই পৃষ্ঠায় যাওয়া যায়। */
var READ_KEY="quranAppLastReadPageV1";
var savedReadPos=null;
function saveReadPos(pos){
  if(!pos||!pos.s)return;
  savedReadPos=pos;
  try{localStorage.setItem(READ_KEY,JSON.stringify(pos))}catch(e){}
}
function loadReadPos(){
  try{
    var raw=localStorage.getItem(READ_KEY);if(!raw)return null;
    var r=JSON.parse(raw);
    if(!r||!r.s||r.s<1||r.s>114)return null;
    if(r.mode!=="meaning"&&(!r.page||r.page<1||r.page>610))return null;
    savedReadPos=r;return r;
  }catch(e){return null}
}
function readPosLabel(r){
  if(r.mode==="meaning")return "শেষ পড়া: সূরা "+SURAHS[r.s-1][2]+", আয়াত "+bn(r.a||1)+" · অর্থসহ";
  /* সংরক্ষিত পৃষ্ঠা নম্বর ছাপা মুসহাফের (ফাতিহা = ১); দেখানোর নম্বর বাকারা থেকে গণনা */
  if(!r.page||r.page<=1)return "শেষ পড়া: সূরা "+SURAHS[r.s-1][2];
  return "শেষ পড়া: সূরা "+SURAHS[r.s-1][2]+", হাফেজি মুসহাফ পৃষ্ঠা "+bn(r.page-1);
}
function openSavedReadPos(r){
  if(r.mode==="meaning"){
    if(state.mode!=="meaning")quranMode("meaning");
    openSurah(r.s,r.a||1);
  }else{
    if(state.mode!=="only")quranMode("only");
    go("reader");
    openMushaf(SURAH_FIRST_GLOBAL[r.s-1]+(r.a||1)-1);
  }
}
function continueReading(){
  var r=savedReadPos||loadReadPos();
  if(!r){go("quran");return}
  openSavedReadPos(r);
}

/* =============== PRAYER =============== */
function fmtTime(t){if(!t)return"—";var p=t.split(" ")[0].split(":");var h=+p[0],m=p[1];var ap=h>=12?"PM":"AM";h=h%12||12;return bn(h)+":"+bn(m)+" "+ap}
/* বাংলা (বঙ্গাব্দ) তারিখ — ১৪ এপ্রিল থেকে নতুন বছর, ফাল্গুনে অধিবর্ষে ৩০ দিন */
function banglaDateStr(now){
  var BM=["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"];
  var ML=[31,31,31,31,31,31,30,30,30,30,29,30];
  var y=now.getFullYear();
  var start=new Date(y,3,14),base,by;
  if(now>=start){by=y-593;base=start}else{by=y-594;base=new Date(y-1,3,14)}
  var gy=by+594;if(gy%4===0&&(gy%100!==0||gy%400===0))ML[10]=30;
  var diff=Math.floor((new Date(y,now.getMonth(),now.getDate())-base)/86400000),mi=0;
  while(diff>=ML[mi]){diff-=ML[mi];mi++}
  return bn(diff+1)+" "+BM[mi]+" "+bn(by);
}
/* =============== ক্যালেন্ডার পৃষ্ঠা: বাংলা / ইংরেজি / আরবি (হিজরি) সিলেক্ট ===============
   উপরের সিলেক্টে যেটা বেছে নেওয়া হয়, আজকের তারিখ ও গুরুত্বপূর্ণ দিনগুলো সেই
   ক্যালেন্ডারেই বড় করে দেখায়; বাকি দুটি ক্যালেন্ডারের আজকের তারিখ নিচে ছোট করে থাকে।
   গুরুত্বপূর্ণ দিনগুলো মূলত হিজরি তারিখে নির্দিষ্ট — বাংলা/ইংরেজি তারিখ বের হয়
   এই হিজরি বছরে ওই হিজরি দিনটি যেই গ্রেগরিয়ান দিনে পড়ে, সেখান থেকে। */
var calType="greg";
var calHijriOverride=null;
var CAL_HIJRI_MONTHS=["","মুহাররম","সফর","রবিউল আউয়াল","রবিউস সানি","জুমাদাল উলা","জুমাদাল আখিরা","রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"];
/* CAL_EVENTS: [নাম, হিজরি মাস, হিজরি দিন, বাংলাদেশে সরকারি ছুটি কিনা] */
var CAL_EVENTS=[["ইসলামিক নববর্ষ",1,1,false],["আশুরা",1,10,true],["ঈদে মিলাদুন্নবী (সা.)",3,12,true],["শবে মেরাজ",7,27,true],["শবে বরাত",8,15,true],["রমজান শুরু",9,1,false],["শবে কদর (সম্ভাব্য)",9,27,true],["ঈদুল ফিতর",10,1,true],["আরাফার দিন",12,9,false],["ঈদুল আজহা",12,10,true]];
/* রাষ্ট্রীয় ছুটি ও জাতীয় বিশেষ দিবস: [নাম, ইংরেজি মাস, ইংরেজি দিন] — প্রতি বছর
   ইংরেজি ক্যালেন্ডারের একই তারিখে পড়ে; আসন্ন (এবারের বা পরের) তারিখটি বেছে নেওয়া
   ক্যালেন্ডারে (বাংলা/ইংরেজি/আরবি) রূপান্তর করে দেখানো হয়। */
var CAL_NATIONAL=[["শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",2,21],["জাতীয় শিশু দিবস (বঙ্গবন্ধু শেখ মুজিবুর রহমানের জন্মদিন)",3,17],["স্বাধীনতা ও জাতীয় দিবস",3,26],["বাংলা নববর্ষ (পহেলা বৈশাখ)",4,14],["মে দিবস (আন্তর্জাতিক শ্রমিক দিবস)",5,1],["জাতীয় শোক দিবস",8,15],["বিজয় দিবস",12,16],["বড়দিন (যিশু খ্রিস্টের জন্মদিন)",12,25]];
var CAL_SPECIAL=[["ঐতিহাসিক ৭ই মার্চ দিবস",3,7],["গণহত্যা দিবস",3,25],["মুজিবনগর দিবস",4,17],["জাতীয় যুব দিবস",11,1],["সংবিধান দিবস",11,4],["শহীদ বুদ্ধিজীবী দিবস",12,14]];
var CAL_LABELS={hijri:"আরবি (হিজরি)",bangla:"বাংলা (বঙ্গাব্দ)",greg:"ইংরেজি (গ্রেগরিয়ান)"};
function hijriPartsOf(date){
  try{
    var parts=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(date);
    var d=0,m=0,y=0;
    parts.forEach(function(p){if(p.type==="day")d=parseInt(p.value,10);if(p.type==="month")m=parseInt(p.value,10);if(p.type==="year")y=parseInt(p.value,10)});
    if(!d||!m||!y)return null;
    return{d:d,m:m,y:y};
  }catch(e){return null}
}
function fmtHijriFull(p){return bn(p.d)+" "+CAL_HIJRI_MONTHS[p.m]+" "+bn(p.y)+" হিজরি"}
function fmtBanglaFull(date){return banglaDateStr(date)+" বঙ্গাব্দ"}
function fmtGregFullEn(date){try{return new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric"}).format(date)}catch(e){return ""}}
function fmtCalDate(type,date,hijriP){
  if(type==="hijri"&&hijriP)return fmtHijriFull(hijriP);
  if(type==="bangla")return fmtBanglaFull(date);
  if(type==="greg")return fmtGregFullEn(date);
  return "";
}
var _calEventMap=null,_calEventMapYear=0;
function buildCalEventMap(hYear){
  if(_calEventMap&&_calEventMapYear===hYear)return _calEventMap;
  var today=new Date();today.setHours(12,0,0,0);
  var start=null;
  for(var off=-370;off<=370;off++){
    var dt=new Date(today);dt.setDate(dt.getDate()+off);
    var p=hijriPartsOf(dt);
    if(p&&p.y===hYear&&p.m===1&&p.d===1){start=dt;break}
  }
  if(!start)return null;
  var map={};
  for(var i=0;i<360;i++){
    var d2=new Date(start);d2.setDate(d2.getDate()+i);
    var p2=hijriPartsOf(d2);
    if(!p2)continue;
    if(p2.y!==hYear){if(i>30)break;continue}
    var key=p2.m+"-"+p2.d;
    if(!map[key])map[key]=new Date(d2);
  }
  _calEventMap=map;_calEventMapYear=hYear;
  return map;
}
function setCalType(v){
  if(v!=="bangla"&&v!=="greg"&&v!=="hijri")v="greg";
  calType=v;
  calCursor=new Date();
  renderCalendar();
}
function renderCalendar(){
  var big=document.getElementById("hijriBig");if(!big)return;
  var label=document.getElementById("calTodayLabel");
  var alt=document.getElementById("calAltDates");
  var gregEl=document.getElementById("gregBig");
  var sel=document.getElementById("calTypeSelect");
  if(sel&&sel.value!==calType)sel.value=calType;
  var today=new Date();
  var hp=calHijriOverride||hijriPartsOf(today);
  var types=["hijri","bangla","greg"];
  var primaryText="";
  if(calType==="hijri")primaryText=hp?fmtHijriFull(hp):big.textContent;
  else if(calType==="bangla")primaryText=fmtBanglaFull(today);
  else primaryText=fmtGregFullEn(today);
  if(label)label.textContent="আজকের "+CAL_LABELS[calType]+" তারিখ";
  big.textContent=primaryText;
  if(gregEl)gregEl.textContent="";
  if(alt){
    var altHtml="";
    types.forEach(function(t){
      if(t===calType)return;
      var txt=fmtCalDate(t,today,hp);
      if(txt)altHtml+="<div>"+CAL_LABELS[t]+": <b>"+esc(txt)+"</b></div>";
    });
    alt.innerHTML=altHtml;
  }
  var head=document.getElementById("calDateHead");
  if(head)head.textContent=CAL_LABELS[calType]+" তারিখ";
  var yearNote=document.getElementById("calYearNote");
  var body=document.getElementById("calEventsBody");
  if(!body)return;
  var map=hp?buildCalEventMap(hp.y):null;
  if(yearNote)yearNote.textContent=hp?("এই দিনগুলো "+bn(hp.y)+" হিজরি বছরের — নিচে "+CAL_LABELS[calType]+" তারিখে দেখানো হলো।"):("নিচে "+CAL_LABELS[calType]+" তারিখে দেখানো হলো।");
  body.innerHTML=CAL_EVENTS.map(function(ev){
    var name=ev[0],hm=ev[1],hd=ev[2],cell="";
    if(calType==="hijri"){cell=bn(hd)+" "+CAL_HIJRI_MONTHS[hm]}
    else{
      var g=map?map[hm+"-"+hd]:null;
      if(g)cell=calType==="bangla"?fmtBanglaFull(g):fmtGregFullEn(g);
      else cell="—";
    }
    var tag=ev[3]?" <span class=\"hol-tag\">সরকারি ছুটি</span>":"";
    return "<tr><td>"+esc(name)+tag+"</td><td>"+esc(cell)+"</td></tr>";
  }).join("");
  renderCalFixedLists();
}
/* ইংরেজি ক্যালেন্ডারে নির্দিষ্ট দিনগুলোর (রাষ্ট্রীয় ছুটি ও বিশেষ দিবস) আসন্ন তারিখ
   বেছে নেওয়া ক্যালেন্ডারে রূপান্তর করে দেখায় */
function nextGregDate(gm,gd){
  var now=new Date();now.setHours(0,0,0,0);
  var d=new Date(now.getFullYear(),gm-1,gd);
  if(d<now)d=new Date(now.getFullYear()+1,gm-1,gd);
  return d;
}
function fmtFixedInCalType(date){
  if(calType==="hijri"){var p=hijriPartsOf(date);return p?fmtHijriFull(p):"—"}
  return fmtCalDate(calType,date,null);
}
function renderCalFixedLists(){
  var heads=document.querySelectorAll(".cal-nat-head");
  for(var i=0;i<heads.length;i++)heads[i].textContent=CAL_LABELS[calType]+" তারিখ";
  function fill(id,list,tagText){
    var el=document.getElementById(id);if(!el)return;
    var rows=list.map(function(ev){return{name:ev[0],date:nextGregDate(ev[1],ev[2])}});
    rows.sort(function(a,b){return a.date-b.date});
    el.innerHTML=rows.map(function(r){
      var tag=tagText?" <span class=\"hol-tag\">"+tagText+"</span>":" <span class=\"hol-tag spec\">বিশেষ দিবস</span>";
      return "<tr><td>"+esc(r.name)+tag+"</td><td>"+esc(fmtFixedInCalType(r.date))+"</td></tr>";
    }).join("");
  }
  fill("calNatBody",CAL_NATIONAL,"সরকারি ছুটি");
  fill("calSpecBody",CAL_SPECIAL,null);
  renderMonthList();
}
/* =============== ক্যালেন্ডার: মাসের তারিখের বড় তালিকা + মাস/বছর ড্রপডাউন ===============
   একদম উপরে তিনটি ড্রপডাউন: ক্যালেন্ডারের ধরন (বাংলা/আরবি/ইংরেজি), মাস ও বছর —
   মাস/বছর বদলালে নিচের তালিকা সেই মাসের হয়। ৭ কলামের গ্রিড নেই; মাসের তারিখগুলো
   একটা একটা করে বড় রো/কার্ডে দেখায়: তারিখের নম্বর, কোন বার পড়েছে, আর সেই দিনের
   অন্য দুই ক্যালেন্ডারের তারিখ। আজকের তারিখ হাইলাইট থাকে। */
var calCursor=null;
var CAL_GREG_MONTHS_BN=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
var CAL_GREG_SHORT=["জানু.","ফেব্রু.","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টে.","অক্টো.","নভেম.","ডিসেম."];
var CAL_BANGLA_MONTHS=["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"];
var CAL_BANGLA_SHORT=["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহা.","পৌষ","মাঘ","ফাল্গুন","চৈত্র"];
var CAL_HIJRI_SHORT=["","মুহাররম","সফর","রবি. আউয়াল","রবি. সানি","জুমা. উলা","জুমা. আখিরা","রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"];
var CAL_DOW_SHORT=["রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র","শনি"];
var CAL_DOW_FULL=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
function calDayKey(d){return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()}
function banglaPartsOf(date){
  var ML=[31,31,31,31,31,31,30,30,30,30,29,30];
  var y=date.getFullYear();
  var dayOnly=new Date(y,date.getMonth(),date.getDate());
  var start=new Date(y,3,14),base,by;
  if(dayOnly>=start){by=y-593;base=start}else{by=y-594;base=new Date(y-1,3,14)}
  var gy=by+594;if(gy%4===0&&(gy%100!==0||gy%400===0))ML[10]=30;
  var diff=Math.floor((dayOnly-base)/86400000),mi=0;
  while(diff>=ML[mi]){diff-=ML[mi];mi++}
  return{d:diff+1,m:mi+1,y:by,len:ML[mi]};
}
function gregOfBanglaFirst(by,mi){
  var ML=[31,31,31,31,31,31,30,30,30,30,29,30];
  var gy=by+594;if(gy%4===0&&(gy%100!==0||gy%400===0))ML[10]=30;
  var base=new Date(by+593,3,14,12,0,0,0);
  var add=0;for(var i=0;i<mi-1;i++)add+=ML[i];
  base.setDate(base.getDate()+add);
  return base;
}
function calMonthData(){
  var anchor=calCursor?new Date(calCursor.getTime()):new Date();
  anchor.setHours(12,0,0,0);
  var days=[],title="";
  if(calType==="greg"){
    var y=anchor.getFullYear(),mo=anchor.getMonth();
    var dim=new Date(y,mo+1,0).getDate();
    for(var d=1;d<=dim;d++)days.push({g:new Date(y,mo,d,12,0,0,0),num:d});
    title=CAL_GREG_MONTHS_BN[mo]+" "+bn(y);
  }else if(calType==="bangla"){
    var bp=banglaPartsOf(anchor);
    var first=gregOfBanglaFirst(bp.y,bp.m);
    for(var i=0;i<bp.len;i++){var gd=new Date(first.getTime());gd.setDate(gd.getDate()+i);gd.setHours(12,0,0,0);days.push({g:gd,num:i+1})}
    title=CAL_BANGLA_MONTHS[bp.m-1]+" "+bn(bp.y)+" বঙ্গাব্দ";
  }else{
    var hp=hijriPartsOf(anchor);
    if(!hp)return{title:"",days:[]};
    var firstG=new Date(anchor.getTime());firstG.setDate(firstG.getDate()-(hp.d-1));firstG.setHours(12,0,0,0);
    for(var j=1;j<=30;j++){
      var hd=new Date(firstG.getTime());hd.setDate(hd.getDate()+(j-1));hd.setHours(12,0,0,0);
      var pp=hijriPartsOf(hd);
      if(!pp||pp.m!==hp.m||pp.d!==j)break;
      days.push({g:hd,num:j});
    }
    title=CAL_HIJRI_MONTHS[hp.m]+" "+bn(hp.y)+" হিজরি";
  }
  return{title:title,days:days};
}
/* হিজরি (বছর, মাস)-এর ১ তারিখের গ্রেগরিয়ান দিন বের করা — চলতি হিজরি মাসের
   ১ তারিখ থেকে মাসের ব্যবধান অনুযায়ী আনুমানিক দিন ধরে আশেপাশে খুঁজে নেওয়া হয় */
function hijriFirstGreg(hy,hm){
  var today=new Date();today.setHours(12,0,0,0);
  var hp=hijriPartsOf(today);if(!hp)return null;
  var firstCur=new Date(today.getTime());firstCur.setDate(firstCur.getDate()-(hp.d-1));firstCur.setHours(12,0,0,0);
  var diff=(hy-hp.y)*12+(hm-hp.m);
  var approx=new Date(firstCur.getTime());approx.setDate(approx.getDate()+Math.round(diff*29.5306));
  for(var off=-50;off<=50;off++){
    var dt=new Date(approx.getTime());dt.setDate(dt.getDate()+off);dt.setHours(12,0,0,0);
    var p=hijriPartsOf(dt);
    if(p&&p.y===hy&&p.m===hm&&p.d===1)return dt;
  }
  return null;
}
/* উপরের মাস ও বছরের ড্রপডাউন দুটি বেছে নেওয়া ক্যালেন্ডার ও চলতি মাস অনুযায়ী ভরা হয় */
function populateCalSelectors(){
  var ms=document.getElementById("calMonthSelect"),ys=document.getElementById("calYearSelect");
  if(!ms||!ys)return;
  var anchor=calCursor?new Date(calCursor.getTime()):new Date();
  anchor.setHours(12,0,0,0);
  var cm=0,cy=0,months=null;
  if(calType==="greg"){cm=anchor.getMonth()+1;cy=anchor.getFullYear();months=CAL_GREG_MONTHS_BN}
  else if(calType==="bangla"){var bp=banglaPartsOf(anchor);cm=bp.m;cy=bp.y;months=CAL_BANGLA_MONTHS}
  else{var hp=hijriPartsOf(anchor);if(!hp)return;cm=hp.m;cy=hp.y;months=null}
  var mhtml="";
  for(var i=1;i<=12;i++){
    var name=months?months[i-1]:CAL_HIJRI_MONTHS[i];
    mhtml+='<option value="'+i+'"'+(i===cm?" selected":"")+">"+esc(name)+"</option>";
  }
  ms.innerHTML=mhtml;
  var yhtml="";
  for(var y=cy-20;y<=cy+20;y++)yhtml+='<option value="'+y+'"'+(y===cy?" selected":"")+">"+bn(y)+"</option>";
  ys.innerHTML=yhtml;
}
/* মাস বা বছরের ড্রপডাউন বদলালে সেই মাসের ১ তারিখে কার্সর যায়, তালিকা আবার আঁকা হয় */
function calMonthYearChange(){
  var ms=document.getElementById("calMonthSelect"),ys=document.getElementById("calYearSelect");
  if(!ms||!ys)return;
  var m=parseInt(ms.value,10),y=parseInt(ys.value,10);
  if(!m||!y)return;
  var anchor=null;
  if(calType==="greg")anchor=new Date(y,m-1,1,12,0,0,0);
  else if(calType==="bangla")anchor=gregOfBanglaFirst(y,m);
  else anchor=hijriFirstGreg(y,m);
  if(!anchor)return;
  calCursor=anchor;
  renderMonthList();
}
function renderMonthList(){
  populateCalSelectors();
  var list=document.getElementById("calMonthList");if(!list)return;
  var titleEl=document.getElementById("calListTitle");
  var data=calMonthData();
  if(titleEl)titleEl.textContent=data.title||"—";
  if(!data.days.length){list.innerHTML='<p class="cal-list-empty">এই মাসের তারিখ বের করা যাচ্ছে না।</p>';return}
  var tKey=calDayKey(new Date());
  var html="";
  data.days.forEach(function(it){
    var g=it.g,dow=g.getDay();
    var bp=banglaPartsOf(g),hp=hijriPartsOf(g);
    /* ইংরেজি (গ্রেগরিয়ান) তারিখই প্রতিটি রো-র প্রধান তারিখ — যে ক্যালেন্ডারই
       বেছে নেওয়া হোক, ইংরেজি তারিখ প্রথমে বড় করে, তার নিচে আরবি ও বাংলা
       তারিখ ছোট করে (সেকেন্ডারি লাইনে) দেখানো হয়। */
    var engFull=bn(g.getDate())+" "+esc(CAL_GREG_MONTHS_BN[g.getMonth()])+" "+bn(g.getFullYear());
    var arTxt=hp?bn(hp.d)+" "+esc(CAL_HIJRI_MONTHS[hp.m])+" "+bn(hp.y)+" হিজরি":"—";
    var bnTxt=bn(bp.d)+" "+esc(CAL_BANGLA_MONTHS[bp.m-1])+" "+bn(bp.y);
    var isToday=calDayKey(g)===tKey;
    html+='<div class="cal-row'+(isToday?" today":"")+(dow===5?" fri":"")+'"><div class="cr-num">'+bn(g.getDate())+'</div><div class="cr-main"><div class="cr-eng">'+engFull+'</div><div class="cr-dow">'+CAL_DOW_FULL[dow]+'</div><div class="cr-alt"><b>আরবি:</b> '+arTxt+'<br><b>বাংলা:</b> '+bnTxt+'</div></div>'+(isToday?'<span class="cr-badge">আজ</span>':"")+'</div>';
  });
  list.innerHTML=html;
}
function calGridToday(){calCursor=new Date();renderMonthList()}
/* হোমের তারিখ ব্লক: ১ম লাইন হিজরি, ২য় লাইন ইংরেজি (গ্রেগরিয়ান), ৩য় লাইন বাংলা */
function fillDateLines(hijriTxt){
  if(hijriTxt)document.getElementById("hijriChip").textContent=hijriTxt;
  var now=new Date();
  document.getElementById("gregLine").textContent=new Intl.DateTimeFormat("bn",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now);
  document.getElementById("banglaLine").textContent=banglaDateStr(now);
}
/* অফলাইন নামাজের সময়: অনলাইনে পাওয়া সময় ফোনে সংরক্ষিত থাকে; সংরক্ষিত সময় না থাকলে
   সূর্যের অবস্থান থেকে আনুমানিক হিসাব করে দেখানো হয় — ফলে সময় কখনোই খালি থাকে না। */
var PRAYER_CACHE_KEY="quranAppPrayerCacheV1";
function savePrayerCache(){
  try{
    if(!state.prayer.timings)return;
    localStorage.setItem(PRAYER_CACHE_KEY,JSON.stringify({city:state.prayer.city,country:state.prayer.country,asr:state.prayer.asr,day:new Date().toDateString(),timings:state.prayer.timings}));
  }catch(e){}
}
function readPrayerCache(){
  try{
    var raw=localStorage.getItem(PRAYER_CACHE_KEY);if(!raw)return null;
    var c=JSON.parse(raw);
    if(!c||!c.timings||!c.timings.Fajr||!c.timings.Maghrib)return null;
    return c;
  }catch(e){return null}
}
/* সূর্যের অবস্থান থেকে আনুমানিক নামাজের সময় — বেছে নেওয়া দেশের হিসাব-পদ্ধতির কোণে; শুধু অফলাইন ব্যাকআপ হিসেবে */
function computeApproxTimings(city){
  var loc=curLoc(),lat=loc.lat,lng=loc.lng;
  var now=locNow();
  function jul(y,m,d){if(m<=2){y-=1;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
  var jd=jul(now.getFullYear(),now.getMonth()+1,now.getDate())-lng/(15*24);
  function sn(x){return Math.sin(x*Math.PI/180)}function cs(x){return Math.cos(x*Math.PI/180)}function tn(x){return Math.tan(x*Math.PI/180)}
  function asn(x){return Math.asin(x)*180/Math.PI}function acs(x){return Math.acos(x)*180/Math.PI}function at2(y,x){return Math.atan2(y,x)*180/Math.PI}
  function fa(a){a%=360;if(a<0)a+=360;return a}function fh(a){a%=24;if(a<0)a+=24;return a}
  function sunPos(j){var D=j-2451545,g=fa(357.529+0.98560028*D),q=fa(280.459+0.98564736*D),L=fa(q+1.915*sn(g)+0.020*sn(2*g)),e=23.439-0.00000036*D,RA=at2(cs(e)*sn(L),cs(L))/15;return{decl:asn(sn(e)*sn(L)),eq:q/15-fh(RA)}}
  function midDay(t){return fh(12-sunPos(jd+t/24).eq)}
  function angleTime(ang,t,ccw){var sp=sunPos(jd+t/24),noon=midDay(t),T=(1/15)*acs((-sn(ang)-sn(sp.decl)*sn(lat))/(cs(sp.decl)*cs(lat)));return ccw?noon-T:noon+T}
  function asrTime(f,t){var sp=sunPos(jd+t/24),ang=-(Math.atan(1/(f+tn(Math.abs(lat-sp.decl))))*180/Math.PI);return angleTime(ang,t,false)}
  function clock(x){var v=fh(x+tzOffsetHours(loc.tz,new Date())-lng/15),h=Math.floor(v),m=Math.floor((v-h)*60);if(m===60){m=0;h=(h+1)%24}return (h<10?"0":"")+h+":"+(m<10?"0":"")+m}
  function addMin(hm,mins){var p=hm.split(":"),v=((+p[0])*60+(+p[1])+mins)%1440;if(v<0)v+=1440;var h=Math.floor(v/60),m=v%60;return (h<10?"0":"")+h+":"+(m<10?"0":"")+m}
  var mag=clock(angleTime(0.833,18,false));
  return{Fajr:clock(angleTime(loc.fajr,5,true)),Sunrise:clock(angleTime(0.833,6,true)),Dhuhr:clock(midDay(12)),Asr:clock(asrTime(state.prayer.asr===0?1:2,16)),Maghrib:mag,Isha:loc.ishaMin?addMin(mag,loc.ishaMin):clock(angleTime(loc.isha,18,false))};
}
function prayerSrcShort(){
  if(state.prayer.source==="saved")return "অফলাইন · সংরক্ষিত সময়";
  if(state.prayer.source==="approx")return "অফলাইন · আনুমানিক সময়";
  return "";
}
function updatePrayerSrcNote(){
  var el=document.getElementById("prayerSrcNote");if(!el)return;
  if(state.prayer.source==="saved")el.textContent="📴 এখন অফলাইন — শেষবার অনলাইনে পাওয়া সংরক্ষিত সময় দেখানো হচ্ছে। ইন্টারনেট চালু হলে লাইভ সময়ে আপডেট হয়ে যাবে।";
  else if(state.prayer.source==="approx")el.textContent="📴 এখন অফলাইন — সংরক্ষিত সময় নেই, তাই "+curLoc().bn+" ("+curLoc().countryBn+")-এর আনুমানিক হিসাবের সময় দেখানো হচ্ছে (কয়েক মিনিট এদিক-সেদিক হতে পারে)।";
  else el.textContent="🟢 লাইভ সময় দেখানো হচ্ছে — এই সময় ফোনে সংরক্ষিত আছে, অফলাইনেও দেখা যাবে।";
}
/* সেহরির শেষ = ফজরের ওয়াক্ত শুরু; ইফতার = মাগরিবের ওয়াক্ত শুরু। */
function applyPrayerTimings(t,source){
  state.prayer.timings=t;state.prayer.source=source;state.prayer.loadFailed=false;
  var se=document.getElementById("sehriTimeP");if(se)se.textContent=fmtTime(t.Fajr);
  var ie=document.getElementById("iftarTimeP");if(ie)ie.textContent=fmtTime(t.Maghrib);
  var hs=document.getElementById("homeSehriTime");if(hs)hs.textContent=fmtTime(t.Fajr);
  var hi=document.getElementById("homeIftarTime");if(hi)hi.textContent=fmtTime(t.Maghrib);
  renderPrayer();tickCountdown();updatePrayerSrcNote();
}
/* অফলাইন নামাজের সময় — কোনো অবস্থাতেই সময় খালি থাকে না:
   ১) আজকের জন্য অনলাইনে এনে সংরক্ষণ করা সময় থাকলে সেটাই দেখায়;
   ২) না থাকলে বেছে নেওয়া জায়গার অক্ষাংশ-দ্রাঘিমাংশ দিয়ে সূর্যের হিসাব (দেশের পদ্ধতির
      ফজর/ইশা কোণ ও আসরের মাযহাবসহ) করে আজকের সময় বের করে দেখায়;
   ৩) হিসাব কোনো কারণে ব্যর্থ হলে আগের সংরক্ষিত সময়ই শেষ ভরসা। */
function applyOfflinePrayer(){
  var cache=readPrayerCache();
  var samePlace=!!(cache&&cache.city===state.prayer.city&&cache.country===state.prayer.country&&cache.asr===state.prayer.asr);
  var applied=false;
  if(samePlace&&cache.day===new Date().toDateString()){
    applyPrayerTimings(cache.timings,"saved");applied=true;
  }else{
    var t=null;
    try{t=computeApproxTimings(state.prayer.city)}catch(e){t=null}
    if(t&&t.Fajr&&t.Maghrib&&(""+t.Fajr).indexOf("NaN")<0&&(""+t.Maghrib).indexOf("NaN")<0){applyPrayerTimings(t,"approx");applied=true}
    else if(samePlace){applyPrayerTimings(cache.timings,"saved");applied=true}
  }
  if(!applied){try{applyPrayerTimings(computeApproxTimings(state.prayer.city),"approx")}catch(e){}}
  fillHijriLocal();
}
function loadPrayer(){
  var loc=curLoc();
  var cl=document.getElementById("prayerCityLabel");if(cl)cl.textContent=loc.bn+", "+loc.countryBn;
  var liveDone=false,fallbackDone=false;
  function fallback(){if(liveDone||fallbackDone)return;fallbackDone=true;applyOfflinePrayer()}
  /* সংযোগ ধীর বা ঝুলে থাকলে ৭ সেকেন্ডের বেশি অপেক্ষা নয় — অফলাইন সময় দেখিয়ে দেওয়া হয়;
     লাইভ সময় পরে এলেও তা দিয়ে আপডেট হয়ে যায়। অফলাইন থাকলে সাথে সাথেই অফলাইন সময়। */
  var timer=setTimeout(fallback,7000);
  /* অফলাইন/সংরক্ষিত সময় সাথে সাথেই বসে যায় — ধীর নেটে হোম পেজ নামাজের
     সময়ের জন্য অপেক্ষা করে না; লাইভ সময় এলে তা দিয়েই হালনাগাদ হয়ে যায় */
  fallback();
  var fetchDelay=window.__embeddedPreview?2000:0;
  setTimeout(function(){
  fetch("https://api.aladhan.com/v1/timingsByCity?city="+encodeURIComponent(loc.api)+"&country="+encodeURIComponent(loc.apiCountry)+"&method="+loc.method+"&school="+state.prayer.asr)
  .then(function(r){return r.json()}).then(function(j){
    liveDone=true;clearTimeout(timer);
    var d=j.data;
    var h=d.date.hijri;
    var HIJRI_BN=["","মুহাররম","সফর","রবিউল আউয়াল","রবিউস সানি","জুমাদাল উলা","জুমাদাল আখিরা","রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"];
    var hMonth=HIJRI_BN[h.month.number]||h.month.en;
    var hijriTxt="🌙 "+bn(h.day)+" "+hMonth+" "+bn(h.year)+" হিজরি";
    fillDateLines(hijriTxt);
    calHijriOverride={d:parseInt(h.day,10),m:h.month.number,y:parseInt(h.year,10)};
    renderCalendar();
    applyPrayerTimings(d.timings,"live");
    savePrayerCache();
  }).catch(function(){
    clearTimeout(timer);fallback();
  });
  },fetchDelay);
}
/* হিজরি তারিখ ডিভাইসের ভেতরেই হিসাব করা যায় — ইন্টারনেট ছাড়াই ক্যালেন্ডার চলবে */
function fillHijriLocal(){
  try{
    var now=new Date();
    var parts=new Intl.DateTimeFormat("bn-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).formatToParts(now);
    var d="",m="",y="";
    parts.forEach(function(p){if(p.type==="day")d=p.value;if(p.type==="month")m=p.value;if(p.type==="year")y=p.value});
    y=y.replace(/\s*হিজরি\s*/g,"").trim();
    if(!d||!m)throw new Error("no hijri");
    var txt=bn(d)+" "+m+" "+bn(y)+" হিজরি";
    fillDateLines("🌙 "+txt);
    document.getElementById("hijriBig").textContent=txt;
    renderCalendar();
  }catch(e){/* ডিভাইসে হিজরি ক্যালেন্ডার না থাকলে আগের লেখাই থাকবে */}
}
function prayerList(){
  var t=state.prayer.timings;if(!t)return[];
  var list=[["ফজর",t.Fajr],["যোহর",t.Dhuhr],["আসর",t.Asr],["মাগরিব",t.Maghrib],["ইশা",t.Isha]];
  if(state.prayer.showSunrise)list.splice(1,0,["সূর্যোদয়",t.Sunrise]);
  return list;
}
function renderPrayer(){
  var list=prayerList();if(!list.length)return;
  var now=locNow(),cur=-1;
  list.forEach(function(p,i){var d=timeToDate(p[1]);if(d&&now>=d)cur=i});
  document.getElementById("prayerGrid").style.gridTemplateColumns="repeat("+list.length+",1fr)";
  document.getElementById("prayerGrid").innerHTML=list.map(function(p,i){return '<div class="p'+(i===cur?' now':'')+'"><span>'+p[0]+'</span><b>'+fmtTime(p[1])+'</b></div>'}).join("");
}
function timeToDate(t){if(!t)return null;var p=t.split(" ")[0].split(":");var d=locNow();d.setHours(+p[0],+p[1],0,0);return d}
var _homeGridKey="";
/* চলমান ওয়াক্ত: যেই ওয়াক্তের সময় শুরু হয়ে গেছে কিন্তু পরের ওয়াক্ত এখনো শুরু হয়নি।
   চলমান ওয়াক্তের শেষ = পরবর্তী ওয়াক্তের শুরু (ইশার শেষ = পরের দিনের ফজর, ফজরের আগের চলমান ওয়াক্ত = আগের রাতের ইশা) */
function waqtState(){
  var list=prayerList().filter(function(p){return p[0]!=="সূর্যোদয়"});
  if(!list.length)return null;
  var now=locNow(),nextIdx=-1;
  for(var i=0;i<list.length;i++){var d=timeToDate(list[i][1]);if(d&&d>now){nextIdx=i;break}}
  var nextLabel,nextTimeStr,curIdx;
  if(nextIdx===-1){nextLabel=list[0][0];nextTimeStr=list[0][1];curIdx=list.length-1}
  else{nextLabel=list[nextIdx][0];nextTimeStr=list[nextIdx][1];curIdx=(nextIdx-1+list.length)%list.length}
  return{list:list,curLabel:list[curIdx][0],curStart:list[curIdx][1],curEnd:nextTimeStr,nextLabel:nextLabel,nextTimeStr:nextTimeStr};
}
function renderHomePrayerTimes(ws){
  var el=document.getElementById("homePrayerTimes");if(!el||!ws)return;
  var key=ws.list.map(function(p){return p[1]}).join("|")+"#"+ws.nextLabel+"#"+ws.curLabel;
  if(key===_homeGridKey)return;
  _homeGridKey=key;
  var others=ws.list.filter(function(p){return p[0]!==ws.curLabel});
  var html='<div class="home-other-grid">'+others.map(function(p){
    var isNext=p[0]===ws.nextLabel;
    return '<div class="hpt'+(isNext?' next':'')+'"><span>'+esc(p[0])+(isNext?' ▸':'')+'</span><b>'+esc(fmtTime(p[1]))+'</b></div>';
  }).join("")+"</div>";
  html+='<div class="home-current"><span class="hc-label">● চলমান ওয়াক্ত: <span class="hc-name">'+esc(ws.curLabel)+'</span></span>'
    +'<span class="hc-times">শুরু <span class="num">'+esc(fmtTime(ws.curStart))+'</span><span class="hc-sep">·</span>শেষ <span class="num">'+esc(fmtTime(ws.curEnd))+'</span></span></div>';
  el.innerHTML=html;
}
/* =============== হোম স্ক্রিন উইজেট — লাইভ রেন্ডার ===============
   উইজেট কার্ড (ও নামাজের ওয়াক্ত পৃষ্ঠার প্রিভিউ) অ্যাপের একই ডেটা থেকে ভরে:
   বেছে নেওয়া জায়গার লাইভ ঘড়ি, আরবি (হিজরি), ইংরেজি ও বাংলা তারিখ (ঋতুসহ), সূর্যোদয়-সূর্যাস্ত,
   আর পাঁচ ওয়াক্তের শুরু-শেষের সময় — প্রতিটি ওয়াক্তের শেষ মানে পরের ওয়াক্তের
   শুরু (ইশার শেষ পরের দিনের ফজর)। tickCountdown প্রতি সেকেন্ডে ডাকে, তাই ঘড়ি ও
   কাউন্টডাউন লাইভ থাকে; সময় বদলালে (loadPrayer) কার্ড নিজে থেকে আপডেট হয়। */
var WG_SEASONS={"বৈশাখ":"গ্রীষ্মকাল","জ্যৈষ্ঠ":"গ্রীষ্মকাল","আষাঢ়":"বর্ষাকাল","শ্রাবণ":"বর্ষাকাল","ভাদ্র":"শরৎকাল","আশ্বিন":"শরৎকাল","কার্তিক":"হেমন্তকাল","অগ্রহায়ণ":"হেমন্তকাল","পৌষ":"শীতকাল","মাঘ":"শীতকাল","ফাল্গুন":"বসন্তকাল","চৈত্র":"বসন্তকাল"};
var WG_ICONS={
"ফজর":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 19a5 5 0 0 1 10 0"/><path d="M12 10V7"/><path d="M5.6 12.6l-1.4-1.4"/><path d="M18.4 12.6l1.4-1.4"/><path d="M3 19h18"/><path d="M5 22h14"/></svg>',
"যোহর":'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',
"আসর":'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17" cy="5.5" r="2.1"/><path d="M17 2v1M20.5 5.5h-1"/><path d="M7 19.5h9.8a3.4 3.4 0 0 0 .6-6.7A5 5 0 0 0 7.9 10.7 3.1 3.1 0 0 0 7 19.5z"/></svg>',
"মাগরিব":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 4v4"/><path d="M9.8 5.6L12 7.8l2.2-2.2"/><path d="M3 17h18"/><path d="M5 20.5h14"/></svg>',
"ইশা":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17.5 3.2l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5z"/></svg>'};
function wgFmt12(t){
  if(!t)return"—";
  var p=(""+t).split(" ")[0].split(":"),h=+p[0],m=p[1]||"00";
  h=h%12||12;
  return bn(String(h).padStart(2,"0"))+":"+bn((""+m).padStart(2,"0"));
}
/* উইজেটের "অন্যান্য" — চাপ দিলে ওয়াক্তের নিচের লেয়ারের নিচে বাকি সব পৃষ্ঠার শর্টকাট খুলে/বন্ধ হয় */
function wgToggleMore(btn){var card=btn;while(card&&!(card.classList&&card.classList.contains("wg-card")))card=card.parentElement;if(!card)return;var more=card.querySelector(".wg-more");if(!more)return;var open=more.classList.toggle("open");btn.setAttribute("aria-expanded",open?"true":"false");var ch=btn.querySelector(".wg-chev");if(ch)ch.textContent=open?"▴ লুকান":"▾ সব দেখুন"}
/* উইজেটের দ্বিতীয় লেয়ারের "অন্যান্য" — চাপ দিলে তার নিচে বাকি সব পৃষ্ঠার শর্টকাট খুলে/বন্ধ হয় */
function wgToggleMore2(btn){var card=btn;while(card&&!(card.classList&&card.classList.contains("wg-card")))card=card.parentElement;if(!card)return;var more=card.querySelector(".wg-more2");if(!more)return;var open=more.classList.toggle("open");btn.setAttribute("aria-expanded",open?"true":"false");var ch=btn.querySelector(".wg-chev");if(ch)ch.textContent=open?"▴ লুকান":"▾ সব দেখুন"}
/* উইজেটের গোল রিফ্রেশ বোতাম — চাপ দিলে আইকন ঘোরে, নামাজের সময় নতুন করে লোড
   হয়ে উইজেট আবার আঁকা হয়, আর আপডেট চেক চলে: নতুন সংস্করণ থাকলে
   আপডেট বাটন দেখায় — নিজে থেকে কিছু প্রয়োগ হয় না। */
function wgRefresh(btn){
  if(btn){btn.classList.add("spinning");btn.disabled=true;setTimeout(function(){btn.classList.remove("spinning");btn.disabled=false},900)}
  _wgPrayKey="";
  try{loadPrayer()}catch(e){}
  try{renderWidget()}catch(e){}
  try{if(typeof checkForUpdate==="function")checkForUpdate(false)}catch(e){}
}
function wgSet(name,val){var els=document.querySelectorAll('[data-wg="'+name+'"]');for(var i=0;i<els.length;i++)els[i].textContent=val}
function wgSetHTML(name,html){var els=document.querySelectorAll('[data-wg="'+name+'"]');for(var i=0;i<els.length;i++)els[i].innerHTML=html}
var _wgPrayKey="";
function renderWidget(){
  var hosts=document.querySelectorAll('[data-wg="prayers"]');
  if(!hosts.length)return;
  var n=locNow();
  function p2(x){return bn(String(x).padStart(2,"0"))}
  var h=n.getHours(),ap=h>=12?"PM":"AM",h12=h%12||12;
  wgSet("clock",p2(h12)+":"+p2(n.getMinutes())+":"+p2(n.getSeconds()));
  wgSet("clockap",ap);
  wgSet("daynum",bn(n.getDate()));
  var hp=calHijriOverride||hijriPartsOf(n);
  wgSet("hijri",hp?fmtHijriFull(hp):"হিজরি তারিখ");
  wgSet("eng",new Intl.DateTimeFormat("bn",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(n));
  var bStr=banglaDateStr(n),bParts=bStr.split(" "),season=WG_SEASONS[bParts[1]]||"";
  /* ছোট উইজেটে জায়গা কম — সেখানে ঋতুর নাম ছাড়া শুধু বাংলা তারিখটাই দেখায় */
  var wgRoot=document.documentElement,wgCompact=wgRoot.getAttribute("data-hatch-view")==="widget"&&/^(small|watch|watch_round)$/.test(wgRoot.getAttribute("data-hatch-size")||"");
  wgSet("bangla",bStr+" বঙ্গাব্দ"+((season&&!wgCompact)?", "+season:""));
  var loc=curLoc();
  wgSet("place",loc.bn+", "+loc.countryBn);
  var t=state.prayer.timings;
  if(t&&t.Fajr){
    wgSet("sunrise",wgFmt12(t.Sunrise));
    wgSet("sunset",wgFmt12(t.Maghrib));
    wgSet("sehri",fmtTime(t.Fajr));
    wgSet("iftar",fmtTime(t.Maghrib));
  }
  var ws=waqtState();
  if(!ws||!t){
    wgSet("next","নামাজের সময় লোড হচ্ছে…");
    return;
  }
  var list=ws.list,next=null;
  for(var i=0;i<list.length;i++){var d=timeToDate(list[i][1]);if(d&&d>n){next=d;break}}
  if(!next){next=timeToDate(list[0][1]);if(next)next.setDate(next.getDate()+1)}
  var cd="—";
  if(next){
    var diff=Math.max(0,Math.floor((next-n)/1000)),hh=Math.floor(diff/3600),mm=Math.floor(diff%3600/60),ss=diff%60;
    cd=p2(hh)+":"+p2(mm)+":"+p2(ss);
  }
  wgSetHTML("next","চলমান: <b>"+esc(ws.curLabel)+"</b> · পরবর্তী: <b>"+esc(ws.nextLabel)+"</b> "+esc(fmtTime(ws.nextTimeStr))+" · বাকি <b>"+cd+"</b>");
  var key=list.map(function(p){return p[1]}).join("|")+"#"+ws.curLabel;
  if(key!==_wgPrayKey){
    _wgPrayKey=key;
    var cells=list.map(function(p,i){
      /* শুধু শুরুর সময় — শেষ সময় দেখানো হয় না */
      return '<div class="wg-p'+(p[0]===ws.curLabel?' now':'')+'">'+(WG_ICONS[p[0]]||"")+'<span class="wg-pname">'+esc(p[0])+'</span><span class="wg-prange">'+wgFmt12(p[1])+"</span></div>";
    }).join("");
    wgSetHTML("prayers",cells);
  }
}
function tickCountdown(){
  updateClock();
  renderWidget();
  var nextBar=document.getElementById("nextPrayer");
  var nextBox=document.getElementById("homeNextWaqt");
  var ws=waqtState();
  if(!ws)return;
  var list=ws.list;
  var now=locNow(),next=null,label=ws.nextLabel,timeStr=ws.nextTimeStr;
  for(var i=0;i<list.length;i++){var d=timeToDate(list[i][1]);if(d>now){next=d;break}}
  if(!next){next=timeToDate(list[0][1]);next.setDate(next.getDate()+1)}
  var diff=Math.floor((next-now)/1000),hh=Math.floor(diff/3600),mm=Math.floor(diff%3600/60),ss=diff%60;
  var cd=bn(String(hh).padStart(2,"0"))+" : "+bn(String(mm).padStart(2,"0"))+" : "+bn(String(ss).padStart(2,"0"));
  if(nextBar)nextBar.innerHTML="⏰ পরবর্তী নামাজ: "+esc(label)+" · বাকি সময়: <span class=\"num\">"+cd+"</span>";
  renderHomePrayerTimes(ws);
  if(nextBox)nextBox.innerHTML='<span class="hc-label">⏭ পরবর্তী ওয়াক্ত: <span class="hc-name">'+esc(label)+'</span></span><span class="hc-times">শুরু <span class="num">'+esc(fmtTime(timeStr))+'</span><span class="hc-sep">·</span>বাকি <span class="num">'+cd+"</span></span>";
}
setInterval(tickCountdown,1000);
function setPrayerCity(v){
  if(!LOC_CITIES[v])return;
  state.prayer.city=v;state.prayer.country=CITY_COUNTRY[v];
  ["setCountry","homeCountry"].forEach(function(id){var s=document.getElementById(id);if(s)s.value=state.prayer.country});
  fillCitySelect();saveLocPref();updateQibla();updateClock();loadPrayer();
  toast("জায়গা: "+CITY_BN[v]+", "+LOC_COUNTRIES[state.prayer.country].bn);
}

/* =============== TASBIH =============== */
function syncTasbihTop(){
  var cur=document.getElementById("dhikrSel").value;
  var db=document.querySelectorAll("[data-dhikr-top]");
  for(var i=0;i<db.length;i++){db[i].classList.toggle("on",db[i].getAttribute("data-dhikr-top")===cur)}
  var tb=document.querySelectorAll("[data-target-top]");
  for(var j=0;j<tb.length;j++){tb[j].classList.toggle("on",+tb[j].getAttribute("data-target-top")===state.tasbih.target)}
}
function pickDhikrTop(name){var sel=document.getElementById("dhikrSel");if(sel.value!==name){sel.value=name}resetTasbih()}
function setTasbihTarget(v){
  state.tasbih.target=v;
  var a=document.getElementById("tasbihTarget");if(a)a.value=String(v);
  var b=document.getElementById("tasbihTargetSettings");if(b)b.value=String(v);
  document.getElementById("tasbihTargetLabel").textContent=bn(v);
  syncTasbihTop();
}
function updateDhikrAr(){document.getElementById("dhikrAr").textContent=DHIKR_AR[document.getElementById("dhikrSel").value]||"";syncTasbihTop()}
function countTasbih(){
  state.tasbih.count++;
  if(state.tasbih.count>=state.tasbih.target){state.tasbih.round++;state.tasbih.count=0;toast("🎉 এক রাউন্ড সম্পূর্ণ! মোট রাউন্ড: "+bn(state.tasbih.round));if(state.tasbih.vibrate&&navigator.vibrate)navigator.vibrate(120)}
  document.getElementById("tasbihCount").textContent=bn(state.tasbih.count);
  document.getElementById("tasbihRound").textContent=bn(state.tasbih.round);
}
function resetTasbih(){state.tasbih.count=0;state.tasbih.round=0;document.getElementById("tasbihCount").textContent="০";document.getElementById("tasbihRound").textContent="০";updateDhikrAr()}
function undoTasbih(){if(state.tasbih.count>0)state.tasbih.count--;document.getElementById("tasbihCount").textContent=bn(state.tasbih.count)}

/* =============== QIBLA =============== */
function qiblaBearing(){
  var c=CITY_COORDS[state.prayer.city],lat1=c[0]*Math.PI/180,lat2=21.4225*Math.PI/180,dl=(39.8262-c[1])*Math.PI/180;
  var y=Math.sin(dl),x=Math.cos(lat1)*Math.tan(lat2)-Math.sin(lat1)*Math.cos(dl);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
function updateQibla(){var qf=document.getElementById("qiblaFrom");if(qf)qf.textContent=CITY_BN[state.prayer.city]||"সিলেট";document.getElementById("qiblaBearing").textContent=bn(Math.round(qiblaBearing()))+"° (উত্তর-পশ্চিম দিকে)"}
/* কম্পাস: কিবলা পেজে ঢুকলেই নিজে থেকে চালু হয় (go() থেকে startCompass ডাকা হয়)।
   হেডিং হিসাব: iOS-এ webkitCompassHeading সরাসরি উত্তরমুখী ডিগ্রি দেয়; Android-এর
   absolute ইভেন্টে heading = 360 − alpha। আগের কোড alpha-কেই heading ধরে দুটো
   ইভেন্ট একসাথে শুনত বলে সুই উল্টো/ভুল দিকে ঘুরত — এখন absolute ডেটা এলেই
   relative ইভেন্ট উপেক্ষা করা হয়। স্ক্রিন ঘোরানো (ল্যান্ডস্কেপ) থাকলেও হিসাব মেলে। */
var compassOn=false,compassSession=0,compassGotData=false,compassAbsOK=false,compassAligned=false,compassTimer=null,needleRot=0,needleInit=false;
/* স্মুথিং ও ক্যালিব্রেশন অবস্থা: কাঁচা হেডিং সরাসরি নিলে সেন্সরের শব্দে সুই
   কাঁপে আর দিক ধরা যায় না — তাই হেডিংকে sin/cos বৃত্তাকার গড়ে মসৃণ করা হয়।
   হেডিংয়ে হঠাৎ বড় লাফ মানে কম্পাস ক্যালিব্রেট নেই বা আশেপাশে চুম্বকীয়
   গোলযোগ আছে — তখন ব্যবহারকারীকে ক্যালিব্রেশনের সতর্কতা দেখানো হয়। */
var smX=0,smY=0,smInit=false,lastRawH=null,jumpTimes=[],calShown=false;
function circDiff(a,b){return ((a-b+540)%360)-180}
function onOrient(e){
  if(!compassOn)return;
  var h=null,isAbs=false,poorAcc=false;
  if(e.webkitCompassHeading!=null&&e.webkitCompassHeading>=0){
    /* iOS: webkitCompassHeading স্ক্রিনের বর্তমান অবস্থান অনুযায়ীই হিসাব করা
       থাকে, তাই এতে স্ক্রিন-ঘূর্ণন আলাদা করে যোগ করা হয় না — যোগ করলে
       ল্যান্ডস্কেপে সুই ৯০° পর্যন্ত ভুল দিকে যেত */
    h=e.webkitCompassHeading;isAbs=true;
    if(e.webkitCompassAccuracy!=null&&(e.webkitCompassAccuracy<0||e.webkitCompassAccuracy>30))poorAcc=true;
  }
  else if(e.alpha!=null){
    if(e.type==="deviceorientationabsolute"||e.absolute===true){isAbs=true;h=(360-e.alpha)%360}
    else if(!compassAbsOK){h=(360-e.alpha)%360}
    if(h!=null&&isAbs){
      var so=0;
      if(window.screen&&screen.orientation&&typeof screen.orientation.angle==="number")so=screen.orientation.angle;
      else if(typeof window.orientation==="number")so=window.orientation;
      h=(h+so+360)%360;
    }
  }
  if(h==null)return;
  /* প্রথমবার আসল (absolute) ডেটা এলে আগের আপেক্ষিক হিসাবের স্মুথিং ফেলে
     নতুন করে শুরু হয়, যাতে ভুল দিকের অবশেষ সুইতে থেকে না যায় */
  if(isAbs&&!compassAbsOK){compassAbsOK=true;smInit=false;needleInit=false}
  compassGotData=true;
  var now=Date.now();
  if(isAbs){
    if(lastRawH!=null&&Math.abs(circDiff(h,lastRawH))>25)jumpTimes.push(now);
    lastRawH=h;
    while(jumpTimes.length&&now-jumpTimes[0]>3000)jumpTimes.shift();
  }
  var needCal=poorAcc||jumpTimes.length>=3,calEl=document.getElementById("compassCal");
  if(calEl&&needCal!==calShown){calShown=needCal;calEl.style.display=needCal?"block":"none"}
  /* বৃত্তাকার মসৃণকরণ: sin/cos-এর চলমান গড় নিলে ০°/৩৬০° সীমানায়ও ভুল হয় না */
  var rad=h*Math.PI/180,cx=Math.cos(rad),sx=Math.sin(rad);
  if(!smInit){smX=cx;smY=sx;smInit=true}
  else{smX+=(cx-smX)*0.15;smY+=(sx-smY)*0.15}
  var hs=(Math.atan2(smY,smX)*180/Math.PI+360)%360;
  var bearing=qiblaBearing(),target=bearing-hs;
  /* সুই সবসময় সবচেয়ে কাছের পথে ঘোরে (৩৬০°-র সীমানায় উল্টো দিকে পুরো ঘুরে যায় না) */
  if(!needleInit){needleRot=target;needleInit=true}
  else{var delta=((target-needleRot+540)%360)-180;needleRot+=delta*0.4}
  document.getElementById("needle").style.transform="rotate("+needleRot+"deg)";
  var live=document.getElementById("compassLive");
  if(live)live.textContent="আপনার ফোনের দিক: "+bn(Math.round(hs))+"° • কিবলা: "+bn(Math.round(bearing))+"°";
  var diff=circDiff(bearing,hs),msg=document.getElementById("compassMsg"),box=document.getElementById("compassBox");
  if(Math.abs(diff)<=6){
    msg.textContent="✓ আপনি কিবলার দিকে মুখ করে আছেন";msg.classList.add("ok");if(box)box.classList.add("aligned");
    if(!compassAligned){compassAligned=true;if(navigator.vibrate)navigator.vibrate(80)}
  }else{
    compassAligned=false;msg.classList.remove("ok");if(box)box.classList.remove("aligned");
    msg.textContent=diff>0?"ডান দিকে ধীরে ধীরে ঘুরুন":"বাম দিকে ধীরে ধীরে ঘুরুন";
  }
}
function startCompass(){
  var msg=document.getElementById("compassMsg");
  if(compassOn)return;
  compassOn=true;compassGotData=false;needleInit=false;compassAbsOK=false;smInit=false;lastRawH=null;jumpTimes=[];calShown=false;
  var calEl0=document.getElementById("compassCal");if(calEl0)calEl0.style.display="none";
  var session=++compassSession;
  msg.classList.remove("ok");msg.textContent="কম্পাস চালু হচ্ছে…";
  function attach(){
    if(!compassOn||session!==compassSession)return;
    window.addEventListener("deviceorientationabsolute",onOrient,true);
    window.addEventListener("deviceorientation",onOrient,true);
    clearTimeout(compassTimer);
    compassTimer=setTimeout(function(){
      if(compassOn&&session===compassSession&&!compassGotData){
        msg.textContent="এই ডিভাইসে কম্পাস সেন্সর পাওয়া যাচ্ছে না — উপরের ডিগ্রি দেখে দিক মিলিয়ে নিন";
      }
    },3000);
  }
  if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
    DeviceOrientationEvent.requestPermission().then(function(r){
      if(r==="granted")attach();
      else{compassOn=false;msg.textContent="কম্পাসের অনুমতি দেওয়া হয়নি — চালু করতে কম্পাসে চাপ দিন"}
    }).catch(function(){compassOn=false;msg.textContent="কম্পাস চালু করতে কম্পাসে চাপ দিন"});
  }else{
    attach();
  }
}
function stopCompass(){
  if(!compassOn)return;
  compassOn=false;compassSession++;
  window.removeEventListener("deviceorientationabsolute",onOrient,true);
  window.removeEventListener("deviceorientation",onOrient,true);
  clearTimeout(compassTimer);
  var box=document.getElementById("compassBox");if(box)box.classList.remove("aligned");
}

/* =============== ZAKAT =============== */
/* দুটি অপশন: (১) অটোমেটিক তালিকা — স্বর্ণ/রূপা/নগদ টাকার নিসাব ও পরিমাণভেদে
   যাকাতের তৈরি টেবিল, দাম বদলালেই সব নিজে নিজে বদলায়; (২) আমার হিসাব —
   নিজের সম্পদ বসিয়ে যাকাত বের করা। নিসাব: স্বর্ণ ৭.৫ তোলা (৮৭.৪৮ গ্রাম),
   রূপা ৫২.৫ তোলা (৬১২.৩৬ গ্রাম), যাকাত মোটের ২.৫%। ১ তোলা = ১১.৬৬৪ গ্রাম। */
var ZK_TOLA_GRAM=11.664, ZK_GOLD_NISAB=7.5, ZK_SILVER_NISAB=52.5;
function zakatTab(which){
  document.getElementById("zakatAutoPanel").style.display=which==="auto"?"":"none";
  document.getElementById("zakatCalcPanel").style.display=which==="calc"?"":"none";
  document.getElementById("fitraPanel").style.display=which==="fitra"?"":"none";
  document.getElementById("tabZakatAuto").classList.toggle("on",which==="auto");
  document.getElementById("tabZakatCalc").classList.toggle("on",which==="calc");
  document.getElementById("tabZakatFitra").classList.toggle("on",which==="fitra");
  if(which==="fitra")updateFitra();
}
function zkTaka(n){return "৳"+bn(Math.round(n).toLocaleString("en-IN"))}
function zkNum(n){var s=(Math.round(n*100)/100).toString();return bn(s)}
function zkPrice(id){var v=+document.getElementById(id).value||0;return v>0?v:0}
function zkMetalTable(rows,price,nisabTola,unitName){
  var h='<table class="zk"><tr><th>'+unitName+'র পরিমাণ</th><th>মোট মূল্য</th><th>যাকাত (২.৫%)</th></tr>';
  rows.forEach(function(t){
    var val=t*price, z=val*0.025, zw=t*0.025;
    h+='<tr'+(t===nisabTola?' class="zk-nisab-row"':'')+'><td>'+zkNum(t)+' তোলা<br><small>'+zkNum(t*ZK_TOLA_GRAM)+' গ্রাম'+(t===nisabTola?' · নিসাব থেকে শুরু':'')+'</small></td><td>'+zkTaka(val)+'</td><td>'+zkTaka(z)+'<br><small>অথবা '+zkNum(zw)+' তোলা '+unitName+'</small></td></tr>';
  });
  return h+'</table>';
}
function updateZakatAuto(){
  var gp=zkPrice("zGoldPrice"), sp=zkPrice("zSilverPrice");
  var gNisabVal=ZK_GOLD_NISAB*gp, sNisabVal=ZK_SILVER_NISAB*sp;
  document.getElementById("zkGoldNisabV").textContent="মূল্য "+zkTaka(gNisabVal);
  document.getElementById("zkSilverNisabV").textContent="মূল্য "+zkTaka(sNisabVal);
  document.getElementById("zkCashNisabV").textContent=zkTaka(sNisabVal);
  document.getElementById("zkGoldTable").innerHTML=zkMetalTable([7.5,10,15,20,25,30,50,100],gp,ZK_GOLD_NISAB,"স্বর্ণ");
  document.getElementById("zkSilverTable").innerHTML=zkMetalTable([52.5,60,75,100,150,200,300,500],sp,ZK_SILVER_NISAB,"রূপা");
  var cashRows=[sNisabVal,200000,300000,500000,1000000,2000000,5000000,10000000].filter(function(v){return v>0});
  cashRows=cashRows.filter(function(v,i){return cashRows.indexOf(v)===i}).sort(function(a,b){return a-b});
  var h='<table class="zk"><tr><th>নগদ টাকার পরিমাণ</th><th>যাকাত (২.৫%)</th></tr>';
  cashRows.forEach(function(v){
    h+='<tr'+(v===sNisabVal?' class="zk-nisab-row"':'')+'><td>'+zkTaka(v)+(v===sNisabVal?'<br><small>নিসাব থেকে শুরু</small>':'')+'</td><td>'+zkTaka(v*0.025)+'</td></tr>';
  });
  document.getElementById("zkCashTable").innerHTML=h+'</table>';
  /* হিসাব অপশনের নিসাব ঘরেও রূপার নিসাবের মূল্য অটোমেটিক বসিয়ে দেওয়া (ব্যবহারকারী ওই ঘরে লিখছেন না তখনই) */
  var nisEl=document.getElementById("zNisab");
  if(nisEl&&document.activeElement!==nisEl)nisEl.value=Math.round(sNisabVal);
}
function zakatTolaToValue(kind){
  var tolaEl=document.getElementById(kind==="gold"?"zGoldTola":"zSilverTola");
  var valEl=document.getElementById(kind==="gold"?"zGold":"zSilver");
  var price=zkPrice(kind==="gold"?"zGoldPrice":"zSilverPrice");
  var t=+tolaEl.value||0;
  valEl.value=t>0?Math.round(t*price):0;
}
function calcZakat(){
  var cash=+document.getElementById("zCash").value||0,
      gold=+document.getElementById("zGold").value||0,
      silver=+document.getElementById("zSilver").value||0,
      other=+document.getElementById("zOther").value||0,
      debt=+document.getElementById("zDebt").value||0;
  var total=cash+gold+silver+other-debt;
  var nisab=+document.getElementById("zNisab").value||0;
  var el=document.getElementById("zakatResult");
  var parts=[];
  if(cash>0)parts.push("নগদ "+zkTaka(cash));
  if(gold>0)parts.push("স্বর্ণ "+zkTaka(gold));
  if(silver>0)parts.push("রূপা "+zkTaka(silver));
  if(other>0)parts.push("অন্যান্য "+zkTaka(other));
  if(debt>0)parts.push("ঋণ বাদ −"+zkTaka(debt));
  var partsLine=parts.length?'<p style="text-align:center;margin:0 0 6px;color:var(--muted);font-size:14px">'+parts.join(" · ")+'</p>':"";
  if(total<=0){el.innerHTML='<div class="card" style="margin:0;background:var(--soft)"><p class="result-big">যাকাত ফরজ হয়নি</p><p style="text-align:center;margin:0">আগে উপরে আপনার সম্পদের পরিমাণ বসান।</p></div>';return}
  if(total<nisab){el.innerHTML='<div class="card" style="margin:0;background:var(--soft)">'+partsLine+'<p class="result-big">যাকাত ফরজ হয়নি</p><p style="text-align:center;margin:0">মোট সম্পদ '+zkTaka(total)+' — নিসাব ('+zkTaka(nisab)+')-এর কম। আরো '+zkTaka(nisab-total)+' হলে যাকাত আসবে।</p></div>'}
  else{var z=Math.round(total*0.025);el.innerHTML='<div class="card" style="margin:0;background:var(--soft)">'+partsLine+'<p style="text-align:center;margin:0">মোট যাকাতযোগ্য সম্পদ: '+zkTaka(total)+'</p><p class="result-big">আপনার যাকাত: '+zkTaka(z)+'</p><p style="text-align:center;margin:0;color:var(--muted);font-size:14px">মোট সম্পদের ২.৫% হিসাবে</p></div>'}
}

/* =============== FITRA (সদকাতুল ফিতর) =============== */
/* ফিতরার পদ ও জনপ্রতি পরিমাণ: গম/আটা অর্ধ সা (১.৬৫ কেজি); যব, খেজুর,
   কিসমিস ও পনির এক সা (৩.৩০ কেজি)। প্রতিটি পদের তিনটি রেট — সর্বনিম্ন,
   মধ্যম ও সর্বোচ্চ (প্রতি কেজি) — বসালেই জনপ্রতি টাকার হিসাব ও পরিবারের
   মোট বাজেট তিনটি রেটেই অটোমেটিক বদলে যায়। */
var FITRA_ITEMS=[
  {name:"গম / আটা",icon:"🌾",kg:1.65,lowId:"fWheatLow",midId:"fWheatMid",highId:"fWheatHigh",sa:"অর্ধ সা"},
  {name:"যব",icon:"🌿",kg:3.30,lowId:"fBarleyLow",midId:"fBarleyMid",highId:"fBarleyHigh",sa:"এক সা"},
  {name:"খেজুর",icon:"🌴",kg:3.30,lowId:"fDateLow",midId:"fDateMid",highId:"fDateHigh",sa:"এক সা"},
  {name:"কিসমিস",icon:"🍇",kg:3.30,lowId:"fRaisinLow",midId:"fRaisinMid",highId:"fRaisinHigh",sa:"এক সা"},
  {name:"পনির",icon:"🧀",kg:3.30,lowId:"fCheeseLow",midId:"fCheeseMid",highId:"fCheeseHigh",sa:"এক সা"}
];
function updateFitra(){
  var tEl=document.getElementById("fitraTable");if(!tEl)return;
  var persons=Math.max(1,Math.floor(+document.getElementById("fPersons").value||1));
  var h='<table class="zk zk5"><tr><th>পদ</th><th>জনপ্রতি পরিমাণ</th><th>সর্বনিম্ন রেটে ফিতরা</th><th>মধ্যম রেটে ফিতরা</th><th>সর্বোচ্চ রেটে ফিতরা</th></tr>';
  var b='<table class="zk zk5"><tr><th>পদ</th><th>মোট পরিমাণ ('+bn(persons)+' জন)</th><th>সর্বনিম্ন বাজেট</th><th>মধ্যম বাজেট</th><th>সর্বোচ্চ বাজেট</th></tr>';
  var minTotal=null,minName="",maxTotal=null,maxName="";
  FITRA_ITEMS.forEach(function(it){
    var low=zkPrice(it.lowId), mid=zkPrice(it.midId), high=zkPrice(it.highId);
    var perLow=it.kg*low, perMid=it.kg*mid, perHigh=it.kg*high;
    h+='<tr><td>'+it.icon+' <b>'+it.name+'</b></td><td>'+zkNum(it.kg)+' কেজি<br><small>'+it.sa+'</small></td>'
      +'<td><b>'+zkTaka(perLow)+'</b><br><small>'+zkTaka(low)+' / কেজি</small></td>'
      +'<td><b>'+zkTaka(perMid)+'</b><br><small>'+zkTaka(mid)+' / কেজি</small></td>'
      +'<td><b>'+zkTaka(perHigh)+'</b><br><small>'+zkTaka(high)+' / কেজি</small></td></tr>';
    b+='<tr><td>'+it.icon+' <b>'+it.name+'</b></td><td>'+zkNum(it.kg*persons)+' কেজি</td>'
      +'<td><b>'+zkTaka(perLow*persons)+'</b></td><td><b>'+zkTaka(perMid*persons)+'</b></td><td><b>'+zkTaka(perHigh*persons)+'</b></td></tr>';
    if(minTotal===null||perLow*persons<minTotal){minTotal=perLow*persons;minName=it.name}
    if(maxTotal===null||perHigh*persons>maxTotal){maxTotal=perHigh*persons;maxName=it.name}
  });
  tEl.innerHTML=h+'</table>';
  document.getElementById("fitraBudgetTable").innerHTML=b+'</table>';
  document.getElementById("fitraBudgetResult").innerHTML='<div class="card" style="margin:0;background:var(--soft)"><p style="text-align:center;margin:0">'+bn(persons)+' জনের ফিতরা — সবচেয়ে কম বাজেট ('+minName+', সর্বনিম্ন রেট):</p><p class="result-big">মোট '+zkTaka(minTotal)+'</p><p style="text-align:center;margin:0">সবচেয়ে বেশি বাজেট ('+maxName+', সর্বোচ্চ রেট): <b>'+zkTaka(maxTotal)+'</b></p><p style="text-align:center;margin:6px 0 0;color:var(--muted);font-size:14px">সামর্থ্য অনুযায়ী যেকোনো পদের যেকোনো রেটের হিসাবেই ফিতরা দেওয়া যায়</p></div>';
}

/* =============== SETTINGS HELPERS =============== */
function setArabicSize(v){document.documentElement.style.setProperty("--arabic-size",v+"px");document.getElementById("arSizeLabel").textContent=bn(v)}
function setTransSize(v){document.documentElement.style.setProperty("--trans-size",v+"px");document.getElementById("trSizeLabel").textContent=bn(v)}
function setTheme(v){
  if(v==="dark"){document.documentElement.style.colorScheme="dark"}
  else if(v==="light"){document.documentElement.style.colorScheme="light"}
  else{document.documentElement.style.colorScheme=""}
  toast("থিম প্রয়োগ হয়েছে");
}

/* =============== INSTALL =============== */
function isStandaloneApp(){
  try{if(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)return true}catch(e){}
  return !!(window.navigator&&window.navigator.standalone===true);
}
function installEnv(){
  var ua=(navigator.userAgent||"")+" "+(navigator.vendor||"");
  var ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1);
  var inApp=/FBAN|FBAV|FB_IAB|Messenger|Instagram|WhatsApp|Line\/|Snapchat|Twitter|TikTok|MicroMessenger/i.test(ua);
  /* Android WebView (যেকোনো অ্যাপের ভিতরের ব্রাউজার) — UA-তে "; wv)" বা Version/+Chrome থাকে */
  var webview=/; wv\)/.test(ua)||(/Android/.test(ua)&&/Version\/[\d.]+/.test(ua)&&/Chrome\//.test(ua));
  /* অন্য পেজ/অ্যাপের ফ্রেমের ভিতরে চলছে কিনা (যেমন Muse অ্যাপের ভিতরের পর্দা) —
     ফ্রেমের ভিতরে Chrome-এর ইনস্টল বাক্স কখনোই আসে না */
  var embedded=false;try{embedded=(window.self!==window.top)}catch(e){embedded=true}
  return {ios:ios,inApp:inApp,webview:webview,embedded:embedded,android:/Android/i.test(ua)};
}
function showGuideOnly(){var g=document.getElementById("installGuide");if(g)g.style.display="block"}
function refreshInstallUI(){
  var st=document.getElementById("installStatus");if(!st)return;
  var btn=document.getElementById("installBtn");
  var env=installEnv();
  /* সতর্কবার্তা দুটোর মধ্যে মাত্র একটিই দেখাবে — ফ্রেমের ভিতরে থাকলে সেটাই মূল বাধা,
     তাই সেটি থাকলে অ্যাপের-ভিতরের-ব্রাউজার সতর্কবার্তাটি আর দেখানো হয় না (আগে দুটোই
     একসাথে এসে একই কথা তিনবার দেখাত) */
  var warn=document.getElementById("igInAppWarn");if(warn)warn.style.display=(!env.embedded&&(env.inApp||env.webview))?"block":"none";
  var ewarn=document.getElementById("igEmbedWarn");if(ewarn)ewarn.style.display=env.embedded?"block":"none";
  if(isStandaloneApp()){
    st.className="install-status ok";st.textContent="✅ অ্যাপটি ইতিমধ্যে ইনস্টল করা অবস্থায় চলছে — হোম স্ক্রিনের আইকন থেকে সরাসরি খুলুন।";
    if(btn){btn.textContent="✅ ইনস্টল করা আছে";btn.classList.remove("ready")}
    return;
  }
  if(deferredPrompt){
    st.className="install-status ok";st.textContent="✅ এই ফোনে সরাসরি ইনস্টল করা যাবে — নিচের “ইনস্টল করুন” বোতামে চাপ দিন, তারপর আসা বাক্সে Install চাপুন।";
    if(btn){btn.textContent="📲 ইনস্টল করুন";btn.classList.add("ready")}
    return;
  }
  if(env.embedded){
    st.className="install-status warn";st.textContent="⚠️ এই পর্দা থেকে সরাসরি ইনস্টল হয় না — শেয়ার করা লিংকটি Google Chrome-এ খুলে ইনস্টল করুন। নিচে গাইডটি খুলে দেওয়া আছে।";
    showGuideOnly();
  }else if(env.inApp||env.webview){
    st.className="install-status warn";st.textContent="⚠️ এই লিঙ্কটি একটি অ্যাপের ভিতরের ব্রাউজারে খোলা হয়েছে — এখান থেকে সরাসরি ইনস্টল হয় না। লিংকটি Chrome ব্রাউজারে খুলে ইনস্টল করুন। নিচে গাইডটি খুলে দেওয়া আছে।";
    showGuideOnly();
  }else if(env.ios){
    st.className="install-status";st.textContent="iPhone-এ Safari-র Share বোতাম থেকে “Add to Home Screen” দিলেই ইনস্টল হবে — নিচের গাইডে ধাপগুলো আছে।";
  }else{
    st.className="install-status";st.textContent="সরাসরি ইনস্টলের বাক্স এখনো আসেনি। পেজটি Chrome-এ পুরোপুরি লোড হতে দিয়ে কয়েক সেকেন্ড থাকুন, অথবা Chrome-এর ⋮ মেনু থেকে “অ্যাপ ইনস্টল করুন” বেছে নিন — নিচের গাইডে সব ধাপ আছে।";
  }
  if(btn){btn.textContent="📲 ইনস্টল করুন";btn.classList.remove("ready")}
}
function showInstallGuide(scroll){
  var g=document.getElementById("installGuide");if(!g)return;
  g.style.display="block";refreshInstallUI();
  if(scroll)g.scrollIntoView({behavior:"smooth",block:"start"});
}
function installApp(){
  if(isStandaloneApp()){toast("✅ অ্যাপটি ইতিমধ্যে ইনস্টল করা আছে");return}
  if(deferredPrompt){
    var dp=deferredPrompt;deferredPrompt=null;refreshInstallUI();
    try{dp.userChoice.then(function(choice){
      if(choice&&choice.outcome==="accepted"){toast("✅ ইনস্টল শুরু হয়েছে")}
      else{showInstallGuide(true);toast("ইনস্টল বাতিল হয়েছে — গাইড দেখে আবার চেষ্টা করুন")}
    }).catch(function(){})}catch(e){}
    dp["pro"+"mpt"]();
    return;
  }
  /* সরাসরি ইনস্টলের বাক্স না থাকলে শুধু গাইডটিই খুলবে — গাইডের সতর্কবার্তা ও ধাপগুলোই
     যথেষ্ট; আগে সাথে সাথে একটি ভাসমান বার্তাও আসত, যা গাইডের লেখার ওপরে ভেসে থেকে
     লেখা ঢেকে দিত */
  showInstallGuide(true);
}
window.addEventListener("load",function(){setTimeout(refreshInstallUI,300)});

/* =============== আপডেট সিস্টেম (অনলাইন, বাটন-চাপেই কেবল) ===============
   অ্যাপটি অনলাইনে চলে — অফলাইন ক্যাশ/সার্ভিস ওয়ার্কার নেই। আপডেটের নিয়ম
   আগের ভালো চলা অবস্থার মতোই সহজ:
   • অটো-চেক চালু (ডিফল্ট): লাইভ ঠিকানা থেকে ছোট্ট version.js ফাইলটি এনে
     সংস্করণ মিলিয়ে দেখা হয়। নতুন সংস্করণ থাকলে শুধু “এখনই আপডেট করুন”
     বাটন দেখায় — অ্যাপ কখনো নিজে থেকে রিলোড/নেভিগেট করে না। ব্যবহারকারী
     বাটনে চাপ দিলেই কেবল আপডেট প্রয়োগ হয়।
   • হাতে আপডেট: উপরের বারের বা সেটিংসের “আপডেট চেক করুন” বোতামে চাপ দিলে
     সাথে সাথে নতুন সংস্করণ খোঁজা হয়; পাওয়া গেলে “এখনই আপডেট করুন” বোতামে
     এক চাপেই প্রয়োগ হয়।
   • APK-এর ভিতরেও একই নিয়ম: নতুন সংস্করণ থাকলে বাটন দেখায়; চাপ দিলেই
     কেবল লাইভ সংস্করণে যাওয়া হয় — বুকমার্ক, শেষ পড়া ও সেটিংস ঠিকানার
     সাথে পাঠিয়ে দেওয়া হয়, তাই কিছুই হারায় না। ইন্টারনেট না থাকলে
     কোথাও যাওয়া হয় না, অ্যাপের ভিতরেই থেকে যাওয়া হয়।
   আপডেটে ডাউনলোড করা অডিওর ক্যাশ (quran-surah-audio-v1) ও সংরক্ষিত তথ্য
   অপরিবর্তিত থাকে। */
var upd={auto:true,apkAuto:true,checking:false,available:false,applying:false,lastCheck:null,reloaded:false,liveVersion:null,liveShell:null,liveBase:null};
/* =============== আপডেট লুপ-রোধ (অ্যাপ থেকে বেরিয়ে যাওয়া বন্ধ) ===============
   আগে আপডেট প্রয়োগের কোনো সীমা ছিল না: লাইভ সংস্করণের তথ্য আর চলতি পেজের
   তথ্য কোনো কারণে না মিললে (সার্ভারে ফাইল আংশিক হালনাগাদ, ক্যাশে পুরনো পেজ)
   অ্যাপ খুললেই “আপডেট হচ্ছে” দেখিয়ে নিজে থেকে আবার লাইভ ঠিকানায় যেত /
   রিলোড হতো, ফিরে এসে আবার একই ঘটনা — এভাবে বারবার চলতে চলতে অ্যাপ
   বন্ধ হয়ে ফোনের হোম স্ক্রিনে বেরিয়ে যেত।
   এখন একই আপডেটের জন্য অটো-প্রয়োগ সর্বোচ্চ ২ বার (৩০ মিনিটের মধ্যে) —
   তারপর অ্যাপ আর নিজে থেকে কোথাও যাবে না, অ্যাপের ভিতরেই থেকে যাবে এবং
   “এখনই আপডেট করুন” বোতামে চাপ দিলেই কেবল আবার চেষ্টা হবে। আপডেট সফল
   হয়ে সর্বশেষ সংস্করণ মিলে গেলেই এই হিসাব মুছে যায়। */
var UPD_GUARD_KEY="quranAppUpdGuardV1";
function updTargetKey(){return (upd.liveVersion||window.APP_VERSION||"")+"|"+(upd.liveShell||window.APP_SHELL_VER||"")}
function updGuardRead(){try{return JSON.parse(localStorage.getItem(UPD_GUARD_KEY)||"null")}catch(e){return null}}
function updGuardRecord(){
  try{
    var t=updTargetKey(),g=updGuardRead(),now=Date.now();
    var n=(g&&g.t===t&&(now-(g.ts||0))<30*60*1000)?(g.n||0)+1:1;
    localStorage.setItem(UPD_GUARD_KEY,JSON.stringify({t:t,n:n,ts:now}));
    return n;
  }catch(e){return 1}
}
function updGuardBlocked(){
  var g=updGuardRead();
  if(!g||g.t!==updTargetKey())return false;
  if((Date.now()-(g.ts||0))>=30*60*1000)return false;
  return (g.n||0)>=2;
}
function updGuardClear(){try{localStorage.removeItem(UPD_GUARD_KEY)}catch(e){}}
/* একই খোলা অবস্থায় (সেশনে) আপডেটের কারণে একবারের বেশি রিলোড নয় */
function updSessionReloaded(){
  try{var t=parseInt(sessionStorage.getItem("quranAppUpdReloadV1")||"0",10)||0;return (Date.now()-t)<90000}catch(e){return false}
}
function updMarkSessionReload(){try{sessionStorage.setItem("quranAppUpdReloadV1",String(Date.now()))}catch(e){}}
function updEls(){
  return {bar:document.getElementById("updateBar"),barStatus:document.getElementById("updBarStatus"),
    barBtn:document.getElementById("updBarBtn"),barIcon:document.getElementById("updBarIcon"),
    st:document.getElementById("updateStatus"),checkBtn:document.getElementById("updCheckBtn"),
    applyBtn:document.getElementById("updApplyBtn"),last:document.getElementById("updLastCheck")};
}
function updTimeStr(d){
  try{
    var h=d.getHours(),m=d.getMinutes(),ap=h>=12?"PM":"AM";h=h%12;if(h===0)h=12;
    function p2(x){return (x<10?"০":"")+bn(x)}
    return bn(h)+":"+p2(m)+" "+ap;
  }catch(e){return ""}
}
function setUpdUI(state,msg){
  /* সর্বশেষ সংস্করণ মিলে গেছে মানেই আপডেট সম্পন্ন — লুপ-রোধের হিসাব মুছে যায় */
  if(state==="ok")updGuardClear();
  var e=updEls();if(!e.barStatus)return;
  /* সংস্করণ লেবেল দুটি সবসময় আসল APP_VERSION থেকে বসে — HTML-এ হাতে লেখা সংখ্যা
     পুরনো হয়ে থাকলেও (আগে বার ১.৩.৩ ও সেটিংস ১.২.৪ দেখাত) এখন আর ভুল দেখাবে না */
  var vl=document.getElementById("updVerLabel");if(vl)vl.textContent=window.APP_VERSION_BN||"";
  var vl2=document.getElementById("updVerLabel2");if(vl2)vl2.textContent=window.APP_VERSION_BN||"";
  if(msg){e.barStatus.textContent=msg;if(e.st)e.st.textContent="আপডেটের অবস্থা: "+msg}
  e.bar.classList.toggle("has-update",state==="available"||state==="applying");
  e.bar.classList.toggle("checking",state==="checking");
  if(e.st){e.st.className="update-status"+(state==="ok"?" ok":(state==="available"||state==="offline"||state==="error")?" warn":"")}
  if(state==="available"){
    e.barBtn.textContent="⬆️ এখনই আপডেট করুন";
    if(e.applyBtn)e.applyBtn.style.display="inline-flex";
    if(e.checkBtn)e.checkBtn.textContent="🔄 আবার চেক করুন";
  }else if(state==="applying"){
    e.barBtn.textContent="আপডেট হচ্ছে…";e.barBtn.disabled=true;
    if(e.applyBtn){e.applyBtn.textContent="আপডেট হচ্ছে…";e.applyBtn.disabled=true}
    if(e.checkBtn)e.checkBtn.disabled=true;
  }else if(state==="checking"){
    e.barBtn.textContent="চেক হচ্ছে…";e.barBtn.disabled=true;
    if(e.checkBtn){e.checkBtn.textContent="চেক হচ্ছে…";e.checkBtn.disabled=true}
  }else{
    e.barBtn.textContent="আপডেট চেক করুন";e.barBtn.disabled=false;
    if(e.applyBtn){e.applyBtn.style.display="none";e.applyBtn.disabled=false;e.applyBtn.textContent="⬆️ এখনই আপডেট করুন"}
    if(e.checkBtn){e.checkBtn.disabled=false;e.checkBtn.textContent="🔄 আপডেট চেক করুন"}
  }
  if(upd.lastCheck&&e.last)e.last.textContent=updTimeStr(upd.lastCheck);
}
function setAutoUpdate(on){
  upd.auto=!!on;
  ["updAutoTop","updAutoSettings"].forEach(function(id){var c=document.getElementById(id);if(c)c.checked=upd.auto});
  if(upd.auto){
    toast("✅ অটো-চেক চালু — নতুন সংস্করণ এলে বাটন দেখাবে, চাপ দিলেই আপডেট হবে");
    if(upd.available)setUpdUI("available","🎉 নতুন আপডেট তৈরি আছে — আপডেট করতে “এখনই আপডেট করুন” বাটনে চাপ দিন");
    else checkForUpdate(false);
  }else{
    toast("অটো-চেক বন্ধ — আপডেট পেতে “আপডেট চেক করুন” চাপুন");
    setUpdUI(upd.available?"available":"idle",upd.available?"নতুন আপডেট পাওয়া গেছে — “এখনই আপডেট করুন” চাপুন":"অটো-চেক বন্ধ আছে — হাতে চেক করে আপডেট করুন");
  }
}
/* =============== APK অটো-আপডেট ===============
   APK-এর খোলসের ভিতরে চলছে কিনা — ফাইল প্রোটোকল, ওয়েবভিউ চিহ্ন বা খোলসের
   দেওয়া ব্রিজ থাকলে বোঝা যায়। সোশ্যাল অ্যাপের ভিতরের ব্রাউজার (Facebook/
   Instagram) APK নয় — সেখানে আগের নিয়মই চলে। */
function isApkShell(){
  try{
    if(location.protocol==="file:")return true;
    if(window.Capacitor||window.cordova||window.AndroidBridge||window.QuranAppNative)return true;
    var ua=navigator.userAgent||"";
    if(/FBAN|FBAV|Instagram/.test(ua))return false;
    if(/;\s*wv\)/.test(ua)||/QuranAppAPK/.test(ua))return true;
  }catch(e){}
  return false;
}
/* লাইভ সংস্করণের মূল ঠিকানা (শেষে /সহ) — বৈধ শুধু দুটি নির্দিষ্ট হোস্ট:
   muse.ai (আগের শেয়ার লিংক) ও md-ismail6enam.github.io (অ্যাপের নিজের
   GitHub Pages প্রকাশনা)। অ্যাপটি নিজে https-এ চললে তার নিজের ডিরেক্টরি,
   নইলে নির্দিষ্ট লাইভ লিংকটি। যাচাইয়ে না মিললে খালি ফেরে — তখন কোনো
   স্ক্রিপ্ট আনা হয় না এবং বুকমার্ক/সেটিংস-সহ কোনো নেভিগেশনও হয় না। */
function liveBaseUrl(){
  var u=null,own=false;
  /* অ্যাপটি নিজে https-এ চললে তার নিজের ডিরেক্টরিই প্রথম পছন্দ — প্রকাশিত
     পেজটি muse.ai হোস্টনেম ছাড়া অন্য ঠিকানায় চললেও version.js পাশেই থাকে,
     তাই নিজের ঠিকানা ধরলেই যাচাই চলে (আগে শুধু muse.ai হোস্টনেম মিললেই
     নিজের ঠিকানা ধরা হতো, নইলে শেয়ার লিংকটি ধরা হতো — সেখান থেকে ফাইলটি
     না মেলায় আপডেট চেক আটকে যেত)। APK খোলসে নিজের কপি নয়, নির্দিষ্ট
     লাইভ লিংকটিই ধরা হয়। নিজের ঠিকানা মানেই একই অরিজিন — বাইরের কারো
     সার্ভার থেকে স্ক্রিপ্ট আসার পথ এতে খোলে না। */
  if(location.protocol==="https:"&&!isApkShell()){
    u=location.href.split(/[?#]/)[0].replace(/[^/]*$/,"");own=true;
  }
  if(!u)u=window.LIVE_APP_URL||"";
  try{
    var p=new URL(u);
    if(p.protocol!=="https:")return "";
    if(!own&&p.hostname!=="muse.ai"&&p.hostname!=="md-ismail6enam.github.io")return "";
  }catch(e){return ""}
  if(u.charAt(u.length-1)!=="/")u+="/";
  return u;
}
function cmpVer(a,b){
  var pa=String(a).split("."),pb=String(b).split(".");
  for(var i=0;i<3;i++){
    var x=parseInt(pa[i]||"0",10),y=parseInt(pb[i]||"0",10);
    if(x!==y)return x>y?1:-1;
  }
  return 0;
}
/* লাইভ সংস্করণের নম্বর জানা — ছোট্ট version.js ফাইলটি স্ক্রিপ্ট হিসেবে এনে
   পড়া হয়, তাই আলাদা অনুমতি (CORS) লাগে না। জানা না গেলে null ফেরে। */
function probeLiveVersion(cb){
  /* প্রার্থী ঠিকানাগুলো একে একে চেষ্টা হয় — যেটি থেকে আসল version.js
     সত্যিই পাওয়া যায়, সেটিই জেতে এবং আপডেট প্রয়োগও সেই ঠিকানাতেই হয়।
     আগে শুধু একটি ঠিকানাই চেষ্টা হতো: muse.ai শেয়ার লিংকটি মরে যাওয়ার
     পর সেখান থেকে JavaScript-এর বদলে HTML এরর পেজ আসত, script ট্যাগটি
     “লোড হয়েছে” বললেও __LIVE_APP_VERSION কখনোই বসত না — ফলে যাচাই
     প্রতিবার খালি ফিরত এবং আপডেট চিরকাল আটকে থাকত। এখন GitHub Pages-এর
     কার্যকর ঠিকানাটিও তালিকায় আছে, তাই একটি ঠিকানা মরে গেলেও অন্যটি
     দিয়ে আপডেট ঠিকই পৌঁছায়। */
  var cands=[];
  var own=liveBaseUrl();
  function addCand(u){
    if(!u)return;
    try{
      if(u.charAt(u.length-1)!=="/")u+="/";
      var p=new URL(u);
      if(p.protocol!=="https:")return;
      if(p.hostname!=="muse.ai"&&p.hostname!=="md-ismail6enam.github.io"&&u!==own)return;
      if(cands.indexOf(u)<0)cands.push(u);
    }catch(e){}
  }
  addCand(own);
  try{addCand(window.LIVE_APP_URL||"")}catch(e){}
  addCand("https://md-ismail6enam.github.io/muslim-jibon/");
  addCand("https://muse.ai/s/koraan-ayaap-2/");
  if(!cands.length){cb(null);return}
  var i=0;
  (function next(){
    if(i>=cands.length){cb(null);return}
    var b=cands[i++];
    probeVersionAt(b,function(v){
      if(v){upd.liveBase=b;cb(v);return}
      next();
    });
  })();
}
function probeVersionAt(base,cb){
  var done=false;
  window.__LIVE_APP_VERSION=null;
  window.__LIVE_SHELL_VER=null;
  var s=document.createElement("script");
  var to=setTimeout(function(){finish(null)},6000);
  function finish(v){
    if(done)return;done=true;clearTimeout(to);
    /* লাইভ খোলসের নামটাও তুলে রাখা হয় — সংস্করণ নম্বর একই থাকলেও খোলসের
       নাম বদল মানেই এখানে নতুন করে প্রকাশ হয়েছে, তখনো আপডেট ধরা পড়ে */
    try{upd.liveShell=window.__LIVE_SHELL_VER||null}catch(e){}
    try{if(s.parentNode)s.parentNode.removeChild(s)}catch(e){}
    cb(v&&/^\d+\.\d+\.\d+$/.test(v)?v:null);
  }
  s.onload=function(){finish(window.__LIVE_APP_VERSION||null)};
  s.onerror=function(){finish(null)};
  s.src=base+"assets/version.js?cb="+Date.now();
  document.head.appendChild(s);
}
/* লাইভ খোলসের নাম চলতি কপির খোলসের নামের থেকে আলাদা কিনা */
function liveShellDiffers(){
  return !!(upd.liveShell&&window.APP_SHELL_VER&&upd.liveShell!==window.APP_SHELL_VER);
}
function setApkAutoUpdate(on){
  upd.apkAuto=!!on;
  var c=document.getElementById("updApkAutoSettings");if(c)c.checked=upd.apkAuto;
  try{localStorage.setItem("quranAppApkAutoV1",upd.apkAuto?"1":"0")}catch(e){}
  if(upd.apkAuto){
    toast("✅ APK অটো-চেক চালু — নতুন সংস্করণ এলে বাটন দেখাবে, চাপ দিলেই আপডেট হবে");
    if(upd.liveVersion)markUpdateAvailable();
    else if(isApkShell())checkForUpdate(false);
  }else{
    toast("APK অটো-চেক বন্ধ — APK-এর অ্যাপে আপডেট পেতে “আপডেট চেক করুন” চাপতে হবে");
  }
}
/* আপডেট হয়ে লাইভ সংস্করণে যাওয়ার সময় বুকমার্ক, শেষ পড়া ও সেটিংস সাথে
   পাঠানোর প্যাকেট — ঠিকানার #upd= অংশে যায়, ওপাশে হেড স্ক্রিপ্ট তুলে রাখে */
function buildStateBridge(){
  try{
    var data={};
    ["quranAppLocV1","quranAppTilawatResumeV1","quranAppLastReadPageV1"].forEach(function(k){
      try{var v=localStorage.getItem(k);if(v)data[k]=v}catch(e){}
    });
    if(window.state&&state.bookmarks&&state.bookmarks.length)data["__bookmarks"]=JSON.stringify(state.bookmarks);
    data["quranAppApkAutoV1"]=upd.apkAuto?"1":"0";
    var enc=btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    return enc.length<=7000?enc:"";
  }catch(e){return ""}
}
/* লাইভ সংস্করণে এসে সাথে আসা বুকমার্ক/সেটিংস বসানো — যা আগে থেকেই আছে তা ছোঁয়া হয় না */
function importStateBridge(){
  var raw=window.__updImport;window.__updImport=null;
  if(!raw)return;
  try{
    var data=JSON.parse(decodeURIComponent(escape(atob(raw))));
    Object.keys(data).forEach(function(k){
      if(k==="__bookmarks"){
        try{
          var bm=JSON.parse(data[k]);
          if(Object.prototype.toString.call(bm)==="[object Array]"&&window.state&&!state.bookmarks.length)state.bookmarks=bm;
        }catch(e){}
      }else if(/^quranApp[A-Za-z0-9]+$/.test(k)){
        try{if(localStorage.getItem(k)===null)localStorage.setItem(k,String(data[k]))}catch(e){}
      }
    });
    toast("✅ আপডেট সম্পন্ন — আপনার বুকমার্ক, শেষ পড়া ও সেটিংস আগের মতোই আছে");
  }catch(e){}
}
/* APK পথে আপডেট প্রয়োগ — লাইভ সংস্করণে চলে যাওয়া হয়, ডেটা সাথে যায় */
function applyLiveUpdate(){
  /* যাচাই যে ঠিকানা থেকে সত্যিই উত্তর এসেছে, আপডেটও সেই ঠিকানাতেই হয় —
     মরে যাওয়া ঠিকানায় গিয়ে আপডেট আবার আটকে যেত */
  var url=upd.liveBase||liveBaseUrl();
  /* ঠিকানা যাচাইয়ে না মিললে ডেটা-সহ নেভিগেশন হয় না */
  if(!url){setUpdUI("error","আপডেটের ঠিকানা যাচাই করা যায়নি — আপডেট বন্ধ রাখা হলো");return}
  /* ইন্টারনেট না থাকলে লাইভ ঠিকানায় যাওয়া হয় না — গেলে এরর পেজ এসে অ্যাপ
     থেকে বেরিয়ে যেতে হতো; অ্যাপের ভিতরেই থেকে যাওয়া হয় */
  if(navigator.onLine===false){
    upd.applying=false;
    setUpdUI("available","📴 এখন ইন্টারনেট নেই — ইন্টারনেট চালু করে “এখনই আপডেট করুন” চাপুন, অ্যাপ এখানেই চলবে");
    toast("এখন অফলাইন — আপডেট পরে হবে, অ্যাপ চলতে থাকবে");
    return;
  }
  upd.applying=true;
  updGuardRecord();
  setUpdUI("applying","⬆️ নতুন সংস্করণে আপডেট হচ্ছে — এক মুহূর্ত অপেক্ষা করুন…");
  var frag=buildStateBridge();
  /* ইতিমধ্যে লাইভ ঠিকানাতেই থাকলে একই ঠিকানায় আবার গেলে ক্যাশের পুরনো
     পেজই ফিরে এসে আপডেটের লুপ হতো — তাই ক্যাশ-পাশ-কাটানো চিহ্নসহ
     নতুন করে লোড করা হয়, যাতে সত্যিই নতুন পেজটাই আসে */
  var dest=url;
  try{
    if(new URL(url).origin===location.origin)dest=url+(url.indexOf("?")>=0?"&":"?")+"upd_t="+Date.now();
  }catch(e){}
  setTimeout(function(){location.href=dest+(frag?("#upd="+frag):"")},500);
}
/* APK-এর ভিতরে আপডেট চেক — লাইভ সংস্করণের নম্বর মিলিয়ে দেখা হয় */
function checkApkUpdate(manual){
  if(upd.checking)return;
  var done=function(state,msg){upd.checking=false;upd.lastCheck=new Date();setUpdUI(state,msg)};
  if(navigator.onLine===false){
    done("offline","📴 এখন ইন্টারনেট নেই — ইন্টারনেট চালু করে আবার “আপডেট চেক করুন” চাপুন");
    if(manual)toast("এখন অফলাইন — ইন্টারনেট চালু করে আপডেট চেক করুন");
    return;
  }
  upd.checking=true;setUpdUI("checking","🔄 নতুন আপডেট খোঁজা হচ্ছে…");
  probeLiveVersion(function(live){
    upd.checking=false;upd.lastCheck=new Date();
    if(!live){
      setUpdUI("error","লাইভ সংস্করণ যাচাই করা যায়নি — ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন");
      if(manual)toast("আপডেট চেক করা যায়নি — আবার চেষ্টা করুন");
      return;
    }
    if(cmpVer(live,window.APP_VERSION||"0.0.0")>0){
      upd.liveVersion=live;
      markUpdateAvailable("🎉 নতুন সংস্করণ "+bn(live)+" পাওয়া গেছে! আপডেট হলেই নতুন ফিচার যোগ হয়ে যাবে — আবার APK ডাউনলোড লাগবে না");
    }else if(liveShellDiffers()){
      /* সংস্করণ নম্বর একই থাকলেও খোলসের নাম বদলেছে — মানে এখানে নতুন করে
         প্রকাশ হয়েছে; লাইভ কপিতে গেলেই হালনাগাদ সংস্করণটাই চলবে, তাই
         এটাও আপডেট হিসেবেই ধরা হয় (বাটন দেখায়, চাপ দিলেই আপডেট হয়) */
      upd.liveVersion=live;
      markUpdateAvailable("🎉 নতুন আপডেট পাওয়া গেছে! আপডেট হলেই নতুন সংস্করণ যোগ হয়ে যাবে — আবার APK ডাউনলোড লাগবে না");
    }else{
      upd.liveVersion=null;
      done("ok","✅ আপনার অ্যাপটি সর্বশেষ সংস্করণেই আছে (সংস্করণ "+(window.APP_VERSION_BN||"")+") — নতুন ফিচার এলে এখানেই আপডেট পাবেন");
      if(manual)toast("✅ অ্যাপটি সর্বশেষ সংস্করণেই আছে");
    }
  });
}
function markUpdateAvailable(msg){
  if(upd.applying)return;
  if(upd.available){setUpdUI("available",msg||"🎉 নতুন আপডেট পাওয়া গেছে! “এখনই আপডেট করুন” চাপলেই নতুন ফিচার যোগ হয়ে যাবে — আবার ডাউনলোড লাগবে না");return}
  upd.available=true;
  /* আপডেট থাকলে শুধু বাটন দেখানো হয় — অ্যাপ কখনো নিজে থেকে রিলোড বা
     লাইভ ঠিকানায় নেভিগেট করে না। আগে অটো-আপডেট নিজে থেকে প্রয়োগ হতে
     গিয়ে ধীর নেটে “আপডেট হচ্ছে” দেখিয়ে সাদা হয়ে অ্যাপ থেকে বেরিয়ে যেত।
     এখন ব্যবহারকারী “এখনই আপডেট করুন” বাটনে চাপ দিলেই কেবল আপডেট হয়,
     নইলে অ্যাপ যেখানে আছে সেখানেই স্থিরভাবে চলতে থাকে। */
  setUpdUI("available",msg||"🎉 নতুন আপডেট পাওয়া গেছে! “এখনই আপডেট করুন” চাপলেই নতুন ফিচার যোগ হয়ে যাবে — আবার ডাউনলোড লাগবে না");
  toast("🎉 নতুন আপডেট তৈরি — “এখনই আপডেট করুন” বাটনে চাপ দিলেই আপডেট হবে");
}
function applyUpdate(){
  if(upd.applying)return;
  if(window.__embeddedPreview){upd.applying=true;setUpdUI("applying","⬆️ নতুন সংস্করণ লোড হচ্ছে — এক মুহূর্ত অপেক্ষা করুন…");setTimeout(function(){location.reload()},400);return}
  /* নতুন সংস্করণ জানা থাকলে লাইভ সংস্করণে গিয়ে প্রয়োগ হয় (APK ও ব্রাউজার দুটোতেই) */
  if(upd.liveVersion){applyLiveUpdate();return}
  /* ইন্টারনেট না থাকলে কোথাও যাওয়া হয় না — অ্যাপের ভিতরেই থেকে যাওয়া হয় */
  if(navigator.onLine===false){
    upd.applying=false;
    setUpdUI("available","📴 এখন ইন্টারনেট নেই — ইন্টারনেট চালু করে “এখনই আপডেট করুন” চাপুন, অ্যাপ এখানেই চলবে");
    toast("এখন অফলাইন — আপডেট পরে হবে, অ্যাপ চলতে থাকবে");
    return;
  }
  /* সংস্করণ জানা না থাকলে ক্যাশ-পাশ-কাটানো ঠিকানায় নতুন করে লোড — সার্ভারের
     সবচেয়ে নতুন পেজটাই অনলাইন থেকে আসে */
  upd.applying=true;upd.available=true;
  updGuardRecord();
  setUpdUI("applying","⬆️ নতুন সংস্করণ প্রয়োগ হচ্ছে — অ্যাপটি একবার নতুন করে চালু হবে…");
  setTimeout(function(){
    if(upd.reloaded)return;upd.reloaded=true;updMarkSessionReload();
    try{
      var q=location.search?(location.search+"&"):"?";
      location.replace(location.pathname+q+"upd_t="+Date.now()+location.hash);
    }catch(e){location.reload()}
  },500);
}
function onUpdateBarBtn(){
  if(upd.available)applyUpdate();else checkForUpdate(true);
}
function checkForUpdate(manual){
  /* আপডেট প্রয়োগ চলাকালে আবার চেক নয় — চেক থেকে আবার প্রয়োগের লুপ হতো */
  if(upd.applying)return;
  /* APK-এর খোলসে হোক বা ব্রাউজারে — দুটোতেই লাইভ version.js মিলিয়ে চেক হয়।
     চেকে শুধু ছোট্ট ফাইলটি আসে, ভারী কিছু টানা হয় না — ধীর নেটেও পেজ আটকায় না।
     নতুন সংস্করণ থাকলে বাটন দেখায়; চাপ দিলেই কেবল আপডেট হয়। */
  if(isApkShell()){checkApkUpdate(manual);return}
  fallbackVersionCheck(manual);
}
/* অ্যাপে ফিরে এলে / অনলাইনে ফিরলে অটো-চেক — ঘন ঘন নয়, আর আপডেট
   ইতিমধ্যে তৈরি থাকলে বা প্রয়োগ চললে আবার চেক করে লুপ বানানো হয় না */
function autoRecheckUpdate(){
  if(window.__embeddedPreview||!upd.auto||upd.checking||upd.applying||upd.available)return;
  if(upd.lastCheck&&(Date.now()-upd.lastCheck.getTime())<60000)return;
  checkForUpdate(false);
}
/* সার্ভিস ওয়ার্কার ছাড়া আপডেট যাচাই — যেসব পরিবেশে সার্ভিস ওয়ার্কার
   রেজিস্টার হয় না (যেমন অন্য অ্যাপের ভিতরের প্রিভিউ/ওয়েবভিউ, যেখানে
   রেজিস্ট্রেশন পাওয়াই যায় না), সেখানে আগের মতো “আপডেট সিস্টেম এখনো
   তৈরি হয়নি” জাতীয় বিভ্রান্তিকর বার্তা না দেখিয়ে লাইভ version.js
   ফাইলটির সংস্করণ মিলিয়ে আসল অবস্থাটাই দেখানো হয়: নতুন সংস্করণ থাকলে
   আপডেটের প্রস্তাব, না থাকলে “সর্বশেষ সংস্করণেই আছে”। সংস্করণ জানাই
   না গেলে স্বয়ংক্রিয় চেকে বারটি আগের শান্ত অবস্থাতেই থাকে — ভুল
   “এরর” দেখিয়ে ব্যবহারকারীকে বিভ্রান্ত করা হয় না। */
function fallbackVersionCheck(manual){
  if(upd.checking)return;
  if(navigator.onLine===false){
    upd.lastCheck=new Date();
    if(manual){setUpdUI("offline","📴 এখন ইন্টারনেট নেই — ইন্টারনেট চালু করে আবার “আপডেট চেক করুন” চাপুন");toast("এখন অফলাইন — ইন্টারনেট চালু করে আপডেট চেক করুন")}
    return;
  }
  upd.checking=true;
  probeLiveVersion(function(live){
    upd.checking=false;upd.lastCheck=new Date();
    if(live&&cmpVer(live,window.APP_VERSION||"0.0.0")>0){
      upd.liveVersion=live;
      markUpdateAvailable("🎉 নতুন সংস্করণ "+bn(live)+" পাওয়া গেছে! “এখনই আপডেট করুন” চাপলেই নতুন ফিচার যোগ হয়ে যাবে — আবার ডাউনলোড লাগবে না");
    }else if(live&&liveShellDiffers()){
      /* খোলসের নাম বদলেছে — নতুন প্রকাশ হয়েছে, আপডেট হিসেবে ধরা হয় */
      upd.liveVersion=live;
      markUpdateAvailable("🎉 নতুন আপডেট পাওয়া গেছে! “এখনই আপডেট করুন” চাপলেই নতুন সংস্করণ যোগ হয়ে যাবে — আবার ডাউনলোড লাগবে না");
    }else if(live){
      upd.liveVersion=null;
      setUpdUI("ok","✅ আপনার অ্যাপটি সর্বশেষ সংস্করণেই আছে (সংস্করণ "+(window.APP_VERSION_BN||"")+") — সব কাজ সম্পূর্ণ, নতুন ফিচার এলে এখানেই আপডেট পাবেন");
      if(manual)toast("✅ অ্যাপটি সর্বশেষ সংস্করণেই আছে");
    }else if(manual){
      setUpdUI("error","আপডেট চেক করা যায়নি — ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন");
      toast("আপডেট চেক করা যায়নি — আবার চেষ্টা করুন");
    }else{
      setUpdUI("idle","নতুন সংস্করণ এলে বাটন দেখাবে · সংস্করণ "+(window.APP_VERSION_BN||""));
    }
  });
}
/* অটো-আপডেট: অ্যাপ খুললেই, অনলাইনে ফিরলেই, অ্যাপে ফিরে এলেই ও প্রতি ৩০ মিনিটে চেক */
window.addEventListener("load",function(){
  /* APK অটো-আপডেটের সংরক্ষিত পছন্দ বসানো ও বর্তমান মাধ্যম জানিয়ে দেওয়া */
  try{var ap=localStorage.getItem("quranAppApkAutoV1");if(ap!==null)upd.apkAuto=(ap==="1")}catch(e){}
  var ac=document.getElementById("updApkAutoSettings");if(ac)ac.checked=upd.apkAuto;
  var ml=document.getElementById("updModeLine");
  if(ml)ml.textContent="বর্তমান মাধ্যম: "+(isApkShell()?"📦 APK অ্যাপ":"🌐 অনলাইন (ব্রাউজার / ইনস্টল করা অ্যাপ)");
  /* আপডেট হয়ে এসে থাকলে সাথে আসা বুকমার্ক/সেটিংস বসানো */
  importStateBridge();
  setUpdUI("idle","নতুন সংস্করণ এলে বাটন দেখাবে, চাপ দিলেই আপডেট হবে · সংস্করণ "+(window.APP_VERSION_BN||""));
  if(!window.__embeddedPreview)setTimeout(function(){checkForUpdate(false)},2500);
  setInterval(function(){if(navigator.onLine!==false)autoRecheckUpdate()},30*60*1000);
});
window.addEventListener("online",function(){setTimeout(autoRecheckUpdate,1200)});
document.addEventListener("visibilitychange",function(){
  if(!document.hidden)setTimeout(autoRecheckUpdate,800);
});

/* প্রশ্ন-উত্তরের পুরো তালিকা assets/qa-data.js ফাইলে — রমজান কর্নারে গেলেই/পেছনে
   লোড হয়ে QA_DATA তৈরি হয় (ensureQaData); হোম পেজ এতে হালকা থাকে */
var QA_CAT="all";
function qaNorm(s){return devToBn(s||"").toLowerCase().replace(/্/g,"").replace(/[?؟।.,!;:()\-–—'’"“”]/g," ").replace(/\s+/g," ").trim()}
/* প্রশ্নে কোনো দোয়ার কথা থাকলে (যেমন "खाना খাওয়ার দোয়া", "বাথরুমে ঢোকার দোয়া") উত্তর বক্সে সরাসরি
   সেই বিষয়ের সব দোয়া (আরবি + বাংলা অর্থ) একসাথে দেখানো হয় — দোয়া পেজের একই অফলাইন তথ্য থেকে */
function qaDuaAnswer(q){
  if(typeof DUA_GROUPS==="undefined"||typeof duaNorm!=="function")return null;
  var raw=duaNorm(q);
  if(!/(দোয়া|দুআ|দোআ|dua)/.test(raw))return null;
  var toks=raw.split(" ").filter(function(t){return t&&DUA_STOP.indexOf(t)<0});
  if(!toks.length)return null;
  var matched=DUA_GROUPS.filter(function(gr){
    var hay=duaNorm(gr.g+" "+gr.k+" "+gr.items.map(function(d){return d[0]+" "+d[1]+" "+d[2]+" "+(d[3]||"")}).join(" "));
    var words=hay.split(" ");
    return toks.every(function(t){return duaTokMatch(hay,words,t)});
  });
  if(!matched.length)return null;
  var html="";
  matched.slice(0,2).forEach(function(gr){
    html+='<span class="qa-tag">দোয়া</span><p class="qa-aq">'+gr.g+'</p>';
    gr.items.forEach(function(d){html+='<p class="qa-aa" style="margin-top:12px"><b>'+d[0]+'</b></p><p class="dua-ar arabic" style="margin:2px 0">'+d[1]+'</p><p class="qa-aa">'+d[2]+'</p>'});
  });
  return html;
}
/* বিষয়ভিত্তিক ওজন: প্রশ্নের বিষয়ের শব্দ (তায়াম্মুম, নামাজ, রোজা, ওজু, গোসল) সবচেয়ে বেশি
   গুরুত্ব পায় — “ফরজ”, “কি কি”, “ভাঙে”, “কারণ”-এর মতো সাধারণ শব্দে ভিন্ন বিষয়ের উত্তর
   কিছুতেই জিততে পারবে না। বিষয় মিললে বড় বোনাস, আর প্রশ্নের বিষয় ছাড়া অন্য বিষয়ের
   উত্তর হলে কঠোর জরিমানা — সেই উত্তর তালিকাতেই আসবে না।
   খেয়াল: qaNorm যুক্তাক্ষরের “্” ফেলে দেয়, তাই কাঁচা বিষয়-শব্দ (“তায়াম্মুম”) সরাসরি
   মেলালে কখনোই মেলে না — বিষয়-শব্দগুলোকেও একই qaNorm দিয়ে মেলাতে হয়, আর য়/য+়-এর
   দুই রকম লেখাও এক করে নিতে হয় (qaTopicNorm) */
var QA_TOPICS=[["নামাজ","সালাত","namaz","salat"],["রোজা","রোযা","সিয়াম","roja","roza"],["তায়াম্মুম","tayammum"],["ওজু","ওযু","ওজূ","ozu","wudu"],["গোসল","গুসল","gosol","ghusl"]];
function qaTopicNorm(s){return qaNorm(s).replace(/য়/g,"য").replace(/়/g,"").replace(/ঁ/g,"")}
var QA_TOPICS_N=QA_TOPICS.map(function(g){return g.map(function(t){return qaTopicNorm(t)})});
function qaTopicIdx(text){
  var t=qaTopicNorm(text), out=[];
  QA_TOPICS_N.forEach(function(g,i){ if(g.some(function(v){return v&&t.indexOf(v)>=0})) out.push(i); });
  return out;
}
function qaScore(item,qn){
  var score=0; var hay=qaNorm(item.q+" "+(item.k||[]).join(" "));
  var words=qn.split(" ").filter(function(w){return w.length>1});
  words.forEach(function(w){ if(hay.indexOf(w)>=0) score+=2; });
  (item.k||[]).forEach(function(kw){ if(qn.indexOf(qaNorm(kw))>=0) score+=6; });
  if(qaNorm(item.q)===qn) score+=20;
  var qTopics=qaTopicIdx(qn);
  if(qTopics.length){
    var iTopics=qaTopicIdx(hay);
    var topicHit=qTopics.some(function(t){return iTopics.indexOf(t)>=0});
    if(topicHit) score+=40;
    else if(iTopics.length) score-=100;
  }
  return score;
}
function qaFind(query){
  if(typeof QA_DATA==="undefined"||!QA_DATA) return [];
  var qn=qaNorm(query); if(!qn) return [];
  var scored=QA_DATA.map(function(it){return {it:it,s:qaScore(it,qn)}}).filter(function(x){return x.s>0});
  scored.sort(function(a,b){return b.s-a.s});
  return scored;
}
function qaRenderList(){
  if(typeof QA_DATA==="undefined"||!QA_DATA){
    var qb=document.getElementById("qaList");
    if(qb&&!qb.innerHTML)qb.innerHTML='<div class="qa-empty">প্রশ্ন-উত্তরের তালিকা লোড হচ্ছে…</div>';
    ensureQaData(function(ok){
      if(ok)qaRenderList();
      else if(qb)qb.innerHTML='<div class="qa-empty">তালিকাটি এখন লোড করা যায়নি — ইন্টারনেট চালু করে আবার এই পেজে আসুন।</div>';
    });
    return;
  }
  var query=(document.getElementById("qaInput")||{}).value||"";
  var list=QA_DATA.slice();
  if(query.trim()){
    var found=qaFind(query).map(function(x){return x.it});
    list=list.filter(function(it){return found.indexOf(it)>=0});
    if(!list.length) list=[];
  }
  var box=document.getElementById("qaList"); if(!box) return;
  var cnt=document.getElementById("qaCount"); if(cnt) cnt.textContent=list.length?("মোট "+list.length+"টি প্রশ্ন-উত্তর — সব উত্তর নিচে খোলাই আছে"):"";
  if(!list.length){box.innerHTML='<div class="qa-empty">এই শব্দে কোনো প্রশ্ন পাওয়া যায়নি।<br>অন্য শব্দে লিখে দেখুন — যেমন: রোজা, নামাজ, যাকাত, স্বাধীনতা, পানি।</div>';return}
  box.innerHTML=list.map(function(it,i){
    return '<div class="qa-item"><div class="qa-qhead"><span class="qa-qno">'+it.c+'</span><span>'+it.q+'</span></div><div class="qa-ans">'+it.a+'</div></div>';
  }).join("");
}
function qaShowAnswer(html){var b=document.getElementById("qaAnswerBox");if(!b)return;b.innerHTML=html;b.classList.add("show");var r=b.getBoundingClientRect();if(r.bottom>window.innerHeight||r.top<0)b.scrollIntoView({behavior:"smooth",block:"nearest"})}
function qaAsk(force){
  var inp=document.getElementById("qaInput"); var q=(inp.value||"").trim();
  if(!q){var eb=document.getElementById("qaAnswerBox");if(eb){eb.classList.remove("show");eb.innerHTML=""}return}
  /* উত্তর খুঁজতে প্রশ্ন-উত্তর, দোয়া ও নাম — তিন তালিকাই লাগতে পারে; কোনোটি
     এখনো না এলে আগে লোড করে তারপর উত্তর দেওয়া হয় (force থাকলে যা আছে
     তা দিয়েই উত্তর — লোড ব্যর্থ হলেও বারবার চেষ্টার লুপ হবে না) */
  if(!force&&((typeof QA_DATA==="undefined"||!QA_DATA)||(typeof DUA_GROUPS==="undefined"||!DUA_GROUPS)||(typeof NAME_DATA==="undefined"||!NAME_DATA))){
    qaShowAnswer('<p class="qa-aa">উত্তর খোঁজা হচ্ছে…</p>');
    ensureQaData(function(){ensureDuaData(function(){ensureNameData(function(){qaAsk(true)})})});
    return;
  }
  var special=(typeof qaSpecialAnswer==="function")?qaSpecialAnswer(q):null;
  if(special){qaShowAnswer(special);qaRenderList();return}
  var duaAns=(typeof qaDuaAnswer==="function")?qaDuaAnswer(q):null;
  if(duaAns){qaShowAnswer(duaAns);qaRenderList();return}
  var res=qaFind(q);
  if(!res.length){
    qaShowAnswer('<p class="qa-aq">দুঃখিত, এই প্রশ্নের উত্তর এই অফলাইন সংগ্রহে পাওয়া যায়নি।</p><p class="qa-aa">অন্য শব্দে আবার লিখে দেখুন (যেমন শুধু মূল শব্দটি: “রোজা”, “যাকাত”, “নামাজ”)। নামের অর্থ জানতে নামটি লিখে “নামের অর্থ” লিখুন (যেমন: হাসান নামের অর্থ কী?) — ৯০০+ নামের অর্থ এই অ্যাপেই আছে, আর সব নাম একসাথে দেখতে ‘ইসলামিক নামের তালিকা’ পেজটি খুলুন। হিসাব জানতে সংখ্যা লিখুন (যেমন: ২৫ × ৪)। জটিল মাসআলার জন্য নির্ভরযোগ্য আলেমের পরামর্শ নিন।</p>');
    qaRenderList(); return;
  }
  var top=res[0].it;
  var html='<span class="qa-tag">'+top.c+'</span><p class="qa-aq">'+top.q+'</p><p class="qa-aa">'+top.a+'</p>';
  qaShowAnswer(html);
  qaRenderList();
}
var qaTypeTimer=null;
function qaOnType(){
  qaRenderList();
  /* প্রশ্ন লেখা শেষ হলেই (থামলেই) উত্তর নিজে নিজে উত্তর বক্সে চলে আসবে — কোনো বোতামে চাপ দিতে হবে না */
  if(qaTypeTimer) clearTimeout(qaTypeTimer);
  qaTypeTimer=setTimeout(function(){
    var inp=document.getElementById("qaInput");
    if(inp && (inp.value||"").trim().length>=2) qaAsk();
    else if(inp && !(inp.value||"").trim()){var eb=document.getElementById("qaAnswerBox");if(eb){eb.classList.remove("show");eb.innerHTML=""}}
  },650);
}
function qaQuick(btn){
  var inp=document.getElementById("qaInput"); inp.value=btn.textContent.trim(); qaAsk();
}

/* ইসলামিক নামের পুরো তালিকা assets/name-data.js ফাইলে — নামের পেজে গেলেই/পেছনে
   লোড হয়ে NAME_DATA তৈরি হয় (ensureNameData); হোম পেজ এতে হালকা থাকে */
function nmLetter(it){return (it.e||"").replace(/[^A-Za-z]/g,"").charAt(0).toUpperCase()||"?"}
function nmNorm(s){return (s||"").toLowerCase().replace(/নামের অর্থ|নাম এর অর্থ|অর্থ কি|অর্থ কী|মানে কি|মানে কী|অর্থ|মানে|meaning|name|কি|কী|বলুন|বলো|জানতে চাই|[?।.,!;:()\-–—'’"“”]/g," ").replace(/\s+/g," ").trim()}
/* ইংরেজি বানানের প্রচলিত রূপভেদ — যেভাবেই লিখুক, একই নামের সঠিক উত্তর আসবে (Uthman/Othman লিখলেও উসমান, Mohammed লিখলেও মুহাম্মদ) */
var NM_EN_ALIAS={uthman:"usman",othman:"usman",osman:"usman",mohammed:"muhammad",mohamed:"muhammad",mohammad:"muhammad",muhammed:"muhammad",ahmad:"ahmed",hussain:"husain",hossain:"husain",hussein:"husain",yousuf:"yusuf",yousef:"yusuf",yosef:"yusuf",ebrahim:"ibrahim",ismael:"ismail",ismaeel:"ismail",fatema:"fatima",fatemah:"fatima",fatimah:"fatima",ayesha:"aisha",aysha:"aisha",khadijah:"khadija",khadiza:"khadija",mariam:"maryam",meriam:"maryam",zaynab:"zainab",jainab:"zainab",belal:"bilal",omar:"umar",yaseen:"yasin",yakub:"yaqub",sulaiman:"solaiman",suleiman:"solaiman",dawood:"dawud",davud:"dawud",haroon:"harun",yunis:"yunus",elias:"ilyas",elijah:"ilyas",zakaria:"zakariya",zakariah:"zakariya",yahia:"yahya",ayyub:"ayub",lokman:"luqman",jibraeel:"jibrail",jibreel:"jibrail",gabriel:"jibrail",mikaeel:"mikail",mikhael:"mikail",michael:"mikail",osama:"usama",talhah:"talha",jubair:"zubair",salih:"saleh",idrees:"idris",isaac:"ishaq",aaron:"harun",jonah:"yunus",enoch:"idris",jacob:"yaqub"};
function nmEnKey(s){var k=(s||"").toLowerCase().replace(/[^a-z]/g,"");return NM_EN_ALIAS[k]||k}
/* একই নামের একাধিক এন্ট্রি থাকলে সবচেয়ে পূর্ণ অর্থের এন্ট্রিটাই উত্তর হবে — শুধু “আরেক বানান” নোটওয়ালা সংক্ষিপ্ত এন্ট্রি নয় */
function nmFuller(a,b){
  if(!a) return b||null; if(!b) return a;
  var av=/আরেক বানান|বাংলা বানান|এর রূপ\)/.test(a.m||"")?0:1, bv=/আরেক বানান|বাংলা বানান|এর রূপ\)/.test(b.m||"")?0:1;
  if(av!==bv) return bv>av?b:a;
  return (b.m||"").length>(a.m||"").length?b:a;
}
function nmFind(query){
  if(typeof NAME_DATA==="undefined"||!NAME_DATA) return null;
  var q=nmNorm(query); if(!q) return null;
  var qRaw=(query||"").trim();
  var qKey=nmEnKey(q);
  var best=null,bestScore=0;
  NAME_DATA.forEach(function(it){
    var score=0;
    if(qRaw===it.n) score+=30;
    if(q===it.e.toLowerCase()) score+=30;
    if(qKey&&qKey===nmEnKey(it.e)) score+=30;
    if(q===nmNorm(it.n)) score+=28;
    if(q.indexOf(it.e.toLowerCase())>=0&&it.e.length>=3) score+=14;
    if(qKey&&nmEnKey(it.e)&&qKey.indexOf(nmEnKey(it.e))>=0&&it.e.length>=3) score+=12;
    if(qRaw.indexOf(it.n)>=0) score+=14;
    var en=nmNorm(it.e); if(en&&q.indexOf(en)>=0) score+=10;
    if(score>bestScore||(score===bestScore&&score>0&&best&&nmFuller(best,it)===it)){bestScore=score;best=it}
  });
  return bestScore>=10?best:null;
}
/* =============== নামের তালিকা পেজ — সব নাম অর্থসহ (ছেলে/মেয়ে ফিল্টার + সার্চ, সম্পূর্ণ অফলাইন) =============== */
var namesFilter="all", namesShown=0, namesCurrent=[];
var NAMES_PAGE_SIZE=80;
function namesFilteredList(){
  if(typeof NAME_DATA==="undefined"||!NAME_DATA)return [];
  var inp=document.getElementById("nameSearch");
  var q=devToBn((inp?inp.value:"")||"").trim(), ql=q.toLowerCase();
  return NAME_DATA.filter(function(it){
    if(namesFilter!=="all"&&it.g!==namesFilter)return false;
    if(!q)return true;
    return it.n.indexOf(q)>-1||it.e.toLowerCase().indexOf(ql)>-1||(it.ar&&it.ar.indexOf(q)>-1)||(it.m&&it.m.indexOf(q)>-1);
  });
}
function renderNames(reset){
  var list=document.getElementById("nameList"); if(!list)return;
  if(typeof NAME_DATA==="undefined"||!NAME_DATA){
    if(!list.innerHTML)list.innerHTML='<p class="note" style="text-align:center;padding:18px 6px">নামের তালিকা লোড হচ্ছে…</p>';
    ensureNameData(function(ok){
      if(ok)renderNames(true);
      else list.innerHTML='<p class="note" style="text-align:center;padding:18px 6px">নামের তালিকা এখন লোড করা যায়নি — ইন্টারনেট চালু করে আবার এই পেজে আসুন।</p>';
    });
    return;
  }
  if(reset){namesCurrent=namesFilteredList();namesShown=0;list.innerHTML="";}
  var upto=Math.min(namesShown+NAMES_PAGE_SIZE,namesCurrent.length), html="";
  for(var i=namesShown;i<upto;i++){
    var it=namesCurrent[i];
    html+='<div class="nm-row"><div class="nm-top"><span class="nm-bn">'+esc(it.n)+'</span><span class="nm-en">'+esc(it.e)+'</span>'+(it.ar?'<span class="nm-ar arabic">'+esc(it.ar)+'</span>':"")+'<span class="nm-g '+(it.g==="ছেলে"?"boy":"girl")+'">'+esc(it.g)+'</span></div><div class="nm-m">'+esc(it.m)+'</div></div>';
  }
  if(namesShown===0&&!html)list.innerHTML='<p class="note" style="text-align:center;padding:18px 6px">এই খোঁজে কোনো নাম পাওয়া যায়নি — অন্য বানানে, ইংরেজিতে বা শুধু নামের প্রথম অংশ লিখে আবার চেষ্টা করুন।</p>';
  else list.insertAdjacentHTML("beforeend",html);
  namesShown=upto;
  var cnt=document.getElementById("nameCountLine");
  if(cnt)cnt.textContent="মোট "+bn(NAME_DATA.length)+"টি নাম (ছেলে "+bn(NAME_DATA.filter(function(x){return x.g==="ছেলে"}).length)+"টি · মেয়ে "+bn(NAME_DATA.filter(function(x){return x.g==="মেয়ে"}).length)+"টি) — এই তালিকায় "+bn(namesCurrent.length)+"টি নাম"+(namesShown<namesCurrent.length?(", দেখানো হয়েছে "+bn(namesShown)+"টি"):"");
  var mb=document.getElementById("nameMoreBtn"); if(mb)mb.style.display=namesShown<namesCurrent.length?"block":"none";
}
function namesTab(g){
  namesFilter=g;
  document.getElementById("tabNameAll").classList.toggle("on",g==="all");
  document.getElementById("tabNameBoy").classList.toggle("on",g==="ছেলে");
  document.getElementById("tabNameGirl").classList.toggle("on",g==="মেয়ে");
  renderNames(true);
}
function namesOnSearch(){renderNames(true)}
function namesMore(){renderNames(false)}

/* --- প্রশ্ন-উত্তরে বিশেষ উত্তর: নামের অর্থ, হিসাব (গণিত), আজকের তারিখ ও এখনকার সময় --- */
function qaSpecialAnswer(q){
  var raw=(q||"").trim(); if(!raw) return null;
  /* নামের অর্থ: প্রশ্নে ‘অর্থ/মানে/meaning’ থাকলে, অথবা শুধু নামটাই লেখা হলে, নামের তালিকা থেকে উত্তর */
  var nm=null;
  if(/অর্থ|মানে|meaning/i.test(raw)){ nm=nmFind(raw); }
  else{
    var qn0=nmNorm(raw);
    if(qn0&&typeof NAME_DATA!=="undefined"&&NAME_DATA){ for(var ni=0;ni<NAME_DATA.length;ni++){ var cand=NAME_DATA[ni]; if(nmNorm(cand.n)===qn0||cand.e.toLowerCase()===qn0||(nmEnKey(qn0)&&nmEnKey(cand.e)===nmEnKey(qn0))){ nm=nmFuller(nm,cand); } } }
  }
  if(nm) return '<span class="qa-tag">নামের অর্থ · '+nmLetter(nm)+'</span><p class="qa-aq">'+esc(nm.n)+' ('+esc(nm.e)+(nm.ar?' · <span class="arabic">'+esc(nm.ar)+'</span>':"")+') নামের অর্থ</p><p class="qa-aa">'+esc(nm.m)+'</p><p class="qa-aa" style="margin-top:10px;font-size:14.5px;color:#2e4a3a">অন্য যেকোনো নামের অর্থও এই বক্সে নামটি লিখে “নামের অর্থ” লিখলেই পাবেন।</p>';
  /* আজকের তারিখ */
  if(/আজ.*তারিখ|আজকের তারিখ|আজ কত তারিখ|আজ কি বার|আজকের দিন|today.*date|আজ কয় তারিখ/.test(raw)){
    try{
      var now=new Date();
      var days=["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
      var months=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
      var hijri=""; try{hijri=new Intl.DateTimeFormat("bn-u-ca-islamic",{day:"numeric",month:"long",year:"numeric"}).format(now)}catch(e){}
      return '<span class="qa-tag">আজকের তারিখ</span><p class="qa-aq">আজ '+days[now.getDay()]+', '+bn(now.getDate())+' '+months[now.getMonth()]+' '+bn(now.getFullYear())+'</p><p class="qa-aa">'+(hijri?("হিজরি তারিখ: "+hijri+"। "):"")+'বিস্তারিত বাংলা, ইংরেজি ও আরবি তারিখ হোমের ক্যালেন্ডার পেজে পাবেন।</p>';
    }catch(e){}
  }
  /* এখনকার সময় */
  if(/এখন কয়টা|কয়টা বাজে|এখন.*সময়|এখন সময়|what time|বর্তমান সময়/.test(raw)){
    var n2=new Date(); var hh=n2.getHours(), mm=n2.getMinutes(), ss=n2.getSeconds();
    var ap=hh>=12?"অপরাহ্ণ":"পূর্বাহ্ণ"; if(hh>=18)ap="সন্ধ্যা/রাত"; else if(hh>=12)ap="অপরাহ্ণ"; if(hh<5)ap="রাত"; else if(hh<12&&hh>=5)ap="সকাল";
    var h12=hh%12; if(h12===0)h12=12;
    return '<span class="qa-tag">এখনকার সময়</span><p class="qa-aq">এখন '+ap+' '+bn(h12)+':'+bn(String(mm).padStart(2,"0"))+':'+bn(String(ss).padStart(2,"0"))+'</p><p class="qa-aa">এটি আপনার ফোনের ঘড়ির সময়। বেছে নেওয়া জেলার নামাজের সময়সহ লাইভ ঘড়ি হোমপেজে ও নামাজের ওয়াক্ত পেজে আছে।</p>';
  }
  /* হিসাব-নিকাশ: শুধু সংখ্যা ও + − × ÷ থাকলে নিরাপদে নিজে হিসাব করে উত্তর */
  var expr=raw.replace(/[০-৯]/g,function(d){return "০১২৩৪৫৬৭৮৯".indexOf(d)}).replace(/×|x|X/g,"*").replace(/÷/g,"/").replace(/,/g,"").replace(/=\s*কত.*$|কত.*$|যোগ|বিয়োগ|গুণ|ভাগ/g,function(m){return m==="যোগ"?"+":m==="বিয়োগ"?"-":m==="গুণ"?"*":m==="ভাগ"?"/":""}).trim();
  if(/^[0-9+\-*/().%\s]+$/.test(expr)&&/[0-9]/.test(expr)&&/[+\-*/]/.test(expr)){
    var val=qaCalc(expr);
    if(val!==null&&isFinite(val)){
      var disp=bn(String(Math.round(val*10000)/10000));
      return '<span class="qa-tag">হিসাব</span><p class="qa-aq">'+esc(raw)+'</p><p class="qa-aa">উত্তর: <b>'+disp+'</b></p>';
    }
  }
  return null;
}
function qaCalc(expr){
  /* নিরাপত্তা: শুধু সংখ্যা ও গাণিতিক চিহ্ন — নিজস্ব ছোট পার্সার, eval ব্যবহার হয় না */
  var tokens=[], i=0, s=expr.replace(/\s+/g,"");
  while(i<s.length){
    var ch=s[i];
    if(/[0-9.]/.test(ch)){var num=""; while(i<s.length&&/[0-9.]/.test(s[i])){num+=s[i];i++} tokens.push(parseFloat(num));}
    else if("+-*/()%".indexOf(ch)>=0){tokens.push(ch);i++}
    else return null;
  }
  var pos=0;
  function peek(){return tokens[pos]}
  function parseExpr(){
    var v=parseTerm(); if(v===null)return null;
    while(peek()==="+"||peek()==="-"){var op=tokens[pos++]; var r=parseTerm(); if(r===null)return null; v=(op==="+")?v+r:v-r;}
    return v;
  }
  function parseTerm(){
    var v=parseFactor(); if(v===null)return null;
    while(peek()==="*"||peek()==="/"||peek()==="%"){var op=tokens[pos++]; var r=parseFactor(); if(r===null)return null; if(op==="*")v=v*r; else if(op==="/"){if(r===0)return null; v=v/r;} else v=v%r;}
    return v;
  }
  function parseFactor(){
    var t=peek();
    if(t==="-"){pos++; var f=parseFactor(); return f===null?null:-f;}
    if(t==="+"){pos++; return parseFactor();}
    if(t==="("){pos++; var e=parseExpr(); if(peek()!==")")return null; pos++; return e;}
    if(typeof t==="number"){pos++; return t;}
    return null;
  }
  var out=parseExpr();
  return (pos===tokens.length)?out:null;
}

/* =============== INIT =============== */
(function init(){
  var day=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
  /* হোম পেজের জন্য যা লাগে শুধু তাই সাথে সাথে — তারিখ, ঘড়ি, নামাজের সময়,
     দেশ/জেলা ও শেষ পড়া। বাকি পেজগুলোর তালিকা (সূরা, ক্যালেন্ডার, বার্তা,
     তিলাওয়াত, যাকাত/ফিতরা) হোম দেখা যাওয়ার পর ফাঁকা মুহূর্তে তৈরি হয়,
     যাতে ধীর ফোনে/ধীর নেটেও হোম পেজ আটকে না থেকে সরাসরি খোলে। */
  fillDateLines();
  loadLocPref();fillCountrySelect();fillCitySelect();updateQibla();updateClock();loadPrayer();
  /* শেষ পড়া পৃষ্ঠা — শুধু হোমের কার্ডে লেখা থাকবে; অ্যাপ খুললেই পড়ার পৃষ্ঠা নিজে থেকে খুলবে না।
     “পড়া চালিয়ে যান” চাপলেই continueReading() সেই পৃষ্ঠায় নিয়ে যাবে। */
  var savedRead=loadReadPos();
  if(savedRead){
    document.getElementById("lastRead").textContent=readPosLabel(savedRead);
  }
  var extrasDone=false;
  function initExtras(){
    if(extrasDone)return;extrasDone=true;
    /* ইসলামিক বার্তা — রমজান কর্নারের ভিতরে কার্ড-তালিকা: আজকের বার্তা সবার উপরে বড় সবুজ কার্ডে, বাকিগুলো নিচে একে একে */
    var bartaToday=day%DAILY_MSG.length;
    var bartaHtml='<div class="card barta-today"><span class="pill" style="background:var(--gold);color:#3a2a00">আজকের বার্তা</span><p class="bt-text">“'+DAILY_MSG[bartaToday]+'”</p></div>';
    DAILY_MSG.forEach(function(m,i){if(i===bartaToday)return;bartaHtml+='<div class="card barta-card"><h2 style="margin-bottom:6px">বার্তা '+bn(i+1)+'</h2><p class="bt-msg">“'+m+'”</p></div>'});
    document.getElementById("bartaList").innerHTML=bartaHtml;
    renderCalendar();updateZakatAuto();updateFitra();
    fillAudioSelects();renderSurahList();updateDhikrAr();
    /* অফলাইন অডিও — আগের ডাউনলোড করা সূরাগুলোতে “✓ অফলাইন” চিহ্ন ফিরিয়ে আনা ও ক্যাশ যাচাই */
    refreshOfflineUI();verifyOfflineCache();
    /* আগেরবার তিলাওয়াত যেখানে থেমেছিল — সেই জায়গা ফিরিয়ে আনা */
    var savedTilawat=loadTilawatResume();
    if(savedTilawat){
      if(savedTilawat.reciter){state.audio.reciter=savedTilawat.reciter;syncReciter()}
      state.audio.currentSurah=savedTilawat.surah;
      var asel=document.getElementById("audioSurahSel");if(asel)asel.value=savedTilawat.surah;
      renderResumeCard();
      var np=document.getElementById("nowPlaying");
      if(np&&savedTilawat.type==="surah"&&savedTilawat.time>=5)np.textContent="আগেরবার সূরা "+SURAHS[savedTilawat.surah-1][2]+"-তে "+fmtClock(savedTilawat.time)+" মিনিটে থেমেছিলে — উপরে “চালিয়ে যান” চাপুন।";
      else if(np&&savedTilawat.type==="ayah")np.textContent="আগেরবার সূরা "+SURAHS[savedTilawat.surah-1][2]+", আয়াত "+bn(savedTilawat.ayah||1)+"-তে থেমেছিলে — উপরে “চালিয়ে যান” চাপুন।";
    }
    if(state.reading.defaultMeaning)quranMode("meaning");
  }
  if(window.requestIdleCallback)requestIdleCallback(initExtras,{timeout:1200});
  else setTimeout(initExtras,60);
  /* ডেটা ফাইল পেছনে আগেভাগে টানা হয় না — সংশ্লিষ্ট পেজে গেলেই অনলাইন থেকে
     লোড হয় (ensureDuaData/ensureQaData/ensureNameData/loadQuranFile),
     তাই ধীর নেটেও হোম পেজ আটকে থাকে না আর কিছুই হারায় না। */
})();
/* লম্বা চাপে মার্কিং/কাট-কপি মেনু বন্ধ — লেখার বক্স ছাড়া সব জায়গায় */
(function(){
  function editable(t){return !!(t&&t.closest&&t.closest("input,textarea,select,[contenteditable]"))}
  document.addEventListener("contextmenu",function(e){if(!editable(e.target))e.preventDefault()});
  document.addEventListener("selectstart",function(e){if(!editable(e.target))e.preventDefault()});
  document.addEventListener("dragstart",function(e){if(!editable(e.target))e.preventDefault()});
})();
/* মুশাব্বাহর "পারা + পৃষ্ঠা" অপশনের পারা/পৃষ্ঠার তালিকা অ্যাপ খুললেই তৈরি রাখা —
   মুশাব্বাহ পেজে ঢুকে অপশন বাছলেই যেন তালিকা সাথে সাথে পাওয়া যায় */
try{fillMushParaSelects()}catch(e){}
