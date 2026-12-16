'use strict';
const Family=(()=>{
  const copy={
    tabs:[['Bilan','Réglages','Mes mots','Sauvegarde'],['Översikt','Inställningar','Mina ord','Säkerhetskopia'],['Progress','Settings','My words','Backup']],
    practice:['Les exercices','Övningar','Practice'],
    difficulty:['Difficulté','Svårighetsgrad','Difficulty'],
    levels:[['Automatique','1 · Découverte','2 · Entraînement','3 · Défi'],['Automatisk','1 · Börja','2 · Öva','3 · Utmaning'],['Automatic','1 · Explore','2 · Practise','3 · Challenge']],
    length:['Exercices par série','Övningar per omgång','Exercises per set'],
    case:['Écriture','Bokstäver','Letter case'],
    subjects:['Activités proposées','Aktiviteter','Available activities'],
    special:['Défis étoilés','Stjärnuppdrag','Star challenges'],
    keep:['Gardez au moins une des quatre matières.','Behåll minst ett av de fyra ämnena.','Keep at least one of the four subjects.'],
    note:['Les réglages sont enregistrés automatiquement. La longueur change à la prochaine série.','Ändringarna sparas automatiskt. Den nya längden gäller från nästa omgång.','Changes save automatically. The new length applies from the next set.'],
    adaptive:['En mode automatique, chaque compétence évolue à son rythme. Le niveau choisi s’applique aux jeux à difficulté variable.','Med automatisk nivå utvecklas varje färdighet i sin egen takt. Vald nivå gäller spel med flera svårighetsgrader.','Automatic adapts each skill separately. A fixed level applies to games with adjustable difficulty.'],
    speech:['La voix de Tchou-Rex','Tchou-Rex röst','Tchou-Rex’s voice'],
    rate:['Vitesse','Hastighet','Speed'],
    listen:['Écouter','Lyssna','Listen'],
    device:['Voix automatique','Automatisk röst','Automatic voice'],
    voiceNote:['Les voix disponibles dépendent de cet appareil. Le bouton d’écoute utilise la vitesse choisie.','Tillgängliga röster beror på enheten. Lyssna för att höra den valda hastigheten.','Available voices depend on this device. Preview a voice at the selected speed.'],
    wordsHelp:['Ajoutez un prénom, un jouet ou un lieu familier. Le bouton « Mes mots » apparaîtra dans chaque destination pour lire et tracer ces mots.','Lägg till ett namn, en leksak eller en plats. Knappen ”Mina ord” visas på varje resmål för att läsa och spåra orden.','Add a name, toy or familiar place. Open “My words” at any destination to read and trace these words.'],
    wordsHidden:['Activez Lire ou Écrire dans les réglages pour jouer.','Aktivera Läsa eller Skriva i inställningarna för att spela.','Enable Read or Write in Settings to play.'],
    language:['Langue des mots','Ordens språk','Word language'],
    placeholder:['Un mot ou un prénom','Ett ord eller namn','Word or name'],
    add:['Ajouter','Lägg till','Add'],
    edit:['Modifier','Ändra','Edit'],
    remove:['Retirer','Ta bort','Remove'],
    confirmRemove:['Confirmer le retrait','Bekräfta borttagning','Confirm removal'],
    save:['Enregistrer','Spara','Save'],
    cancel:['Annuler','Avbryt','Cancel'],
    rules:['12 caractères maximum. Lettres, espaces, traits d’union et apostrophes.','Högst 12 tecken. Bokstäver, mellanslag, bindestreck och apostrofer.','Up to 12 characters. Letters, spaces, hyphens and apostrophes.'],
    invalid:['Ce mot ne peut pas être tracé. Vérifiez les lettres et la longueur.','Ordet kan inte spåras. Kontrollera bokstäver och längd.','This word cannot be traced. Check its letters and length.'],
    duplicate:['Ce mot est déjà dans la liste.','Ordet finns redan i listan.','This word is already in the list.'],
    full:['La liste contient déjà 100 mots.','Listan innehåller redan 100 ord.','The list already contains 100 words.'],
    empty:['Aucun mot ajouté pour cette langue.','Inga ord har lagts till på det här språket.','No words added for this language yet.'],
    removeNote:['Retirer un mot personnel efface son historique détaillé. Les totaux et les autocollants sont conservés.','När ett eget ord tas bort raderas ordets historik. Summor och klistermärken sparas.','Removing a personal word deletes its detailed history. Totals and stickers are kept.'],
    export:['Exporter une copie','Exportera en kopia','Export a copy'],
    import:['Choisir un fichier','Välj fil','Choose a file'],
    exporting:['Enregistrez le fichier JSON dans Fichiers. Il contient les mots personnels, les réglages, les progrès et le carnet. Gardez-le en lieu sûr.','Spara JSON-filen i Filer. Den innehåller egna ord, inställningar, framsteg och klistermärken. Förvara den säkert.','Save the JSON file in Files. It contains personal words, settings, progress and stickers. Keep it private.'],
    restore:['Restaurer une copie','Återställ från kopia','Restore a backup'],
    importing:['Choisissez un fichier exporté par Tchou-Rex. Vous verrez un aperçu avant de confirmer.','Välj en fil som exporterats från Tchou-Rex. Du får se en sammanfattning innan du bekräftar.','Choose a file exported from Tchou-Rex. You can review it before confirming.'],
    badFile:['Copie illisible ou incompatible. Aucune donnée modifiée.','Ogiltig eller inkompatibel fil. Inga data har ändrats.','Unreadable or incompatible backup. No data changed.'],
    badExport:['Impossible de créer la copie. Les données sont conservées.','Det gick inte att skapa kopian. Dina data finns kvar.','Could not create a backup. Your data is unchanged.'],
    replace:['Remplacer les données','Ersätt sparade data','Replace saved data'],
    warning:['Cette copie remplacera toutes les données de Tchou-Rex sur cet appareil. Exportez d’abord la progression actuelle si vous souhaitez la conserver.','Kopian ersätter alla Tchou-Rex-data på den här enheten. Exportera dina nuvarande framsteg först om du vill behålla dem.','This replaces all Tchou-Rex data in this installation. Export your current progress first if you want to keep it.'],
    restored:['Sauvegarde restaurée.','Säkerhetskopian har återställts.','Backup restored.'],
    try:['Une idée à essayer ensemble','Prova tillsammans','Try this together'],
    letter:['Tracez la lettre « # » dans la farine avec un doigt. Chacun son tour !','Rita bokstaven # med fingret i mjöl. Turas om!','Take turns tracing the letter “#” with a finger in flour.'],
    word:['Écrivez « # » sur un papier. Cachez la première lettre et retrouvez-la ensemble.','Skriv ”#” på en lapp. Dölj första bokstaven och hitta den tillsammans.','Write “#” on paper. Cover the first letter and work it out together.'],
    count:['À table, demandez-lui de poser une cuillère par personne. Comptez-les ensemble.','Låt barnet lägga en sked till varje person vid bordet. Räkna tillsammans.','At mealtime, ask him to put out one spoon per person. Count them together.'],
    sum:['Garez deux petites voitures, puis ajoutez-en une. Combien y en a-t-il ? Et si une repart ?','Parkera två leksaksbilar och lägg till en. Hur många är det nu? Om en åker iväg?','Park two toy cars, then add one. How many are there now? What if one drives away?'],
    route:['Construisez une route avec des cubes. Guidez un jouet en disant « avance », « à gauche », « à droite ».','Bygg en väg av klossar. Styr en leksak med orden ”framåt”, ”vänster” och ”höger”.','Make a road with blocks. Guide a toy along it using “forward”, “left” and “right”.'],
    pattern:['Faites une suite avec une cuillère, une fourchette, une cuillère. À lui de continuer !','Lägg en sked, en gaffel och en sked i rad. Låt barnet fortsätta!','Lay out a spoon, a fork and a spoon. Ask him to continue the pattern.']
  };
  const tr=k=>copy[k][state.lang];
  const wordTitle=()=>tr('tabs')[2];
  let tab=0,lang=0,editing=-1,removing=-1,pending=null;
  function reset(){
    tab=0;lang=state.lang;editing=removing=-1;pending=null;
  }
  function nav(){
    return '<nav class="family-nav">'+tr('tabs').map((name,i)=>'<button data-family="tab" data-id="'+i+'" aria-pressed="'+(i===tab)+'">'+name+'</button>').join('')+'</nav>';
  }
  function suggestion(selected){
    const l=state.learning.languages[selected];
    const letter=Object.keys(l.letters).filter(ch=>l.letters[ch].streak===0).sort((a,b)=>l.letters[b].last-l.letters[a].last)[0];
    const last=state.learning.recent.filter(e=>e.lang===selected||!e.personal&&e.word===undefined);
    const item=last.find(e=>e.assisted)||last[0];
    const word=item?.personal||vocabulary[item?.word]?.[selected+1].replaceAll('|','');
    const skill=item?.skill;
    const idea=letter?'letter':word?'word':['add','take','cargo'].includes(skill)?'sum':
      ['maze','flight','rover','position','order'].includes(skill)?'route':
      ['shapes','pattern','mosaic','plans','fossil','pairs','build','difference'].includes(skill)?'pattern':'count';
    return '<aside class="home-tip"><h3>'+tr('try')+'</h3><p>'+tr(idea).replace('#',letter||word)+'</p></aside>';
  }
  function field(key,label,values,selected){
    return '<label class="pref-field"><span>'+label+'</span><select data-option="'+key+'">'+
      values.map(([id,text])=>'<option value="'+id+'" '+(id===selected?'selected':'')+'>'+text+'</option>').join('')+'</select></label>';
  }
  function settings(d){
    const o=state.options;
    return '<p class="settings-note">'+tr('note')+'</p><div class="family-grid"><section class="panel prefs"><h2>'+art('toy2')+tr('practice')+'</h2>'+
      field('level',tr('difficulty'),tr('levels').map((s,i)=>[i-1,s]),o.level)+'<p>'+tr('adaptive')+'</p>'+
      field('length',tr('length'),[3,5,7].map(n=>[n,n]),o.length)+field('small',tr('case'),[[0,'ABC · '+d.upper],[1,'abc · '+d.lower]],Number(state.small))+
      '<h3>'+tr('subjects')+'</h3><div class="subjects">'+[...t().subjects,tr('special')].map((s,i)=>
        '<label><input type="checkbox" data-subject="'+i+'" '+(o.subjects[i]?'checked':'')+'>'+s+'</label>').join('')+'</div></section>'+
      '<section class="panel prefs"><h2>'+art('toy5')+tr('speech')+'</h2><p>'+tr('voiceNote')+'</p>'+
      '<label class="speed">'+tr('rate')+' <output>'+Math.round(o.rate*100)+'%</output><input type="range" min="55" max="120" step="1" value="'+Math.round(o.rate*100)+'" id="speed"></label>'+
      names.map((name,i)=>'<div class="voice-row"><label>'+flag(i)+name+'<select data-voice="'+i+'"></select></label>'+
        '<button class="family-button" data-family="listen" data-id="'+i+'" aria-label="'+tr('listen')+' · '+name+'">'+icon('sound')+'</button></div>').join('')+'</section></div>';
  }
  function fillVoices(){
    for(const select of document.querySelectorAll('select[data-voice]')){
      const index=Number(select.dataset.voice);
      select.replaceChildren(new Option(tr('device'),''));
      for(const voice of Preferences.voices(index))select.add(new Option(voice.name,voice.voiceURI));
      select.value=state.options.voices[index];
      if(select.selectedIndex<0)select.selectedIndex=0;
    }
  }
  window.speechSynthesis?.addEventListener('voiceschanged',fillVoices);
  function action(key,body,id='',cls='family-button'){
    return '<button type="button" class="'+cls+'" data-family="'+key+'" data-id="'+id+'">'+body+'</button>';
  }
  function words(){
    const items=state.options.words[lang];
    return '<section class="panel prefs word-editor"><h2>'+art('toy1')+wordTitle()+'</h2><p>'+tr('wordsHelp')+'</p>'+
      (!state.options.subjects[0]&&!state.options.subjects[1]?'<p>'+tr('wordsHidden')+'</p>':'')+
      '<nav class="tabs" aria-label="'+tr('language')+'">'+names.map((s,i)=>'<button data-family="lang" data-id="'+i+'" aria-pressed="'+(i===lang)+'">'+flag(i)+s+'</button>').join('')+'</nav>'+
      '<form id="new-word"><input type="text" aria-label="'+tr('placeholder')+'" placeholder="'+tr('placeholder')+'" autocorrect="off" autocomplete="off" spellcheck="false" maxlength="24" value="'+(items[editing]||'')+'">'+
      '<button class="family-button accent">'+tr(editing<0?'add':'save')+'</button>'+(editing>=0?action('cancel',tr('cancel')):'')+'</form>'+
      '<small>'+tr('rules')+'</small><p class="form-error" role="alert"></p>'+
      (items.length?items.map((s,i)=>'<div class="word-item"><b>'+s+'</b>'+action('hear',icon('sound')+'<span class="sr">'+tr('listen')+'</span>',i)+
        (removing===i?action('remove',tr('confirmRemove'),i,'family-button destructive')+action('cancel',tr('cancel')):
        action('edit',tr('edit'),i)+action('remove',tr('remove'),i))+'</div>').join(''):'<p>'+tr('empty')+'</p>')+
      (items.length?'<p>'+tr('removeNote')+'</p>':'')+'</section>';
  }
  function forget(old){
    const l=state.learning.languages[lang];
    const id=old.toLowerCase();
    if(!vocabulary.some(v=>v[lang+1].replaceAll('|','').toLowerCase()===id)){
      delete l.read[id];delete l.write[id];
    }
    state.learning.recent=state.learning.recent.filter(e=>e.lang!==lang||e.personal!==old);
  }
  function backups(d){
    let preview='';
    if(pending){
      const s=pending.save;
      const count=[s,s.building,...Object.values(s.trips)].reduce((acc,p)=>acc+p.stickers.length,0);
      preview='<div class="restore-preview"><h3>'+new Date(pending.created).toLocaleString(languages[state.lang])+'</h3>'+
        '<p>'+s.learning.total+' · '+d.exercises+'<br>'+count+' · '+d.stickers+'<br>'+s.options.words.flat().length+' · '+wordTitle()+'</p>'+
        '<p>'+tr('warning')+'</p><div class="confirm-actions">'+action('discard',tr('cancel'))+action('restore',tr('replace'),'','family-button destructive')+'</div></div>';
    }
    return '<div class="family-grid"><section class="panel prefs"><h2>'+art('toy4')+tr('export')+'</h2><p>'+tr('exporting')+'</p>'+
      action('download',tr('export'),'','family-button accent')+'</section><section class="panel prefs"><h2>'+art('toy0')+tr('restore')+'</h2>'+
      '<p>'+tr('importing')+'</p>'+action('upload',tr('import'))+
      '<p class="form-error" role="alert"></p>'+preview+'</section></div>';
  }
  function view(d){
    return tab===1?settings(d):tab===2?words():tab===3?backups(d):'';
  }
  function refresh(focus=false){
    const y=window.scrollY;
    render();
    window.scrollTo(0,y);
    if(focus)app.querySelector('#new-word input')?.focus();
  }
  function error(key){
    const target=document.querySelector('.form-error');
    if(target)target.textContent=tr(key);else notice(tr(key));
  }
  document.addEventListener('submit',e=>{
    if(page!=='parents'||e.target.id!=='new-word')return;
    e.preventDefault();
    const value=Preferences.normalized(e.target.querySelector('input').value);
    const list=state.options.words[lang];
    if(!Preferences.validWord(value))return error('invalid');
    if(list.some((s,i)=>i!==editing&&s.toLowerCase()===value.toLowerCase()))return error('duplicate');
    if(editing<0&&list.length>=100)return error('full');
    if(editing<0)list.push(value);
    else if(list[editing]!==value){
      forget(list[editing]);list[editing]=value;
    }
    editing=removing=-1;save();refresh(true);
  });
  document.addEventListener('input',e=>{
    if(page==='parents'&&e.target.id==='speed'){
      state.options.rate=Number(e.target.value)/100;
      document.querySelector('.speed output').textContent=e.target.value+'%';
    }
  });
  // The iPad file chooser can briefly hide the app. Keep the picker outside
  // the report so a re-lock cannot detach the input and lose its result.
  const picker=document.querySelector('#backup-file');
  picker.addEventListener('change',async()=>{
    const file=picker.files[0];if(!file)return;
    picker.value='';
    let data=null;
    try{
      if(file.size<=Backup.maxBytes)data=Backup.decode(await file.text());
    }catch{}
    const preview=()=>{
      if(page!=='parents')return;
      tab=3;pending=data;refresh();
      if(!data)error('badFile');
    };
    const ready=()=>{
      if(page==='parents'&&tab===3)preview();
      else if(page==='atlas'&&!document.querySelector('#adult').open)Parents.open(preview);
    };
    if(document.hidden)document.addEventListener('visibilitychange',ready,{once:true});
    else ready();
  });
  document.addEventListener('change',e=>{
    if(page!=='parents')return;
    const input=e.target,{option,subject,voice}=input.dataset;
    const o=state.options;
    if(option==='small')state.small=input.value==='1';
    else if(option==='length'||option==='level')o[option]=Number(input.value);
    else if(subject!==undefined){
      o.subjects[Number(subject)]=input.checked;
      if(!o.subjects.slice(0,4).some(Boolean)){
        o.subjects[Number(subject)]=input.checked=true;
        notice(tr('keep'));
      }
    }else if(voice!==undefined)o.voices[Number(voice)]=input.value;
    else if(input.id!=='speed')return;
    save();
  });
  document.addEventListener('click',event=>{
    const button=event.target.closest('button[data-family]');
    if(!button||page!=='parents')return;
    const i=Number(button.dataset.id),items=state.options.words[lang];
    switch(button.dataset.family){
      case 'tab':hush();reset();tab=i;render();break;
      case 'lang':hush();lang=i;editing=removing=-1;refresh();break;
      case 'edit':editing=i;removing=-1;refresh(true);break;
      case 'cancel':editing=removing=-1;refresh();break;
      case 'remove':
        editing=-1;
        if(removing===i){forget(items[i]);items.splice(i,1);removing=-1;save()}
        else removing=i;
        refresh();break;
      case 'listen':speak(translation(worlds[0],i).hello,true,i);break;
      case 'hear':speak(items[i],true,lang);break;
      case 'download':try{Backup.download()}catch{notice(tr('badExport'))}break;
      case 'upload':document.querySelector('#backup-file').click();break;
      case 'discard':pending=null;refresh();break;
      case 'restore':if(pending)Parents.confirmRestore(pending);break;
    }
  });
  return {nav,view,reset,fillVoices,suggestion,wordTitle,tr,get tab(){return tab}};
})();
