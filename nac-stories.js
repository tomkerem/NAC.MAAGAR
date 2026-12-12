/* Add one record per Israel calendar date. Keep the date in YYYY-MM-DD format,
   use original prose, and supply a source that supports any factual claims. */
(() => {
  'use strict';
  const stories = [
    {date:'2026-12-12', title:'מכירים את השבט', deck:'מהפינה של רפידים ומבצע קדש אל הסיפורים שבמאגר.', paragraphs:['שבט הנשיא שייך להנהגת תל אביב־יפו של תנועת הצופים. אם חיפשתם את הכתובת שלו, באתר הרשמי היא מופיעה בתור רחוב רפידים פינת מבצע קדש.', 'כאן במאגר אפשר להכיר צד אחר של אותה כתובת: להאזין לג׳ינגלים, לראות גלופות של השבט ולמצוא רעיונות לפעולות. אם זו הפעם הראשונה שלכם פה, התחילו דווקא בקטגוריה שעוד לא פתחתם.'], links:[['העמוד הרשמי של שבט הנשיא','https://www.zofim.org.il/branch/%D7%A9%D7%91%D7%98-%D7%94%D7%A0%D7%A9%D7%99%D7%90/'],['לקטגוריות במאגר','home.html#archive']]},
    {date:'2026-12-13', title:'איך נשמעת פתיחת שנה', deck:'פלייליסט קטן מתוך ארכיון הג׳ינגלים של הנשיא.', paragraphs:['במאגר הג׳ינגלים מופיעים זה לצד זה ״פולג חמישיות פותחים שנה״ ו״ג׳ינגל שכבת ח׳ פתיחת שנה״. שני כותרים מאותו רגע בלוח השנה: ההתחלה.', 'נסו לשמוע אותם ברצף. שימו לב איך כל שיר בוחר לפתוח ואיזו שורה נתפסת לכם בראש. אם הייתם צריכים לבחור פתיח משלכם, איזו שורה הייתם נותנים לכל השכבה לצעוק?'], links:[['למאגר הג׳ינגלים','jingles.html']]},
    {date:'2026-12-14', title:'הכוכב של עוז', deck:'שם אחד, שנה אחת וסמל שרואים במבט אחד.', paragraphs:['הכוכב של עוז הוא אחד מכוכבי השכבות במאגר. השם עוז מופיע במרכז הכוכב, ושנת הסיום, 2025, מתחת.', 'אפילו בתוך אותה צורה אפשר לספר הרבה סיפורים. כשמסתכלים על הכוכבים יחד, אפשר לחפש שמות מוכרים, לזהות שמות שחוזרים ולראות איך הרשימה מתקדמת לאורך השנים.'], links:[['לגלריית השכבות','shchavot.html']]},
    {date:'2026-12-15', title:'שלושה צבעים, מתקן אחד', deck:'הדרך לצאת למסע קצר בין הפלנגות של השבט.', paragraphs:['בעמוד הפלנגות אפשר לחפש מתקן לפי שילובי צבעים. שני מתקנים שרשומים לשנת 2026 הם וויץ ואפולו 53. הצבעים של וויץ הם חום, זהב וסגול; באפולו 53 מופיעים סגול בהיר, סגול כהה ושחור.', 'נסו לזהות אחד מהם בלי לקרוא את השם מראש. אחר כך בחרו שלושה צבעים אחרים ובדקו מה מופיע במאגר.'], links:[['לעמוד הפלנגות','falanga.html']]},
    {date:'2026-12-16', title:'לפתוח את הארכיון של ברקת', deck:'גלופות, ג׳ינגלים ועוד קבצים מתקופות שונות.', paragraphs:['בעמוד של ברקת יש חלק לגלופות, חלק לג׳ינגלים וגם תיקיות של חמישית ושישית. זו דרך אחת לראות מה נשמר כששכבה מתקדמת משנה לשנה.', 'במקום לגלול את כל העמוד, התחילו מגלופה אחת ומשיר אחד. נסו לזהות פרטים שמחברים ביניהם, כמו מילה חוזרת או סמל, ומה בכל זאת שונה בין השניים.'], links:[['לברקת הנשיא','bareket.html']]},
    {date:'2026-12-17', title:'לפני שכותבים פעולה', deck:'מה אפשר ללמוד מפעולות שכבר נשמרו במאגר?', paragraphs:['כתיבת פעולה מתחילה בשאלה: מה נרצה שהחניכים יעשו או יבינו בסוף? בעמוד כתיבת פעולות אפשר להתחיל מטיוטה, ובמאגר אפשר לפתוח פעולות קיימות לפני שמחליטים על משחק פתיחה.', 'בחרו שתי פעולות ונסו להשוות רק בין הפתיחות שלהן. איזו פתיחה עובדת עם קבוצה שאתם מכירים, ומה הייתם משנים לפי הזמן והציוד שיש לכם?'], links:[['לכתיבת פעולות','write.html'],['למאגר ההדרכה','hadracha.html']]},
    {date:'2026-12-18', title:'פסטיבל אביב דרך שני ג׳ינגלים', deck:'סהר ב־2025 ורותם ב־2026, דרך מה שנשמר במאגר.', paragraphs:['במאגר הג׳ינגלים מופיעים ״שוברים ת׳מוסכמות״ של סהר שמיניות מפסטיבל אביב 2025 ו״בלדה על סנדה״ של רותם שמיניות מפסטיבל אביב 2026.', 'אלה שתי נקודות כניסה לפסטיבל דרך המוזיקה. כשתשמעו אותן, שימו לב למה קורה כשכמה קולות נכנסים יחד, ואיזה חלק הייתם רוצים לשיר מהקהל.'], links:[['למאגר הג׳ינגלים','jingles.html']]}
  ];
  const dateFormat = new Intl.DateTimeFormat('he-IL',{dateStyle:'long',timeZone:'Asia/Jerusalem'});
  const keyFormat = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem',year:'numeric',month:'2-digit',day:'2-digit'});
  function today(){const o=Object.fromEntries(keyFormat.formatToParts(new Date()).map(({type,value})=>[type,value]));return `${o.year}-${o.month}-${o.day}`;}
  function e(tag,txt){const el=document.createElement(tag);el.textContent=txt;return el;}
  function dateLabel(date){return dateFormat.format(new Date(date+'T12:00:00Z'));}
  function fill(el,s,title=true){
    if(title){const d=e('time',dateLabel(s.date));d.className='bydate';d.dateTime=s.date;const h=e('h2',s.title);h.className='headline';el.append(d,h);}
    s.paragraphs.forEach(p=>el.append(e('p',p)));
    const l=e('ul','');for(const [text,href] of s.links){const a=e('a',text);a.href=href;if(a.origin!==location.origin){a.target='_blank';a.rel='noopener';}const li=e('li','');li.append(a);l.append(li);}el.append(l);
  }
  let last='';function render(){
    const key=today();if(key===last)return;last=key;
    const available=stories.filter(s=>s.date<=key).sort((a,b)=>b.date.localeCompare(a.date));
    const [current,...older]=available;const fresh=current?.date===key;
    const card=document.querySelector('[data-story-title]'),deck=document.querySelector('[data-story-deck]');
    if(card&&current){card.textContent=current.title;deck.textContent=fresh?current.deck:'מהארכיון: '+current.deck;}
    const article=document.querySelector('[data-story-full]');if(!article)return;
    article.replaceChildren();if(!current){article.append(e('p','עדיין לא פורסמה כתבה ביומן השבט.'));return;}
    if(!fresh){const note=e('p','עדיין אין כתבה חדשה להיום. הנה הכתבה האחרונה שפורסמה.');note.className='bydate';article.append(note);}
    fill(article,current);
    const archive=document.querySelector('[data-story-archive]');archive.querySelectorAll('details').forEach(d=>d.remove());archive.hidden=!older.length;
    for(const s of older){const detail=e('details','');detail.append(e('summary',dateLabel(s.date)+' · '+s.title));fill(detail,s,false);archive.append(detail);}
  }
  render();setInterval(render,30000);window.addEventListener('pageshow',render);document.addEventListener('visibilitychange',render);
})();
