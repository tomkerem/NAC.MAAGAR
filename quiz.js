(() => {
  'use strict';
  const data=window.NAC_QUIZ||[], get=id=>document.getElementById(id);
  const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let questions=[], i=0,score=0,done=false;
  function show(name){['intro','round','final'].forEach(x=>{get(x).hidden=x!==name;});window.scrollTo(0,0);}
  function start(){questions=shuffle(data).slice(0,8);i=score=0;show('round');render();}
  function render(){
    const q=questions[i];done=false;get('result').hidden=true;
    get('number').textContent=`שאלה ${i+1} מתוך ${questions.length}`;
    get('running').textContent=`${score} נכונות`;
    get('progress').value=i+1;get('progress').max=questions.length;
    get('topic').textContent=q.tag;get('question').textContent=q.q;get('question').focus();
    get('icon').setAttribute('href','quiz-icons.svg#'+q.kind);
    const answers=get('answers');answers.replaceChildren();
    for(const [n,text] of shuffle(q.a).entries()){
      const b=document.createElement('button');b.className='answer';b.type='button';
      const letter=document.createElement('span');letter.className='key';letter.textContent='אבגד'[n];letter.setAttribute('aria-hidden','true');
      const label=document.createElement('span');label.textContent=text;b.append(letter,label);answers.append(b);
      if(text===q.a[0])b.dataset.correct='true';
      b.addEventListener('click',()=>answer(b,q));
    }
  }
  function answer(button,q){
    if(done)return;done=true;const right=button.dataset.correct==='true';if(right)score++;
    for(const b of get('answers').children){b.disabled=true;if(b.dataset.correct==='true'){b.classList.add('good');b.querySelector('.key').textContent='✓';}else if(b===button){b.classList.add('wrong');b.querySelector('.key').textContent='✕';}}
    get('running').textContent=`${score} נכונות`;get('feedback').textContent=(right?'נכון! ':'כמעט. ')+q.why;
    get('source').href=q.src;get('source').textContent='למקור: '+q.source+' ↗';
    get('next').textContent=i+1===questions.length?'לתוצאה ←':'לשאלה הבאה ←';get('result').hidden=false;get('next').focus();
  }
  get('next').onclick=()=>{if(!done)return;i++;if(i<questions.length){render();return;}show('final');get('score').textContent=`${score} / ${questions.length}`;get('score-copy').textContent=score===questions.length?'כל הכבוד, אתם מכירים את הנשיא!':'בסיבוב הבא תוכלו לקבל שאלות אחרות מתוך המאגר.';get('final-title').focus();};
  get('start').onclick=get('retry').onclick=start;
})();
