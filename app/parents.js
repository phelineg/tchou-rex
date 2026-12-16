'use strict';
const Parents=(()=>{
  // The display language is the app language. Switching report tabs only changes
  // which vocabulary and handwriting records the parent is looking at.
  const text=[
    {
      title:'Espace parents',gate:'Pour entrer, résolvez cette opération.',enter:'Entrer',cancel:'Annuler',again:'Vérifiez votre réponse.',
      heading:'Les apprentissages',local:'Sur cet appareil',exercises:'Exercices suivis',sets:'Séries terminées',stickers:'Autocollants',
      language:'Lecture et écriture',words:'Mots reconnus',writing:'Mots tracés',upper:'Majuscules',lower:'Minuscules',
      familiar:'À l’aise',practising:'En cours',review:'À revoir',new:'À découvrir',empty:'Les premiers exercices apparaîtront ici.',
      recap:'À reprendre',due:'Prochaine révision',noReview:'Pas de révision en attente.',
      shared:'Nombres et logique',across:'Toutes langues confondues',history:'Activités récentes',today:'Aujourd’hui',
      skills:['Dénombrement','Addition','Soustraction','Ordre des nombres','Formes','Suites','Construction','Mémoire','Observation'],
      first:'Sans reprise',total:'Exercices',up:'Jusqu’à',help:'Avec reprise',
      method:'Comment lire ce bilan ?',
      note:'Chaque exercice terminé compte une fois. Les mots et les lettres passent au vert après trois réussites de suite sans reprise. Une reprise ou un guidage supplémentaire invite à revoir la notion. Le tracé mesure le suivi des pointillés. En mémoire, seules les confusions entre deux cartes déjà vues comptent comme reprises.',
      scope:'Le suivi détaillé commence avec cette mise à jour. Les séries et les autocollants déjà obtenus sont conservés. Le repère numérique indique la plus grande quantité, somme ou valeur de départ réussie sans reprise.',
      data:'Données de Tchou-Rex',reset:'Tout réinitialiser',warning:'Efface les apprentissages, les séries, les autocollants et les réglages de Tchou-Rex dans cette installation. Cette action est définitive.',
      sure:'Repartir de zéro ?',confirm:'Pour confirmer, recopiez le nombre',erase:'Effacer définitivement',done:'Tchou-Rex a été réinitialisé.',error:'Impossible d’effacer les données. Réessayez.',
      exerciseNames:['Lecture','Tracé']
    },
    {
      title:'Föräldrazon',gate:'Lös uppgiften för att fortsätta.',enter:'Öppna',cancel:'Avbryt',again:'Kontrollera svaret.',
      heading:'Framsteg',local:'På den här enheten',exercises:'Registrerade övningar',sets:'Klara omgångar',stickers:'Klistermärken',
      language:'Läsa och skriva',words:'Igenkända ord',writing:'Spårade ord',upper:'Stora bokstäver',lower:'Små bokstäver',
      familiar:'Sitter bra',practising:'Övar',review:'Öva mer',new:'Inte övat än',empty:'Här visas de första övningarna.',
      recap:'Öva mer på',due:'Dags att repetera',noReview:'Inget att repetera just nu.',
      shared:'Tal och logik',across:'Alla språk tillsammans',history:'Senaste övningar',today:'I dag',
      skills:['Antal','Addition','Subtraktion','Talordning','Former','Mönster','Bygga','Minne','Uppmärksamhet'],
      first:'Direkt',total:'Övningar',up:'Upp till',help:'Med nytt försök',
      method:'Hur fungerar översikten?',
      note:'Varje slutförd övning räknas en gång. Ord och bokstäver blir gröna efter tre rätt i rad utan extra försök. Ett nytt försök eller extra stöd leder till repetition. Vid spårning bedöms hur väl fingret följer prickarna. I minnesspelet räknas bara förväxlingar av två tidigare visade kort.',
      scope:'Detaljerad uppföljning börjar med den här uppdateringen. Tidigare omgångar och klistermärken finns kvar. Högsta värdet är det största antalet, summan eller starttalet som klarats direkt.',
      data:'Data för Tchou-Rex',reset:'Återställ allt',warning:'Tar bort alla framsteg, omgångar, klistermärken och inställningar för Tchou-Rex i den här installationen. Det går inte att ångra.',
      sure:'Börja om från början?',confirm:'Bekräfta genom att skriva talet',erase:'Radera permanent',done:'Tchou-Rex har återställts.',error:'Det gick inte att radera. Försök igen.',
      exerciseNames:['Läsning','Spårning']
    },
    {
      title:'Parent zone',gate:'Solve this sum to enter.',enter:'Enter',cancel:'Cancel',again:'Check your answer.',
      heading:'Learning progress',local:'On this device',exercises:'Tracked exercises',sets:'Completed sets',stickers:'Stickers',
      language:'Reading and writing',words:'Words recognised',writing:'Words traced',upper:'Capital letters',lower:'Lowercase letters',
      familiar:'Familiar',practising:'Practising',review:'Needs review',new:'Untried',empty:'The first completed exercises will appear here.',
      recap:'Practise again',due:'Due for review',noReview:'No reviews due yet.',
      shared:'Numbers and logic',across:'Across all languages',history:'Recent activities',today:'Today',
      skills:['Counting','Addition','Subtraction','Number order','Shapes','Patterns','Construction','Memory','Observation'],
      first:'First try',total:'Exercises',up:'Up to',help:'With retries',
      method:'How is progress measured?',
      note:'Each completed exercise counts once. Words and letters turn green after three successes in a row without retries. Retrying or receiving extra guidance prompts a review. Tracing measures how closely a finger follows the dots. In memory games, only mismatches involving two previously seen cards count as retries.',
      scope:'Detailed tracking starts with this update. Earlier sets and stickers are retained. The highest value is the largest quantity, sum or starting number solved on the first try.',
      data:'Tchou-Rex data',reset:'Reset everything',warning:'This permanently deletes learning records, completed sets, stickers and settings for Tchou-Rex in this installation.',
      sure:'Start from scratch?',confirm:'To confirm, type the number',erase:'Delete permanently',done:'Tchou-Rex has been reset.',error:'Could not clear the data. Please try again.',
      exerciseNames:['Reading','Tracing']
    }
  ];
  const c=()=>text[state.lang];
  const title=()=>c().title;
  const dialog=document.querySelector('#adult');
  let selected=0;
  const challenge=(destructive,backup,onEnter)=>{
    const d=c();
    const heading=backup?Family.tr('restore'):destructive?d.sure:d.title;
    const warning=backup?Family.tr('warning'):d.warning;
    const submit=backup?Family.tr('replace'):destructive?d.erase:d.enter;
    const a=12+Math.floor(Math.random()*28),b=13+Math.floor(Math.random()*26);
    const answer=destructive?String(1000+Math.floor(Math.random()*9000)):String(a+b);
    dialog.innerHTML=`<form autocomplete="off">
      <h2 id="gate-title">${heading}</h2>
      ${destructive?'<p>'+warning+'</p>':''}
      <label for="adult-answer">${destructive?d.confirm:d.gate}
        <strong class="question-code">${destructive?answer:a+' + '+b+' = ?'}</strong>
      </label>
      <input id="adult-answer" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="4" required>
      <small role="alert"></small>
      <div class="confirm-actions"><button type="button" class="cancel">${d.cancel}</button>
      <button type="submit" class="${destructive?'danger':'primary'}">${submit}</button></div></form>`;
    const form=dialog.querySelector('form'),input=form.querySelector('input'),error=form.querySelector('small');
    form.querySelector('.cancel').onclick=()=>dialog.close();
    form.onsubmit=e=>{
      e.preventDefault();
      if(input.value.trim()!==answer){
        error.textContent=d.again;input.select();return;
      }
      if(destructive){
        if(page!=='parents')return;
        if(backup){
          try{Backup.restore(backup)}catch{error.textContent=t().saveError;return}
          notice(Family.tr('restored'));
        }else{
          try{localStorage.removeItem(key)}catch{error.textContent=d.error;return;}
          state=freshState();world=worlds[0];mode=-1;ex=undefined;solved=false;misses=0;
          notice(d.done);
        }
        hush();Family.reset();page='atlas';
      }else{
        Family.reset();
        selected=state.lang;
        page='parents';
      }
      dialog.close();render();
      if(onEnter)onEnter();
    };
    dialog.showModal();input.focus();
  };
  function lock(){
    if(dialog.open)dialog.close();
    if(page==='parents'){hush();Family.reset();page='atlas';render();}
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)lock()});
  window.addEventListener('pagehide',lock);
  const label=skill=>Missions.names[skill]?.[state.lang]??Activities.names[skill]?.[state.lang]??(skill==='read'?c().exerciseNames[0]:skill==='write'?c().exerciseNames[1]:c().skills[Learning.skills.indexOf(skill)]);
  const tag=(word,row)=>'<span class="tag '+Learning.stage(row)+'">'+word+'</span>';
  function languageReport(){
    const d=c(),p=state.learning.languages[selected];
    const allWords=new Set([...vocabulary.map(v=>v[selected+1].replaceAll('|','').toLowerCase()),
      ...state.options.words[selected].map(s=>s.toLowerCase())]);
    const alphabet=[...new Set([...allWords].flatMap(w=>[...w.replace(/[- ']/g,'').toUpperCase()]))]
      .sort((a,b)=>a.localeCompare(b,languages[selected]));
    const skills=[['read',d.words],['write',d.writing]];
    const letters=[d.upper,d.lower].map((heading,i)=>{
      const chars=i?alphabet.map(x=>x.toLowerCase()):alphabet;
      const green=chars.filter(ch=>Learning.stage(p.letters[ch])==='familiar').length;
      return '<div class="letters"><h3>'+heading+' <small>'+green+' / '+chars.length+'</small></h3>'+
        chars.map(ch=>tag(ch,p.letters[ch])).join('')+'</div>';
    }).join('');
    const wordLists=skills.map(([kind,heading])=>{
      const list=[...allWords].filter(w=>p[kind][w]);
      const green=list.filter(w=>Learning.stage(p[kind][w])==='familiar').length;
      return '<details class="word-list"><summary>'+heading+' <b>'+green+' / '+allWords.size+'</b></summary>'+
        (list.length?list.sort((a,b)=>a.localeCompare(b,languages[selected])).map(w=>tag(w,p[kind][w])).join(''):'<p>'+d.empty+'</p>')+'</details>';
    }).join('');
    const review=[];
    for(const kind of ['read','write',...Activities.literacy]){
      if(!p[kind])continue;
      const items=kind==='twins'?alphabet.map(ch=>ch.toLowerCase()):[...allWords];
      const list=items.filter(w=>p[kind][w]?.streak===0||Learning.due(p[kind][w],state.learning.total,Date.now()))
        .sort((a,b)=>p[kind][a].streak-p[kind][b].streak||p[kind][a].last-p[kind][b].last);
      if(list.length)review.push('<p>'+label(kind)+' · '+list.slice(0,6).map(w=>kind==='twins'?w.toUpperCase()+' / '+w:w).join(', ')+'</p>');
    }
    const lettersToTry=Object.keys(p.letters).filter(ch=>p.letters[ch].streak===0);
    if(lettersToTry.length)review.push('<p>'+d.recap+' · '+lettersToTry.join(', ')+'</p>');
    return `<section class="panel literacy">
      <h2>${art('toy0')}${d.language}</h2>
      <nav class="tabs">${names.map((name,i)=>'<button data-act="profile-'+i+'" aria-pressed="'+(i===selected)+'">'+flag(i)+name+'</button>').join('')}</nav>
      <div class="legend">${['familiar','practising','review','new'].map(k=>'<span class="'+k+'">'+d[k]+'</span>').join('')}</div>
      <div class="word-lists">${wordLists}</div>
      ${letters}
      ${skillTable(Activities.literacy,p.activities||{})}
      <div class="review-plan"><h3>${d.due}</h3>${review.join('')||'<p>'+d.noReview+'</p>'}</div>
      ${Family.suggestion(selected)}
    </section>`;
  }
  function skillTable(skills,records){
    const d=c();
    return `<table><thead><tr><th></th><th>${d.total}</th><th>${d.first}</th></tr></thead><tbody>${
        skills.map(skill=>{
          const row=records[skill];
          const level=Missions.names[skill]&&row?'<small>'+['Niveau','Nivå','Level'][state.lang]+' '+((state.options.level>=0?state.options.level:row.level)+1)+' / 3</small>':'';
          const stage=Learning.stage(row);
          const progress=row?'<span class="skill-stage '+stage+'">'+d[stage]+'</span>':'';
          return '<tr><th scope="row">'+label(skill)+progress+level+(row?.best?'<small>'+d.up+' '+row.best+'</small>':'')+
            '</th><td>'+(row?.total||'–')+'</td><td>'+(row?.total?row.clean:'–')+'</td></tr>';
        }).join('')}</tbody></table>`;
  }
  function skillsReport(){
    const d=c();
    return `<section class="panel numeracy"><h2>${art('toy2')}${d.shared}</h2><p>${d.across}</p>
      ${skillTable(Learning.skills,state.learning.skills)}</section>`;
  }
  function history(){
    const d=c();
    return '<section class="panel history"><h2>'+d.history+'</h2>'+
      (state.learning.recent.length?state.learning.recent.map(entry=>{
        const w=worlds.find(x=>x.id===entry.place);
        const date=new Date(entry.time);
        const when=date.toDateString()===new Date().toDateString()?d.today:date.toLocaleDateString(languages[state.lang],{day:'numeric',month:'short'});
        const word=entry.personal||vocabulary[entry.word]?.[entry.lang+1].replaceAll('|','');
        const detail=entry.skill==='twins'?word[0].toUpperCase()+' / '+word[0].toLowerCase():
          word?(entry.small?word.toLowerCase():word.toUpperCase()):entry.detail;
        return '<div class="recent-row">'+flag(entry.lang)+'<div>'+label(entry.skill)+(detail?' · '+detail:'')+
          '<small>'+w.names[state.lang]+' · '+when+'</small></div><span>'+(entry.assisted?d.help:d.first)+'</span></div>';
      }).join(''):'<p>'+d.empty+'</p>')+'</section>';
  }
  function view(){
    const d=c();
    const top=`<header>${btn('atlas',icon('back'),'round',t().back)}<h2>${d.title}</h2><small>${d.local}</small></header>
      <div class="report">${Family.nav()}`;
    const erase=`<section class="panel storage"><div><h2>${d.data}</h2><p>${d.warning}</p></div>${btn('erase',d.reset,'danger')}</section>`;
    if(Family.tab)return top+Family.view(d)+(Family.tab===3?erase:'')+'</div>';
    const sets=worlds.reduce((sum,w)=>sum+Object.values(trip(w).rounds).reduce((a,b)=>a+b,0),0);
    const count=worlds.reduce((sum,w)=>sum+trip(w).stickers.length,0);
    const metrics=[[d.exercises,state.learning.total,'toy1'],[d.sets,sets,'toy5'],[d.stickers,count,'toy4']];
    return top+`<h1>${d.heading}</h1>
      <div class="metrics">${metrics.map(([title,n,img])=>'<div>'+art(img)+'<span><b>'+n+'</b>'+title+'</span></div>').join('')}</div>
      <details class="method"><summary>${d.method}</summary><p>${d.note}</p><p>${d.scope}</p></details>
      <div class="columns">${languageReport()}${skillsReport()}</div>
      <section class="panel mission-report"><h2>${art('map')}${['Défis des destinations','Utmaningar på resmålen','Destination challenges'][state.lang]}</h2>
        ${skillTable(Missions.kinds,state.learning.skills)}</section>
      ${history()}
      ${erase}
      </div>`;
  }
  function change(index){
    selected=index;
    app.querySelector('.literacy').outerHTML=languageReport();
    app.querySelector('[data-act="profile-'+index+'"]').focus({preventScroll:true});
  }
  return {view,title,change,open:onEnter=>challenge(false,null,onEnter),confirmReset:()=>challenge(true),confirmRestore:data=>challenge(true,data)};
})();
