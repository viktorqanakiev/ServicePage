<script>
const sources={"12":"DATAURI","27":"DATAURI","30":"DATAURI","36":"DATAURI","41":"DATAURI","42":"DATAURI","86":"DATAURI","92":"DATAURI","108":"DATAURI","111":"DATAURI","112":"DATAURI","113":"DATAURI","114":"DATAURI","115":"DATAURI","116":"DATAURI","117":"DATAURI","118":"DATAURI","119":"DATAURI","120":"DATAURI","121":"DATAURI","122":"DATAURI","123":"DATAURI","124":"DATAURI","125":"DATAURI","126":"DATAURI","127":"DATAURI","128":"DATAURI","129":"DATAURI","130":"DATAURI","131":"DATAURI","132":"DATAURI","133":"DATAURI","134":"DATAURI","135":"DATAURI","136":"DATAURI","137":"DATAURI","138":"DATAURI","139":"DATAURI","140":"DATAURI","141":"DATAURI","142":"DATAURI","143":"DATAURI","144":"DATAURI","145":"DATAURI","146":"DATAURI","147":"DATAURI","148":"DATAURI","149":"DATAURI","150":"DATAURI","151":"DATAURI","152":"DATAURI","154":"DATAURI","158":"DATAURI","159":"DATAURI","160":"DATAURI","161":"DATAURI","162":"DATAURI","163":"DATAURI","164":"DATAURI","165":"DATAURI","167":"DATAURI","168":"DATAURI","169":"DATAURI","170":"DATAURI","171":"DATAURI","172":"DATAURI","177":"DATAURI","200":"DATAURI","202":"DATAURI","206":"DATAURI"},images=["DATAURI","DATAURI","DATAURI","DATAURI"];
const db=[[],[],[]], names=['Хидромодул','MCC-1753','MCC-1755'], size=[[1536,2048],[586,422],[615,444]];
function add(b,id,n,box,d,refs=[],group='',error='',link='',lines=[]){
 db[b].push({id,n,box,d,refs:Array.from(new Set([...(b?[40+b]:[]),...refs])),group,error,link,lines})
}
const A=(...args)=>add(1,...args), B=(...args)=>add(2,...args);
add(0,'MCC-1753','Основна платка',[295,748,588,430],'Обработва сигналите на датчиците и управлява работата на хидромодула. Тук са сервизният дисплей и селекторът.',[41,30,154],'Платки','','1:')
add(0,'MCC-1755','Допълнителна платка',[263,1204,623,442],'Осигурява връзките за помпи, вентили, нагреватели, външни входове и изходи.',[42,30],'Платки','','2:')
add(0,'Съд','Разширителен съд',[356,210,727,466],'Поема промяната в обема на водата при загряване и охлаждане.',[27],'Воден кръг')
add(0,'bar','Манометър',[1085,1048,122,122],'Показва налягането на водата в хидравличния кръг.',[27],'Воден кръг')
add(0,'TB04','Втори контролер',[817,1777,123,83],'Клеморед за допълнителен контролер или интерфейс 0–10 V според конфигурацията.',[30],'Клеморед')
add(0,'TB01–03','Захранване и връзки',[222,1778,585,127],'Група клемореди за връзката с външното тяло, нагревателя на бойлера и резервния нагревател. Изпълнението зависи от модела.',[30],'Клеморед')
const s='Датчици и защити',p='Управление',io='Комуникация',m='Между платките',v='Задвижки',h='Нагреватели'
A('CN600','Изходяща вода · TWO',[277,30,21,17],'Вход за датчика за температурата на водата на изхода на топлообменника.',[30,133],s,'F11')
A('CN601','Топлообменник · TC',[260,30,16,17],'Вход за температурния датчик на водния топлообменник.',[30,131],s,'F03')
A('CN602','След нагревателя · THO',[240,30,19,17],'Вход за датчика за температурата на водата на изхода на резервния нагревател.',[30,134],s,'F18')
A('CN604','Входяща вода · TWI',[324,53,19,19],'Вход за датчика за температурата на водата преди топлообменника. Обозначението тук се отнася до вътрешната платка.',[30,133],s,'F10')
A('CN607','Ниско налягане · PS',[220,30,19,17],'Вход за датчика за ниско налягане в хладилния кръг. При F33 ръководството посочва възможно разменяне на CN607 и CN609.',[30,137,138],s,'F23 · F33','1:CN609')
A('CN609','Воден дебит · FLOW',[330,81,25,18],'Вход за датчика за дебит на водата. При F32 ръководството разглежда връзката, показанието на датчика и основната платка.',[30,138],s,'F32 · F33','1:CN607')
A('CN611','Термозащита',[299,30,21,17],'Връзка с термостата на резервния нагревател с автоматично възстановяване.',[30],s)
A('CN200','Управление на помпата',[156,192,17,46],'Предава PWM сигнала за управление на вградената циркулационна помпа. Захранването ѝ е през CN07 на другата платка.',[30,206,130],p,'A13 · A14','2:CN07')
A('SW700','Сервизен селектор',[370,94,26,26],'Избира функция в сервизния режим за проверка. В ръководството са описани тестове на помпи, вентили, нагреватели и изходи.',[154],p,'','1:SW703')
A('SW703','Сервизен бутон',[377,127,20,19],'Използва се заедно със селектора SW700 при активиране на режима за функционална проверка.',[154],p,'','1:SW700')
A('SW705','DIP превключватели',[423,136,32,22],'Позиция 3 от тази група участва в режима за функционална проверка. Описанието се отнася само до нея.',[30,154],p,'','1:SW700')
A('LED','Сервизен дисплей',[357,65,88,28],'Четири седемсегментни индикатора. В тестовия режим показват състоянието на избраната функция, включително дебита при тест на помпата.',[154],p,'','1:SW700')
A('CN01','Серийна връзка',[55,377,78,26],'Сериен вход на основната платка. При проблем в комуникацията с външното тяло ръководството посочва CN01 и клеморед TB01.',[30,131],io,'E04')
A('CN902','Главна шина',[540,235,24,20],'Конектор за комуникация по главната шина на системата.',[30],io)
A('CN903','Дистанционно управление',[539,216,23,17],'Връзка с кабелния контролер на хидромодула.',[30],io)
function pair(a,x,b,y){
 A(a,'Към '+b,x,'Свързва основната платка с '+b+' на MCC-1755.',[30,42],m,'','2:'+b)
 B(b,'Към '+a,y,'Свързва допълнителната платка с '+a+' на MCC-1753.',[30,41],m,'','1:'+a)
}
pair('CN303',[227,378,27,23],'CN06',[550,81,37,19])
pair('CN304',[326,375,90,25],'CN09',[350,239,59,25])
pair('CN305',[461,372,96,26],'CN10',[415,239,96,25])
pair('CN707',[239,101,41,20],'CN02',[151,164,37,17])
pair('CN711',[287,81,42,18],'CN08',[96,164,47,17])
pair('CN700–703',[530,43,32,123],'CN04',[107,198,62,15])
A('CN603','Връзка към CN03',[248,55,22,20],'Част от връзката към CN03 на MCC-1755. В диагностиката на TTW и TFI е посочен пътят през CN20, CN03 и CN603.',[30,134],m,'F14 · F17','2:CN03')
A('CN605','Връзка към CN03',[298,54,23,18],'Връзка към CN03 на допълнителната платка.',[30,42],m,'','2:CN03')
B('CN03','Към CN603 и CN605',[124,264,35,18],'Свързва MCC-1755 с CN603 и CN605 на основната платка. Диагностиката на TTW и TFI включва CN03.',[30,134],m,'F14 · F17','1:CN603')
B('CN07','Вградена помпа',[550,23,40,25],'Захранване на вградената циркулационна помпа. Сигналът за управление идва от CN200 на основната платка.',[30,206,130],v,'A13 · A14','1:CN200')
B('CN22 · MIX','Смесителен вентил',[568,118,41,84],'Горната част на десния клеморед е за управление на смесителния вентил. Схемата зависи от задвижката.',[30],v)
B('CN23 · 1–2','Външна помпа',[358,394,42,30],'Изводи за външна циркулационна помпа.',[30],v)
B('CN23 · 3–4','Двупътен вентил',[400,394,42,30],'Връзка за задвижката на двупътен вентил (2WV).',[30],v)
B('CN23 · 5–6','Допълнителен нагревател',[442,394,41,30],'Изводи за допълнителен нагревател, обозначен BH (Booster Heater) в схемата.',[30],h)
B('CN23 · 8–10','Трипътен вентил',[502,394,65,30],'Група за трипътен вентил (3WV). Използваните клеми зависят от типа на задвижката.',[30],v)
B('CN20 · TTW','Бойлер за БГВ',[17,393,42,36],'Вход за датчика за температурата на водата в бойлера за битова гореща вода.',[30,134],s,'F14','2:CN03')
B('CN20 · TFI','Подово отопление',[59,393,47,36],'Вход за датчика за температурата на водата към подовото отопление.',[30,134],s,'F17','2:CN03')
B('CN01','Променливо захранване',[573,391,29,34],'Вход за променливотоково захранване на допълнителната платка. CN01 на основната платка има различна функция.',[30],'Захранване')
B('P03','Заземяване',[327,317,13,32],'Проводник за защитно заземяване на допълнителната платка.',[30],'Захранване')
for (let k=1;k<=3;k++){
 const x=[0,464,395,324][k]
 B('CN4'+k+' / CN6'+k,'Резервен нагревател '+k,[x-17,25,34,63],'Двойка изводи за секция '+k+' на резервния нагревател по схемата за XWHT9W-E. При други модификации схемата и използваните секции се различават.',[30],h)
}
A('P01','Заземяване',[25,261,40,18],'Проводник за защитно заземяване на основната платка.',[30],'Захранване')
const ins=['Отопление · стаен термостат','Охлаждане · стаен термостат','Термостат на бойлера','Смяна на режима','Обща клема','Отопление / охлаждане','Битова гореща вода','Аварийно спиране','Резервен вход','Обща клема']
const ind=['Заявка за отопление от стаен термостат.','Заявка за охлаждане от стаен термостат.','Сигнал от термостата на бойлера за битова гореща вода.','Превключване между отопление и охлаждане.','Обща линия на входовете I/P1 до I/P4.','Включване и изключване на отоплението или охлаждането.','Включване и изключване на подгряването на вода за БГВ.','При DN_B6 = 0 този вход е за аварийно спиране.','При DN_B6 = 0 няма зададена функция.','Обща линия на входовете I/P5 до I/P8.']
ins.forEach((name,j)=>{
 const ip=[1,2,3,4,0,5,6,7,8,0][j]
 B('CN21 · '+(j+1),name,[10,170+j*21,34,20.8],(ip?'I/P'+ip+' · ':'')+ind[j]+' CN21 е за безпотенциални контакти. Функциите са по подразбиране.',[86,30],'CN21 · Външни входове')
})
const outs=['Аларма','Размразяване','Обща клема','Управление на котел','Работа на компресора','Обща клема']
outs.forEach((name,j)=>{
 const op=[1,2,0,3,4,0][j]
 B('CN22 · '+(j+1),name,[568,202+(5-j)*20.5,41,20.3],op?'O/P'+op+' · '+['','Сигнал за аларма.','Сигнал за активен режим на размразяване.','Сигнал за управление на външен котел.','Сигнал за работа на компресора.'][op]+' Това е фабричната функция на програмируемия безпотенциален изход.':(j===2?'Обща линия за безпотенциалните изходи O/P1 и O/P2.':'Обща линия за безпотенциалните изходи O/P3 и O/P4.'),[92,30],'CN22 · Сигнални изходи')
})

size[1]=[2048,1536];size[2]=[2048,1536];
A('P100','Заземяване',[320,416,46,46],'Извод за защитно заземяване на основната платка.',[30],'Захранване')
const locations=[null,{
 CN609:[1014,496,59,46], CN200:[585,755,55,119],
 SW700:[1110,528,62,60],SW703:[1128,604,43,38],SW705:[1230,626,69,49],
 LED:[1075,451,222,75],
 CN01:[338,1207,163,53],CN902:[1496,875,56,47],CN903:[1501,823,53,42],
 CN303:[741,1216,73,55],CN304:[989,1204,234,55],
 CN707:[787,527,110,56],CN711:[946,497,65,46],
 'CN700–703':[1491,380,95,320],P01:[317,863,43,64],P100:[319,418,45,43]
},{
 CN06:[1665,481,87,80],CN09:[1045,908,195,79],CN02:[556,714,114,49],CN08:[409,711,143,53],CN04:[482,798,111,40],CN03:[491,970,92,55],CN07:[1676,325,81,80],
 'CN22 · MIX':[1680,605,75,214],
 'CN23 · 1–2':[1096,1330,108,76],'CN23 · 3–4':[1206,1330,105,76],'CN23 · 5–6':[1313,1330,105,76],
 'CN20 · TTW':[248,1317,101,76],'CN20 · TFI':[351,1317,106,76],
 'CN41 / CN61':[1360,281,131,227],'CN42 / CN62':[1176,281,128,227],'CN43 / CN63':[972,281,104,227]
}]
for(const k of [1,2,7,8,9,10])locations[2]['CN21 · '+k]=[219,735+(k-1)*54,73,50]
for(let k=1;k<=6;k++)locations[2]['CN22 · '+k]=[1679+(k-1)*1.6,1096-(k-1)*54.7,70,51]
const covered=[[],[],[]]
for(let k=1;k<=2;k++){
 covered[k]=db[k].filter(r=>!locations[k][r.id])
 db[k]=db[k].filter(r=>locations[k][r.id])
 db[k].forEach(r=>{r.box=locations[k][r.id]})
}
const shots=[null,[308,340,1256,924],[205,318,1560,1094]]

names.push('Клеморед');size.push([2048,1536]);db.push([]);covered.push([])
shots.push([375,1015,1260,275])
db[0].splice(4)
const stripBox=[222,1774,721,136]
db[0].push({id:'TB',n:'Клеморед',box:stripBox,d:'Клеморедът е под допълнителната платка. Отвори близкия изглед, за да разгледаш четирите групи клеми поотделно.',group:'Клеморед',refs:[30],lines:[],link:'3:',error:''})
function terminal(id,name,box,small,desc,link=''){
 const r={id,n:name,box,d:desc,refs:[30],group:'Клеморед',error:'',link,lines:[]}
 db[3].push(r)

}
terminal('TB03','Резервен нагревател',[379,1149,270,131],[290,1853,144,54],'Захранване на резервния електрически нагревател на хидромодула. Схемите за еднофазните и трифазните версии са различни. Провери пълния модел на табелката.')
terminal('TB02','Нагревател на бойлера',[789,1150,260,131],[499,1853,140,51],'Клеморед за захранването и веригата на електрическия нагревател на бойлера за битова гореща вода. Температурният датчик TTW е на CN20.','2:CN20 · TTW')
terminal('TB01','Връзка с външното тяло',[1176,1153,188,128],[705,1851,105,53],'Клеморед POWER SUPPLY за захранване и връзка между хидромодула и външното тяло. Сервизната проверка при E04 включва TB01 и CN01 на основната платка.','1:CN01')
terminal('TB04','Втори контролер',[1435,1024,250,141],[845,1787,71,75],'Клеморед SECOND CONTROLLER за допълнителен дистанционен контролер или опционален интерфейс 0–10 V според конфигурацията.', '1:CN903')
// The catalog, drawing and search all use the same four terminal blocks.
const terminalCodes=['TB03','TB02','TB01','TB04']
db[3]=Object.freeze(terminalCodes.map(code=>db[3].find(row=>row.id===code)))
covered[3]=Object.freeze([])
for(const a of [db[3]]){
 const tb=a.find(r=>r.id==='TB01');tb.refs=[30,131];tb.error='E04'
}
// The lower board has five contacts visible only in the second camera angle.
const alternateBoxes={'CN10':[1175,396,194,61]}
for(let k=3;k<=6;k++)alternateBoxes['CN21 · '+k]=[378,316+(k-3)*42,56,39]
db[4]=covered[2].filter(r=>alternateBoxes[r.id]).map(r=>({...r,box:alternateBoxes[r.id]}))
covered[2]=covered[2].filter(r=>!alternateBoxes[r.id])
covered[4]=[];images[4]=images[3];size[4]=size[3];names[4]=names[2];shots[4]=[356,60,1200,738]
const parentPart=v=>db[0][[0,0,1,4,1][v]]
const groupIndex=v=>v===4?2:v
function homeTarget(r){
 if(r.link){const [num,id]=r.link.split(':');change(+num,id)}
 else near(db[0].indexOf(r))
}
const $=q=>document.querySelector(q), map=$('#map'), tip=$('#tip'), areas=$('#areas'), stage=$('#stage'), search=$('#partSearch'),sheet=$('#sheet'),tabs=[...document.querySelectorAll('.tabs button')],ns=map.namespaceURI;
let b, selected, current, base, scale=1, cx,cy, drag=null, buttons=[],spots=[],before;
const clean=t=>t.toLowerCase().replace(/[^a-zа-я0-9]/g,'');
const first=[0,db[1].findIndex(x=>x.id==='SW700'),db[2].findIndex(x=>x.id==='CN07'),0,0];
function rect(el,box){['x','y','width','height'].forEach((a,i)=>el.setAttribute(a,box[i]))}
const reduce=()=>!$('#motion').checked||matchMedia('(prefers-reduced-motion: reduce)').matches
const precache=images.map(src=>{let img=new Image();img.src=src;return img})
let anim=null,tracking=0
function stopMotion(){
 if(anim){anim();anim=null}
 if(tracking)cancelAnimationFrame(tracking)
 tracking=0
}
function near(i){
 stopMotion();clearHover();choose(i)
 const [x,y,w,h]=db[b][i].box, X=cx,Y=cy,S=scale;
 const to=S>1.1?1:Math.min(5,Math.min(base[2]/w,base[3]/h)*.7);
 const start=performance.now();
 function step(t){
  let k=reduce()?1:Math.min(1,Math.max(0,(t-start)/490)),f=k*k*(3-2*k);
  scale=S+(to-S)*f;cx=X+(x+w/2-X)*f;cy=Y+(y+h/2-Y)*f;view()
  tracking=k<1?requestAnimationFrame(step):0
 }
 step(start)
}
function anchor(bounds){
 const [x,y,w,h]=bounds, m=map.getScreenCTM(),r=stage.getBoundingClientRect()
 return [m.e+(x+w/2)*m.a-r.left-stage.clientLeft,m.f+(y+h/2)*m.d-r.top-stage.clientTop,w*m.a]
}
function change(to,id=''){
 stopMotion();clearHover()
 if(to===b){openBoard(to,id);return}
 const from=b, expanding=from===0, returning=to===0, unit=from||to
 if(returning&&!id)id=parentPart(from).id
 if(reduce()){openBoard(to,id);return}
 const old=anchor(expanding?parentPart(to).box:shots[from])
 const ghost=map.cloneNode(true)
 ghost.removeAttribute('id');ghost.removeAttribute('class')
 ghost.querySelector('defs').remove();ghost.querySelector('g').remove()
 ghost.querySelector('image').removeAttribute('id');ghost.setAttribute('aria-hidden','true')
 ghost.style.cssText='position:absolute;left:2.5%;top:2.5%;width:95%;height:95%;pointer-events:none;transform-origin:0 0;z-index:2;will-change:transform,opacity'
 stage.classList.add('flying');stage.append(ghost)
 openBoard(to,id)
 const next=anchor(returning?parentPart(unit).box:shots[to])
 const frameRect=map.getBoundingClientRect(),stageRect=stage.getBoundingClientRect(),left=frameRect.left-stageRect.left-stage.clientLeft,top=frameRect.top-stageRect.top-stage.clientTop, begin=performance.now(),duration=expanding?760:returning?640:400
 const smooth=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)}
 let raf
 const finish=()=>{cancelAnimationFrame(raf);ghost.remove();map.style.transform='';map.style.opacity='';areas.style.opacity='';stage.classList.remove('flying');anim=null}
 anim=finish
 function tick(now){
  const u=Math.min(1,Math.max(0,(now-begin)/duration)),f=smooth(u)
  if(u>=1){finish();return}
  if(expanding||returning){
   const X=old[0]+(next[0]-old[0])*f,Y=old[1]+(next[1]-old[1])*f,W=old[2]+(next[2]-old[2])*f
   function align(c){let z=W/c[2];return 'translate('+(X-left-(c[0]-left)*z)+'px,'+(Y-top-(c[1]-top)*z)+'px) scale('+z+')'}
   ghost.style.transform=align(old);map.style.transform=align(next)
  }else{
   ghost.style.transform='translateY('+((from-to)*f*38)+'px)';map.style.transform='translateY('+((to-from)*(1-f)*38)+'px)'
  }
  let phase=expanding ? .37 : returning ? .08 : .04
  ghost.style.opacity=1-smooth((u-phase)/.5)
  map.style.opacity=smooth((u-phase+.13)/.44)
  areas.style.opacity=smooth((u-.72)/.28)
  raf=requestAnimationFrame(tick)
 }
 tick(begin)
}
function view(){
 let [x,y,w,h]=base,W=w/scale,H=h/scale;
 cx=Math.max(x+W/2,Math.min(x+w-W/2,cx));cy=Math.max(y+H/2,Math.min(y+h-H/2,cy))
 map.setAttribute('viewBox',[cx-W/2,cy-H/2,W,H].join(' '));map.classList.toggle('pan',scale>1);
 $('#fit').textContent=Math.round(100*scale)+'%';$('#minus').disabled=scale===1;$('#plus').disabled=scale===6
}
function zoom(z,idx=selected){
 if(tracking)stopMotion();
 scale=Math.min(6,Math.max(1,z))
 const [x,y,w,h]=db[b][idx].box;cx=x+w/2;cy=y+h/2;view()
}
function render(i){
 current=i;const r=db[b][i],[x,y,w,h]=r.box;
 spots.forEach((s,j)=>{buttons[j].classList.toggle('active',i===j&&(pinned>=0||s.classList.contains('lit')));buttons[j].setAttribute('aria-pressed',j===pinned)})
 $('#chip').textContent=r.id;$('h2').textContent=r.n;$('#info').textContent=r.d;
 $('#details').innerHTML=r.lines.map(t=>'<div>'+t+'</div>').join('');$('#details').hidden=!r.lines.length
 $('#err').innerHTML=r.error?'Грешки '+r.error.split(' · ').map(c=>'<button data-code="'+c+'">'+c+'</button>').join(''):'';$('#err').hidden=!r.error;
 $('#pages').innerHTML='';for(const n of r.refs){let el=document.createElement('button');el.textContent='стр. '+n;el.onclick=()=>page(n);$('#pages').append(el)}
 let btn=$('#link');btn.hidden=!r.link
 if(r.link){const [dest,id]=r.link.split(':');btn.textContent=(id?names[dest]+'  /  '+id:dest==='3'?'Разгледай клемореда':'Разгледай '+names[dest])+'  →';const hidden=id&&!db[dest].some(row=>row.id===id);btn.classList.toggle('primary',b===0);const alternate=hidden&&dest==='2'&&alternateBoxes[id];if(hidden)btn.textContent=alternate?'MCC-1755 / '+id+' →':id+' · виж стр. '+(40+Number(dest));btn.onclick=()=>alternate?change(4,id):hidden?page(40+Number(dest)):change(+dest,id)}
 let aspect=$('#preview').clientWidth/Math.max(1,$('#preview').clientHeight),W=Math.max(w*1.52,h*1.48*aspect,b?235:150),H=W/aspect;
 $('#preview').setAttribute('viewBox',[Math.max(-5,Math.min(x+w/2-W/2,size[b][0]-W+5)),Math.max(-5,Math.min(y+h/2-H/2,size[b][1]-H+5)),W,H].join(' '));rect($('#outline'),r.box)
}
function choose(i,recenter=false){
 selected=i;render(i);tip.hidden=true;
 if(scale>1&&recenter)zoom(scale);
 if(innerWidth<=830&&recenter)stage.scrollIntoView({block:'start'})
}
function openBoard(num,id=''){
 b=num;drag=null;suppress=false;
 $('#back').hidden=!b;$('#back').onclick=()=>change(0)
 $('#hint').textContent=b?'Посочи зона или я избери от списъка. При увеличение плъзгай снимката.':'Избери платка или клемореда за близък изглед.'
  $('#notice').textContent=b===3?'Посочи TB03, TB02, TB01 или TB04. Електрическата схема е на стр. 30.':b?'Зоните са върху реалната снимка. За закритите части виж връзките към сервизното в списъка.':'Избери част от списъка, за да я видиш в синьо. Кликни извън зоните или натисни Esc, за да махнеш избора.'
 pinned=-1;tip.hidden=true;buttons=catalog[b];spots=[];areas.innerHTML='';
 for(const el of document.querySelectorAll('nav .entry.active'))el.classList.remove('active')
 for(const el of document.querySelectorAll('nav [aria-pressed=true]'))el.removeAttribute('aria-pressed')
 tabs.forEach((el,k)=>el.setAttribute('aria-pressed',b===k))
 $('h1').textContent=['Вътрешно тяло','Основна платка','Допълнителна платка','Клеморед','Допълнителна платка'][b]
 $('#sub').textContent=b===3?'TB01 – TB04  /  СТР. 30':b===4?'MCC-1755  /  ВТОРИ ИЗГЛЕД':b?names[b]+'  /  СТР. '+(40+b):'ESTIA  /  ОБЩ ИЗГЛЕД'
 stage.classList.toggle('home',!b);base=[[76,15,1340,2033],[207,266,1450,1088],[105,218,1760,1320],[144,890,1740,640],[184,32,1580,840]][b]
 for(const el of [$('#photo'),$('#crop')]){rect(el,[0,0,...size[b]]);el.setAttribute('href',images[b])}
 if(b===3||b===4)$('#photo').setAttribute('clip-path',b===3?'url(#stripCrop)':'url(#pcbCrop)');else if(b)$('#photo').removeAttribute('clip-path');else $('#photo').setAttribute('clip-path','url(#frame)')
 const rows=db[b]
 rows.forEach((r,i)=>{
  let a=document.createElementNS(ns,'rect');rect(a,r.box);a.setAttribute('rx',!b?(i===2?150:i===3?61:8):r.id==='SW700'?32:6);a.setAttribute('class','spot');a.dataset.id=r.id;areas.append(a);spots.push(a)
  a.onpointerenter=e=>{if(e.pointerType==='mouse'&&!drag&&!anim){highlight(i);render(i);tip.innerHTML='<strong>'+r.id+'</strong>'+r.n;tip.hidden=!$('#tips').checked;moveTip(e)}}
  a.onpointermove=e=>{if(e.pointerType==='mouse'&&!anim&&!tracking&&!drag&&!a.classList.contains('lit'))a.onpointerenter(e);if(!drag&&!tip.hidden)moveTip(e)}
  a.onpointerleave=()=>{if(spots[i]===a){clearHover();render(selected)}}
  a.onclick=e=>{if(suppress||anim)return;if(!b){pinned=-1;homeTarget(r);return}if(pinned>=0){pinned=i;clearHover()}choose(i);if(innerWidth>830)reveal(i)}
 })
 selected=id?rows.findIndex(r=>r.id===id):first[b];if(selected<0)selected=first[b];
 zoom(1);render(selected);$('article').scrollTop=0;if(!$('#parts').hidden&&innerWidth>830)reveal(selected)
 if(innerWidth<=830)window.scrollTo(0,0)
}
function moveTip(e){tip.style.left=Math.max(4,Math.min(innerWidth-tip.offsetWidth-8,e.clientX+15))+'px';tip.style.top=(e.clientY>tip.offsetHeight+20?e.clientY-tip.offsetHeight-13:e.clientY+18)+'px'}
let suppress=false;
map.onpointerdown=e=>{stopMotion();suppress=false;if(scale>1){drag={x:e.clientX,y:e.clientY,cx,cy,id:e.pointerId}}}
map.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!suppress&&Math.hypot(dx,dy)<5)return;
 if(!suppress){suppress=true;clearHover();map.setPointerCapture(e.pointerId);map.classList.add('drag');tip.hidden=true}
 const u=map.getScreenCTM().a;cx=drag.cx-dx/u;cy=drag.cy-dy/u;view()
})
map.onpointerup=map.onpointercancel=()=>{drag=null;map.classList.remove('drag')}
tabs.forEach((tab,i)=>tab.onclick=()=>change(i))
$('#plus').onclick=()=>zoom(scale*1.5);$('#minus').onclick=()=>zoom(scale/1.5);$('#fit').onclick=()=>zoom(1)
$('#focus').onclick=()=>{const r=db[b][selected].box;zoom(Math.min(base[2]/r[2],base[3]/r[3])*.65)}

function page(n){clearHover();before=document.activeElement;tip.hidden=true;$('.shade').hidden=false;document.body.style.overflow='hidden';$('#title').textContent='AE0-2101W  /  стр. '+n+'  ·  PDF '+(n+1);sheet.src=sources[n];sheet.className=(n===30||n===27)?'wide':'';$('.paper').scrollTop=0;$('.paper').scrollLeft=0;$('#readZoom').textContent='Увеличи';$('#close').focus()}
$('#readZoom').onclick=sheet.onclick=()=>{$('#readZoom').textContent=sheet.classList.toggle('big')?'Побери':'Увеличи'}
$('#docs').onclick=()=>page(30)
$('#close').onclick=()=>{$('.shade').hidden=true;document.body.style.overflow='';if(before)before.focus()}
document.onkeydown=e=>{if(!$('.shade').hidden){if(e.key==='Escape')$('#close').click();if(e.key==='Tab'){e.preventDefault();(document.activeElement===$('#close')?$('#readZoom'):$('#close')).focus()}}else if(e.key==='Escape'&&section==='hydro'){unpin();zoom(1)}}
window.onresize=()=>{stopMotion();clearHover();if(section==='hydro')render(selected)}
let section='hydro',pinned=-1
const hydroButton=$('[data-go="hydro"]'), catalog=[], groups=[]
const titles=['Общ изглед','MCC-1753','MCC-1755','Клемореди']
function clearHover(){
 spots.forEach((s,i)=>s.classList.toggle('lit',i===pinned))
 tip.hidden=true
}
function highlight(i){
 if(anim||drag||tracking)return
 spots.forEach((s,j)=>s.classList.toggle('lit',j===i))
}
function unpin(){
 pinned=-1;clearHover();render(selected)
}
function selectItem(view,i){
 stopMotion()
 if(view!==b){const top=$('nav').scrollTop;change(view,db[view][i].id);if(view!==3)$('nav').scrollTop=top}
 pinned=i
 choose(i,true);clearHover()
 $('article').scrollTop=0
 if(innerWidth<=830){parts(false);$('.center').scrollIntoView({block:'start'})}
}
function buildCatalog(){
 for(let k=0;k<db.length;k++){
  const group=k===4?groups[2].group:document.createElement('details')
  if(k!==4){group.open=k===0||k===3;group.className='catalog';if(k===3)group.id='terminals'
  group.innerHTML='<summary>'+titles[k]+'<small></small></summary>'
  $('nav').append(group)}
  const entries=k===4?groups[2].entries:[]
  function add(r,i,manual){
   const el=document.createElement('button')
   el.className='entry'
   el.innerHTML='<strong>'+r.id+'</strong><span>'+r.n+'</span>'
   if(manual){
    el.innerHTML+='<em>Сервизно · стр. '+(40+k)+' ↗</em>'
    el.onclick=()=>page(40+k)
   }else{
    el.onclick=()=>selectItem(k,i)
    el.onpointerenter=e=>{
     if(k!==b||e.pointerType!=='mouse'||drag||anim||tracking||pinned>=0)return
     highlight(i);render(i)
    }
    el.onpointerleave=()=>{if(k===b&&!anim){clearHover();render(selected)}}
   }
   group.append(el)
   entries.push({el,manual,code:clean(r.id),primary:clean(r.id+' '+r.n+' '+(r.id==='CN700–703'?'CN700 CN701 CN702 CN703':'')),key:clean([r.id,r.n,r.d,r.error,r.group,titles[groupIndex(k)],...(r.lines||[]),r.id==='CN700–703'?'CN700 CN701 CN702 CN703':''].join(' '))})
   return el
  }
  catalog.push(db[k].map((r,i)=>add(r,i,false)))
  for(const r of covered[k])add(r,-1,true)
  if(k!==4)groups.push({group,entries})
 }
}
function filter(){
 const q=clean(search.value)
 const exact=/^(cn|tb|sw|mcc|p)[0-9]+$/.test(q)&&groups.some(g=>g.entries.some(e=>e.code===q))
 const precise=/^(cn|tb|sw|mcc|p)[0-9]+/.test(q)&&groups.some(g=>g.entries.some(e=>e.primary.includes(q)))
 let total=0
 for(const {group,entries} of groups){
  let count=0
  for(const {el,key,primary,code} of entries){
   el.hidden=exact?code!==q:!(precise?primary:key).includes(q)
   if(!el.hidden) count++
  }
  group.hidden=!count
  group.querySelector('small').textContent=count
  if(q&&count)group.open=true
  total+=count
 }
 $('#count').textContent=total
 $('nav').hidden=!total;$('#empty').hidden=!!total
 $('nav').scrollTop=0
}
function reveal(i){
 const el=catalog[b][i]
 if(el.hidden||$('#parts').hidden)return
 groups[groupIndex(b)].group.open=true
 const area=$('nav')
 if(b===3&&!groups[3].group.hidden){area.scrollTop=area.scrollHeight;if(groups[3].group.offsetHeight<=area.clientHeight)return}
 const r=el.getBoundingClientRect(),a=area.getBoundingClientRect()
 if(r.top<a.top+36||r.bottom>a.bottom) area.scrollTop+=r.top-a.top-area.clientHeight/2+r.height/2
}
function parts(open){
 $('#parts').hidden=!open;$('#menu').classList.toggle('expanded',open)
 hydroButton.setAttribute('aria-expanded',open)
 $('#partToggle').setAttribute('aria-expanded',open)
 $('#partToggle').textContent=open?'Затвори списъка':'Компоненти'
 if(!open){search.value='';filter();clearHover();if(section==='hydro')render(selected)}
 else{
  groups[groupIndex(b)].group.open=true
  if(pinned>=0||b)reveal(selected)
  else $('nav').scrollTop=0
  if(innerWidth<=830)hydroButton.scrollIntoView({block:'start'})
 }
}
$('#partToggle').onclick=()=>parts($('#parts').hidden)
function navigate(dest,reset=true){
 stopMotion();clearHover()
 const same=section===dest;section=dest
 document.querySelectorAll('#menu > button').forEach(el=>{
  if(el.dataset.go===dest)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')
 })
 document.querySelectorAll('.workspace').forEach(el=>el.hidden=el.id!==dest)
 const hydro=dest==='hydro'
 $('.center').hidden=!hydro;$('article').hidden=!hydro
 if(!hydro){parts(false);$('#'+dest).scrollTop=0}
 else if(reset){
  if(!same)openBoard(0)
  parts($('#parts').hidden)
 }
 if(innerWidth<=830)window.scrollTo(0,0)
}
document.querySelectorAll('#menu > button').forEach(el=>el.onclick=()=>navigate(el.dataset.go))
search.oninput=filter
search.onkeydown=e=>{
 if(e.key==='Enter'){const el=$('nav .entry:not([hidden])');if(el)el.click()}
 if(e.key==='Escape'){e.stopPropagation();if(search.value){search.value='';filter()}else{parts(false);hydroButton.focus()}}
}
stage.addEventListener('click',e=>{if(!suppress&&!anim&&!e.target.closest('.spot'))unpin()})
buildCatalog();filter()
const readState=()=>{try{return JSON.parse(localStorage.getItem('estia-r32-ui-v1'))||{}}catch{return {}}}
const state=readState()
function save(){
 state.motion=$('#motion').checked;state.tips=$('#tips').checked
 state.model=$('#unitModel').value;state.notes=$('#notes').value
 state.checked=[...document.querySelectorAll('#checks input')].map(e=>e.checked)
 let ok=true;try{localStorage.setItem('estia-r32-ui-v1',JSON.stringify(state))}catch{ok=false}
 $('#saved').textContent=ok?'Запазено в този браузър.':'Данните са налични до затваряне на страницата.'
 $('#prefMessage').textContent=ok?'Предпочитанията се пазят в този браузър.':'Предпочитанията важат до затваряне на страницата.'
}
for(const id of ['motion','tips']){
 const el=$('#'+id);el.checked=state[id]!==false;el.onchange=save
}
const docButton=(n,title='стр. '+n)=>'<button class="doc" data-doc="'+n+'">'+title+'</button>'
document.addEventListener('click',e=>{const el=e.target.closest('[data-doc]');if(el)page(+el.dataset.doc)})
const checks=[
 ['Подготовка',[
 ['Пълните модели на двете тела са сверени с документацията за монтаж.',12],
 ['Проверени са водната схема и приложимите за обекта кръгове.',27],
 ['Квалифициран техник е сверил захранването и връзките за конкретната модификация.',30]]],
 ['Конфигурация',[
 ['Записани са текущите DN настройки за зоните, бойлера и допълнителното оборудване.',158],
 ['Потвърдени са обезвъздушаването и налягането на водата според монтажното ръководство.',167]]],
 ['Пробен пуск и отчет',[
 ['Техникът е проверил работата на приложимите режими и е приключил тестовия режим.',167],
 ['Записани са резултатите от проверката и всички активни кодове за грешка.',108]]]]
$('#checks').innerHTML=checks.map(([heading,items],k)=>'<h3>'+heading+'</h3>'+ (k===2?'<p class="warning">В тестов режим защитната настройка е изключена. Toshiba ограничава пробния пуск до 10 минути. Виж стр. 167.</p>':'')+items.map(([t,n])=>'<div class="check"><label><input type="checkbox"><span>'+t+'</span></label>'+docButton(n)+'</div>').join('')).join('')
const checksUI=[...document.querySelectorAll('#checks input')]
function progress(){
 const done=checksUI.filter(el=>el.checked).length
 $('#progress').max=checksUI.length;$('#progress').value=done
 $('#stepCount').textContent='Отметнати проверки  ·  '+done+' / '+checksUI.length
}
checksUI.forEach((el,i)=>{el.checked=!!(state.checked||[])[i];el.onchange=()=>{progress();save()}})
$('#unitModel').value=state.model||'';$('#notes').value=state.notes||''
$('#notes').oninput=$('#unitModel').oninput=save
progress();save()
$('#restart').onclick=()=>{
 if(!confirm('Да се изчистят ли отметките, моделът и бележките за този пуск?'))return
 checksUI.forEach(el=>el.checked=false);$('#notes').value=$('#unitModel').value='';progress();save()
}
$('#export').onclick=()=>{
 const lines=['Toshiba ESTIA R32 · Проверки за първоначален пуск',new Date().toLocaleString('bg-BG'),'Хидромодул — '+($('#unitModel').value||'не е попълнен'),'',
 ...checksUI.map(el=>(el.checked?'[✓] ':'[ ] ')+el.parentElement.textContent),'','Бележки',$('#notes').value,'','Помощен запис на потребителя. Не удостоверява готовност за експлоатация.']
 const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download='ESTIA-start.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
const dn=[
 ['Първоначална конфигурация','Котел, стаен термостат, трипътен вентил, помпи, БГВ, зони и нагреватели',[158]],
 ['DN кодове на хидромодула','Параметри и заводски стойности по реда на таблицата',[159,161,162,163,164]],
 ['DN кодове на контролера','Стайна температура, нощен режим, защита от замръзване и звуков сигнал',[160,165]],
 ['Отоплителна крива','Auto Curve за зони 1 и 2 и температурна корекция',[168,169,170]],
 ['Час и седмична програма','Часовник и график на работа',[171,172]],
 ['Защита от замръзване','Настройки на режима',[177]],
 ...['6B0 Изход за котел','6B1 Място на свързване на котела','6B2 Външен термостат на бойлера','6B3 Външен стаен термостат','6B4 Тип на трипътния вентил','6B5 Синхронизация на помпи P1 и P2','6B8 Битова гореща вода','6B9 Зона 1','6BA Зона 2','6BC Мощност на резервния нагревател','6BD Тип на външното тяло','6CA Функция на изход 1','6CB Функция на изход 4','6CC Функция на изход 2','6CD Функция на изход 3','6D0 Работа на помпа P1 според външната температура'].map(v=>['DN '+v.slice(0,3),v.slice(4),[164]])]
function showDn(){
 let q=clean($('#dnQuery').value)
 let rows=dn.filter(r=>clean(r[0]+r[1]).includes(q))
 $('#dnList').innerHTML=rows.map(([t,d,refs])=>'<div class="setting"><div><strong>'+t+'</strong><p>'+d+'</p></div><div class="refs">'+refs.map(n=>docButton(n)).join('')+'</div></div>').join('')||'<p>Няма съвпадение сред избраните теми. Виж пълните DN таблици.</p>'+[161,162,163,164,165].map(n=>docButton(n)).join('')
}
$('#dnQuery').oninput=showDn;showDn()
const faultData=[["A01","Проблем с водния дебит","Хидромодул",111,120],["A02","Прекалено висока температура при отопление","Хидромодул",111,121],["A03","Прекалено висока температура на битовата гореща вода","Хидромодул",111,122],["A04","Защита от замръзване (1)","Хидромодул",111,123],["A05","Защита на тръбите от замръзване","Хидромодул",111,124],["A08","Отчетено ниско налягане на хладилния агент","Хидромодул",111,125],["A09","Защита от прегряване","Хидромодул",112,126],["A10","Защита от замръзване (2)","Хидромодул",112,127],["A11","Задействана ограничителна защита по TWO","Хидромодул",112,128],["A12","Проблем с нагревателите за отопление или БГВ","Хидромодул",112,129],["A13","Проблем с циркулационната помпа","Хидромодул",112,130],["A14","Проблем с циркулационната помпа","Хидромодул",112,130],["E03","Комуникация между хидромодула и контролера","Хидромодул",112,0],["E04","Комуникация между хидромодула и външното тяло","Хидромодул",113,131],["E08","Дублиран адрес на хидромодул при групово управление","Хидромодул",113,0],["E14","Комуникация с интерфейса 0–10 V","Хидромодул",113,0],["E18","Комуникация между водещ и подчинен хидромодул","Хидромодул",113,0],["F03","Датчик TC на водния топлообменник","Хидромодул",113,131],["F10","Датчик TWI за входящата вода","Хидромодул",113,133],["F11","Датчик TWO за изходящата вода","Хидромодул",113,133],["F14","Датчик TTW за температурата на бойлера","Хидромодул",113,134],["F17","Датчик TFI за подовото отопление","Хидромодул",113,134],["F18","Датчик THO след нагревателя","Хидромодул",113,134],["F19","Възможно откачане на датчика THO от тръбата","Хидромодул",113,135],["F20","Отклонение в отчитането на TFI","Хидромодул",113,136],["F23","Датчик за ниско налягане","Хидромодул",113,137],["F30","Неизправност в допълнителната интегрална схема","Хидромодул",114,137],["F32","Датчик за воден дебит","Хидромодул",114,138],["F33","Несъответствие в отчитането на водния дебит","Хидромодул",114,138],["L02","Несъвместима комбинация с външното тяло","Хидромодул",114,139],["L03","Повече от един водещ хидромодул","Хидромодул",114,0],["L07","Комуникация при групово управление","Хидромодул",114,139],["L08","Липсва настройка на адреса на хидромодула","Хидромодул",114,0],["L09","Липсва настройка на мощността на хидромодула","Хидромодул",114,139],["L16","Несъответствие в настройките на зони 1 и 2","Хидромодул",114,139],["L22","Настройки на 0–10 V при групово управление","Хидромодул",114,139],["P31","Сигнал на подчинен модул за грешка във водещия","Хидромодул",114,0],["F04","Датчик TD за температурата на нагнетяване","Външно тяло",115,151],["F06","Датчик TE на топлообменника","Външно тяло",115,151],["F07","Датчик TL на топлообменника","Външно тяло",115,151],["F08","Датчик TO за външната температура","Външно тяло",115,151],["F12","Датчик TS за температурата на засмукване","Външно тяло",115,152],["F13","Датчик TH за температурата на радиатора","Външно тяло",115,152],["F15","Възможно разменяне на датчиците TE и TS","Външно тяло",115,152],["F24","Датчик PD за високо налягане","Външно тяло",115,152],["F31","Грешка в паметта EEPROM","Външно тяло",115,152],["H01","Неизправност в работата на компресора","Външно тяло",115,141],["H02","Блокиране на компресора","Външно тяло",115,141],["H03","Верига за измерване на тока","Външно тяло",116,142],["H04","Задействан термостат на корпуса","Външно тяло",116,143],["L10","Незададен тип на модела на сервизната платка","Външно тяло",116,143],["L15","Несъвместима комбинация с хидромодула","Външно тяло",116,143],["L29","Комуникация между микроконтролерите на външното тяло","Външно тяло",116,143],["P02","Неизправност във веригата на преобразувателя","Външно тяло",116,144],["P03","Проблем с температурата на нагнетяване","Външно тяло",117,144],["P04","Задействан пресостат за високо налягане","Външно тяло",117,145],["P05","Захранващо напрежение извън допустимите граници","Външно тяло",117,146],["P07","Прегряване на охлаждащия радиатор на електрониката","Външно тяло",117,146],["P15","Сигнал за възможен теч на хладилен агент","Външно тяло",117,147],["P19","Проблем с превключването на четирипътния вентил","Външно тяло",117,148],["P20","Защита от високо налягане","Външно тяло",118,149],["P22","Неизправност на външния вентилатор","Външно тяло",118,150],["P26","Късо съединение в силовия елемент за управление на компресора","Външно тяло",118,150],["P29","Проблем с определянето на позицията на ротора на компресора","Външно тяло",118,150],["E01","Контролерът не получава сигнал от хидромодула","Контролер",119,0],["E02","Контролерът не предава сигнал към хидромодула","Контролер",119,0],["E09","Повече от един главен контролер","Контролер",119,0]]
function linked(code){
 const result=[],keys=new Set()
 ;[1,2,3,4].forEach(k=>db[k].forEach(r=>{
  if(r.error.includes(code)&&!keys.has(r.id)){keys.add(r.id);result.push([k,r.id])}
 }))
 return result
}
function faults(){
 const q=clean($('#errQuery').value), device=$('#device').value
 let matches=faultData.filter(([code,txt,unit])=>(!device||device===unit)&&clean(code+' '+txt+' '+unit).includes(q))
 $('#found').textContent='Намерени кодове  ·  '+matches.length+' / '+faultData.length
 const list=$('#errorList')
 list.innerHTML=matches.map(([code,txt,unit,n,diag])=>'<details class="fault" '+(matches.length===1?'open':'')+'><summary><b>'+code+'</b><strong>'+txt+'</strong><span>'+unit+'</span></summary><div class="refs">'+docButton(n,'Описание · стр. '+n)+(diag?docButton(diag,'Диагностика · стр. '+diag):'')+linked(code).map(([k,id])=>'<button class="jump" data-view="'+k+'" data-part="'+id+'">'+names[k]+' / '+id+' →</button>').join('')+'</div></details>').join('')||'<p>Няма такъв код за избрания филтър.</p>'
 list.querySelectorAll('.jump').forEach(btn=>btn.onclick=()=>{navigate('hydro',false);openBoard(+btn.dataset.view,btn.dataset.part);pinned=selected;clearHover();render(selected);zoom(2)})
}
function showFaults(unit='',query=''){
 $('#device').value=unit;$('#errQuery').value=query;faults();navigate('errors')
}
$('#errQuery').oninput=$('#device').onchange=faults
$('#clearError').onclick=()=>showFaults()
$('#outErrors').onclick=()=>showFaults('Външно тяло')
$('#err').onclick=e=>{if(e.target.dataset.code)showFaults('',e.target.dataset.code)}
faults()
window.addEventListener('blur',clearHover)
map.addEventListener('pointercancel',clearHover)
map.addEventListener('pointerleave',clearHover)

openBoard(0)
</script></html>
