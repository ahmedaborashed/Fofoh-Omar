const $ = s => document.querySelector(s);
const gate=$('#gate'), site=$('#site'), form=$('#passwordForm'), pass=$('#password'), error=$('#error');
const music=$('#music');

form.addEventListener('submit',e=>{
 e.preventDefault();
 if(pass.value==='12122005'){
  gate.classList.add('leave');
  setTimeout(()=>{
   gate.classList.add('hidden');
   site.classList.remove('hidden');
   startCountdown();
   startLoveCounter();
  },650);
  music.volume=.35;
  music.play().catch(()=>{});
  makeHearts(18);
 }
 else {
  error.textContent='مش ده الباسورد… جربي تاريخ ميلادك تاني 🤍';
  pass.value='';
  pass.focus();
 }
});

const birthdayMonth=11, birthdayDay=12;

function startCountdown(){
 function tick(){
  const now=new Date(), year=now.getMonth()>birthdayMonth||(now.getMonth()===birthdayMonth&&now.getDate()>birthdayDay)?now.getFullYear()+1:now.getFullYear();
  const target=new Date(year,birthdayMonth,birthdayDay,0,0,0), diff=Math.max(0,target-now);
  const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
  $('#days').textContent=d;
  $('#hours').textContent=String(h).padStart(2,'0');
  $('#minutes').textContent=String(m).padStart(2,'0');
  $('#seconds').textContent=String(s).padStart(2,'0');
 }
 tick();
 setInterval(tick,1000);
}

// =================================
// OUR LOVE COUNTER
// First day: 02 September 2026
// =================================

function startLoveCounter(){

    const firstDay = new Date(2026, 8, 2, 0, 0, 0);

    function updateLoveCounter(){

        const now = new Date();

        let difference = Math.max(0, now - firstDay);

        const totalSeconds = Math.floor(difference / 1000);

        const days = Math.floor(totalSeconds / 86400);

        const hours = Math.floor((totalSeconds % 86400) / 3600);

        const minutes = Math.floor((totalSeconds % 3600) / 60);

        const seconds = totalSeconds % 60;

        document.getElementById('loveDays').textContent =
            String(days).padStart(3, '0');

        document.getElementById('loveHours').textContent =
            String(hours).padStart(2, '0');

        document.getElementById('loveMinutes').textContent =
            String(minutes).padStart(2, '0');

        document.getElementById('loveSeconds').textContent =
            String(seconds).padStart(2, '0');

    }

    updateLoveCounter();

    setInterval(updateLoveCounter, 1000);

}

const messages=[
 {tag:'THE FIRST STEP',title:'كل الحكايات الحلوة بتبدأ بخطوة',body:'ومن يوم قاعدة التعارف يوم ٢/٩/٢٠٢٦، بقى عندي تاريخ جديد أحب أفتكره. يمكن اليوم عدى بسرعة، بس معناه عندي كبير. وعايز أفضل فاكر اليوم ده بكل تفاصيله، لأنه كان بداية لذكريات أتمنى تكمل سنين طويلة. يمكن مكنّاش نعرف وقتها اللي مستنينا، لكني سعيد إن الطريق بدأ معاكي. يا رب كل خطوة جاية تكون أحن وأجمل، ونفضل نلاقي في بعض سبب للراحة والابتسامة.',photo:'images/01.jpeg',caption:'بداية حكايتنا'},
 {tag:'A LITTLE NOTE',title:'وجودك فرق في أيامي',body:'يمكن مش بعرف أقول كل اللي جوايا في وقته، بس وجودك لوحده بيخلّي اليوم ألطف، وكلامك بيقدر يغيّر مود يوم كامل. وجودك بيفكرني إن السعادة ساعات بتكون في تفاصيل بسيطة جدًا، في سؤال واهتمام وكلمة حلوة في وقتها. أتمنى أقدر أبادلك كل ده، وأكون شخص ترتاحي معاه وتحكي له من غير خوف أو تردد. انتي غالية عندي أكتر من الكلام اللي ممكن أقوله.'},
 {tag:'A MEMORY TO KEEP',title:'تفاصيلك الصغيرة غالية',body:'ضحكتك، طريقتك في الكلام، وحتى التفاصيل اللي انتي ممكن متاخديش بالك منها… أنا بحبها وبحب إنها بقت جزء من يومي. وكل ما أعرف عنك حاجة جديدة بحس إن لسه في تفاصيل كتير تستاهل أكتشفها وأحبها. مش عايز الذكريات الحلوة تبقى مجرد صور، نفسي تفضل إحساس عايش جوانا، نفتكره ونبتسم مهما عدّى وقت. خليكي دايمًا زي ما انتي، لأن جمالك في حقيقتك.',photo:'images/02.jpeg',caption:'تفاصيل بحبها'},
 {tag:'24 · 09 · 2026',title:'قاعدة الاتفاق',body:'يوم ٢٤/٩/٢٠٢٦ كان خطوة جديدة في طريقنا. يوم اتضاف لذكرياتنا، وكل ما أفتكره أتمنى اللي جاي يكون أجمل وأهدى. اليوم ده علّمني إن الخطوات المهمة مش لازم تكون كبيرة في شكلها، كفاية إنها تقرّب القلوب وتفتح باب لأيام أحلى. أتمنى نفضل نتعامل مع كل خطوة جاية بحب وهدوء وتفاهم، ونفتكر دايمًا إن اللي بينا يستاهل نحافظ عليه.',photo:'images/03.jpeg',caption:'يوم مميز'},
 {tag:'JUST FOR YOU',title:'رسالة من غير مناسبة',body:'عايزك تعرفي إنك تستاهلي كل الكلام الحلو، وتستاهلي حد يقدّر قلبك ويفرح لفرحتك ويقف جنبك في كل خطوة. ولو مش عارفة تصدقي الكلام ده في يوم، ارجعي اقريه وافتكري إنك تستاهلي الخير والاهتمام من غير ما تطلبيهم. أتمنى أكون دايمًا واضح معاكي، أسمعك بصدق، وأحترم إحساسك حتى لو مش عارف أعبّر عنه بنفس طريقتك.'},
 {tag:'09 · 10 · 2026',title:'قراءة فاتحتنا',body:'يوم قراءة الفاتحة كان يوم له طعم مختلف… ربنا يجعل كل خطوة جاية فيها خير وبركة، ويكتب لنا أجمل نصيب. بدعي ربنا إن كل خطوة بعد اليوم ده تكون فيها بركة، وإننا نعرف نعدّي أي اختلاف بالعقل والرحمة. نفسي نبني مستقبل نفتخر بيه، ونفضل فاكرين إن أجمل حاجة في أي بداية هي النية الطيبة وإننا نكون سند لبعض.',photo:'images/04.jpeg',caption:'دعوة حلوة للمستقبل'},
 {tag:'MY FAVORITE PERSON',title:'انتي مش مجرد صورة حلوة',body:'الجمال مش في الصورة وبس؛ الجمال في الروح والطيبة والضحكة والحضور اللي بيخلّي كل حاجة حواليه أحلى. وأتمنى كل ما تبصي للصورة دي تفتكري إنك جميلة في كل حالاتك، مش محتاجة تغيري حاجة علشان تكوني مميزة. أنا بحب ضحكتك وهدوءك وعفويتك، وبحب إن ليكي شخصية وتفاصيل محدش يقدر يشبهها.',photo:'images/05.jpeg',caption:'قمر في كل حالاتك'},
 {tag:'A PROMISE',title:'نفسي أفضل أشاركك الحلو',body:'مش هقول وعود كبيرة وخلاص، بس أوعدك إني أحاول دايمًا أخليكي حاسة إنك مهمة، وإن فرحتك تفرق معايا. والأهم عندي إن الكلام ده يظهر في التصرفات، مش يفضل مجرد حروف. هحاول أكون أهدى وقت الخلاف، وأوضح وقت اللخبطة، وموجود وقت الاحتياج. وأتمنى ندي لبعض مساحة نتعلم ونكبر ونبقى أحسن يوم بعد يوم.'},
 {tag:'26 · 11 · 2026',title:'يوم خطوبتنا',body:'٢٦/١١/٢٠٢٦… يوم بقى علامة جميلة في حكايتنا. ربنا يديم الفرحة دي ويجعل اللي جاي مليان مودة وراحة بال. اليوم ده بالنسبالي مش مجرد احتفال أو صور، لكنه ذكرى لبداية مرحلة جديدة ومسؤولية أجمل. نفسي نفضل نفتكر اليوم ده بنفس الابتسامة، ونفتكر قد إيه كانت البداية جميلة، ونشتغل سوا علشان اللي جاي يبقى أجمل. ربنا يبارك في خطوتنا ويكتب لنا الخير في كل طريق نمشيه.',photo:'images/06.jpeg',caption:'يومنا الحلو'},
 {tag:'A PHOTO, A FEELING',title:'كل صورة وليها حكاية',body:'الصورة ساعات بتحتفظ بلحظة، بس أنا بحب إنها كمان بتفكرني بإحساس اللحظة وبكل حاجة حلوة كانت فيها. نفتكر كنا فين، وكنا بنضحك على إيه، وإيه الكلام اللي اتقال. أنا بحب إن الصور بتخلّي الذكريات قريبة حتى لو الوقت عدى. نفسي يبقى عندنا صور أكتر وحكايات أكتر، وكل واحدة فيهم تفكرنا إننا عشنا لحظات بسيطة لكنها غالية جدًا.',photo:'images/07.jpeg',caption:'لحظة تستاهل تتكرر'},
 {tag:'ONE MORE THING',title:'أنا فخور بيكي',body:'فخور بيكي وبكل حاجة بتعمليها، ونفسي دايمًا أشوفك مبسوطة وناجحة ومحققة كل اللي نفسك فيه. عارف إن الطريق ساعات بيكون طويل، وممكن تيجي أيام تحسي فيها إنك مش قادرة تكملي، بس متقلليش أبدًا من نفسك. افرحي بتقدمك حتى لو كان بسيط، وافتكري إنك تستاهلي توصلي لكل حاجة نفسك فيها. هفضل أتمنى أشوفك ناجحة ومطمئنة وفخورة بنفسك، وربنا يفتحلك كل أبواب الخير.',photo:'images/08.jpeg',caption:'دايمًا منورة'},
 {tag:'A QUIET MESSAGE',title:'لو يومك كان صعب',body:'افتكري إنك مش مطالبة تكوني قوية طول الوقت. من حقك تتعبي، ومن حقك تاخدي استراحة، ومن حقك تتكلمي أو تسكتي لحد ما ترتاحي. متحمليش نفسك فوق طاقتها، ومتفتكريش إن يوم صعب معناه إن كل الأيام هتبقى زيه. خدي نفس واهتمي بنفسك، وافتكري إنك تستاهلي الهدوء والراحة والاحتواء. أتمنى دايمًا تلاقي مساحة آمنة تكوني فيها على طبيعتك من غير ضغط، وتلاقي حواليكي ناس تتمنى تشوفك بخير.',},
 {tag:'MY HAPPY PLACE',title:'ضحكتك حكاية لوحدها',body:'في ضحكات بتعدّي عادي، وفي ضحكة بتفضل في الذاكرة. ضحكتك من النوع اللي أتمنى أشوفه دايمًا. بحب لما تكوني مبسوطة من قلبك، ولما تضحكي من غير تفكير، ولما تحكيلي حاجة متحمسة ليها. يمكن انتي متعرفيش قد إيه اللحظات دي بتفضل في الذاكرة. نفسي أيامك تكون مليانة ضحك وراحة بال، وإن ابتسامتك تفضل موجودة في كل الصور والذكريات اللي جاية.',photo:'images/09.jpeg',caption:'ضحكتك بالدنيا'},
 {tag:'THE LITTLE THINGS',title:'نفسي نجمع ذكريات أكتر',body:'لسه قدامنا صور ومواقف وحكايات كتير. وأتمنى كل سنة نرجع نبص ورا ونلاقي إننا عشنا أيام تستاهل تتحكي. مش لازم كل ذكرى تكون مناسبة كبيرة، ساعات قعدة بسيطة أو مشوار عادي بيكونوا أجمل من ألف مناسبة. خلينا مننساش إن الذكريات الكبيرة بتتكون من لحظات صغيرة بنعيشها بصدق. نفسي نفضل نشارك بعض تفاصيل اليوم، ونحتفل بالنجاحات مهما كانت بسيطة، ونصنع أيام لما نفتكرها نحس بالامتنان إننا عشْناها.',photo:'images/10.jpeg',caption:'واللي جاي أجمل'},
 {tag:'HAPPY BIRTHDAY',title:'كل سنة وانتي طيبة يا فوفتي',body:'كل سنة وانتي طيبة يا فوفتي، ويا رب السنة الجديدة من عمرك تكون بداية لأيام أهدى وأجمل، وتكون مليانة نجاح وفرحة وراحة بال. أتمنى كل أمنية في قلبك تلاقي طريقها للتحقيق، وكل تعب تعبتيه يتحول لفرحة تليق بيكي. يا رب تفضلي محاطة بالناس اللي بتحبك بصدق، وتفضلي قوية وقت ما تحتاجي، ومرتاحة وقت ما تتعبي. تستاهلي سنة تشبه قلبك، مليانة حنية ونور وضحك ومفاجآت جميلة. وعقبال سنين كتير أشوفك فيها مبسوطة وناجحة.',photo:'images/11.jpeg',caption:'عيد ميلاد سعيد يا حبيبتي'},
 {tag:'FROM MY HEART',title:'أجمل هدية إنك موجودة',body:'وصلنا لآخر كارت في الرحلة، لكن دي مش نهاية الحكاية؛ دي مجرد رسالة أخيرة حبيت أختم بيها الكلام اللي جوايا. أنا مبسوط إنك بقيتي جزء من حياتي، وممتن لكل لحظة وذكرى وخطوة جمعتنا. يمكن مش كل يوم هعرف أقول كلام طويل، لكن أتمنى أفعالي دايمًا تبيّنلك إن وجودك مهم وإن فرحتك تفرق معايا. نفسي نفضل نبني حكايتنا واحدة واحدة، بالحب والاحترام والصبر والاهتمام، ونفضل نختار إننا نكون سند لبعض في الحلو والصعب. ربنا يحفظك ويفرح قلبك ويكتب لنا الخير. كل سنة وانتي أجمل وأغلى، وكل سنة وانتي بخير يا فوفتي. 🤍',photo:'images/12.jpeg',caption:'إلى أجمل فوفتي'}
];
let current = 0;

function renderCard(){
 const m = messages[current];
 const box = $('#cards');

 box.innerHTML = `
 <article class="memory-card" key="${current}">
   <div class="memory-top">
     <span>${m.tag}</span>
     <b>${String(current+1).padStart(2,'0')}</b>
   </div>

   <h3>${m.title}</h3>
   <p>${m.body}</p>

   ${m.photo ? `
   <div class="memory-photo">
     <img src="${m.photo}" alt="${m.caption}"
       onerror="this.parentElement.classList.add('missing');this.style.display='none'">
     <div class="photo-placeholder">
       ضيفي الصورة هنا<br>
       <small>${m.photo.split('/').pop()}</small>
     </div>
     <span>${m.caption || 'A MOMENT TO REMEMBER'}</span>
   </div>
   ` : `
   <div class="text-decoration">♡ <i>✧</i> ♡</div>
   `}

   <div class="card-bottom">
     A LITTLE PIECE OF MY HEART <span>🤍</span>
   </div>
 </article>`;

 $('#cardNumber').textContent =
   `${String(current+1).padStart(2,'0')} / ${messages.length}`;

 $('#prev').disabled = current === 0;

 // تغيير اسم الزر عند آخر رسالة
 $('#next').textContent =
   current === messages.length - 1 ? 'النهاية ↓' : 'اللي بعده ←';

 $('#next').disabled = false;
}

function scrollToloveCounter(){
 $('#loveCounter').scrollIntoView({
   behavior:'smooth',
   block:'start'
 });
}

// زر السابق
$('#prev').addEventListener('click',()=>{
 if(current > 0){
   current--;
   renderCard();
   scrollToloveCounter();
 }
});

// زر التالي والنهاية
$('#next').addEventListener('click',()=>{
 if(current < messages.length - 1){
   current++;
   renderCard();
   scrollToloveCounter();
 } else {
   document.querySelector('.finale').scrollIntoView({
     behavior:'smooth',
     block:'start'
   });
 }
});

// بداية الذكريات
$('#begin').addEventListener('click',()=>{
 $('#loveCounter').scrollIntoView({behavior:'smooth'});
});

// إعادة مشاهدة الذكريات
$('#replay').addEventListener('click',()=>{
 current = 0;
 renderCard();
 window.scrollTo({top:0,behavior:'smooth'});
});

// عرض أول رسالة
renderCard();

// القلوب المتحركة
function makeHearts(n=1){
 const layer = $('#hearts');

 for(let i=0;i<n;i++){
   const h = document.createElement('span');
   h.textContent = Math.random() > .5 ? '♡' : '✧';
   h.style.left = Math.random()*100+'%';
   h.style.animationDuration = (5+Math.random()*5)+'s';

   layer.appendChild(h);
   setTimeout(()=>h.remove(),10000);
 }
}

setInterval(()=>makeHearts(1),1500);

// النجوم
for(let i=0;i<65;i++){
 const star = document.createElement('i');
 star.style.left = Math.random()*100+'%';
 star.style.top = Math.random()*100+'%';
 star.style.animationDelay = Math.random()*5+'s';
 $('#stars').appendChild(star);
}

