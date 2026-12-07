// Nome|Time|Posições|Overall|Arquétipo  (arquétipos: cri arm ati two def str pin pro uni)
const RAW_ATUAL = `
Nikola Jokić|DEN|C|98|uni
Shai Gilgeous-Alexander|OKC|PG/SG|97|cri
Giannis Antetokounmpo|MIA|PF/C|95|pin
Victor Wembanyama|SAS|C/PF|95|pro
Luka Dončić|LAL|PG/SG|95|cri
Anthony Edwards|MIN|SG/SF|93|cri
Jayson Tatum|BOS|SF/PF|91|two
Donovan Mitchell|CLE|SG/PG|91|cri
Kevin Durant|HOU|SF/PF|91|cri
Stephen Curry|GSW|PG|90|ati
Cade Cunningham|DET|PG|90|arm
Kawhi Leonard|TOR|SF|90|two
Jaylen Brown|PHI|SG/SF|90|cri
LeBron James|PHI|SF/PF|87|uni
Tyrese Maxey|PHI|PG/SG|89|cri
Jalen Brunson|NYK|PG|89|cri
Devin Booker|PHX|SG|89|cri
Evan Mobley|CLE|PF/C|89|pro
Karl-Anthony Towns|NYK|C/PF|88|str
Alperen Şengün|HOU|C|88|uni
Paolo Banchero|ORL|PF/SF|88|cri
Scottie Barnes|TOR|SF/PF|88|uni
Jalen Johnson|ATL|SF/PF|88|uni
Jalen Williams|OKC|SG/SF|87|two
Chet Holmgren|OKC|C/PF|87|pro
Franz Wagner|ORL|SF|87|two
Pascal Siakam|IND|PF/SF|87|two
Joel Embiid|PHI|C|87|pin
Jimmy Butler|GSW|SF|86|two
Jamal Murray|DEN|PG|86|cri
Kyrie Irving|DAL|PG/SG|86|cri
Bam Adebayo|MIA|C|86|pro
Lauri Markkanen|UTA|PF|86|str
Deni Avdija|POR|SF|86|two
Amen Thompson|HOU|SF/SG|86|def
Austin Reaves|LAL|SG|86|cri
Tyrese Haliburton|IND|PG|85|arm
James Harden|CLE|PG|85|arm
LaMelo Ball|MIN|PG|85|arm
Ja Morant|POR|PG|85|cri
Zion Williamson|NOP|PF|85|pin
Julius Randle|BKN|PF|85|cri
Jalen Duren|DET|C|85|pin
Desmond Bane|ORL|SG|85|ati
Tyler Herro|MIL|SG|85|ati
Domantas Sabonis|SAC|C|85|uni
Cooper Flagg|DAL|SF/PF|85|two
Anthony Davis|WAS|PF/C|88|pro
Trae Young|WAS|PG|86|arm
De'Aaron Fox|SAS|PG|84|cri
Derrick White|BOS|SG/PG|84|two
Mikal Bridges|NYK|SF/SG|84|two
OG Anunoby|NYK|SF|84|def
Michael Porter Jr.|BKN|SF|84|ati
Brandon Ingram|LAC|SF|84|cri
Trey Murphy III|NOP|SF|84|ati
Brandon Miller|CHA|SF|84|ati
Rudy Gobert|MIN|C|84|pro
Jaren Jackson Jr.|UTA|PF/C|85|pro
Dyson Daniels|ATL|SG/PG|83|def
Darius Garland|LAC|PG|83|arm
Zach LaVine|SAC|SG|83|ati
Norman Powell|CHI|SG|83|ati
Jarrett Allen|CLE|C|83|pin
Ivica Zubac|IND|C|82|pin
Kristaps Porziņģis|GSW|C|82|str
Paul George|BOS|SF|82|two
Myles Turner|MIL|C|82|str
Josh Giddey|CHI|PG|82|arm
Stephon Castle|SAS|PG/SG|82|two
Keyonte George|UTA|PG|82|cri
Kon Knueppel|CHA|SG/SF|82|ati
Jaden McDaniels|MIN|SF/PF|82|def
Damian Lillard|POR|PG|82|ati
Jabari Smith Jr.|HOU|PF|82|str
Aaron Gordon|DEN|PF|82|two
Shaedon Sharpe|POR|SG|81|cri
Nickeil Alexander-Walker|ATL|SG|82|two
Jalen Green|PHX|SG|81|cri
DeMar DeRozan|DEN|SF/SG|79|cri
Josh Hart|NYK|SG/SF|81|uni
Keegan Murray|SAC|PF/SF|81|two
Cam Johnson|DEN|SF|81|ati
Ausar Thompson|DET|SF|81|def
Onyeka Okongwu|ATL|C|81|pro
Isaiah Hartenstein|OKC|C|81|pin
Walker Kessler|LAL|C|81|pro
Donovan Clingan|POR|C|81|pro
Alex Sarr|WAS|C|81|pro
Kel'el Ware|MIL|C|81|pro
Naz Reid|CHA|PF/C|81|str
Jalen Suggs|ORL|PG|80|def
Dejounte Murray|NOP|PG|80|arm
Fred VanVleet|HOU|PG|80|arm
Immanuel Quickley|TOR|PG|80|ati
Coby White|CHA|PG/SG|80|ati
Anfernee Simons|PHI|SG|80|ati
Payton Pritchard|BOS|PG|80|ati
Jrue Holiday|POR|PG|80|def
CJ McCollum|ATL|SG|80|ati
Christian Braun|DEN|SG|80|two
Herbert Jones|NOP|SF|80|def
Cam Thomas|BKN|SG|80|cri
Quentin Grimes|LAL|SG|80|ati
Peyton Watson|CLE|SF|80|def
Toumani Camara|POR|SF|80|def
Dillon Brooks|PHX|SF|80|def
Tari Eason|HOU|PF|80|def
Matas Buzelis|CHI|SF/PF|80|two
Bennedict Mathurin|NOP|SG|80|cri
Andrew Wiggins|MIA|SF|80|two
John Collins|DET|PF|80|str
Jerami Grant|MEM|PF|80|str
Nikola Vučević|ORL|C|80|str
Jakob Poeltl|TOR|C|80|pin
Dereck Lively II|DAL|C|80|pro
Mark Williams|PHX|C|80|pin
Zach Edey|MEM|C|80|pin
Deandre Ayton|WAS|C|80|pin
VJ Edgecombe|PHI|SG|80|two
Jaden Ivey|DET|SG|79|cri
Luguentz Dort|ATL|SG/SF|79|def
Alex Caruso|OKC|SG|79|def
Cason Wallace|OKC|PG/SG|79|def
Jordan Poole|NOP|SG|79|cri
Rui Hachimura|LAC|PF|79|ati
Draymond Green|GSW|PF|79|def
Daniel Gafford|DAL|C|79|pin
Mitchell Robinson|BOS|C|79|pro
Derik Queen|NOP|C|79|pin
Ryan Rollins|MIL|PG|79|two
Dylan Harper|SAS|PG|78|cri
Ace Bailey|UTA|SF|78|cri
Zaccharie Risacher|DAL|SF|78|ati
Jaylen Wells|MEM|SF|78|two
Collin Sexton|LAL|PG|78|cri
Cameron Boozer|MEM|PF/C|80|uni
Kelly Oubre Jr.|IND|SF|78|two
Darryn Peterson|UTA|PG/SG|80|cri
Nic Claxton|CHI|C|78|pro
Brook Lopez|LAC|C|78|str
Kyle Kuzma|MIL|PF|77|cri
Klay Thompson|MIA|SG|76|ati
Al Horford|GSW|C|77|str
Jusuf Nurkić|UTA|C|77|pin
Moussa Diabaté|CHA|C|77|pin
Mike Conley|BOS|PG|74|ati
Steven Adams|HOU|C|76|pin
Bradley Beal|LAC|SG|76|ati
AJ Dybantsa|WAS|SF/PF|81|cri
Caleb Wilson|CHI|PF/SF|77|two
Keaton Wagler|LAC|SG/PG|76|ati
Mikel Brown Jr.|BKN|PG|76|arm
Darius Acuff Jr.|SAC|PG|76|cri
Kingston Flemings|ATL|PG|75|arm
`;

const RAW_LENDAS = `
Michael Jordan|CHI|SG|99|cri
LeBron James|CLE|SF/PF|99|uni
Kareem Abdul-Jabbar|LAL|C|98|pin
Shaquille O'Neal|LAL|C|98|pin
Nikola Jokić|DEN|C|98|uni
Magic Johnson|LAL|PG|97|arm
Larry Bird|BOS|SF/PF|97|uni
Wilt Chamberlain|PHI|C|97|pin
Hakeem Olajuwon|HOU|C|97|pro
Stephen Curry|GSW|PG|97|ati
Kevin Durant|GSW|SF/PF|97|cri
Kobe Bryant|LAL|SG|96|cri
Tim Duncan|SAS|PF/C|96|pro
Oscar Robertson|MIL|PG|96|uni
Giannis Antetokounmpo|MIL|PF|96|pin
Shai Gilgeous-Alexander|OKC|PG|96|cri
Bill Russell|BOS|C|95|pro
Jerry West|LAL|SG/PG|95|cri
Dwyane Wade|MIA|SG|95|cri
Charles Barkley|PHX|PF|95|pin
Karl Malone|UTA|PF|95|pin
David Robinson|SAS|C|95|pro
James Harden|HOU|SG/PG|95|cri
Luka Dončić|DAL|PG|95|cri
Victor Wembanyama|SAS|C|94|pro
Kevin Garnett|BOS|PF|94|pro
Dirk Nowitzki|DAL|PF|94|str
Tracy McGrady|ORL|SF/SG|94|cri
Julius Erving|PHI|SF|94|cri
Moses Malone|PHI|C|94|pin
Kawhi Leonard|TOR|SF|94|two
Chris Paul|LAC|PG|93|arm
Scottie Pippen|CHI|SF|93|def
Patrick Ewing|NYK|C|93|pin
Elgin Baylor|LAL|SF|93|cri
Russell Westbrook|OKC|PG|93|arm
Anthony Davis|LAL|PF/C|93|pro
Allen Iverson|PHI|PG/SG|92|cri
Steve Nash|PHX|PG|92|arm
Isiah Thomas|DET|PG|92|arm
Clyde Drexler|POR|SG|92|cri
Dwight Howard|ORL|C|92|pro
Bob Pettit|ATL|PF|92|pin
Rick Barry|GSW|SF|92|cri
John Havlicek|BOS|SF|92|two
Walt Frazier|NYK|PG|92|def
Jason Kidd|NJN|PG|91|arm
John Stockton|UTA|PG|91|arm
Gary Payton|SEA|PG|91|def
Vince Carter|TOR|SG/SF|91|cri
Dominique Wilkins|ATL|SF|91|cri
Kevin McHale|BOS|PF|91|pin
Paul Pierce|BOS|SF|91|cri
Carmelo Anthony|NYK|SF|91|cri
Grant Hill|DET|SF|91|uni
Penny Hardaway|ORL|PG|91|arm
Derrick Rose|CHI|PG|91|cri
Kyrie Irving|CLE|PG|91|cri
Bill Walton|POR|C|91|uni
Ray Allen|BOS|SG|90|ati
Chris Webber|SAC|PF|90|uni
Alonzo Mourning|MIA|C|90|pro
Yao Ming|HOU|C|90|pin
Blake Griffin|LAC|PF|90|pin
George Mikan|MIN|C|90|pin
Reggie Miller|IND|SG|89|ati
Manu Ginóbili|SAS|SG|89|two
Tony Parker|SAS|PG|89|cri
Pau Gasol|LAL|PF/C|89|str
Dikembe Mutombo|ATL|C|89|pro
Pete Maravich|NOP|SG|89|cri
Amar'e Stoudemire|PHX|PF/C|89|pin
Chris Bosh|MIA|PF|89|str
Klay Thompson|GSW|SG|88|ati
Dennis Rodman|CHI|PF|88|def
Kevin Love|MIN|PF|88|str
Ben Wallace|DET|C|87|pro
Draymond Green|GSW|PF|87|def
Nenê|DEN|C|83|pin
Leandrinho Barbosa|PHX|SG|82|ati
Anderson Varejão|CLE|C|82|pro
`;

const TIMES = {
ATL:['Atlanta','#E03A3E','#FDB927'],BOS:['Boston','#007A33','#BA9653'],BKN:['Brooklyn','#111111','#FFFFFF'],
CHA:['Charlotte','#1D1160','#00788C'],CHI:['Chicago','#CE1141','#111111'],CLE:['Cleveland','#860038','#FDBB30'],
DAL:['Dallas','#00538C','#B8C4CA'],DEN:['Denver','#0E2240','#FEC524'],DET:['Detroit','#C8102E','#1D42BA'],
GSW:['Golden State','#1D428A','#FFC72C'],HOU:['Houston','#CE1141','#C4CED4'],IND:['Indiana','#002D62','#FDBB30'],
LAC:['L.A. Clippers','#1D428A','#C8102E'],LAL:['L.A. Lakers','#552583','#FDB927'],MEM:['Memphis','#5D76A9','#12173F'],
MIA:['Miami','#98002E','#F9A01B'],MIL:['Milwaukee','#00471B','#EEE1C6'],MIN:['Minnesota','#0C2340','#78BE20'],
NOP:['New Orleans','#0C2340','#C8102E'],NYK:['New York','#006BB6','#F58426'],OKC:['Oklahoma City','#007AC1','#EF3B24'],
ORL:['Orlando','#0077C0','#C4CED4'],PHI:['Philadelphia','#006BB6','#ED174C'],PHX:['Phoenix','#1D1160','#E56020'],
POR:['Portland','#E03A3E','#111111'],SAC:['Sacramento','#5A2D81','#63727A'],SAS:['San Antonio','#111111','#C4CED4'],
TOR:['Toronto','#CE1141','#111111'],UTA:['Utah','#3E2680','#79A3DC'],WAS:['Washington','#002B5C','#E31837'],
SEA:['Seattle','#00653A','#FFC200'],NJN:['New Jersey','#002A60','#CD1041']
};

const ARQ = { // ataque, defesa, 3pt, rebote, passe
  cri:[ 4,-4, 1,-6, 2], arm:[ 0,-3, 0,-8, 9], ati:[ 2,-5, 9,-8, 0], two:[ 0, 3, 0,-3, 0],
  def:[-8, 9,-3,-2, 0], str:[ 0,-1, 4, 3,-3], pin:[ 3, 0,-22, 8,-3], pro:[-7, 9,-20, 8,-5], uni:[ 2, 1, 0, 3, 6]
};
const ARQ_NOME = {cri:'Pontuador',arm:'Armador clássico',ati:'Atirador',two:'Duas vias',def:'Defensor',str:'Pivô que abre',pin:'Dono do garrafão',pro:'Protetor de aro',uni:'Faz tudo'};

const ALTURA = {"Nikola Jokić":211,"Shai Gilgeous-Alexander":198,"Giannis Antetokounmpo":211,"Victor Wembanyama":224,"Luka Dončić":198,"Anthony Edwards":193,"Jayson Tatum":203,"Donovan Mitchell":188,"Kevin Durant":211,"Stephen Curry":188,"Cade Cunningham":198,"Kawhi Leonard":201,"Jaylen Brown":198,"LeBron James":206,"Tyrese Maxey":188,"Jalen Brunson":188,"Devin Booker":196,"Evan Mobley":211,"Karl-Anthony Towns":211,"Alperen Şengün":211,"Paolo Banchero":208,"Scottie Barnes":201,"Jalen Johnson":206,"Jalen Williams":196,"Chet Holmgren":216,"Franz Wagner":208,"Pascal Siakam":203,"Joel Embiid":213,"Jimmy Butler":201,"Jamal Murray":193,"Kyrie Irving":188,"Bam Adebayo":206,"Lauri Markkanen":213,"Deni Avdija":206,"Amen Thompson":201,"Austin Reaves":196,"Tyrese Haliburton":196,"James Harden":196,"LaMelo Ball":201,"Ja Morant":188,"Zion Williamson":198,"Julius Randle":203,"Jalen Duren":208,"Desmond Bane":196,"Tyler Herro":196,"Domantas Sabonis":208,"Cooper Flagg":206,"Anthony Davis":208,"Trae Young":185,"De'Aaron Fox":191,"Derrick White":193,"Mikal Bridges":198,"OG Anunoby":201,"Michael Porter Jr.":208,"Brandon Ingram":203,"Trey Murphy III":203,"Brandon Miller":206,"Rudy Gobert":216,"Jaren Jackson Jr.":208,"Dyson Daniels":201,"Darius Garland":185,"Zach LaVine":196,"Norman Powell":191,"Jarrett Allen":206,"Ivica Zubac":213,"Kristaps Porziņģis":221,"Paul George":203,"Myles Turner":211,"Josh Giddey":203,"Stephon Castle":198,"Keyonte George":193,"Kon Knueppel":201,"Jaden McDaniels":206,"Damian Lillard":188,"Jabari Smith Jr.":211,"Aaron Gordon":203,"Shaedon Sharpe":196,"Nickeil Alexander-Walker":196,"Jalen Green":193,"DeMar DeRozan":198,"Josh Hart":193,"Keegan Murray":203,"Cam Johnson":203,"Ausar Thompson":201,"Onyeka Okongwu":208,"Isaiah Hartenstein":213,"Walker Kessler":213,"Donovan Clingan":218,"Alex Sarr":213,"Kel'el Ware":213,"Naz Reid":206,"Jalen Suggs":193,"Dejounte Murray":193,"Fred VanVleet":183,"Immanuel Quickley":188,"Coby White":196,"Anfernee Simons":191,"Payton Pritchard":185,"Jrue Holiday":193,"CJ McCollum":191,"Christian Braun":198,"Herbert Jones":203,"Cam Thomas":193,"Quentin Grimes":196,"Peyton Watson":201,"Toumani Camara":203,"Dillon Brooks":198,"Tari Eason":203,"Matas Buzelis":208,"Bennedict Mathurin":196,"Andrew Wiggins":201,"John Collins":206,"Jerami Grant":203,"Nikola Vučević":208,"Jakob Poeltl":216,"Dereck Lively II":216,"Mark Williams":213,"Zach Edey":224,"Deandre Ayton":211,"VJ Edgecombe":196,"Jaden Ivey":193,"Luguentz Dort":193,"Alex Caruso":196,"Cason Wallace":193,"Jordan Poole":193,"Rui Hachimura":203,"Draymond Green":198,"Daniel Gafford":208,"Mitchell Robinson":213,"Derik Queen":208,"Ryan Rollins":193,"Dylan Harper":198,"Ace Bailey":206,"Zaccharie Risacher":206,"Jaylen Wells":201,"Collin Sexton":185,"Russell Westbrook":193,"Kelly Oubre Jr.":201,"Jonas Valančiūnas":211,"Nic Claxton":211,"Brook Lopez":216,"Kyle Kuzma":206,"Klay Thompson":198,"Al Horford":206,"Jusuf Nurkić":211,"Moussa Diabaté":208,"Mike Conley":185,"Steven Adams":211,"Bradley Beal":193,"Michael Jordan":198,"Kareem Abdul-Jabbar":218,"Shaquille O'Neal":216,"Magic Johnson":206,"Larry Bird":206,"Wilt Chamberlain":216,"Hakeem Olajuwon":213,"Kobe Bryant":198,"Tim Duncan":211,"Oscar Robertson":196,"Bill Russell":208,"Jerry West":191,"Dwyane Wade":193,"Charles Barkley":198,"Karl Malone":206,"David Robinson":216,"Kevin Garnett":211,"Dirk Nowitzki":213,"Tracy McGrady":203,"Julius Erving":201,"Moses Malone":208,"Chris Paul":183,"Scottie Pippen":203,"Patrick Ewing":213,"Elgin Baylor":196,"Allen Iverson":183,"Steve Nash":191,"Isiah Thomas":185,"Clyde Drexler":201,"Dwight Howard":211,"Bob Pettit":206,"Rick Barry":201,"John Havlicek":196,"Walt Frazier":193,"Jason Kidd":193,"John Stockton":185,"Gary Payton":193,"Vince Carter":198,"Dominique Wilkins":203,"Kevin McHale":208,"Paul Pierce":201,"Carmelo Anthony":203,"Grant Hill":203,"Penny Hardaway":201,"Derrick Rose":191,"Bill Walton":211,"Ray Allen":196,"Chris Webber":208,"Alonzo Mourning":208,"Yao Ming":229,"Blake Griffin":206,"George Mikan":208,"Reggie Miller":201,"Manu Ginóbili":198,"Tony Parker":188,"Pau Gasol":213,"Dikembe Mutombo":218,"Pete Maravich":196,"Amar'e Stoudemire":208,"Chris Bosh":211,"Dennis Rodman":201,"Kevin Love":203,"Ben Wallace":206,"Nenê":211,"Leandrinho Barbosa":191,"Anderson Varejão":208};
const CLUTCH = {"Michael Jordan":99,"Kobe Bryant":98,"Jerry West":97,"Stephen Curry":95,"Damian Lillard":96,"Kyrie Irving":94,"Dirk Nowitzki":93,"LeBron James":93,"Reggie Miller":95,"Ray Allen":94,"Jalen Brunson":93,"Shai Gilgeous-Alexander":94,"Luka Dončić":93,"Kevin Durant":94,"Larry Bird":96,"Jimmy Butler":92,"Donovan Mitchell":90,"Anthony Edwards":91,"Jayson Tatum":89,"DeMar DeRozan":93,"De'Aaron Fox":93,"Jamal Murray":92,"Kawhi Leonard":94,"Tim Duncan":90,"Magic Johnson":95,"Isiah Thomas":94,"Paul Pierce":93,"Carmelo Anthony":91,"Manu Ginóbili":92,"Allen Iverson":90,"Nikola Jokić":92,"Tyrese Haliburton":93,"Devin Booker":91};
const ALT_POS={PG:188,SG:196,SF:201,PF:206,C:211}, VEL_POS={PG:86,SG:83,SF:79,PF:73,C:67}, VEL_ARQ={cri:3,arm:2,ati:0,two:2,def:4,str:-2,pin:-3,pro:-2,uni:0};
function hashN(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619) } return (h>>>0)/4294967295 }
function parseLiga(raw, pref){
  return raw.trim().split('\n').map((l,i)=>{
    const [nome,time,pos,ovr,arq]=l.split('|'); const o=+ovr, d=ARQ[arq], ps=pos.split('/');
    const c=v=>Math.max(30,Math.min(99,o+v)), alt=ALTURA[nome]||ALT_POS[ps[0]];
    const vel=Math.round(Math.max(45,Math.min(97,VEL_POS[ps[0]]+VEL_ARQ[arq]-(alt-ALT_POS[ps[0]])*.6+(o-82)*.35+(hashN(nome)-.5)*6)));
    const clu=CLUTCH[nome]||Math.round(Math.max(45,Math.min(99,o-5+(arq==='cri'||arq==='ati'?3:0)+(hashN(nome+'c')-.5)*12)));
    return {id:pref+i,nome,time,pos:ps,ovr:o,arq,alt,vel,clu,
      at:c(d[0]),df:c(d[1]),tr:c(d[2]),rb:c(d[3]),ps:c(d[4])};
  });
}
const _ATUAL=parseLiga(RAW_ATUAL,'a'), _LENDAS=parseLiga(RAW_LENDAS,'l');
const _MISTO=[..._LENDAS, ..._ATUAL.filter(p=>!_LENDAS.some(l=>l.nome===p.nome))];
const LIGAS = {
  atual:{nome:'NBA hoje',desc:`${_ATUAL.length} jogadores da temporada 2026-27, de Jokić a Dybantsa.`,jog:_ATUAL},
  lendas:{nome:'Lendas + NBA hoje',desc:`${_MISTO.length} jogadores: Jordan, Magic, Bird, Kobe e Shaq no auge, junto com o elenco atual da NBA.`,jog:_MISTO}
};
const JOG = {}; for(const k in LIGAS) for(const p of LIGAS[k].jog) JOG[p.id]=p;

// ===== Motor do jogo (roda só no anfitrião) =====
const POS = ['PG','SG','SF','PF','C'];
const POSN = {PG:'Armador',SG:'Ala-armador',SF:'Ala',PF:'Ala-pivô',C:'Pivô'};
const RESERVA = {id:'R',nome:'Reserva',time:'',pos:POS.slice(),ovr:55,arq:'two',alt:198,vel:65,clu:50,at:55,df:55,tr:52,rb:55,ps:55};
let EVO={}, JC={};
function setEvo(e){ EVO=e||{}; JC={} }
function ajustarJ(p,d){ const c=v=>Math.max(30,Math.min(99,v+d)); return {...p,ovr:c(p.ovr),at:c(p.at),df:c(p.df),tr:c(p.tr),rb:c(p.rb),ps:c(p.ps),clu:c(p.clu)} }
function J(id){ if(id==='R') return RESERVA; const d=EVO[id]; if(!JOG[id]) return RESERVA; if(!d) return JOG[id]; return JC[id]||(JC[id]=ajustarJ(JOG[id],d)) }
// sem lance em LOTE_MS o jogador passa; cada lance garante pelo menos EXTRA_MS para alguém cobrir
const LOTE_MS=5000, EXTRA_MS=3000, PAUSA_LOTE=1200, FLASH_MS=3000, FLASH_EXTRA=1500, PAUSA_FLASH=700, MERCADO_MS=90000;
const DUR = {rapida:60, normal:150, longa:240};          // segundos reais por jogo (sem intervalos)
const INTERVALO = {rapida:2500, normal:6000, longa:9000}; // pausa entre quartos (ms)
const BOTS = ['Popovich','Kerr','Spoelstra','Mazzulla','Daigneault','Riley','Jackson','Auerbach','Carlisle','Malone','Rivers','Nurse'];
const rnd = Math.random;
const shuffle = a => { for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]} return a };
const pick = (arr,w) => { let s=0; for(const x of arr) s+=w(x); let r=rnd()*s; for(const x of arr){ r-=w(x); if(r<=0) return x } return arr[arr.length-1] };
const curto = n => { const w=n.split(' '); if(w.length===1) return n; let l=w[w.length-1]; if(/^(Jr\.|II|III|IV)$/.test(l)) l=w[w.length-2]; return l };
function hash(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619) } return (h>>>0)/4294967295 }
const vazio = () => ({PG:null,SG:null,SF:null,PF:null,C:null});

function novoTec(id,nome,bot){
  return {id,nome,bot:!!bot,time:null,pronto:!!bot,$:100,el:vazio(),banco:[],bmax:0,
    tat:{ritmo:'normal',foco:'equil',def:'ind'},auto:true,ok:false};
}
const titLivres = t => POS.filter(s=>!t.el[s]).length;
const livres = t => titLivres(t) + Math.max(0,t.bmax-t.banco.length);
const elenco = t => [...POS.map(s=>t.el[s]).filter(x=>x&&x!=='R'), ...t.banco.filter(x=>x!=='R')];
const maxLance = (t,flash) => t.$; // pode gastar tudo: vaga que sobrar sem dinheiro recebe um jogador aleatório no fim
const tec = (S,id) => S.tecs.find(t=>t.id===id);

function posMult(p,slot){
  if(p.id==='R' || p.pos.includes(slot)) return 1;
  const d = Math.min(...p.pos.map(x=>Math.abs(POS.indexOf(x)-POS.indexOf(slot))));
  return d===1 ? .94 : d===2 ? .85 : .76;
}
const enMult = e => .72 + .28*(e==null?1:e);
const efic = (id,s,en) => J(id).ovr*posMult(J(id),s)*enMult(en);
function quinteto(lin,en){
  return POS.map(s=>{ const id=lin[s]||'R', p=J(id), m=posMult(p,s)*enMult(en?en[id]:null);
    return {p,s,m,at:p.at*m,df:p.df*m,tr:p.tr*m,rb:p.rb*m,ps:p.ps*m} });
}
const media = (q,k) => q.reduce((a,x)=>a+x[k],0)/q.length;
const cl1 = v => Math.max(-1,Math.min(1,v));
const TAT_NOME = {ritmo:{rapido:'Ritmo acelerado',normal:'Ritmo normal',lento:'Ritmo cadenciado'},foco:{garrafao:'Jogo no garrafão',equil:'Ataque equilibrado',bomb:'Chuva de três'},def:{ind:'Defesa individual',zona:'Defesa por zona',pressao:'Pressão na quadra toda'}};
function analisar(lin,tat){
  const ps=POS.map(s=>J(lin[s]||'R')), real=ps.filter(p=>p.id!=='R'), av=k=>ps.reduce((a,p)=>a+p[k],0)/5;
  const alt=av('alt'), vel=av('vel'), df=av('df'), pas=av('ps');
  const n3=ps.filter(p=>p.tr>=82).length, nCri=ps.filter(p=>p.arq==='cri').length, nGr=ps.filter(p=>p.arq==='pin'||p.arq==='pro').length;
  const temArm=ps.some(p=>p.arq==='arm'||p.arq==='uni'||p.ps>=86), temReb=ps.some(p=>p.alt>=206&&(p.arq==='pin'||p.arq==='pro'||p.rb>=86));
  const al=[]; let quim=0;
  const times={}; real.forEach(p=>{ if(p.time!=='GLG'&&p.time!=='EUR') times[p.time]=(times[p.time]||0)+1 }); let pares=0; for(const k in times) pares+=times[k]*(times[k]-1)/2;
  if(pares){ quim+=Math.min(6,pares*1.5); al.push([1,`Entrosamento: ${pares} dupla${pares>1?'s':''} do mesmo time da NBA em quadra`]) }
  if(!temArm){ quim-=4; al.push([0,'Sem armador de verdade: mais erros de passe']) }
  if(!temReb){ quim-=3; al.push([0,'Sem grandalhão no garrafão: perde rebotes']) }
  if(nCri>2){ quim-=2.5*(nCri-2); al.push([0,`${nCri} fominhas no quinteto: a bola gira menos`]) }
  if(n3<2){ quim-=2; al.push([0,'Pouco arremesso de fora: a defesa fecha o garrafão']) }
  else if(n3>=3&&temArm){ quim+=2; al.push([1,'Bom espaçamento: os atiradores abrem a quadra']) }
  quim=Math.round(Math.max(-10,Math.min(10,quim))*10)/10;
  const fit={ ritmo:{rapido:cl1((vel-78)/6),normal:.1,lento:cl1((alt-202)/6+(pas<80?.2:0))},
    foco:{garrafao:cl1((alt-201)/6+nGr*.25-.3),equil:.15,bomb:cl1((n3-2)*.45)},
    def:{ind:cl1((df-80)/8),zona:cl1((alt-202)/5),pressao:cl1((df-80)/6+(vel-78)/8)} };
  if(tat) for(const k of ['ritmo','foco','def']){ const f=fit[k][tat[k]]; if(f<=-.3) al.push([0,`${TAT_NOME[k][tat[k]]} não combina com esse quinteto`]); else if(f>=.4) al.push([1,`${TAT_NOME[k][tat[k]]} combina com esse quinteto`]) }
  return {alt,vel,quim,fit,al,n3};
}
function notaTime(t){ const q=quinteto(t.el); return Math.round(q.reduce((a,x)=>a+x.p.ovr*x.m,0)/5*10)/10 }

// ---------- saguão ----------
function addBot(S){
  if(S.tecs.length>=S.cfg.vagas) return;
  const usados=S.tecs.map(t=>t.nome);
  const nome=(BOTS.find(b=>!usados.includes(b+' Bot'))||'Treinador')+' Bot';
  const t=novoTec('bot'+Math.random().toString(36).slice(2,8),nome,true);
  const livresT=Object.keys(TIMES).filter(k=>!S.tecs.some(x=>x.time===k) && !['SEA','NJN','GLG','EUR'].includes(k));
  t.time=livresT[Math.floor(rnd()*livresT.length)]; S.tecs.push(t);
}

// ---------- leilão principal e relâmpago ----------
function montarPool(S){
  const n=S.tecs.length*S.cfg.porTec, todos=LIGAS[S.liga].jog, cota=Math.ceil(n/5), pool=[];
  for(const s of POS){
    const cand=todos.filter(p=>p.pos[0]===s && !pool.includes(p));
    for(let k=0;k<cota && cand.length;k++){ const p=pick(cand,x=>Math.pow(Math.max(1,x.ovr-66),2.3)); pool.push(p); cand.splice(cand.indexOf(p),1) }
  }
  return espalhar(shuffle(pool).slice(0,n)).map(p=>p.id);
}
function espalhar(L){ // divide por nota em 4 faixas e intercala: cada trecho do leilão tem gente de todas as faixas, em ordem sorteada
  const o=L.slice().sort((a,b)=>b.ovr-a.ovr), k=Math.ceil(o.length/4), F=[0,1,2,3].map(i=>shuffle(o.slice(i*k,(i+1)*k))), out=[];
  while(F.some(f=>f.length)){ const bloco=shuffle(F.filter(f=>f.length).map(f=>f.pop())); out.push(...bloco) }
  return out;
}
function novoLeilao(lotes,now,flash){
  return {lotes,i:0,preco:0,lider:null,passou:[],fim:now+(flash?FLASH_MS:LOTE_MS)+1500,pausa:0,ult:null,hist:[],flash:!!flash};
}
function iniciarLeilao(S,now){
  S.tecs.forEach(t=>{t.$=100;t.el=vazio();t.banco=[];t.bmax=(S.cfg.elenco||5)-5;t.ok=false;t.auto=true});
  S.leilao=novoLeilao(montarPool(S),now,false); S.vendidos=[]; S.naoVendidos=[];
  S.fase='leilao'; S.camp=null; S.esc=null; S.merc=null;
}
const minLance = L => L.lider ? L.preco+1 : (L.flash?0:1);
function aptos(S){ const L=S.leilao, min=minLance(L); return S.tecs.filter(t=>livres(t)>0 && maxLance(t,L.flash)>=min) }
function darLance(S,pid,valor,now){
  const L=S.leilao, t=tec(S,pid); if(!L||!['leilao','flash'].includes(S.fase)||!t||now<L.pausa||L.acabou) return false;
  valor=Math.floor(+valor); if(!Number.isFinite(valor)) return false;
  if(L.lider===pid || L.passou.includes(pid) || livres(t)===0 || valor<minLance(L) || valor>maxLance(t,L.flash)) return false;
  L.preco=valor; L.lider=pid; L.fim=Math.max(L.fim,now+(L.flash?FLASH_EXTRA:EXTRA_MS)); return true;
}
function passar(S,pid){ const L=S.leilao; if(L && !L.passou.includes(pid) && L.lider!==pid) L.passou.push(pid) }
function encaixar(t,pid){
  const p=J(pid); let s=p.pos.find(x=>!t.el[x]);
  if(s){ t.el[s]=pid; return }
  if(t.banco.length<t.bmax){ t.banco.push(pid); return }
  s=POS.find(x=>!t.el[x]); if(s) t.el[s]=pid;
}
function fecharLote(S,now){
  const L=S.leilao, pid=L.lotes[L.i];
  if(L.lider){ const t=tec(S,L.lider); t.$-=L.preco; encaixar(t,pid); S.vendidos.push(pid); (S.compras=S.compras||[]).push({pid,tec:L.lider,preco:L.preco}) } else if(!L.flash) S.naoVendidos.push(pid);
  L.ult={pid,tec:L.lider,preco:L.lider?L.preco:0}; L.hist.push(L.ult);
  L.i++; L.pausa=now+(L.flash?PAUSA_FLASH:PAUSA_LOTE);
  if(L.i>=L.lotes.length || S.tecs.every(t=>livres(t)===0)){ L.acabou=true; L.fim=L.pausa; return }
  L.preco=0; L.lider=null; L.passou=[]; L.fim=L.pausa+(L.flash?FLASH_MS:LOTE_MS);
}
function valorBot(S,t,p){
  const L=S.leilao, vl=livres(t); if(!vl) return -1;
  let v=Math.pow(Math.max(0,(p.ovr-68)/27),2.2)*75+1;
  v*= Math.max(.55,Math.min(2.3,(t.$/vl)/(100/((S.cfg.elenco||5)))));
  v*= p.pos.some(s=>!t.el[s]) ? 1.15 : t.banco.length<t.bmax ? .7 : .45;
  const resto=L.lotes.length-L.i-1; if(resto < vl*1.4) v*=1.6;
  v*= .78+hash(t.id+p.id)*.5;
  if(L.flash) v=Math.max(0,v*.7);
  return Math.min(maxLance(t,L.flash),Math.round(v));
}
function botsLeilao(S,now){
  const L=S.leilao; if(now<L.pausa) return;
  const p=J(L.lotes[L.i]), cur=L.lider?L.preco:minLance(L)-1, falta=L.fim-now;
  for(const t of shuffle(S.tecs.filter(t=>t.bot && t.id!==L.lider && !L.passou.includes(t.id) && livres(t)>0))){
    const alvo=valorBot(S,t,p);
    if(cur+1>alvo){ if(rnd()<.18) passar(S,t.id); continue }
    if(rnd()<.09 || (falta<1600 && rnd()<.45)){
      const gap=alvo-cur, inc = gap>20 ? (rnd()<.5?5:10) : gap>6 ? (rnd()<.6?1:5) : 1;
      if(darLance(S,t.id,Math.min(cur+inc,alvo),now)) return;
    }
  }
}
function iniciarFlash(S,now){
  const dono=new Set(S.tecs.flatMap(elenco)), teto=S.liga==='lendas'?82:76;
  const vac=S.tecs.reduce((a,t)=>a+livres(t),0);
  const sobra=S.naoVendidos.filter(id=>!dono.has(id));
  const fa=LIGAS[S.liga].jog.filter(p=>!dono.has(p.id)&&!sobra.includes(p.id)&&!S.leilao.lotes.includes(p.id)&&p.ovr<=teto); shuffle(fa);
  const lista=sobra.slice();
  for(const t of S.tecs) for(const s of POS) if(!t.el[s]){ const f=fa.find(p=>p.pos.includes(s)&&!lista.includes(p.id)); if(f) lista.push(f.id) }
  for(const p of fa){ if(lista.length>=Math.min(36,vac+5)) break; if(!lista.includes(p.id)) lista.push(p.id) }
  shuffle(lista);
  S.fase='flash'; S.leilao=novoLeilao(lista,now,true);
}
function tickLeilao(S,now){
  const L=S.leilao;
  if(L.acabou){ if(now>=L.pausa){ if(!L.flash && S.tecs.some(t=>livres(t)>0)) iniciarFlash(S,now); else iniciarMercado(S,now) } return true }
  if(now<L.pausa) return false;
  botsLeilao(S,now);
  const ap=aptos(S).filter(t=>t.id!==L.lider);
  if(now>=L.fim || ap.every(t=>L.passou.includes(t.id))){ fecharLote(S,now); return true }
  return false;
}

// ---------- mercado de trocas ----------
const valorTroca = p => Math.pow(Math.max(0,(p.ovr-62)/33),2)*60+1;
function preencherVagas(S){ // quem ficou sem dinheiro e com vaga ganha jogadores que ninguém comprou
  const dono=new Set(S.tecs.flatMap(t=>elenco(t)));
  const pool=LIGAS[S.liga].jog.filter(p=>!dono.has(p.id)).map(p=>p.id);
  const med=pool.map(id=>J(id).ovr).sort((a,b)=>a-b)[Math.floor(pool.length/2)]||99;
  let cand=shuffle(pool.filter(id=>J(id).ovr<=med)); if(!cand.length) cand=shuffle(pool.slice());
  S.preenchidos=[];
  for(const t of S.tecs){ let k=0;
    while(livres(t)>0&&cand.length&&k++<20){
      const falta=POS.filter(s=>!t.el[s]||t.el[s]==='R');
      let i=cand.findIndex(id=>J(id).pos.some(s=>falta.includes(s))); if(i<0) i=0;
      const id=cand.splice(i,1)[0]; encaixar(t,id); S.preenchidos.push({tec:t.id,pid:id}) } }
}
function iniciarMercado(S,now){
  preencherVagas(S);
  S.fase='mercado'; S.merc={fim:now+MERCADO_MS,props:[],seq:0};
  S.tecs.forEach(t=>t.ok=!!t.bot);
  if(S.tecs.filter(t=>!t.bot).length===0) S.merc.fim=now;
}
function possui(t,pid){ return elenco(t).includes(pid) }
function tirar(t,pid){ for(const s of POS) if(t.el[s]===pid){ t.el[s]=null; return } const i=t.banco.indexOf(pid); if(i>=0) t.banco.splice(i,1) }
function trocaValida(S,pr){
  const A=tec(S,pr.de), B=tec(S,pr.para), max=S.cfg.elenco||5; if(!A||!B||A===B) return 'Técnico não encontrado';
  if(!pr.dou.length && !pr.quero.length) return 'Escolha ao menos um jogador';
  if(pr.dou.some(id=>!possui(A,id))) return `${A.nome} não tem mais algum desses jogadores`;
  if(pr.quero.some(id=>!possui(B,id))) return `${B.nome} não tem mais algum desses jogadores`;
  if(pr.dd>A.$) return `${A.nome} não tem $${pr.dd}`; if(pr.dq>B.$) return `${B.nome} não tem $${pr.dq}`;
  if(elenco(A).length-pr.dou.length+pr.quero.length>max) return `Não cabe no elenco de ${A.nome}`;
  if(elenco(B).length-pr.quero.length+pr.dou.length>max) return `Não cabe no elenco de ${B.nome}`;
  return '';
}
function executarTroca(S,pr){
  const A=tec(S,pr.de), B=tec(S,pr.para);
  pr.dou.forEach(id=>tirar(A,id)); pr.quero.forEach(id=>tirar(B,id));
  pr.dou.forEach(id=>encaixar(B,id)); pr.quero.forEach(id=>encaixar(A,id));
  A.$+=pr.dq-pr.dd; B.$+=pr.dd-pr.dq;
}
function responder(S,pr,aceita,now){
  if(pr.st!=='aberta') return false;
  if(!aceita){ pr.st='recusada'; return true }
  const e=trocaValida(S,pr); if(e){ pr.st='inválida'; pr.msg=e; return true }
  executarTroca(S,pr); pr.st='aceita';
  for(const o of S.merc.props) if(o.st==='aberta' && trocaValida(S,o)) { o.st='inválida'; o.msg='Elencos mudaram' }
  return true;
}
function tickMercado(S,now){
  const M=S.merc; let m=false;
  for(const pr of M.props){
    const B=tec(S,pr.para);
    if(pr.st==='aberta' && B && B.bot && now>pr.t0+1500){
      const ganho=pr.dou.reduce((a,id)=>a+valorTroca(J(id)),0)+pr.dd, perda=pr.quero.reduce((a,id)=>a+valorTroca(J(id)),0)+pr.dq;
      const posOk=pr.quero.every(id=>!POS.some(s=>B.el[s]===id) || pr.dou.some(d=>J(d).pos.some(x=>J(id).pos.includes(x))));
      responder(S,pr, ganho>=perda*1.12 && (posOk||ganho>=perda*1.5), now); m=true;
    }
  }
  if(now>=M.fim || S.tecs.every(t=>t.ok)){ iniciarEscalacao(S,now); return true }
  return m;
}

// ---------- escalação ----------
function permutacoes(a){ if(a.length<2) return [a]; const r=[]; a.forEach((x,i)=>permutacoes([...a.slice(0,i),...a.slice(i+1)]).forEach(p=>r.push([x,...p]))); return r }
const PERM5 = permutacoes([0,1,2,3,4]);
function combos(a,k,ini=0,cur=[],out=[]){ if(cur.length===k){ out.push(cur.slice()); return out } for(let i=ini;i<a.length;i++){ cur.push(a[i]); combos(a,k,i+1,cur,out); cur.pop() } return out }
function melhorAtrib(ids){
  const M=ids.map(id=>POS.map(s=>efic(id,s))), idx=ids.map((_,i)=>i);
  let best=null,bs=-1;
  for(const c of combos(idx,5)) for(const pm of PERM5){ const sc=M[c[pm[0]]][0]+M[c[pm[1]]][1]+M[c[pm[2]]][2]+M[c[pm[3]]][3]+M[c[pm[4]]][4]; if(sc>bs){bs=sc;best=pm.map(i=>ids[c[i]])} }
  return best;
}
function melhorEscalacao(t){
  const ids=elenco(t); while(ids.length<5) ids.push('R');
  const best=melhorAtrib(ids);
  POS.forEach((s,i)=>t.el[s]=best[i]); t.banco=ids.filter(id=>id!=='R'&&!best.includes(id));
}
function taticaBot(t){
  const f=analisar(t.el).fit, melhor=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0];
  t.tat={ritmo:melhor(f.ritmo),foco:melhor(f.foco),def:melhor(f.def)};
}
function promover(t){
  for(const s of POS){ if(t.el[s]&&t.el[s]!=='R') continue;
    if(t.banco.length){ let bi=0; t.banco.forEach((id,i)=>{ if(efic(id,s)>efic(t.banco[bi],s)) bi=i }); t.el[s]=t.banco.splice(bi,1)[0] } else t.el[s]='R' }
}
function iniciarEscalacao(S,now){
  S.fase='escalacao'; S.merc=null; S.esc={fim:now+60000};
  for(const t of S.tecs){ t.ok=false; promover(t); if(t.bot){ melhorEscalacao(t); taticaBot(t); t.ok=true } }
}
function chave(t,k){ return POS.includes(k) ? t.el[k] : t.banco[+k.slice(1)] }
function trocarElenco(t,a,b){
  const ok=k=>POS.includes(k) || (/^b\d+$/.test(k) && +k.slice(1)<t.banco.length); if(!ok(a)||!ok(b)||a===b) return false;
  const x=chave(t,a), y=chave(t,b);
  const set=(k,v)=>{ if(POS.includes(k)) t.el[k]=v; else t.banco[+k.slice(1)]=v };
  set(a,y); set(b,x); t.banco=t.banco.filter(v=>v&&v!=='R'); return true;
}
function tickEscalacao(S,now){ if(now>=S.esc.fim || S.tecs.every(t=>t.ok)){ iniciarCamp(S,now); return true } return false }

// ---------- campeonato ----------
function roundRobin(ids){
  const a=ids.slice(); if(a.length%2) a.push(null); const n=a.length, rods=[];
  for(let r=0;r<n-1;r++){ const jogos=[]; for(let i=0;i<n/2;i++){ const x=a[i],y=a[n-1-i]; if(x&&y) jogos.push(r%2?[y,x]:[x,y]) } rods.push(jogos); a.splice(1,0,a.pop()) }
  return rods;
}
function semear(n){ let o=[1]; while(o.length<n){ const m=o.length*2+1; o=o.flatMap(x=>[x,m-x]) } return o }
function montarChave(ids){ let size=1; while(size<ids.length) size*=2; return semear(size).map(k=>ids[k-1]||null) }
function iniciarCamp(S,now){
  const ids=shuffle(S.tecs.map(t=>t.id)), f=S.cfg.formato;
  S.tecs.forEach(t=>promover(t));
  S.fase='campeonato';
  S.camp={fase: f==='mm'?'mm':'pc', rods: f==='mm'?null:roundRobin(ids), r:0, chave: f==='mm'?montarChave(ids):null,
    tab:Object.fromEntries(ids.map(id=>[id,{v:0,d:0,pf:0,pa:0}])), jogos:[], res:[], pts:{}, pausa:now+5000, campeao:null, rodadaNome:''};
  prepararRodada(S);
}
function novoJogo(S,a,b,mm){
  const A=tec(S,a), B=tec(S,b);
  return {a,b,pa:0,pb:0,q:1,t:720,posse:rnd()<.5?'a':'b',fim:false,pbp:[],box:{},mm:!!mm,
    la:{...A.el},lb:{...B.el},ba:A.banco.slice(),bb:B.banco.slice(),en:{},pausa:0,rot:540};
}
function prepararRodada(S){
  const C=S.camp;
  if(C.fase==='pc'){
    C.jogos=C.rods[C.r].map(([a,b])=>novoJogo(S,a,b,false)); C.rodadaNome=`Rodada ${C.r+1} de ${C.rods.length}`;
  } else {
    const ch=C.chave, jogos=[];
    for(let i=0;i<ch.length;i+=2){ if(ch[i]&&ch[i+1]) jogos.push(novoJogo(S,ch[i],ch[i+1],true)) }
    if(ch.length===2&&C.serie&&(C.serie.va+C.serie.vb)%2===1&&jogos[0]){ const j=jogos[0]; jogos[0]=novoJogo(S,j.b,j.a,true) }
    C.jogos=jogos; proxNome(S);
  }
}
// dados para balanceamento: força, altura, química e táticas de cada lado, e o placar
function featJogo(A,B,g,elenco){
  const r=x=>Math.round(x*10)/10, an=t=>analisar(t.el,t.tat);
  const a=an(A), b=an(B);
  return {n:[notaTime(A),notaTime(B)],alt:[r(a.alt),r(b.alt)],q:[r(a.quim),r(b.quim)],t:[A.tat,B.tat],p:[g.pa,g.pb],ot:g.q>4,bot:[!!A.bot,!!B.bot],el:elenco||5};
}
function fimRodada(S,now){
  const C=S.camp;
  for(const g of C.jogos){ try{ const A=tec(S,g.a),B=tec(S,g.b); if(A&&B){ S.telem=S.telem||[]; S.telem.push(featJogo(A,B,g,S.cfg.elenco)); if(S.telem.length>40) S.telem.splice(0,S.telem.length-40) } }catch(e){} }
  for(const g of C.jogos){
    C.res.push({a:g.a,b:g.b,pa:g.pa,pb:g.pb,rod:C.rodadaNome});
    for(const [pid,v] of Object.entries(g.box)) C.pts[pid]=(C.pts[pid]||0)+v;
    if(C.fase==='pc'){ const A=C.tab[g.a],B=C.tab[g.b]; A.pf+=g.pa;A.pa+=g.pb;B.pf+=g.pb;B.pa+=g.pa; if(g.pa>g.pb){A.v++;B.d++}else{B.v++;A.d++} }
  }
  if(C.fase==='pc'){
    C.r++;
    if(C.r>=C.rods.length){
      const ord=classif(S);
      if(S.cfg.formato==='pc') return campeao(S,ord[0]);
      C.fase='mm'; C.chave=montarChave(ord.slice(0,S.tecs.length>=4?4:2));
    }
  } else {
    const ch=C.chave, prox=[];
    for(let i=0;i<ch.length;i+=2){ const g=C.jogos.find(j=>(j.a===ch[i]&&j.b===ch[i+1])||(j.a===ch[i+1]&&j.b===ch[i])); prox.push(g?(g.pa>g.pb?g.a:g.b):(ch[i]||ch[i+1])) }
    if(prox.length===1){
      if(S.cfg.serie===false||!ch[0]||!ch[1]) return campeao(S,prox[0]);
      C.serie=C.serie||{a:ch[0],b:ch[1],va:0,vb:0};
      if(prox[0]===C.serie.a) C.serie.va++; else C.serie.vb++;
      if(Math.max(C.serie.va,C.serie.vb)>=2) return campeao(S,prox[0]);
      C.ultimos=C.jogos; C.jogos=[]; C.ultNome=C.rodadaNome; proxNome(S);
      C.entre={fim:now+60000}; S.tecs.forEach(t=>{ t.ok=!!t.bot; if(t.bot){ melhorEscalacao(t); taticaBot(t) } });
      return;
    }
    C.chave=prox;
  }
  C.ultimos=C.jogos; C.jogos=[]; C.ultNome=C.rodadaNome; proxNome(S);
  C.entre={fim:now+60000}; S.tecs.forEach(t=>{ t.ok=!!t.bot; if(t.bot){ melhorEscalacao(t); taticaBot(t) } });
}
function proxNome(S){ const C=S.camp; if(C.fase==='pc'){ C.rodadaNome=`Rodada ${C.r+1} de ${C.rods.length}` } else { const n=C.chave.length; C.rodadaNome=n===2?(S.cfg.serie===false?'Final':C.serie?`Final · jogo ${C.serie.va+C.serie.vb+1} (série ${C.serie.va}–${C.serie.vb})`:'Final · jogo 1 (melhor de 3)'):n===4?'Semifinal':n===8?'Quartas de final':'Oitavas de final' } }
function proximos(S){ const C=S.camp; if(C.fase==='pc') return C.rods[C.r]||[]; const r=[]; for(let i=0;i<C.chave.length;i+=2) if(C.chave[i]&&C.chave[i+1]) r.push([C.chave[i],C.chave[i+1]]); return r }
function classif(S){ const T=S.camp.tab; return Object.keys(T).sort((x,y)=>(T[y].v-T[x].v)||((T[y].pf-T[y].pa)-(T[x].pf-T[x].pa))||(T[y].pf-T[x].pf)) }
function campeao(S,id){ S.camp.campeao=id; S.camp.ultimos=S.camp.jogos; S.camp.jogos=[]; S.fase='fim' }

// --- simulação ---
const RITMO={rapido:.84,normal:1,lento:1.2}, FOCO3={garrafao:.24,equil:.38,bomb:.53};
function narra(g,txt){ g.nv=(g.nv||0)+1; g.pbp.unshift(`${g.q>4?'Prorr.':g.q+'º'} ${relogio(g.t)} · ${txt}`); if(g.pbp.length>8) g.pbp.length=8; if(g.log) g.log.push([g.q,Math.max(0,Math.round(g.t)),txt,g.pa,g.pb]) }
function relogio(t){ t=Math.max(0,Math.ceil(t)); return Math.floor(t/60)+':'+String(t%60).padStart(2,'0') }
function est(g,p,i,n){ if(!p||p.id==='R') return; g.est=g.est||{}; const v=g.est[p.id]||(g.est[p.id]=[0,0,0,0,0,0,0,0]); v[i]+=(n||1) }
function marca(g,lado,p,pts){ if(lado==='a') g.pa+=pts; else g.pb+=pts; if(p.id!=='R') g.box[p.id]=(g.box[p.id]||0)+pts }
const linG=(g,l)=>l==='a'?g.la:g.lb, banG=(g,l)=>l==='a'?g.ba:g.bb, tecG=(S,g,l)=>tec(S,l==='a'?g.a:g.b);
// Lesão rara: só quando o time tem banco; o jogador sai do jogo e não volta nele.
function lesao(S,g,l){
  const lin=linG(g,l), ban=banG(g,l); g.les=g.les||{};
  const cand=ban.filter(id=>id&&id!=='R'&&!g.les[id]); if(!cand.length) return;
  const vagas=POS.filter(s=>lin[s]&&lin[s]!=='R'); if(!vagas.length) return;
  const slot=vagas[Math.floor(rnd()*vagas.length)], fora=lin[slot];
  let melhor=cand[0], mv=-1; for(const id of cand){ const v=J(id).ovr*posMult(J(id),slot)*(g.en[id]??1); if(v>mv){ mv=v; melhor=id } }
  g.les[fora]=l; lin[slot]=melhor; ban.splice(ban.indexOf(melhor),1);
  narra(g,`Lesão! ${curto(J(fora).nome)} sai do jogo; entra ${curto(J(melhor).nome)}`);
}
function cansar(S,g){
  for(const l of ['a','b']){
    const t=tecG(S,g,l), f=.0072*(t.tat.ritmo==='rapido'?1.25:t.tat.ritmo==='lento'?.85:1)*(t.tat.def==='pressao'?1.2:1);
    for(const s of POS){ const id=linG(g,l)[s]; g.en[id]=Math.max(.15,(g.en[id]??1)-f) }
    for(const id of banG(g,l)) g.en[id]=Math.min(1,(g.en[id]??1)+.011);
  }
}
function rotacionar(S,g,l){
  const lin=linG(g,l), ban=banG(g,l), t=tecG(S,g,l);
  for(const s of ['C','PF','SF','SG','PG']){
    const cur=lin[s]; let bi=-1, be=efic(cur,s,g.en[cur])*1.04;
    ban.forEach((id,i)=>{ const e=efic(id,s,g.en[id]); if(e>be){be=e;bi=i} });
    if(bi>=0){ const novo=ban[bi]; lin[s]=novo; ban[bi]=cur; if(cur==='R') ban.splice(bi,1); narra(g,`${t.nome}: entra ${curto(J(novo).nome)}, sai ${curto(J(cur).nome)}`) }
  }
}
function substituir(S,g,l,a,b){
  const lin=linG(g,l), ban=banG(g,l);
  const k=x=>POS.includes(x)?'t':(/^b\d+$/.test(x)&&+x.slice(1)<ban.length)?'b':null;
  if(!k(a)||!k(b)||a===b) return false;
  const get=x=>k(x)==='t'?lin[x]:ban[+x.slice(1)], set=(x,v)=>{ if(k(x)==='t') lin[x]=v; else ban[+x.slice(1)]=v };
  const x=get(a), y=get(b); set(a,y); set(b,x);
  if(k(a)!==k(b)){ const tk=k(a)==='t'?a:b, bk=tk===a?b:a; narra(g,`${tecG(S,g,l).nome}: entra ${curto(J(lin[tk]).nome)}, sai ${curto(J(ban[+bk.slice(1)]).nome)}`) }
  const r=ban.indexOf('R'); if(r>=0) ban.splice(r,1);
  return true;
}
function posse(S,g){
  const lado=g.posse, A=tecG(S,g,lado), D=tecG(S,g,lado==='a'?'b':'a');
  const la=linG(g,lado), ld=linG(g,lado==='a'?'b':'a'), ta=A.tat, td=D.tat;
  const anA=analisar(la), anD=analisar(ld), fA=anA.fit, fD=anD.fit;
  const qm=(q,an)=>{ const m=1+an.quim/200; q.forEach(x=>{x.at*=m;x.df*=m;x.tr*=m;x.ps*=m}); return q };
  const qa=qm(quinteto(la,g.en),anA), qd=qm(quinteto(ld,g.en),anD);
  g.t-=14*RITMO[ta.ritmo]*(.55+rnd()*.9);
  cansar(S,g);
  if(rnd()<.0012) lesao(S,g,rnd()<.5?'a':'b');
  const clutch=(g.q>=4&&g.t<180||g.q>4)&&Math.abs(g.pa-g.pb)<=8;
  const ddf=media(qd,'df'), dint=(qd[3].df+qd[4].df)/2*.6+ddf*.4+(anD.alt-203)*.35;
  const to=.125-(media(qa,'ps')-78)/350+(td.def==='pressao'?.045*(.6+.4*fD.def.pressao):0)+(ta.ritmo==='rapido'?.012-.01*fA.ritmo.rapido:0);
  const sw=()=>{ g.posse = lado==='a'?'b':'a' };
  if(rnd()<to){
    if(rnd()<.55){ const l=pick(qd,x=>x.df**4); est(g,l.p,2); narra(g,`Roubo de ${curto(l.p.nome)}`) } else { const e=pick(qa,x=>x.ps**2); narra(g,`Erro de ${curto(e.p.nome)}`) }
    return sw();
  }
  const fal=.085+(ta.foco==='garrafao'?.03:0)+(td.def==='pressao'?.02:0);
  if(rnd()<fal){
    const s=pick(qa,x=>x.at**4), pl=.7+(s.p.at-78)/400; let k=0; for(let i=0;i<2;i++) if(rnd()<pl) k++;
    if(k) marca(g,lado,s.p,k); narra(g,`${curto(s.p.nome)} ${k}/2 nos lances livres`); return sw();
  }
  let share=FOCO3[ta.foco]+(media(qa,'tr')-78)/160+(td.def==='zona'?.06:0); share=Math.max(.1,Math.min(.7,share));
  g.fogo=g.fogo||{}; const quente=x=>(g.fogo[x.p.id]||0)>=3;
  const tres=rnd()<share, s=pick(qa,x=>(tres?x.tr**4:x.at**4)*(clutch?(x.p.clu/80)**5:1)*(quente(x)?1.7:1));
  const kz=.6+.4*fD.def.zona;
  let pc = tres ? .355+(s.tr-80)/170-(ddf-80)/420+(td.def==='zona'?.03*(1.2-kz):0)+(td.def==='pressao'?.01:0)+(ta.foco==='bomb'?.02*fA.foco.bomb:0)
                : .53+(s.at-80)/210-(dint-80)/260-(anD.alt-anA.alt)/500+(td.def==='zona'?-.035*kz:0)+(td.def==='pressao'?.03-.02*fD.def.pressao:0)+(ta.foco==='garrafao'?.01+.02*fA.foco.garrafao:0)+(ta.ritmo==='rapido'?.015*fA.ritmo.rapido:0);
  pc += (td.def==='ind'?-.012*fD.def.ind:0) + (ta.ritmo==='lento'?.01*fA.ritmo.lento:0) + (lado==='a'?.008:0);
  if(clutch) pc += (s.p.clu-80)/350;
  if(quente(s)) pc += .06;
  est(g,s.p,7); if(tres) est(g,s.p,5);
  if(rnd()<pc){
    marca(g,lado,s.p,tres?3:2); est(g,s.p,6); if(tres) est(g,s.p,4);
    const outros=qa.filter(x=>x!==s), as=rnd()<.58?pick(outros,x=>x.ps**3):null;
    if(as) est(g,as.p,1);
    if(s.p.id!=='R'){ const f=g.fogo[s.p.id]=(g.fogo[s.p.id]||0)+1; if(f===3) narra(g,`${curto(s.p.nome)} está em chamas 🔥`) }
    if(clutch && rnd()<.35){ narra(g,`Na hora da decisão, ${curto(s.p.nome)} ${tres?'mete de três':'converte'}!`); return sw() }
    narra(g, tres ? `${curto(s.p.nome)} acerta de três`+(as?` (ass. ${curto(as.p.nome)})`:'')
                  : (rnd()<.22?`Enterrada de ${curto(s.p.nome)}`:`${curto(s.p.nome)} faz dois`)+(as?` (ass. ${curto(as.p.nome)})`:''));
    return sw();
  }
  if((g.fogo[s.p.id]||0)>=3) narra(g,`${curto(s.p.nome)} esfriou`);
  g.fogo[s.p.id]=0;
  const big=qd[3].df>qd[4].df?qd[3]:qd[4];
  if(!tres && rnd()<.1*big.df/85*(1+(big.p.alt-208)/30)){ est(g,big.p,3); narra(g,`Toco de ${curto(big.p.nome)} em ${curto(s.p.nome)}`) }
  else narra(g,`${curto(s.p.nome)} erra ${tres?'de três':'o arremesso'}`);
  const orb=.23+(media(qa,'rb')-media(qd,'rb'))/220+(anA.alt-anD.alt)/150;
  if(rnd()<orb){ const r=pick(qa,x=>x.rb**4); est(g,r.p,0); narra(g,`Rebote ofensivo de ${curto(r.p.nome)}`); g.t-=3; return }
  est(g,pick(qd,x=>x.rb**4).p,0);
  sw();
}
function tickCamp(S,now){
  const C=S.camp;
  if(C.entre){ const vivos=new Set(proximos(S).flat()); if(now>=C.entre.fim || S.tecs.filter(t=>vivos.has(t.id)).every(t=>t.ok)){ C.entre=null; S.tecs.forEach(t=>promover(t)); prepararRodada(S); C.pausa=now+4000; return true } return false }
  if(now<C.pausa) return false;
  const gseg=2880/((DUR[S.cfg.dur]||150)*4), inter=INTERVALO[S.cfg.dur]||6000;
  let mudou=false;
  for(const g of C.jogos){
    if(g.fim || now<g.pausa) continue; mudou=true;
    const alvo=g.t-gseg;
    while(g.t>alvo && g.t>0){
      posse(S,g);
      if(g.t<=g.rot){ g.rot-=180; for(const l of ['a','b']) if(tecG(S,g,l).auto) rotacionar(S,g,l) }
    }
    if(g.t<=0){
      if(g.q<4 || g.pa===g.pb){
        g.q++; g.t=g.q>4?300:720; g.rot=g.t-180;
        for(const id in g.en) g.en[id]=Math.min(1,g.en[id]+(g.q===3?.3:.12));
        g.pausa=now+(g.q===3?inter*1.6:inter);
        if(g.q>4) narra(g,'Empate! Vamos para a prorrogação'); else narra(g,g.q===3?'Intervalo de meio de jogo':'Fim do '+(g.q-1)+'º quarto');
        for(const l of ['a','b']) if(tecG(S,g,l).auto) rotacionar(S,g,l);
      } else { g.fim=true; g.t=0 }
    }
  }
  if(C.jogos.length && C.jogos.every(g=>g.fim)){ if(!C.fimEm) C.fimEm=now+3500; if(now>=C.fimEm){ C.fimEm=0; fimRodada(S,now) } return true }
  return mudou;
}

function tickHost(S,now){
  if(S.fase==='leilao'||S.fase==='flash') return tickLeilao(S,now);
  if(S.fase==='mercado') return tickMercado(S,now);
  if(S.fase==='escalacao') return tickEscalacao(S,now);
  if(S.fase==='campeonato') return tickCamp(S,now);
  return false;
}

// ---------- ações dos jogadores ----------
const TAT_OK={ritmo:['lento','normal','rapido'],foco:['garrafao','equil','bomb'],def:['ind','zona','pressao']};
function jogoDe(S,pid){ return S.camp && S.camp.jogos.find(g=>!g.fim && (g.a===pid||g.b===pid)) }
function aplicar(S,a,now){
  const t=tec(S,a.pid);
  switch(a.tipo){
    case 'entrar':
      if(t){ if(a.nome) t.nome=String(a.nome).slice(0,20); return true }
      if(S.fase!=='saguao' || S.tecs.length>=S.cfg.vagas) return false;
      S.tecs.push(novoTec(a.pid,String(a.nome||'Técnico').slice(0,20),false)); return true;
    case 'sair': if(S.fase==='saguao' && t && a.pid!==S.hostId){ S.tecs=S.tecs.filter(x=>x!==t); return true } return false;
    case 'time': if(S.fase==='saguao' && t && TIMES[a.time] && !S.tecs.some(x=>x.time===a.time)){ t.time=a.time; return true } return false;
    case 'pronto': if(t && S.fase==='saguao' && !t.bot){ t.pronto=!t.pronto; return true } return false;
    case 'lance': return darLance(S,a.pid,a.valor,now);
    case 'passar': if(t && (S.fase==='leilao'||S.fase==='flash')){ passar(S,a.pid); return true } return false;
    case 'propor': {
      if(!t || S.fase!=='mercado') return false;
      const ids=v=>Array.isArray(v)?[...new Set(v.map(String))].slice(0,6):[], n=v=>Math.max(0,Math.min(100,Math.floor(+v||0)));
      const pr={id:++S.merc.seq,de:a.pid,para:String(a.para),dou:ids(a.dou),quero:ids(a.quero),dd:n(a.dd),dq:n(a.dq),st:'aberta',t0:now};
      if(S.merc.props.filter(p=>p.de===a.pid&&p.st==='aberta').length>=4) return false;
      const e=trocaValida(S,pr); if(e) return false;
      S.merc.props.push(pr); if(S.merc.props.length>40) S.merc.props.splice(0,S.merc.props.length-40); return true; }
    case 'responder': { if(S.fase!=='mercado') return false; const pr=S.merc.props.find(p=>p.id===+a.id); if(!pr||pr.para!==a.pid) return false; return responder(S,pr,!!a.ok,now) }
    case 'cancelar': { if(S.fase!=='mercado') return false; const pr=S.merc.props.find(p=>p.id===+a.id); if(!pr||pr.de!==a.pid||pr.st!=='aberta') return false; pr.st='cancelada'; return true }
    case 'mercadoOk': if(t && S.fase==='mercado'){ t.ok=!t.ok; return true } return false;
    case 'trocar': if(t && (S.fase==='escalacao' || (S.fase==='campeonato'&&!jogoDe(S,a.pid)))) return trocarElenco(t,a.a,a.b); return false;
    case 'sub': { const g=t&&jogoDe(S,a.pid); if(!g) return false; const ok=substituir(S,g,g.a===a.pid?'a':'b',a.a,a.b); if(ok&&t.auto){ t.auto=false } return ok }
    case 'auto': if(t){ t.auto=!!a.v; return true } return false;
    case 'tatica': if(t && TAT_OK[a.k] && TAT_OK[a.k].includes(a.v) && t.tat[a.k]!==a.v){ t.tat[a.k]=a.v; return true } return false;
    case 'confirmar': if(t && S.fase==='escalacao'){ t.ok=true; return true } return false;
    case 'prontoRodada': if(t && S.fase==='campeonato' && S.camp.entre){ t.ok=!t.ok; return true } return false;
  }
  return false;
}

// ===== Modo carreira: lógica compartilhada (navegador e servidor) =====
TIMES.GLG=['G League','#4a5560','#c9d1d6']; TIMES.EUR=['Europa','#1f3a68','#f2a900'];
const DIVN={1:'NBA',2:'Euroliga',3:'G League'};
const ROD_TEMP=14, ELENCO_MAX=12, ELENCO_MIN=5;
const PREMIO={1:{v:6,d:1,camp:40},2:{v:4,d:1,camp:25},3:{v:3,d:1,camp:15}}, BONUS_SOBE=10;
const CIDADES={2:['Madri','Atenas','Belgrado','Istambul','Barcelona','Milão','Tel Aviv','Kaunas','Munique','Mônaco','Valência','Pireu'],
  3:['Sioux Falls','Maine','Austin','Greensboro','Rio Grande','Delaware','Wisconsin','Stockton','Salt Lake','Ontário','Iowa','Westchester']};
const CORES=[['#0b6e4f','#f2c14e'],['#7b2cbf','#ffd166'],['#c1121f','#fdf0d5'],['#003049','#fcbf49'],['#2a9d8f','#264653'],['#e76f51','#264653'],['#3a0ca3','#4cc9f0'],['#6a040f','#ffba08'],['#1d3557','#e63946'],['#283618','#dda15e'],['#5f0f40','#fb8b24'],['#14213d','#fca311']];

// jogadores fictícios (G League e Europa), sempre os mesmos
function prng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296 } }
(function gerarFicticios(){
  const r=prng(20261203);
  const lotes=[
    {pref:'g',time:'GLG',n:60,min:57,max:74,f:['Marcus','Tyrese','DeAndre','Jaylen','Isaiah','Malik','Trey','Darius','Caleb','Jordan','Keon','Andre','Xavier','Dante','Corey','Elijah','Terrence','Jamal','Quentin','Brandon','Davion','Kendrick'],
      l:['Hollis','Whitfield','Carver','Benton','Dupree','Mayfield','Lockett','Pruitt','Easley','Kimble','Stroud','Faison','Hairston','Ivory','Joyner','Lassiter','Merritt','Odom','Tatum-Ray','Wheeler','Yancey','Bledsoe']},
    {pref:'e',time:'EUR',n:60,min:67,max:83,f:['Nikola','Dimitris','Marko','Vasilije','Mateo','Andrés','Giorgos','Tomas','Mindaugas','Ivan','Dario','Kostas','Alberto','Rokas','Filip','Ognjen','Sergio','Tadas','Nemanja','Lorenzo','Facundo','Mario'],
      l:['Petrović','Kostopoulos','Jovanović','Sabaliauskas','Herrero','Mitrou','Kalnietis','Babić','Ortega','Papadakis','Marković','Valančius','Rossi','Navarro','Stojković','Grigonis','Lazarević','Moreno','Tsakalidis','Ilić','Bertolini','Campazzo-Ruiz']}
  ];
  const arqs={PG:['arm','cri','ati'],SG:['ati','cri','two'],SF:['two','ati','def'],PF:['str','pin','two'],C:['pin','pro','str']};
  const usados=new Set(Object.values(JOG).map(p=>p.nome));
  for(const L of lotes){
    for(let i=0;i<L.n;i++){
      let nome; do{ nome=L.f[Math.floor(r()*L.f.length)]+' '+L.l[Math.floor(r()*L.l.length)] }while(usados.has(nome)); usados.add(nome);
      const pos=POS[i%5], o=Math.round(L.min+Math.pow(r(),1.4)*(L.max-L.min)), arq=arqs[pos][Math.floor(r()*3)], d=ARQ[arq];
      const c=v=>Math.max(30,Math.min(99,o+v)), alt=ALT_POS[pos]+Math.round((r()-.5)*8);
      const pos2=r()<.35?[pos,POS[Math.min(4,Math.max(0,POS.indexOf(pos)+(r()<.5?-1:1)))]].filter((x,k,a)=>a.indexOf(x)===k):[pos];
      const p={id:L.pref+i,nome,time:L.time,pos:pos2,ovr:o,arq,alt,vel:Math.round(VEL_POS[pos]+VEL_ARQ[arq]+(r()-.5)*8),clu:Math.round(o-6+r()*10),
        at:c(d[0]),df:c(d[1]),tr:c(d[2]),rb:c(d[3]),ps:c(d[4]),fic:true};
      JOG[p.id]=p;
    }
  }
})();
const TODOS_CARREIRA=()=>[...LIGAS.lendas.jog.map(p=>p.id), ...Object.keys(JOG).filter(k=>JOG[k].fic)];
const valorJ = id => { const p=J(id); return Math.max(2,Math.round(Math.pow(Math.max(0,(p.ovr-55)/40),3)*230+2)) };
const precoBot = id => Math.round(valorJ(id)*1.4);
const precoVenda = id => Math.round(valorJ(id)*.6);

function uid(){ return (globalThis.crypto&&crypto.randomUUID)?crypto.randomUUID():'x'+Math.random().toString(36).slice(2)+Date.now().toString(36) }
function calendario(ids){ const ida=roundRobin(ids); return [...ida, ...ida.map(r=>r.map(([a,b])=>[b,a]))] }
function donos(times){ const m={}; for(const t of times) for(const id of t.elenco) m[id]=t.id; return m }
function livresMercado(times){ const d=donos(times); return TODOS_CARREIRA().filter(id=>!d[id]) }

// ---------- criação do mundo ----------
function criarMundoObj({nome,publico,ritmo,dono},agora){
  const mundo={id:uid(),codigo:Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join(''),
    nome:String(nome||'Liga').slice(0,30),publico:!!publico,ritmo:Math.max(2,Math.min(1440,+ritmo||60)),dono,versao:1,
    temporada:1,rodada:0,prox:agora+Math.max(2,+ritmo||60)*60000,
    estado:{cal:{},tab:{},evo:{},hist:[],noticias:[]}};
  const todos=TODOS_CARREIRA().sort((a,b)=>J(b).ovr-J(a).ovr), times=[];
  const nbaTimes=shuffle(Object.keys(TIMES).filter(k=>!['SEA','NJN','GLG','EUR'].includes(k))).slice(0,8);
  let cursor=0;
  for(const div of [1,2,3]){
    const fatia=todos.slice(cursor,cursor+92); cursor+=92;
    const guardados=new Set(div===3?fatia.slice(-4):[]); // NBA e Euroliga começam todos com time; só sobram os mais fracos da G League
    const pool=fatia.filter(id=>!guardados.has(id));
    const ts=[];
    for(let i=0;i<8;i++){
      let nomeT,sigla,c1,c2;
      if(div===1){ const k=nbaTimes[i]; [nomeT,c1,c2]=TIMES[k]; sigla=k }
      else { nomeT=CIDADES[div][i]; sigla=nomeT.replace(/[^A-Za-zÀ-ú]/g,'').slice(0,3).toUpperCase(); [c1,c2]=CORES[(i+div*4)%CORES.length] }
      ts.push({id:uid(),mundo_id:mundo.id,conta_id:null,bot:true,nome:nomeT,tecnico:BOTS[(i+div*3)%BOTS.length]+' Bot',sigla,cor1:c1,cor2:c2,div,
        caixa:{1:80,2:50,3:30}[div],elenco:[],el:vazio(),banco:[],bmax:7,tat:{ritmo:'normal',foco:'equil',def:'ind'},auto:true});
    }
    pool.forEach((id,k)=>{ const r=Math.floor(k/8), i=r%2?7-(k%8):k%8; ts[i].elenco.push(id) });
    for(const t of ts){ ajustarElencoBot(t); times.push(t) }
    mundo.estado.cal[div]=calendario(shuffle(ts.map(t=>t.id)));
  }
  for(const t of times) mundo.estado.tab[t.id]={v:0,d:0,pf:0,pa:0};
  noticia(mundo,`Liga "${mundo.nome}" criada. A temporada 1 começa em breve.`,agora);
  return {mundo,times};
}
function forcaElenco(t){ return t.elenco.map(id=>J(id).ovr).sort((a,b)=>b-a).slice(0,8).reduce((s,x)=>s+x,0) }
function soloPropostas(m,times){ // quem chama o técnico demitido: os 2 times mais fracos da divisão de baixo de onde ele estava
  const S=m.estado.solo, ex=times.find(t=>t.nome===S.demitido.time&&!t.bot)||times.find(t=>t.conta_id);
  const div=Math.min(3,(ex?ex.div:3)+(ex&&ex.div<3?1:0));
  return times.filter(t=>t.bot&&t.div===div).sort((a,b)=>forcaElenco(a)-forcaElenco(b)).slice(0,2);
}
function noticia(m,txt,agora){ m.estado.noticias.unshift({t:agora,txt}); if(m.estado.noticias.length>40) m.estado.noticias.length=40 }
function ajustarElencoBot(t){
  const tt={el:vazio(),banco:[],bmax:7}; tt.banco=t.elenco.slice();
  melhorEscalacaoLista(t); taticaBot(t);
}
function melhorEscalacaoLista(t){
  // escolhe o melhor quinteto entre os do elenco, resto no banco
  const tmp={el:vazio(),banco:t.elenco.slice(),bmax:ELENCO_MAX};
  melhorEscalacao(tmp); t.el=tmp.el; t.banco=tmp.banco;
}
function normalizarElenco(t){
  const set=new Set(t.elenco);
  for(const s of POS) if(t.el[s] && t.el[s]!=='R' && !set.has(t.el[s])) t.el[s]=null;
  const usados=new Set(POS.map(s=>t.el[s]).filter(Boolean));
  t.banco=t.banco.filter(id=>set.has(id)&&!usados.has(id)); t.banco.forEach(id=>usados.add(id));
  for(const id of t.elenco) if(!usados.has(id)) t.banco.push(id);
  t.bmax=ELENCO_MAX;
}

// ---------- carreira solo ----------
const SOLO_LONGE=10*365*86400000;
const CAPS=[
  {id:'estreia',t:'Estreia',d:'Vença o seu primeiro jogo.',p:5},
  {id:'reforco',t:'Reforço',d:'Contrate um jogador no mercado.',p:5},
  {id:'embalado',t:'Embalado',d:'Vença 3 jogos seguidos.',p:8},
  {id:'muralha',t:'Muralha',d:'Vença sofrendo menos de 85 pontos.',p:8},
  {id:'gala',t:'Noite de gala',d:'Um jogador seu faz 35 pontos ou mais num jogo.',p:8},
  {id:'acesso',t:'Acesso',d:'Termine entre os 2 primeiros da G League e suba para a Euroliga.',p:15},
  {id:'atropelo',t:'Atropelo',d:'Vença um jogo por 25 pontos ou mais.',p:10},
  {id:'sobrevive',t:'Pé na Europa',d:'Termine uma temporada da Euroliga sem cair.',p:10},
  {id:'elite',t:'Chegou a hora',d:'Suba para a NBA.',p:25},
  {id:'invicto5',t:'Rolo compressor',d:'Vença 5 jogos seguidos na NBA.',p:20},
  {id:'anel',t:'O anel',d:'Seja campeão da NBA.',p:40},
  {id:'dinastia',t:'Dinastia',d:'Ganhe 3 títulos da NBA.',p:60}
];
function metaSolo(div,temps){ // o que o dono pede na temporada
  if(div===3) return {pos:4,txt:'Terminar entre os 4 primeiros da G League'};
  if(div===2) return temps<1?{pos:6,txt:'Não cair: terminar entre os 6 primeiros da Euroliga'}:{pos:4,txt:'Brigar em cima: terminar entre os 4 primeiros da Euroliga'};
  return temps<1?{pos:6,txt:'Se manter na NBA: terminar entre os 6 primeiros'}:temps<3?{pos:4,txt:'Terminar entre os 4 primeiros da NBA'}:{pos:2,txt:'Brigar pelo título: terminar entre os 2 primeiros da NBA'};
}
function soloNovo(div){ return {conf:70,compras:0,meta:metaSolo(div,0),tempsDiv:0,cap:0,caps:[],seq:0,vit:0,der:0,aneis:0,demitido:null,log:[]} }
function soloLog(S,txt,agora){ S.log.unshift({t:agora,txt}); if(S.log.length>30) S.log.length=30 }
function soloCap(m,t,ok,agora){ // ok(c) diz se o capítulo atual foi cumprido
  const S=m.estado.solo; let k=0;
  while(S.cap<CAPS.length&&k++<3){ const c=CAPS[S.cap]; if(!(ok(c.id)||(c.id==='reforco'&&S.compras>0)||(c.id==='dinastia'&&S.aneis>=3))) break;
    S.caps.push({id:c.id,temp:m.temporada}); S.cap++; t.caixa+=c.p;
    noticia(m,`Capítulo cumprido: "${c.t}". O dono liberou $${c.p} de bônus.`,agora); soloLog(S,`Capítulo "${c.t}" cumprido (+$${c.p}).`,agora) }
}
function soloAposJogo(m,t,j,agora){
  const S=m.estado.solo; if(!S||S.demitido) return;
  const souA=j.a===t.id, meus=souA?j.pa:j.pb, deles=souA?j.pb:j.pa, venceu=meus>deles;
  if(venceu){ S.seq++; S.vit++; S.conf=Math.min(100,S.conf+3) } else { S.seq=0; S.der++; S.conf=Math.max(0,S.conf-(deles-meus>=20?5:3)) }
  const top=Math.max(0,...Object.entries(j.box||{}).filter(([id])=>t.elenco.includes(id)).map(([,v])=>v));
  soloCap(m,t,id=>venceu&&(id==='estreia'||(id==='embalado'&&S.seq>=3)||(id==='muralha'&&deles<85)||(id==='atropelo'&&meus-deles>=25)||(id==='invicto5'&&t.div===1&&S.seq>=5))||(id==='gala'&&top>=35),agora);
  if(S.conf<=0) soloDemitir(m,t,'A diretoria perdeu a paciência com a sequência de derrotas.',agora);
  else if(S.conf<=20&&!S.alerta){ S.alerta=true; noticia(m,`O dono do ${t.nome} está irritado. Mais derrotas e o técnico cai.`,agora) }
  if(S.conf>30) S.alerta=false;
}
function soloDemitir(m,t,motivo,agora){
  const S=m.estado.solo; S.demitido={temp:m.temporada,rodada:m.rodada,motivo,time:t.nome};
  noticia(m,`${t.tecnico} foi demitido do ${t.nome}. ${motivo}`,agora); soloLog(S,`Demitido do ${t.nome}: ${motivo}`,agora);
}
function soloFimTemp(m,t,pos,div,sobe,desce,camp,agora){
  const S=m.estado.solo; if(!S||S.demitido) return;
  const cumpriu=pos<=S.meta.pos;
  S.conf=Math.max(0,Math.min(100,S.conf+(cumpriu?22:-30)+(sobe?12:0)+(desce?-15:0)+(camp?10:0)));
  soloLog(S,`Temporada ${m.temporada}: ${pos}º na ${DIVN[div]}. Meta "${S.meta.txt}" ${cumpriu?'cumprida':'não cumprida'}.`,agora);
  if(camp&&div===1) S.aneis++;
  soloCap(m,t,id=>(id==='acesso'&&div===3&&sobe)||(id==='sobrevive'&&div===2&&!desce)||(id==='elite'&&div===2&&sobe)||(id==='anel'&&div===1&&camp)||(id==='dinastia'&&S.aneis>=3),agora);
  if(S.conf<=0){ soloDemitir(m,t,cumpriu?'A diretoria perdeu a confiança.':`A meta era "${S.meta.txt}" e o time terminou em ${pos}º.`,agora); return }
  const novaDiv=div-(sobe?1:0)+(desce?1:0); S.tempsDiv=novaDiv===div?S.tempsDiv+1:0; S.meta=metaSolo(novaDiv,S.tempsDiv);
  noticia(m,`Meta do dono para a temporada ${m.temporada+1}: ${S.meta.txt}.`,agora);
}

// ---------- simulação ----------
function simularCompleto(S,g){
  let guarda=0;
  while(!g.fim && guarda++<5000){
    posse(S,g);
    if(g.t<=g.rot){ g.rot-=180; for(const l of ['a','b']) if(tecG(S,g,l).auto) rotacionar(S,g,l) }
    if(g.t<=0){
      if(g.q<4 || g.pa===g.pb){ g.q++; g.t=g.q>4?300:720; g.rot=g.t-180; for(const id in g.en) g.en[id]=Math.min(1,g.en[id]+(g.q===3?.3:.12)); for(const l of ['a','b']) if(tecG(S,g,l).auto) rotacionar(S,g,l) }
      else g.fim=true;
    }
  }
  return g;
}
function timeParaJogo(t){
  const c={id:t.id,nome:t.nome,bot:t.bot,el:{...t.el},banco:t.banco.slice(),bmax:ELENCO_MAX,tat:{...t.tat},auto:t.auto!==false};
  promover(c); return c;
}
function jogarPartida(A,B){
  const a=timeParaJogo(A), b=timeParaJogo(B), S={tecs:[a,b],cfg:{}};
  const g=simularCompleto(S,novoJogo(S,a.id,b.id,false));
  return {pa:g.pa,pb:g.pb,q:g.q,box:g.box,pbp:g.pbp.slice(0,8),la:g.la,lb:g.lb};
}

// ---------- bots no mercado ----------
function botRepor(t,livres,m,agora){
  const precisa=()=>POS.filter(s=>!t.elenco.some(id=>J(id).pos.includes(s)));
  let k=0;
  while(t.elenco.length<9 && livres.length && k++<12){
    const falta=precisa();
    let cand=livres.filter(id=>valorJ(id)<=Math.max(3,t.caixa));
    if(!cand.length) cand=livres.slice().sort((a,b)=>valorJ(a)-valorJ(b)).slice(0,3);
    const pref=cand.filter(id=>falta.some(s=>J(id).pos.includes(s)));
    const pool=(pref.length?pref:cand).sort((a,b)=>J(b).ovr-J(a).ovr);
    const id=pool[0]; if(!id) break;
    t.caixa=Math.max(0,t.caixa-valorJ(id)); t.elenco.push(id); livres.splice(livres.indexOf(id),1);
  }
}

// ---------- avanço do tempo ----------
function passo(m,times,agora){
  setEvo(m.estado.evo);
  const porId=Object.fromEntries(times.map(t=>[t.id,t])), jogos=[];
  if(m.rodada<ROD_TEMP){
    const livres=livresMercado(times);
    for(const t of times){ if(t.bot){ if(t.elenco.length<7) botRepor(t,livres,m,agora); melhorEscalacaoLista(t); taticaBot(t) } else normalizarElenco(t) }
    for(const div of [1,2,3]){
      for(const [ia,ib] of (m.estado.cal[div][m.rodada]||[])){
        const A=porId[ia], B=porId[ib]; if(!A||!B) continue;
        const r=jogarPartida(A,B), TA=m.estado.tab[ia], TB=m.estado.tab[ib];
        for(const T of [A,B]) if(!T.bot) somarPontos(T,r.box);
        TA.pf+=r.pa;TA.pa+=r.pb;TB.pf+=r.pb;TB.pa+=r.pa;
        const va=r.pa>r.pb; (va?TA:TB).v++; (va?TB:TA).d++;
        (va?A:B).caixa+=PREMIO[div].v; (va?B:A).caixa+=PREMIO[div].d;
        const jg={mundo_id:m.id,temporada:m.temporada,rodada:m.rodada+1,div,a:ia,b:ib,pa:r.pa,pb:r.pb,q:r.q,box:r.box,pbp:r.pbp,la:r.la,lb:r.lb,quando:agora}; jogos.push(jg);
        if(m.estado.solo) for(const T of [A,B]) if(!T.bot) soloAposJogo(m,T,jg,agora);
      }
    }
    m.rodada++; m.prox+=m.ritmo*60000;
    if(m.rodada===ROD_TEMP) noticia(m,`Fim da temporada regular ${m.temporada}. Janela de transferências aberta até a virada.`,agora);
  } else fimTemporada(m,times,agora);
  if(m.estado.solo) m.prox=agora+SOLO_LONGE;
  m.versao++;
  return {mundo:m,times,jogos};
}
function somarPontos(t,box){
  t.idolos=t.idolos||{}; t.tpts=t.tpts||{};
  for(const [pid,v] of Object.entries(box||{})) if(v&&t.elenco.includes(pid)){ t.idolos[pid]=(t.idolos[pid]||0)+v; t.tpts[pid]=(t.tpts[pid]||0)+v }
  const ids=Object.keys(t.idolos); if(ids.length>40){ ids.sort((a,b)=>t.idolos[b]-t.idolos[a]).slice(30).forEach(id=>delete t.idolos[id]) }
}
function classDiv(m,times,div){
  const T=m.estado.tab;
  return times.filter(t=>t.div===div).sort((x,y)=>(T[y.id].v-T[x.id].v)||((T[y.id].pf-T[y.id].pa)-(T[x.id].pf-T[x.id].pa))||(T[y.id].pf-T[x.id].pf));
}
function fimTemporada(m,times,agora){
  const c={1:classDiv(m,times,1),2:classDiv(m,times,2),3:classDiv(m,times,3)};
  const sobem=[...c[2].slice(0,2),...c[3].slice(0,2)], descem=[...c[1].slice(-2),...c[2].slice(-2)];
  const reg={temporada:m.temporada,campeoes:{},sobem:sobem.map(t=>t.id),descem:descem.map(t=>t.id),
    tabelas:{1:c[1].map(t=>t.id),2:c[2].map(t=>t.id),3:c[3].map(t=>t.id)}};
  for(const d of [1,2,3]){ const ch=c[d][0]; reg.campeoes[d]=ch.id; ch.caixa+=PREMIO[d].camp;
    noticia(m,`${ch.nome} (${ch.tecnico||'bot'}) é campeão da ${DIVN[d]} na temporada ${m.temporada}!`,agora) }
  // histórico de cada franquia humana (antes de subir/descer)
  for(const d of [1,2,3]) c[d].forEach((t,i)=>{ if(t.bot) return; const T=m.estado.tab[t.id]||{v:0,d:0,pf:0,pa:0};
    const ces=Object.entries(t.tpts||{}).sort((a,b)=>b[1]-a[1])[0];
    t.hist=t.hist||[]; t.hist.unshift({temp:m.temporada,div:d,pos:i+1,v:T.v,d:T.d,saldo:T.pf-T.pa,camp:i===0,sobe:sobem.includes(t),desce:descem.includes(t),ces:ces?{pid:ces[0],pts:ces[1]}:null});
    if(t.hist.length>30) t.hist.length=30; t.tpts={};
    if(i===0){ t.titulos=t.titulos||[]; t.titulos.push(`${DIVN[d]} · temporada ${m.temporada}`) } });
  if(m.estado.solo) for(const d of [1,2,3]) c[d].forEach((t,i)=>{ if(!t.bot) soloFimTemp(m,t,i+1,d,sobem.includes(t),descem.includes(t),i===0,agora) });
  for(const t of sobem){ t.div--; t.caixa+=BONUS_SOBE; noticia(m,`${t.nome} sobe para a ${DIVN[t.div]}.`,agora) }
  for(const t of descem){ t.div++; noticia(m,`${t.nome} cai para a ${DIVN[t.div]}.`,agora) }
  m.estado.hist.unshift(reg); if(m.estado.hist.length>20) m.estado.hist.length=20;
  // evolução dos jogadores
  const evo=m.estado.evo;
  for(const id of TODOS_CARREIRA()){
    const tipo=id[0], r=Math.random();
    const d=tipo==='l'?Math.round((r-.65)*4):tipo==='a'?Math.round((r-.5)*4):Math.round((r-.3)*5);
    if(d) evo[id]=Math.max(-15,Math.min(12,(evo[id]||0)+d));
    if(evo[id]===0) delete evo[id];
  }
  setEvo(evo);
  // bots: vendem excesso e repõem
  const livres=livresMercado(times);
  for(const t of times.filter(t=>t.bot)){
    while(t.elenco.length>10){ const pior=t.elenco.slice().sort((a,b)=>J(a).ovr-J(b).ovr)[0]; t.elenco.splice(t.elenco.indexOf(pior),1); t.caixa+=precoVenda(pior); livres.push(pior) }
    botRepor(t,livres,m,agora); melhorEscalacaoLista(t); taticaBot(t);
  }
  for(const d of [1,2,3]) m.estado.cal[d]=calendario(shuffle(times.filter(t=>t.div===d).map(t=>t.id)));
  for(const t of times) m.estado.tab[t.id]={v:0,d:0,pf:0,pa:0};
  m.temporada++; m.rodada=0; m.prox+=m.ritmo*60000;
  noticia(m,`Começa a temporada ${m.temporada}.`,agora);
}

// ---------- API (mesma lógica no servidor e no modo local) ----------
async function hashPin(pin,salt){
  const enc=new TextEncoder(), k=await crypto.subtle.importKey('raw',enc.encode(String(pin)),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:60000,hash:'SHA-256'},k,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
const normN = n => String(n||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function erro(msg){ const e=new Error(msg); e.usuario=true; throw e }
function publicoTime(t){ return {id:t.id,conta_id:t.conta_id,bot:t.bot,nome:t.nome,tecnico:t.tecnico,sigla:t.sigla,cor1:t.cor1,cor2:t.cor2,div:t.div,caixa:t.caixa,elenco:t.elenco,el:t.el,banco:t.banco,tat:t.tat,auto:t.auto,
  titulos:t.titulos||[],hist:(t.hist||[]).slice(0,15),idolos:Object.entries(t.idolos||{}).sort((a,b)=>b[1]-a[1]).slice(0,6),elo:t.elo||1000,on:t.on||{v:0,d:0}} }

async function avancarMundo(db,id,agora){
  for(let k=0;k<8;k++){
    const m=await db.mundo(id); if(!m) return null;
    if(agora<m.prox) return m;
    if(agora-m.prox>20*m.ritmo*60000){ const v0=m.versao; m.prox=agora; m.versao++; noticia(m,'A liga ficou parada um tempo sem ninguém olhar; o calendário foi retomado agora.',agora); await db.salvarMundo(m,v0); continue }
    const times=await db.times(id), v=m.versao;
    const r=passo(m,times,agora);
    if(!await db.salvarMundo(r.mundo,v)) return await db.mundo(id);
    await db.salvarTimes(r.times); if(r.jogos.length) await db.inserirJogos(r.jogos);
  }
  return await db.mundo(id);
}
async function comLock(db,mundoId,fn){
  for(let tent=0;tent<4;tent++){
    const m=await db.mundo(mundoId); if(!m) erro('Liga não encontrada.');
    const times=await db.times(mundoId), v=m.versao;
    setEvo(m.estado.evo);
    const res=await fn(m,times);
    m.versao++;
    if(await db.salvarMundo(m,v)){ if(res&&res.salvar) await db.salvarTimes(res.salvar); return res }
  }
  erro('A liga está ocupada agora. Tente de novo.');
}

async function api(db,acao,d,agora){
  d=d||{};
  const auth=async()=>{ const c=d.token&&await db.contaPorToken(String(d.token)); if(!c) erro('Faça login de novo.'); return c };
  const meuTime=(times,c)=>{ const t=times.find(t=>t.conta_id===c.id); if(!t) erro('Você não tem time nesta liga.'); return t };
  switch(acao){
    case 'registrar': {
      const nome=String(d.nome||'').trim().replace(/\s+/g,' ').slice(0,30), email=String(d.email||'').trim().toLowerCase();
      const tel=String(d.telefone||'').replace(/\D/g,''), senha=String(d.senha||'');
      if(normN(nome).length<3) erro('Escreva seu nome (pelo menos 3 letras).');
      if(email.length>120||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) erro('E-mail inválido.');
      if(tel.length<10||tel.length>13) erro('Telefone inválido. Use DDD e número, por exemplo (31) 99999-9999.');
      if(senha.length<8) erro('A senha precisa ter pelo menos 8 caracteres.');
      if(senha.length>72) erro('Senha longa demais.');
      if(!/[A-Za-z]/.test(senha)||!/\d/.test(senha)) erro('Use letras e números na senha.');
      if(senha!==String(d.senha2||'')) erro('As senhas não conferem.');
      if(await db.contaPorEmail(email)) erro('Já existe uma conta com esse e-mail. Entre com ele.');
      const salt=uid(), c={id:uid(),nome,nome_norm:normN(nome),email,telefone:tel,salt,pin_hash:await hashPin(senha,salt),criado:agora};
      await db.criarConta(c); const token=uid()+uid(); await db.criarSessao(token,c.id,agora);
      return {token,conta:{id:c.id,nome:c.nome}};
    }
    case 'login': {
      const email=String(d.email||'').trim().toLowerCase(), c=email&&await db.contaPorEmail(email);
      const h=await hashPin(String(d.senha||''),c?c.salt:'x');
      if(!c||h!==c.pin_hash) erro('E-mail ou senha errados.');
      const token=uid()+uid(); await db.criarSessao(token,c.id,agora); return {token,conta:{id:c.id,nome:c.nome}};
    }
    case 'eu': { const c=await auth(); const ts=await db.timesDaConta(c.id); const ms=[];
      for(const t of ts){ const m=await db.mundo(t.mundo_id); if(m&&!(m.estado.solo&&m.estado.solo.encerrada)) ms.push({mundo:{id:m.id,nome:m.nome,codigo:m.codigo,temporada:m.temporada,rodada:m.rodada,prox:m.prox,solo:!!m.estado.solo},time:publicoTime(t)}) }
      return {conta:{id:c.id,nome:c.nome},mundos:ms}; }
    case 'publicos': { const L=await db.mundosPublicos(); return {mundos:L.map(m=>({id:m.id,nome:m.nome,codigo:m.codigo,temporada:m.temporada,rodada:m.rodada,ritmo:m.ritmo,humanos:m.humanos||0}))} }
    case 'criarMundo': {
      const c=await auth(); const {mundo,times}=criarMundoObj({nome:d.nome,publico:d.publico,ritmo:d.ritmo,dono:c.id},agora);
      await db.criarMundo(mundo); await db.salvarTimes(times); return {mundo:{id:mundo.id,codigo:mundo.codigo}};
    }
    case 'novaCarreira': {
      const c=await auth(); const ts=await db.timesDaConta(c.id);
      for(const t of ts){ const m0=await db.mundo(t.mundo_id); if(m0&&m0.estado.solo&&!m0.estado.solo.demitido&&!d.recomecar) erro('Você já tem uma carreira em andamento.') }
      const nome=String(d.nomeTime||'').trim().slice(0,22); if(normN(nome).length<2) erro('Dê um nome para o seu time.');
      const {mundo,times}=criarMundoObj({nome:`Carreira de ${c.nome}`.slice(0,30),publico:false,ritmo:1440,dono:c.id},agora);
      mundo.prox=agora+SOLO_LONGE; mundo.estado.solo=soloNovo(3);
      const alvo=classDiv(mundo,times,3).slice().sort((a,b)=>forcaElenco(a)-forcaElenco(b))[0];
      const cores=Array.isArray(d.cores)?d.cores:[]; const hex=x=>/^#[0-9a-fA-F]{6}$/.test(x)?x:null;
      Object.assign(alvo,{conta_id:c.id,bot:false,nome,tecnico:c.nome,sigla:(nome.replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'FRA'),cor1:hex(cores[0])||alvo.cor1,cor2:hex(cores[1])||alvo.cor2,caixa:alvo.caixa+20,auto:true});
      mundo.estado.noticias=[]; noticia(mundo,`${c.nome} assume o ${nome}, o elenco mais fraco da G League. O dono quer ver o time subir.`,agora);
      noticia(mundo,`Meta da temporada 1: ${mundo.estado.solo.meta.txt}.`,agora);
      if(d.recomecar) for(const t of ts){ const m0=await db.mundo(t.mundo_id); if(m0&&m0.estado.solo&&m0.dono===c.id){ const v0=m0.versao; m0.estado.solo.encerrada=true; m0.versao++; await db.salvarMundo(m0,v0); t.conta_id=null; t.bot=true; t.tecnico='Ex-técnico'; await db.salvarTimes([t]) } }
      await db.criarMundo(mundo); await db.salvarTimes(times); return {mundo:{id:mundo.id}};
    }
    case 'jogarRodada': { const c=await auth();
      for(let tent=0;tent<3;tent++){
        const m=await db.mundo(String(d.mundo)); if(!m) erro('Carreira não encontrada.');
        if(!m.estado.solo||m.dono!==c.id) erro('Só dá para adiantar rodada na sua carreira solo.');
        if(m.estado.solo.demitido) erro('Você foi demitido. Aceite uma proposta ou comece outra carreira.');
        const times=await db.times(m.id), v=m.versao, r=passo(m,times,agora);
        if(!await db.salvarMundo(r.mundo,v)) continue;
        await db.salvarTimes(r.times); if(r.jogos.length) await db.inserirJogos(r.jogos);
        return {ok:true,rodada:m.rodada,temporada:m.temporada};
      }
      erro('A carreira está ocupada. Tente de novo.');
    }
    case 'aceitarProposta': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const S=m.estado.solo; if(!S||m.dono!==c.id||!S.demitido) erro('Não há proposta para aceitar.');
        const velho=times.find(t=>t.conta_id===c.id), novo=times.find(t=>t.id===String(d.time));
        if(!novo||!novo.bot||!soloPropostas(m,times).some(t=>t.id===novo.id)) erro('Essa proposta não existe mais.');
        if(velho) Object.assign(velho,{conta_id:null,bot:true,tecnico:BOTS[Math.floor(Math.random()*BOTS.length)]+' Bot',auto:true});
        Object.assign(novo,{conta_id:c.id,bot:false,tecnico:c.nome,auto:true});
        S.demitido=null; S.conf=50; S.seq=0; S.tempsDiv=0; S.meta=metaSolo(novo.div,0);
        noticia(m,`${c.nome} é o novo técnico do ${novo.nome}. Meta: ${S.meta.txt}.`,agora); soloLog(S,`Assumiu o ${novo.nome} (${DIVN[novo.div]}).`,agora);
        if(velho) melhorEscalacaoLista(velho);
        return {ok:true,salvar:[novo,...(velho?[velho]:[])]};
      }); }
    case 'entrarMundo': {
      const c=await auth(); const m0=await db.mundoPorCodigo(String(d.codigo||'').toUpperCase().trim()); if(!m0) erro('Não achei liga com esse código.');
      return await comLock(db,m0.id,(m,times)=>{
        if(m.estado.solo) erro('Essa é a carreira solo de outra pessoa.');
        if(times.some(t=>t.conta_id===c.id)) return {mundo:{id:m.id}};
        const nome=String(d.nomeTime||'').trim().slice(0,22); if(normN(nome).length<2) erro('Dê um nome para a sua franquia.');
        let alvo=null; for(const div of [3,2,1]){ const bots=classDiv(m,times,div).filter(t=>t.bot); if(bots.length){ alvo=bots[bots.length-1]; break } }
        if(!alvo) erro('Essa liga está cheia: todos os times já têm técnico.');
        const cores=Array.isArray(d.cores)?d.cores:[]; const hex=x=>/^#[0-9a-fA-F]{6}$/.test(x)?x:null;
        Object.assign(alvo,{conta_id:c.id,bot:false,nome,tecnico:c.nome,sigla:(String(d.sigla||nome).replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'FRA'),
          cor1:hex(cores[0])||alvo.cor1,cor2:hex(cores[1])||alvo.cor2,caixa:alvo.caixa+40,auto:true});
        noticia(m,`${c.nome} assumiu o ${nome} na ${DIVN[alvo.div]}.`,agora);
        return {mundo:{id:m.id},salvar:[alvo]};
      });
    }
    case 'ver': {
      let c=null; if(d.token) c=await db.contaPorToken(String(d.token));
      if(d.token&&!c) erro('Faça login de novo.');
      const m=await avancarMundo(db,String(d.mundo),agora); if(!m) erro('Liga não encontrada.');
      const times=await db.times(m.id), meu=c&&times.find(t=>t.conta_id===c.id);
      const jogos=(await db.jogos(m.id,m.temporada)).filter(j=>j.rodada>=m.rodada-1||(meu&&(j.a===meu.id||j.b===meu.id)));
      return {agora,mundo:{id:m.id,nome:m.nome,codigo:m.codigo,publico:m.publico,ritmo:m.ritmo,temporada:m.temporada,rodada:m.rodada,prox:m.prox,dono:m.dono,versao:m.versao,
        tab:m.estado.tab,cal:m.estado.cal,evo:m.estado.evo,hist:m.estado.hist.slice(0,5),noticias:m.estado.noticias.slice(0,25)},
        times:times.map(publicoTime),jogos,meu:meu?meu.id:null,
        trocas:meu?(m.estado.trocas||[]).filter(x=>x.de===meu.id||x.para===meu.id).slice(0,20):[],
        solo:m.estado.solo?{...m.estado.solo,propostas:m.estado.solo.demitido?soloPropostas(m,times).map(t=>t.id):[]}:null};
    }
    case 'proporTroca': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const t=meuTime(times,c), o=times.find(x=>x.id===String(d.para||''));
        if(!o||o.bot||!o.conta_id) erro('Troca só com franquia de outro técnico. Com bot, use comprar.');
        if(o.id===t.id) erro('Escolha outra franquia.');
        const dou=[...new Set((Array.isArray(d.dou)?d.dou:[]).map(String))], quero=[...new Set((Array.isArray(d.quero)?d.quero:[]).map(String))];
        const caixa=Math.round(+d.caixa||0);
        if(!dou.length&&!quero.length) erro('Escolha pelo menos um jogador.');
        if(dou.length>4||quero.length>4) erro('No máximo 4 jogadores de cada lado.');
        if(dou.some(id=>!t.elenco.includes(id))) erro('Você só pode oferecer jogadores seus.');
        if(quero.some(id=>!o.elenco.includes(id))) erro('Esse jogador não é mais dele.');
        if(Math.abs(caixa)>500) erro('Valor alto demais.');
        if(caixa>0&&t.caixa<caixa) erro(`Você só tem $${t.caixa}.`);
        m.estado.trocas=(m.estado.trocas||[]).filter(x=>x.status==='aberta'&&agora-x.t<2*86400000||agora-x.t<86400000);
        if(m.estado.trocas.filter(x=>x.de===t.id&&x.status==='aberta').length>=5) erro('Você já tem 5 propostas em aberto.');
        const tr={id:uid().slice(0,12),de:t.id,para:o.id,dou,quero,caixa,t:agora,status:'aberta'};
        m.estado.trocas.unshift(tr); if(m.estado.trocas.length>60) m.estado.trocas.length=60;
        return {ok:true,id:tr.id,salvar:[],avisar:o.conta_id,titulo:'Proposta de troca',texto:`${t.nome} quer negociar com ${o.nome}.`};
      });
    }
    case 'responderTroca': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const tr=(m.estado.trocas||[]).find(x=>x.id===String(d.id)); if(!tr||tr.status!=='aberta') erro('Essa proposta não está mais aberta.');
        const de=times.find(x=>x.id===tr.de), para=times.find(x=>x.id===tr.para); if(!de||!para) erro('Franquia não encontrada.');
        if(d.cancelar){ if(de.conta_id!==c.id) erro('Só quem fez a proposta pode cancelar.'); tr.status='cancelada'; return {ok:true,salvar:[]} }
        if(para.conta_id!==c.id) erro('Essa proposta não é para você.');
        if(agora-tr.t>2*86400000){ tr.status='expirada'; erro('A proposta expirou.') }
        if(!d.ok){ tr.status='recusada'; noticia(m,`${para.nome} recusou uma proposta de troca do ${de.nome}.`,agora); return {ok:true,salvar:[],avisar:de.conta_id,titulo:'Troca recusada',texto:`${para.nome} recusou sua proposta.`} }
        if(tr.dou.some(id=>!de.elenco.includes(id))||tr.quero.some(id=>!para.elenco.includes(id))){ tr.status='invalida'; erro('Algum jogador já mudou de time. A proposta caiu.') }
        const nDe=de.elenco.length-tr.dou.length+tr.quero.length, nPara=para.elenco.length-tr.quero.length+tr.dou.length;
        if(nDe<5||nPara<5) erro('A troca deixaria um time com menos de 5 jogadores.');
        if(nDe>ELENCO_MAX||nPara>ELENCO_MAX) erro(`A troca deixaria um time com mais de ${ELENCO_MAX} jogadores.`);
        if(tr.caixa>0&&de.caixa<tr.caixa) erro(`${de.nome} não tem mais $${tr.caixa} em caixa.`);
        if(tr.caixa<0&&para.caixa<-tr.caixa) erro(`Você não tem $${-tr.caixa} em caixa.`);
        de.elenco=de.elenco.filter(id=>!tr.dou.includes(id)).concat(tr.quero); para.elenco=para.elenco.filter(id=>!tr.quero.includes(id)).concat(tr.dou);
        de.caixa-=tr.caixa; para.caixa+=tr.caixa; normalizarElenco(de); normalizarElenco(para); tr.status='aceita';
        const nomes=ids=>ids.map(id=>J(id).nome).join(', ')||'ninguém';
        noticia(m,`Troca fechada: ${de.nome} manda ${nomes(tr.dou)} e recebe ${nomes(tr.quero)} do ${para.nome}${tr.caixa?` (${tr.caixa>0?'+':'-'}$${Math.abs(tr.caixa)})`:''}.`,agora);
        return {ok:true,salvar:[de,para],avisar:de.conta_id,titulo:'Troca aceita!',texto:`${para.nome} aceitou sua proposta.`};
      });
    }
    case 'comprar': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const t=meuTime(times,c), pid=String(d.pid); if(!JOG[pid]) erro('Jogador não existe.');
        if(t.elenco.length>=ELENCO_MAX) erro(`Seu elenco já tem ${ELENCO_MAX} jogadores. Venda alguém antes.`);
        const dono=times.find(x=>x.elenco.includes(pid));
        if(dono&&dono.id===t.id) erro('Ele já é seu.');
        if(dono&&!dono.bot) erro('Esse jogador é de outro técnico humano.');
        if(dono&&dono.elenco.length<=ELENCO_MIN+2) erro(`${dono.nome} não vende: elenco curto.`);
        if(dono&&dono.elenco.slice().sort((a,b)=>J(b).ovr-J(a).ovr).slice(0,2).includes(pid)) erro(`${J(pid).nome} é um dos dois craques do ${dono.nome}. O time não vende.`);
        const preco=dono?precoBot(pid):valorJ(pid); if(t.caixa<preco) erro(`Custa $${preco} e você tem $${t.caixa}.`);
        t.caixa-=preco; t.elenco.push(pid); t.banco.push(pid);
        const salvar=[t];
        if(dono){ dono.elenco=dono.elenco.filter(x=>x!==pid); dono.caixa+=preco; normalizarElenco(dono); melhorEscalacaoLista(dono); salvar.push(dono) }
        noticia(m,`${c.nome} contratou ${J(pid).nome} por $${preco}${dono?` (do ${dono.nome})`:''}.`,agora);
        if(m.estado.solo){ m.estado.solo.compras=(m.estado.solo.compras||0)+1; soloCap(m,t,()=>false,agora) }
        return {ok:true,salvar};
      }); }
    case 'vender': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const t=meuTime(times,c), pid=String(d.pid); if(!t.elenco.includes(pid)) erro('Esse jogador não é seu.');
        if(t.elenco.length<=ELENCO_MIN) erro(`Mínimo de ${ELENCO_MIN} jogadores no elenco.`);
        const v=precoVenda(pid); t.elenco=t.elenco.filter(x=>x!==pid); t.caixa+=v; normalizarElenco(t);
        noticia(m,`${c.nome} vendeu ${J(pid).nome} por $${v}.`,agora); return {ok:true,salvar:[t]};
      }); }
    case 'escalar': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const t=meuTime(times,c), el=d.el||{}, banco=Array.isArray(d.banco)?d.banco.map(String):[];
        const ids=[...POS.map(s=>el[s]).filter(x=>x&&x!=='R'),...banco];
        if(ids.some(id=>!t.elenco.includes(id)) || new Set(ids).size!==ids.length) erro('Escalação inválida.');
        t.el=Object.fromEntries(POS.map(s=>[s,el[s]&&el[s]!=='R'?String(el[s]):null])); t.banco=banco; normalizarElenco(t);
        return {ok:true,salvar:[t]};
      }); }
    case 'tatica': { const c=await auth();
      return await comLock(db,String(d.mundo),(m,times)=>{
        const t=meuTime(times,c); const tat=d.tat||{};
        for(const k of ['ritmo','foco','def']) if(TAT_OK[k].includes(tat[k])) t.tat[k]=tat[k];
        if(typeof d.auto==='boolean') t.auto=d.auto; return {ok:true,salvar:[t]};
      }); }
  }
  erro('Ação desconhecida.');
}

// ===== Carreira online: copas do sistema, desafios, partidas ao vivo por quarto, ranking =====
const MIN=60000, HORA=60*MIN, DIA=24*HORA, BRT=3*HORA;
const ELO0=1000;
// horário de Brasília (UTC-3) -> ms
const brt=(y,m,d,h,mi)=>Date.UTC(y,m,d,h,mi)+BRT;
function hojeBRT(agora){ const x=new Date(agora-BRT); return {y:x.getUTCFullYear(),m:x.getUTCMonth(),d:x.getUTCDate(),h:x.getUTCHours(),mi:x.getUTCMinutes(),dow:x.getUTCDay()} }
const pad2=n=>String(n).padStart(2,'0');
const FASE=n=>n===2?'Final':n===4?'Semifinal':n===8?'Quartas de final':n===16?'Oitavas de final':`Rodada de ${n}`;
const BOT_NOMES=['Seleção do Leste','Seleção do Oeste','Lendas FC','All-Stars do Garrafão','Veteranos de Ouro','Calouros Prodígio','Europa Combinada','Time do Povo','Bairro do Rebote','Esquadrão da Zona','Os Arremessadores','Muralha da Defesa','Contra-Ataque FC','Garrafão de Aço','Os Três Pontos','Banco de Reservas'];

function tiposCopa(){
  return {
    expressa:{nome:'Copa Expressa',max:8,quarto:150000,intervalo:12*MIN,premio:[20,10,4],botMin:64,botMax:78},
    relampago:{nome:'Copa Relâmpago',max:16,quarto:300000,intervalo:25*MIN,premio:[50,25,10],botMin:70,botMax:83},
    semanal:{nome:'Copa Semanal',max:16,quarto:300000,intervalo:DIA,premio:[120,60,25],botMin:75,botMax:87}
  };
}
function novaCopa(tipo,id,nomeExtra,insc,inicio){
  const T=tiposCopa()[tipo];
  return {id,tipo,nome:`${T.nome} ${nomeExtra}`,insc_ate:insc,inicio,quarto:T.quarto,intervalo:T.intervalo,max:T.max,premio:T.premio,
    inscritos:[],bots:{},chave:[],rodada:0,rodadas:[],status:'inscricoes',campeao:null,vice:null,versao:1};
}
// garante que existam as próximas copas de cada tipo
function copasEsperadas(agora){
  const L=[], h=hojeBRT(agora);
  // Expressa: de hora em hora entre 10h e 23h; inscrição até HH:00, jogos a partir de HH:05
  for(let k=0;k<3;k++){
    const t=brt(h.y,h.m,h.d,h.h+k,0), x=hojeBRT(t);
    if(x.h<10||x.h>23) continue;
    if(t+40*MIN<agora) continue;
    L.push(novaCopa('expressa',`expressa-${x.y}${pad2(x.m+1)}${pad2(x.d)}-${pad2(x.h)}`,`das ${x.h}h`,t,t+5*MIN));
  }
  // Relâmpago: todo dia às 21h (inscrição até 20h55)
  for(let k=0;k<2;k++){
    const ini=brt(h.y,h.m,h.d+k,21,0), x=hojeBRT(ini);
    if(ini+2*HORA<agora) continue;
    L.push(novaCopa('relampago',`relampago-${x.y}${pad2(x.m+1)}${pad2(x.d)}`,`de ${pad2(x.d)}/${pad2(x.m+1)}`,ini-5*MIN,ini));
  }
  // Semanal: inscrição até domingo 20h; jogos de segunda a quinta às 20h
  const dom=brt(h.y,h.m,h.d+((7-h.dow)%7),20,0), seg=dom+DIA, x=hojeBRT(seg);
  const sem=seg+4*DIA<agora?null:novaCopa('semanal',`semanal-${x.y}${pad2(x.m+1)}${pad2(x.d)}`,`de ${pad2(x.d)}/${pad2(x.m+1)}`,dom,seg);
  if(sem) L.push(sem);
  // a semanal anterior, se ainda estiver rolando
  const segAnt=seg-7*DIA; if(agora<segAnt+4*DIA){ const y=hojeBRT(segAnt); L.push(novaCopa('semanal',`semanal-${y.y}${pad2(y.m+1)}${pad2(y.d)}`,`de ${pad2(y.d)}/${pad2(y.m+1)}`,segAnt-DIA,segAnt)) }
  return L;
}
// ---------- copas privadas ----------
const COD_LETRAS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function novaCopaPrivada({nome,ritmo,max,inicio,recorrente,dono,donoNome,codigo,n,inscritos}){
  const tipo=ritmo==='relampago'?'relampago':'expressa', T=tiposCopa()[tipo];
  return {id:`priv-${codigo.toLowerCase()}-${n}`,tipo,privada:true,codigo,dono,donoNome,recorrente:!!recorrente,n,nomeBase:nome,
    nome:recorrente?`${nome} · semana ${n}`:nome,insc_ate:inicio-5*MIN,inicio,quarto:T.quarto,intervalo:T.intervalo,max,premio:[0,0,0],
    inscritos:(inscritos||[]).slice(0,max),bots:{},chave:[],rodada:0,rodadas:[],status:'inscricoes',campeao:null,vice:null,versao:1};
}
function proximaPrivada(c){
  if(!c.privada||!c.recorrente||c._seguinte) return;
  let ini=c.inicio+7*DIA; const agora=Date.now(); while(ini-5*MIN<agora) ini+=7*DIA;
  c._seguinte=novaCopaPrivada({nome:c.nomeBase,ritmo:c.tipo,max:c.max,inicio:ini,recorrente:true,dono:c.dono,donoNome:c.donoNome,codigo:c.codigo,n:(c.n||1)+1,inscritos:c.inscritos});
  c.codigo=null;
}
// ---------- avisos no celular ----------
async function avisar(db,contas,titulo,texto,url){
  if(!db.pushSubs||!globalThis.__cestaPush) return;
  const ids=[...new Set((contas||[]).filter(Boolean))]; if(!ids.length) return;
  let subs=[]; try{ subs=await db.pushSubs(ids) }catch(e){ return }
  for(const s of subs){ try{ const st=await globalThis.__cestaPush(s.sub,{titulo,texto,url:url||'./'}); if(st===404||st===410) await db.apagarPush(s.endpoint) }catch(e){} }
}
async function avisosDeInicio(db,agora){
  if(!db.partidasComecando) return;
  for(const p of await db.partidasComecando(agora,agora+11*MIN)){
    if(p.avisado||!p.aceito||p.fim) continue;
    const v=p.versao; p.avisado=true; p.versao++;
    if(!await db.salvarPartida(p,v)) continue;
    const min=Math.max(1,Math.round((p.inicio-agora)/MIN));
    const txt=`${p.a.nome} × ${p.b.nome} começa em ${min} min. Ainda dá para mexer no time.`;
    await avisar(db,[p.a.conta_id,p.b.conta_id],p.fase&&p.fase!=='Amistoso'?`${p.fase} chegando`:'Seu jogo vai começar',txt,'./?carreira');
  }
}
function refTime(t,m){ return {time_id:t.id,mundo_id:t.mundo_id,mundo:m?m.nome:'',nome:t.nome,tecnico:t.tecnico||'',conta_id:t.conta_id||null,cor1:t.cor1,cor2:t.cor2,bot:!t.conta_id,elo:t.elo||ELO0} }
function botCopa(c,i){
  const T=tiposCopa()[c.tipo], pool=TODOS_CARREIRA().filter(id=>J(id).ovr>=T.botMin&&J(id).ovr<=T.botMax);
  const el=shuffle(pool.slice()).slice(0,9), [c1,c2]=CORES[i%CORES.length];
  const t={id:`bot-${c.id}-${i}`,nome:BOT_NOMES[i%BOT_NOMES.length],tecnico:'Bot',conta_id:null,mundo_id:null,cor1:c1,cor2:c2,elenco:el,el:vazio(),banco:[],tat:{ritmo:'normal',foco:'equil',def:'ind'},auto:true,bot:true};
  melhorEscalacaoLista(t); taticaBot(t); return t;
}
// ---------- procurar partida (fila) ----------
const FILA_VIVO=15000, BOT_APOS=45000, RANQ_MAX=10*MIN;
function janelaElo(espera){ return Math.min(600,100+Math.floor(espera/1000)*4) }
function botParecido(t,i){
  const ovrs=POS.map(x=>t.el&&t.el[x]).filter(id=>id&&id!=='R').map(id=>J(id).ovr), m=ovrs.length?ovrs.reduce((a,b)=>a+b,0)/ovrs.length:72;
  let pool=TODOS_CARREIRA().filter(id=>Math.abs(J(id).ovr-(m-1))<=5); if(pool.length<12) pool=TODOS_CARREIRA();
  const [c1,c2]=CORES[i%CORES.length];
  const b={id:'bot-mm-'+uid().slice(0,10),nome:BOT_NOMES[i%BOT_NOMES.length],tecnico:'Bot',conta_id:null,mundo_id:null,cor1:c1,cor2:c2,elenco:shuffle(pool.slice()).slice(0,9),el:vazio(),banco:[],tat:{ritmo:'normal',foco:'equil',def:'ind'},auto:true,bot:true};
  melhorEscalacaoLista(b); taticaBot(b); return b;
}
async function casarFila(db,eu,agora){
  const cands=(await db.filaCandidatos(eu.modo,agora-FILA_VIVO)).filter(r=>r.conta_id!==eu.conta_id&&!r.partida_id);
  const jan=janelaElo(agora-eu.desde); let melhor=null, md=1e9;
  for(const r of cands){
    const d=Math.abs((r.elo||ELO0)-(eu.elo||ELO0));
    if(eu.modo==='ranqueada'&&d>Math.max(jan,janelaElo(agora-r.desde))) continue;
    if(d<md||(d===md&&r.desde<melhor.desde)){ melhor=r; md=d }
  }
  if(!melhor) return null;
  const p=novaPartida({tipo:eu.modo,fase:eu.modo==='ranqueada'?'Ranqueada':'Amistosa',a:melhor.ref,b:eu.ref,inicio:agora+2*MIN,quarto:180000});
  if(!await db.filaCasar([eu.conta_id,melhor.conta_id],p.id)) return null;
  await db.inserirPartidas([p]);
  await avisar(db,[melhor.conta_id],'Adversário encontrado!',`${eu.ref.nome} (${eu.ref.tecnico}) joga contra você às ${horaBRT(p.inicio)}. Dá 2 minutos para acertar o time.`,'./?carreira');
  return p;
}
const modoJogo=t=>t==='amistosa'||t==='ranqueada';
function nextPow2(n){ let s=1; while(s<n) s*=2; return s }
function novaPartida({copa_id=null,rodada=0,fase='',tipo='copa',a,b,inicio,quarto,aceito=true}){
  return {id:uid(),copa_id,rodada,fase,tipo,a,b,inicio,prox:inicio,quarto,qfeitos:0,status:aceito?'agendada':'convite',aceito,ordens:{a:[],b:[]},snap:null,g:null,fim:false,vencedor:null,versao:1,elo:null};
}

// ---------- partida ao vivo ----------
function snapTime(t){ return {id:t.id,nome:t.nome,bot:!t.conta_id,elenco:(t.elenco||[]).slice(),el:{...t.el},banco:(t.banco||[]).slice(),tat:{...(t.tat||{ritmo:'normal',foco:'equil',def:'ind'})},auto:t.auto!==false} }
function aplicarOrdem(p,lado,ate){
  const os=(p.ordens[lado]||[]).filter(o=>o.t<=ate); const o=os[os.length-1]; const s=p.snap[lado];
  const tat=o&&o.tat?{...s.tat,...o.tat}:{...s.tat}, auto=o&&typeof o.auto==='boolean'?o.auto:s.auto;
  let el=null,banco=null;
  if(o&&o.el){ const ok=new Set(s.elenco); const ids=[...POS.map(x=>o.el[x]).filter(Boolean),...(o.banco||[])];
    if(ids.every(id=>ok.has(id)) && new Set(ids).size===ids.length){ el={...o.el}; banco=(o.banco||[]).slice() } }
  return {tat,auto,el,banco};
}
function preencher(el,banco){ const t={el:{...el},banco:banco.slice()}; promover(t); return t }
function jogarQuarto(S,g){
  let guarda=0;
  while(g.t>0 && guarda++<400){ posse(S,g); if(g.t<=g.rot){ g.rot-=180; for(const l of ['a','b']) if(tecG(S,g,l).auto) rotacionar(S,g,l) } }
  if(g.q<4){ g.q++; g.t=720; g.rot=540; for(const id in g.en) g.en[id]=Math.min(1,g.en[id]+(g.q===3?.3:.12)); narra(g,g.q===3?'Intervalo de meio de jogo':`Fim do ${g.q-1}º quarto`) }
  else if(g.pa===g.pb){ g.q++; g.t=300; g.rot=120; for(const id in g.en) g.en[id]=Math.min(1,g.en[id]+.1); narra(g,'Empate! Vamos para a prorrogação') }
  else { g.fim=true; narra(g,'Fim de jogo') }
}
async function avancarPartida(db,p,agora,copa){
  let mudou=false;
  if(p.fim) return false;
  if(!p.aceito){ if(agora>=p.inicio){ p.status='expirada'; p.fim=true; return true } return false }
  let guarda=0;
  while(!p.fim && agora>=p.prox && guarda++<8){
    const T=p.prox;
    if(!p.snap){
      const pega=async r=>{ if(r.bot) return (copa&&copa.bots[r.time_id])||(p.bots&&p.bots[r.time_id]); return await db.timePorId(r.time_id) };
      const A=await pega(p.a), B=await pega(p.b);
      if(!A||!B){ p.status='cancelada'; p.fim=true; return true }
      p.snap={a:snapTime(A),b:snapTime(B)};
      const ea=preencher(p.snap.a.el,p.snap.a.banco), eb=preencher(p.snap.b.el,p.snap.b.banco);
      p.g={a:'a',b:'b',pa:0,pb:0,q:1,t:720,posse:Math.random()<.5?'a':'b',fim:false,pbp:[],box:{},log:[],la:ea.el,lb:eb.el,ba:ea.banco,bb:eb.banco,en:{},rot:540};
      p.status='ao vivo';
    }
    const g=p.g, tecs=[];
    for(const l of ['a','b']){
      const o=aplicarOrdem(p,l,T);
      if(o.el){ const L=g.les||{}, el=Object.fromEntries(POS.map(x=>[x,o.el[x]&&!L[o.el[x]]?o.el[x]:null])), f=preencher(el,(o.banco||[]).filter(id=>!L[id])); if(l==='a'){g.la=f.el;g.ba=f.banco}else{g.lb=f.el;g.bb=f.banco} }
      tecs.push({id:l,nome:p[l].nome,tat:o.tat,auto:o.auto,el:{},banco:[]});
    }
    const S={tecs,cfg:{}};
    jogarQuarto(S,g);
    p.qfeitos++; p.prox=p.inicio+p.qfeitos*p.quarto; mudou=true;
    if(g.fim){ p.fim=true; p.status='fim'; p.vencedor=g.pa>g.pb?'a':'b'; p.placar=[g.pa,g.pb]; p.fimEm=T+Math.round(p.quarto*.85);
      const A=p.a,B=p.b,k=p.tipo==='amistosa'?0:(A.bot||B.bot)?12:(p.tipo==='amistoso'?16:24),dl=deltaElo(A.elo||ELO0,B.elo||ELO0,p.vencedor==='a',k); p.elo={a:A.bot?0:dl,b:B.bot?0:-dl} }
    if(g.log.length>420) g.log=g.log.slice(-420);
  }
  return mudou;
}
function deltaElo(ea,eb,venceuA,k){ const exp=1/(1+Math.pow(10,(eb-ea)/400)); return Math.round(k*((venceuA?1:0)-exp)) }
const AMISTOSOS_PAGOS=3;
async function posJogo(db,p,agora){
  // nota de técnico e prêmio de copa ficam guardados no time (dentro do mundo, com trava)
  const A=p.a, B=p.b, va=p.vencedor==='a';
  if(p.liga){ // amistoso dentro da liga: não mexe no ranking; o vencedor leva metade do prêmio de vitória da sua divisão (até 3 por dia)
    if(!p.vencedor) return;
    try{ await comLock(db,p.liga,(m,times)=>{
      const W=times.find(x=>x.id===(va?A:B).time_id), L=times.find(x=>x.id===(va?B:A).time_id); if(!W||!L) return {salvar:[]};
      const h=hojeBRT(agora), dia=`${h.y}-${h.m}-${h.d}`; if(!W.amDia||W.amDia.d!==dia) W.amDia={d:dia,n:0};
      let ganho=0; if(W.amDia.n<AMISTOSOS_PAGOS){ ganho=Math.max(1,Math.round((PREMIO[W.div]||PREMIO[3]).v*.5)); W.caixa+=ganho; W.amDia.n++ }
      for(const [t,dl,g] of [[W,va?p.elo?.a:p.elo?.b,true],[L,va?p.elo?.b:p.elo?.a,false]]){ t.elo=(t.elo||ELO0)+(dl||0); t.on=t.on||{v:0,d:0}; if(g) t.on.v++; else t.on.d++ }
      const pl=p.placar||[0,0]; noticia(m,`Amistoso: ${W.nome} venceu o ${L.nome} por ${Math.max(...pl)} a ${Math.min(...pl)}${ganho?` e levou $${ganho}`:''}.`,Math.max(agora,p.fimEm||0)); // só aparece quando o jogo acaba na tela
      return {salvar:[W,L]} }) }catch(e){}
    return;
  }
  if(!p.elo||p.tipo==='amistosa') return;
  for(const [r,dl,ganhou] of [[A,p.elo.a,va],[B,p.elo.b,!va]]){
    if(r.bot||!r.mundo_id) continue;
    try{ await comLock(db,r.mundo_id,(m,times)=>{ const t=times.find(x=>x.id===r.time_id); if(!t) return {salvar:[]};
      t.elo=(t.elo||ELO0)+dl; t.on=t.on||{v:0,d:0}; if(ganhou) t.on.v++; else t.on.d++;
      return {salvar:[t]} }) }catch(e){}
  }
}
async function premiarCopa(db,c,agora){
  const lug=[[c.campeao,0],[c.vice,1],...(c.semis||[]).map(r=>[r,2])];
  for(const [r,i] of lug){
    if(!r||r.bot||!r.mundo_id) continue; const v=c.premio[i]||0; if(!v&&i!==0) continue;
    try{ await comLock(db,r.mundo_id,(m,times)=>{ const t=times.find(x=>x.id===r.time_id); if(!t) return {salvar:[]};
      t.caixa+=v; t.titulos=t.titulos||[]; if(i===0) t.titulos.push(c.nome);
      noticia(m,`${t.nome} ${i===0?'venceu':i===1?'foi vice da':'chegou à semifinal da'} ${c.nome}${v?` e ganhou $${v}`:''}.`,agora);
      return {salvar:[t]} }) }catch(e){}
  }
}
async function avancarCopa(db,c,agora){
  let mudou=false, novas=[];
  if(c.status==='inscricoes' && agora>=c.insc_ate){
    mudou=true;
    if(!c.inscritos.length){ c.status='cancelada'; proximaPrivada(c); return {mudou,novas} }
    const hum=c.inscritos.slice(0,c.max), n=Math.min(c.max,Math.max(4,nextPow2(hum.length)));
    const refs=hum.map(r=>({...r}));
    for(let i=0;refs.length<n;i++){ const b=botCopa(c,i); c.bots[b.id]=b; refs.push({time_id:b.id,mundo_id:null,mundo:'',nome:b.nome,tecnico:'Bot',conta_id:null,cor1:b.cor1,cor2:b.cor2,bot:true,elo:ELO0}) }
    c.chave=shuffle(refs); c.status='andamento'; c.rodada=0;
    novas=criarRodada(c,Math.max(c.inicio,agora+MIN));
  } else if(c.status==='andamento'){
    const ps=await db.partidasDaCopa(c.id,c.rodada);
    if(ps.length && ps.every(p=>p.fim)){
      mudou=true;
      const ord=c.rodadas[c.rodada]||[], venc=ord.map(id=>{ const p=ps.find(x=>x.id===id); return p?(p.vencedor==='a'?p.a:p.b):null }).filter(Boolean);
      if(c.chave.length===4) c.semis=ord.map(id=>{ const p=ps.find(x=>x.id===id); return p?(p.vencedor==='a'?p.b:p.a):null }).filter(Boolean);
      if(venc.length===1){ c.campeao=venc[0]; const pf=ps[0]; c.vice=pf.vencedor==='a'?pf.b:pf.a; c.status='fim'; c.fimEm=agora; c._premiar=true; proximaPrivada(c) }
      else { c.chave=venc; c.rodada++; novas=criarRodada(c,Math.max(c.inicio+c.rodada*c.intervalo,agora+2*MIN)) }
    }
  }
  return {mudou,novas};
}
function criarRodada(c,inicio){
  const ps=[]; for(let i=0;i+1<c.chave.length;i+=2) ps.push(novaPartida({copa_id:c.id,rodada:c.rodada,fase:FASE(c.chave.length),a:c.chave[i],b:c.chave[i+1],inicio,quarto:c.quarto}));
  c.rodadas[c.rodada]=ps.map(p=>p.id); return ps;
}
async function processarOnline(db,agora){
  for(const c of copasEsperadas(agora)) await db.criarCopaSeNaoExiste(c);
  for(const c of await db.copasAtivas()){
    const v=c.versao, r=await avancarCopa(db,c,agora);
    if(r.mudou){ const premiar=c._premiar, seg=c._seguinte; delete c._premiar; delete c._seguinte; c.versao++;
      if(await db.salvarCopa(c,v)){ if(seg) await db.criarCopaSeNaoExiste(seg); if(r.novas.length){ await db.inserirPartidas(r.novas); }
        if(r.novas.length&&c.status==='andamento'&&c.rodada===0) await avisar(db,c.inscritos.map(x=>x.conta_id),`${c.nome}: chave pronta`,`A chave saiu. Primeiro jogo às ${horaBRT(r.novas[0].inicio)}.`,'./?carreira');
        if(premiar) await premiarCopa(db,c,agora) } }
  }
  for(const p of await db.partidasDevidas(agora,8)) await processarPartida(db,p,agora);
}
function horaBRT(t){ const x=hojeBRT(t); return `${pad2(x.h)}:${pad2(x.mi)}` }
const resumoCopa=x=>({id:x.id,tipo:x.tipo,nome:x.nome,insc_ate:x.insc_ate,inicio:x.inicio,status:x.status,max:x.max,premio:x.premio,quarto:x.quarto,privada:!!x.privada,codigo:x.codigo||null,dono:x.dono||null,donoNome:x.donoNome||'',recorrente:!!x.recorrente,
  inscritos:x.inscritos.map(r=>({time_id:r.time_id,nome:r.nome,tecnico:r.tecnico,conta_id:r.conta_id})),campeao:x.campeao,vice:x.vice});
async function processarPartida(db,p,agora){
  const v=p.versao, copa=p.copa_id?await db.copa(p.copa_id):null;
  if(await avancarPartida(db,p,agora,copa)){ p.versao++; if(await db.salvarPartida(p,v) && p.fim && p.status==='fim'){ await posJogo(db,p,agora);
    if(db.telemetria&&p.snap&&p.g) try{ await db.telemetria('online',{...featJogo(p.snap.a,p.snap.b,p.g,(p.snap.a.elenco||[]).length),tipo:p.tipo}) }catch(e){} } }
  return p;
}
const resumoPartida=p=>({id:p.id,copa_id:p.copa_id,fase:p.fase,tipo:p.tipo,a:p.a,b:p.b,inicio:p.inicio,quarto:p.quarto,status:p.status,fim:p.fim,vencedor:p.vencedor,placar:p.placar||null,fimEm:p.fimEm||null,aceito:p.aceito,agora:!!p.agora});
function proximoHorario(q,agora){
  if(q==='agora') return agora+10*MIN; // prazo para o outro aceitar
  if(q==='5') return agora+5*MIN; if(q==='30') return agora+30*MIN; if(q==='60') return agora+60*MIN;
  const h=hojeBRT(agora); let t=brt(h.y,h.m,h.d,21,0); if(t<agora+5*MIN) t+=DIA; return t;
}

async function apiOnline(db,acao,d,agora){
  const auth=async()=>{ const c=d.token&&await db.contaPorToken(String(d.token)); if(!c) erro('Faça login de novo.'); return c };
  const meuTimeId=async(c,id)=>{ const t=await db.timePorId(String(id||'')); if(!t||t.conta_id!==c.id) erro('Escolha uma franquia sua.'); return t };
  switch(acao){
    case 'online': {
      const c=await auth(); await processarOnline(db,agora);
      const meus=await db.timesDaConta(c.id), ms={};
      for(const t of meus){ if(!ms[t.mundo_id]){ const m=await db.mundo(t.mundo_id); ms[t.mundo_id]=m?m.nome:'' } }
      const copas=(await db.copasRecentes()).sort((a,b)=>a.inicio-b.inicio);
      const parts=await db.partidasDaConta(c.id);
      const priv=db.copasPrivadasDaConta?(await db.copasPrivadasDaConta(c.id)).sort((a,b)=>a.inicio-b.inicio):[];
      return {agora,privadas:priv.map(resumoCopa),times:meus.map(t=>({...publicoTime(t),mundo:ms[t.mundo_id],elo:t.elo||ELO0,on:t.on||{v:0,d:0},titulos:t.titulos||[]})),
        copas:copas.filter(x=>!x.privada).map(resumoCopa),
        partidas:parts.map(resumoPartida)};
    }
    case 'inscrever': {
      const c=await auth(), t=await meuTimeId(c,d.time), m=await db.mundo(t.mundo_id);
      for(let k=0;k<4;k++){
        const cp=await db.copa(String(d.copa)); if(!cp) erro('Copa não encontrada.');
        if(cp.status!=='inscricoes'||agora>=cp.insc_ate) erro('As inscrições dessa copa já fecharam.');
        if(cp.privada&&cp.dono!==c.id&&String(d.codigo||'').toUpperCase().trim()!==cp.codigo) erro('Essa copa é privada. Precisa do código de convite.');
        if(cp.inscritos.some(r=>r.conta_id===c.id)) erro('Você já tem uma franquia nessa copa.');
        if(cp.inscritos.length>=cp.max) erro('A copa já está cheia.');
        if(t.elenco.length<5) erro('Sua franquia precisa de pelo menos 5 jogadores.');
        const v=cp.versao; cp.inscritos.push(refTime(t,m)); cp.versao++;
        if(await db.salvarCopa(cp,v)) return {ok:true};
      }
      erro('Tente de novo.');
    }
    case 'desinscrever': {
      const c=await auth();
      for(let k=0;k<4;k++){ const cp=await db.copa(String(d.copa)); if(!cp||cp.status!=='inscricoes') erro('Não dá mais para sair dessa copa.');
        const v=cp.versao; cp.inscritos=cp.inscritos.filter(r=>r.conta_id!==c.id); cp.versao++; if(await db.salvarCopa(cp,v)) return {ok:true} }
      erro('Tente de novo.');
    }
    case 'copa': {
      await processarOnline(db,agora);
      const cp=await db.copa(String(d.copa)); if(!cp) erro('Copa não encontrada.');
      const ps=await db.partidasDaCopa(cp.id,null);
      const {bots,...resto}=cp; return {agora,copa:resto,partidas:ps.map(resumoPartida)};
    }
    case 'partida': {
      let c=null; if(d.token) c=await db.contaPorToken(String(d.token));
      let p=await db.partida(String(d.id)); if(!p) erro('Partida não encontrada.');
      if(!p.fim && agora>=p.prox) p=await processarPartida(db,p,agora);
      const lado=c?(p.a.conta_id===c.id?'a':p.b.conta_id===c.id?'b':null):null;
      let meu=null;
      if(lado){ if(p.snap) meu=p.snap[lado]; else { const t=await db.timePorId(p[lado].time_id); if(t) meu=snapTime(t) } }
      const ord=lado?(p.ordens[lado]||[]):[], ult=ord[ord.length-1]||null;
      const {ordens,snap,bots:_b,...pub}=p;
      return {agora,partida:{...pub,snapRivais:p.snap?{a:{nome:p.snap.a.nome,elenco:p.snap.a.elenco},b:{nome:p.snap.b.nome,elenco:p.snap.b.elenco}}:null},lado,meu,ordem:ult};
    }
    case 'ordem': {
      const c=await auth();
      for(let k=0;k<4;k++){
        const p=await db.partida(String(d.partida)); if(!p) erro('Partida não encontrada.');
        const lado=p.a.conta_id===c.id?'a':p.b.conta_id===c.id?'b':null; if(!lado) erro('Essa partida não é sua.');
        if(p.fim) erro('A partida já acabou.');
        const o={t:agora};
        if(d.tat){ o.tat={}; for(const kk of ['ritmo','foco','def']) if(TAT_OK[kk].includes(d.tat[kk])) o.tat[kk]=d.tat[kk] }
        if(typeof d.auto==='boolean') o.auto=d.auto;
        if(d.el){ o.el=Object.fromEntries(POS.map(s=>[s,d.el[s]&&d.el[s]!=='R'?String(d.el[s]):null])); o.banco=(Array.isArray(d.banco)?d.banco:[]).map(String) }
        const ant=p.ordens[lado][p.ordens[lado].length-1]; if(ant){ if(!o.tat&&ant.tat) o.tat=ant.tat; if(o.auto===undefined&&ant.auto!==undefined) o.auto=ant.auto; if(!o.el&&ant.el){ o.el=ant.el; o.banco=ant.banco } }
        p.ordens[lado].push(o); if(p.ordens[lado].length>40) p.ordens[lado]=p.ordens[lado].slice(-40);
        const v=p.versao; p.versao++; if(await db.salvarPartida(p,v)) return {ok:true,vale:p.prox};
      }
      erro('Tente de novo.');
    }
    case 'desafiar': {
      const c=await auth(), t=await meuTimeId(c,d.time), alvo=await db.timePorId(String(d.alvo||''));
      if(!alvo||!alvo.conta_id) erro('Só dá para desafiar franquias de outros técnicos.');
      if(alvo.conta_id===c.id) erro('Escolha a franquia de outro técnico.');
      const pend=(await db.partidasDaConta(c.id)).filter(p=>p.tipo==='amistoso'&&!p.fim&&p.a.conta_id===c.id); if(pend.length>=5) erro('Você já tem 5 desafios em aberto.');
      if(d.liga&&alvo.mundo_id!==t.mundo_id) erro('Amistoso da liga só com times da mesma liga.');
      const [ma,mb]=[await db.mundo(t.mundo_id),await db.mundo(alvo.mundo_id)];
      const p=novaPartida({tipo:'amistoso',fase:d.liga?'Amistoso da liga':'Amistoso',a:refTime(t,ma),b:refTime(alvo,mb),inicio:proximoHorario(String(d.quando||'30'),agora),quarto:180000,aceito:false});
      if(d.liga) p.liga=t.mundo_id;
      if(String(d.quando)==='agora') p.agora=true;
      await db.inserirPartidas([p]);
      await avisar(db,[alvo.conta_id],'Você foi desafiado!',p.agora?`${c.nome} (${t.nome}) quer jogar agora contra o ${alvo.nome}. Aceita? O convite vale 10 minutos.`:`${c.nome} (${t.nome}) desafiou o ${alvo.nome} para as ${horaBRT(p.inicio)}. Aceita?`,'./?carreira');
      return {ok:true,id:p.id,inicio:p.inicio};
    }
    case 'responderDesafio': {
      const c=await auth();
      for(let k=0;k<4;k++){
        const p=await db.partida(String(d.partida)); if(!p||p.tipo!=='amistoso') erro('Desafio não encontrado.');
        if(p.b.conta_id!==c.id) erro('Esse desafio não é para você.');
        if(p.aceito||p.fim) erro('Esse desafio já foi respondido.');
        if(agora>=p.inicio) erro(p.agora?'Esse convite expirou (passou de 10 minutos).':'O horário desse desafio já passou.');
        const v=p.versao; if(d.ok){ p.aceito=true; p.status='agendada'; if(p.agora){ p.inicio=p.prox=agora+20000 } } else { p.status='recusada'; p.fim=true } p.versao++;
        if(await db.salvarPartida(p,v)){ await avisar(db,[p.a.conta_id],d.ok?'Desafio aceito':'Desafio recusado',p.agora?`${c.nome} ${d.ok?'topou. O jogo começa em 20 segundos':'recusou o jogo'}.`:`${c.nome} ${d.ok?'topou':'recusou'} o jogo das ${horaBRT(p.inicio)}.`,'./?carreira'); return {ok:true} }
      }
      erro('Tente de novo.');
    }
    case 'criarCopaPrivada': {
      const c=await auth(), nome=String(d.nome||'').trim().slice(0,40), ini=Math.round(+d.inicio||0), max=+d.max, ritmo=d.ritmo==='relampago'?'relampago':'expressa';
      if(nome.length<3) erro('Dê um nome para a copa.');
      if(![4,8,16].includes(max)) erro('A copa tem 4, 8 ou 16 times.');
      if(!(ini>=agora+10*MIN)) erro('Marque pelo menos 10 minutos para frente, para dar tempo de o pessoal se inscrever.');
      if(ini>agora+30*DIA) erro('Marque para no máximo 30 dias para frente.');
      const minhas=(await db.copasPrivadasDaConta(c.id)).filter(x=>x.dono===c.id&&x.status!=='fim'&&x.status!=='cancelada');
      if(minhas.length>=5) erro('Você já tem 5 copas privadas marcadas.');
      let codigo=''; for(let k=0;k<6;k++){ codigo=Array.from({length:6},()=>COD_LETRAS[Math.floor(Math.random()*32)]).join(''); if(!await db.copaPorCodigo(codigo)) break }
      const cp=novaCopaPrivada({nome,ritmo,max,inicio:ini,recorrente:!!d.recorrente,dono:c.id,donoNome:c.nome,codigo,n:1});
      if(d.time){ const t=await meuTimeId(c,d.time), m=await db.mundo(t.mundo_id); cp.inscritos.push(refTime(t,m)) }
      await db.criarCopaSeNaoExiste(cp); return {ok:true,id:cp.id,codigo};
    }
    case 'copaPorCodigo': {
      const cp=await db.copaPorCodigo(String(d.codigo||'').toUpperCase().trim()); if(!cp) erro('Não achei copa com esse código.');
      return {copa:resumoCopa(cp)};
    }
    case 'cancelarCopaPrivada': {
      const c=await auth();
      for(let k=0;k<4;k++){ const cp=await db.copa(String(d.copa)); if(!cp||!cp.privada) erro('Copa não encontrada.'); if(cp.dono!==c.id) erro('Só quem criou pode cancelar.');
        if(cp.status!=='inscricoes') erro('A copa já começou.'); const v=cp.versao; cp.status='cancelada'; cp.recorrente=false; cp.versao++; if(await db.salvarCopa(cp,v)) return {ok:true} }
      erro('Tente de novo.');
    }
    case 'pushInscrever': {
      const c=await auth(), sub=d.sub||{};
      if(!/^https:\/\/[^\s]{10,600}$/.test(String(sub.endpoint||''))||!sub.keys||!sub.keys.p256dh||!sub.keys.auth) erro('Assinatura de aviso inválida.');
      await db.salvarPush(c.id,{endpoint:String(sub.endpoint),keys:{p256dh:String(sub.keys.p256dh).slice(0,200),auth:String(sub.keys.auth).slice(0,100)}});
      return {ok:true};
    }
    case 'pushSair': { if(d.endpoint) await db.apagarPush(String(d.endpoint)); return {ok:true} }
    case 'pushTeste': { const c=await auth(); await avisar(db,[c.id],'Avisos ligados 🏀','É assim que vai chegar o aviso dos seus jogos.','./?carreira'); return {ok:true} }
    case 'tick': { await processarOnline(db,agora); await avisosDeInicio(db,agora); if(db.kvGet){ try{ await processarCartola(db,agora) }catch(e){ console.error('cartola',e) } } return {ok:true} }
    case 'procurar': {
      const c=await auth(), modo=d.modo==='ranqueada'?'ranqueada':'amistosa', t=await meuTimeId(c,d.time);
      if((t.elenco||[]).length<5) erro('Sua franquia precisa de pelo menos 5 jogadores.');
      const ativa=(await db.partidasDaConta(c.id)).find(p=>modoJogo(p.tipo)&&!p.fim);
      if(ativa) return {partida:ativa.id};
      const antes=await db.filaPegar(c.id);
      if(antes&&antes.partida_id){ await db.filaApagar(c.id); return {partida:antes.partida_id} }
      const m=await db.mundo(t.mundo_id);
      const eu={conta_id:c.id,time_id:t.id,modo,elo:t.elo||ELO0,desde:agora,visto:agora,partida_id:null,ref:refTime(t,m)};
      await db.filaSalvar(eu);
      const p=await casarFila(db,eu,agora); if(p){ await db.filaApagar(c.id); return {partida:p.id} }
      return {procurando:true,desde:agora,modo,naFila:(await db.filaCandidatos(modo,agora-FILA_VIVO)).length};
    }
    case 'statusFila': {
      const c=await auth(), eu=await db.filaPegar(c.id);
      if(!eu) return {procurando:false};
      if(eu.partida_id){ await db.filaApagar(c.id); return {partida:eu.partida_id} }
      await db.filaVisto(c.id,agora);
      const p=await casarFila(db,eu,agora); if(p){ await db.filaApagar(c.id); return {partida:p.id} }
      const esp=agora-eu.desde;
      if(eu.modo==='amistosa'&&esp>=BOT_APOS){
        const t=await db.timePorId(eu.time_id); if(!t){ await db.filaApagar(c.id); erro('Franquia não encontrada.') }
        const b=botParecido(t,Math.floor(Math.random()*16));
        const pb=novaPartida({tipo:'amistosa',fase:'Amistosa',a:eu.ref,b:{time_id:b.id,mundo_id:null,mundo:'',nome:b.nome,tecnico:'Bot',conta_id:null,cor1:b.cor1,cor2:b.cor2,bot:true,elo:ELO0},inicio:agora+MIN,quarto:180000});
        pb.bots={[b.id]:b};
        if(await db.filaCasar([c.id],pb.id)){ await db.inserirPartidas([pb]); await db.filaApagar(c.id); return {partida:pb.id,bot:true} }
        const de=await db.filaPegar(c.id); if(de&&de.partida_id){ await db.filaApagar(c.id); return {partida:de.partida_id} }
      }
      if(eu.modo==='ranqueada'&&esp>=RANQ_MAX){ await db.filaApagar(c.id); return {procurando:false,expirou:true} }
      return {procurando:true,desde:eu.desde,modo:eu.modo,janela:janelaElo(esp),naFila:(await db.filaCandidatos(eu.modo,agora-FILA_VIVO)).length};
    }
    case 'sairFila': {
      const c=await auth(), eu=await db.filaPegar(c.id);
      if(eu&&eu.partida_id){ await db.filaApagar(c.id); return {partida:eu.partida_id} }
      await db.filaApagar(c.id); return {ok:true};
    }
    case 'ranking': {
      const L=await db.rankingTimes(60), ms={};
      for(const t of L) if(!ms[t.mundo_id]){ const m=await db.mundo(t.mundo_id); ms[t.mundo_id]=m?m.nome:'' }
      return {times:L.map(t=>({id:t.id,nome:t.nome,tecnico:t.tecnico,conta_id:t.conta_id,cor1:t.cor1,cor2:t.cor2,div:t.div,mundo:ms[t.mundo_id],elo:t.elo||ELO0,on:t.on||{v:0,d:0},titulos:(t.titulos||[]).length,nota:notaTime(t)}))};
    }
  }
  return null;
}
async function apiTudo(db,acao,d,agora){ d=d||{}; if(db.kvGet){ const rc=await apiCartola(db,acao,d,agora); if(rc!==null) return rc }
  const r=await apiOnline(db,acao,d,agora); if(r!==null) return r;
  const x=await api(db,acao,d,agora);
  if(x&&x.avisar){ await avisar(db,[x.avisar],x.titulo,x.texto,'./?carreira'); delete x.avisar; delete x.titulo; delete x.texto }
  if(x&&x.salvar) delete x.salvar;
  return x }

// ===== Cartola NBA: escalação com jogadores reais, pontos das estatísticas dos jogos de verdade =====
// Rodada = semana da NBA (segunda a domingo, data do jogo no horário dos EUA). A escalação da rodada trava segunda às 12h de Brasília.
let _cartCache={t:0,lista:null};
const CART={orc:50,lockH:15,inicio:'2026-10-20',vagas:{G:2,F:2,C:1},cap:1.5,porTick:40,intervalo:3*60000};
const CART_POSN={G:'Armador/ala-armador',F:'Ala/ala-pivô',C:'Pivô'};
const r1=x=>Math.round(x*10)/10;
const C_DIA=86400000;
const dataET=t=>new Date(t-6*3600000).toISOString().slice(0,10);
const diaMais=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*C_DIA).toISOString().slice(0,10);
function segundaDe(d){ const t=Date.parse(d+'T00:00:00Z'), w=(new Date(t).getUTCDay()+6)%7; return new Date(t-w*C_DIA).toISOString().slice(0,10) }
const lockDe=R=>Date.parse(R+'T00:00:00Z')+CART.lockH*3600000;
const fimDe=R=>lockDe(R)+7*C_DIA-3*3600000;
function rodadaAberta(agora){ const R=segundaDe(dataET(agora)); return lockDe(R)>agora?R:diaMais(R,7) }
const rodadaAtual=agora=>diaMais(rodadaAberta(agora),-7);
function posCart(p){ const s=String(p||'').toUpperCase(); if(s==='C'||s.startsWith('C')) return 'C'; if(s.includes('F')) return 'F'; return 'G' }
const precoInicial=media=>Math.max(1.5,r1(media*0.3));
// pontuação: ponto 1, bola de 3 +0,5, rebote 1,25, assistência 1,5, roubo 2, toco 2, erro -0,5, duplo-duplo +1,5, triplo-duplo +3
function fpDe(s){ const dd=[s.pts,s.reb,s.ast,s.stl,s.blk].filter(x=>x>=10).length;
  return r1(s.pts+0.5*s.tp+1.25*s.reb+1.5*s.ast+2*s.stl+2*s.blk-0.5*s.to+(dd>=3?3:dd>=2?1.5:0)) }
function lerBox(sum){ // devolve [{id,nome,time,pos,s:{...},fp}]
  const out=[];
  for(const tm of (sum&&sum.boxscore&&sum.boxscore.players)||[]){
    const time=tm.team&&tm.team.abbreviation||'';
    for(const st of tm.statistics||[]){ const k=st.keys||[], ix=n=>k.indexOf(n);
      for(const a of st.athletes||[]){ if(a.didNotPlay||!a.stats||!a.stats.length) continue;
        const v=n=>{ const i=ix(n); return i<0?0:(parseInt(String(a.stats[i]).split('-')[0],10)||0) };
        const min=v('minutes'); if(!min) continue;
        const s={min,pts:v('points'),reb:v('rebounds'),ast:v('assists'),stl:v('steals'),blk:v('blocks'),to:v('turnovers'),tp:v('threePointFieldGoalsMade-threePointFieldGoalsAttempted')};
        out.push({id:String(a.athlete.id),nome:a.athlete.displayName,time,pos:posCart(a.athlete.position&&a.athlete.position.abbreviation),s,fp:fpDe(s)}) } }
  }
  return out;
}
const ESPN='https://site.api.espn.com/apis/site/v2/sports/basketball/nba/';

// ---------- coleta (roda no tick do servidor) ----------
async function cartolaEstado(db){ return (await db.kvGet('estado','cartola'))||{cursor:CART.inicio,ult:0,fechadas:[],desde:null} }
async function processarCartola(db,agora,forcar){
  const E=await cartolaEstado(db);
  if(!forcar&&agora-E.ult<CART.intervalo) return E;
  E.ult=agora; if(!E.desde) E.desde=rodadaAberta(agora);
  const hoje=dataET(agora), ontem=diaMais(hoje,-1);
  const jog=Object.fromEntries((await db.kvList('jogador')).map(r=>[r.id,r.dados])), mudou=new Set();
  let orc=CART.porTick;
  const datas=[ontem,hoje]; for(let k=0,d=E.cursor;k<8&&d<ontem;k++,d=diaMais(d,1)) datas.unshift(d);
  for(const d of [...new Set(datas)].sort()){
    if(orc<=0) break;
    let sb; try{ sb=await db.fetchJSON(ESPN+'scoreboard?dates='+d.replace(/-/g,'')) }catch(e){ continue }
    const evs=(sb&&sb.events)||[]; let pend=0;
    for(const ev of evs){
      const fim=ev.status&&ev.status.type&&ev.status.type.completed; if(!fim){ pend++; continue }
      if(await db.kvGet('jogo',String(ev.id))) continue;
      if(orc<=0){ pend++; continue } orc--;
      let sum; try{ sum=await db.fetchJSON(ESPN+'summary?event='+ev.id) }catch(e){ pend++; continue }
      const L=lerBox(sum); if(!L.length){ pend++; continue }
      const dET=dataET(Date.parse(ev.date)), R=segundaDe(dET), fp={}, st={};
      for(const x of L){ fp[x.id]=x.fp; st[x.id]=[x.s.pts,x.s.reb,x.s.ast,x.s.stl,x.s.blk,x.s.min];
        const p=jog[x.id]||{id:x.id,jogos:0,fpTot:0,preco:null,fixo:false};
        Object.assign(p,{nome:x.nome,time:x.time,pos:x.pos}); p.jogos++; p.fpTot=r1(p.fpTot+x.fp); if(!p.ult||dET>=p.ult) p.ult=dET;
        if(!p.fixo) p.preco=precoInicial(p.fpTot/p.jogos);
        jog[x.id]=p; mudou.add(x.id) }
      await db.kvPut('jogo',String(ev.id),{id:String(ev.id),data:dET,rodada:R,nome:ev.shortName||ev.name||'',fp,st},R);
    }
    if(d===E.cursor&&!pend&&d<ontem) E.cursor=diaMais(d,1);
  }
  if(mudou.size){ await db.kvPutMany('jogador',[...mudou].map(id=>({id,dados:jog[id]}))); _cartCache.t=0 }
  // fecha as rodadas que já terminaram
  for(let k=0;k<3;k++){
    const R=E.proxFech||E.desde; if(!R||fimDe(R)>agora||E.cursor<=diaMais(R,6)) break;
    await fecharRodada(db,R,jog,agora); E.fechadas.push(R); if(E.fechadas.length>60) E.fechadas.shift(); E.proxFech=diaMais(R,7);
  }
  E.pronto=E.cursor>=ontem;
  await db.kvPut('estado','cartola',E);
  return E;
}
async function pontosDaRodada(db,R){
  const fp={}, g={};
  for(const r of await db.kvList('jogo',R)){ for(const [id,v] of Object.entries(r.dados.fp||{})){ fp[id]=r1((fp[id]||0)+v); g[id]=(g[id]||0)+1 } }
  return {fp,g};
}
function escDe(t,R){ if(t.esc[R]) return t.esc[R]; const ks=Object.keys(t.esc).filter(k=>k<R).sort(); return ks.length?t.esc[ks[ks.length-1]]:null }
function pontosTime(esc,fp){ if(!esc) return 0; return r1(esc.ids.reduce((s,id)=>s+(fp[id]||0)*(id===esc.cap?CART.cap:1),0)) }
async function fecharRodada(db,R,jog,agora){
  const {fp,g}=await pontosDaRodada(db,R), mud=[];
  for(const [id,n] of Object.entries(g)){ const p=jog[id]; if(!p||!p.preco) continue;
    const media=p.fpTot/Math.max(1,p.jogos), porJ=fp[id]/n, novo=p.preco+(porJ-media)*0.1, ant=p.preco;
    p.preco=r1(Math.max(1.5,Math.min(p.preco*1.12,Math.max(p.preco*0.88,novo)))); p.fixo=true; p.var=r1(p.preco-ant); mud.push(id) }
  if(mud.length){ await db.kvPutMany('jogador',mud.map(id=>({id,dados:jog[id]}))); _cartCache.t=0 }
  const ts=(await db.kvList('time')).map(r=>r.dados), salvar=[];
  for(const t of ts){ const e=escDe(t,R); if(!e) continue;
    if(!t.esc[R]) t.esc[R]=e;
    t.pts[R]=pontosTime(e,fp);
    const val=r1(e.ids.reduce((s,id)=>s+((jog[id]&&jog[id].preco)||e.precos[id]||0)-(e.precos[id]||0),0));
    t.patr=r1(Math.max(5,t.patr+val)); t.hist=(t.hist||[]); t.hist.unshift({R,pts:t.pts[R],val}); if(t.hist.length>40) t.hist.length=40;
    const ks=Object.keys(t.esc).sort(); while(ks.length>6) delete t.esc[ks.shift()];
    salvar.push({id:t.conta_id,dados:t}) }
  if(salvar.length) await db.kvPutMany('time',salvar);
}

// ---------- API ----------
async function listaJogadores(db,agora){
  if(_cartCache.lista&&agora-_cartCache.t<60000) return _cartCache.lista;
  const L=(await db.kvList('jogador')).map(r=>r.dados).filter(p=>p.preco&&p.jogos>0);
  _cartCache={t:agora,lista:L}; return L;
}
async function apiCartola(db,acao,d,agora){
  if(!/^cartola/.test(acao)) return null;
  const auth=async()=>{ const c=d.token&&await db.contaPorToken(String(d.token)); if(!c) erro('Faça login de novo.'); return c };
  const meuTime=async c=>{ const r=await db.kvGet('time',c.id); if(!r) erro('Crie seu time do Cartola primeiro.'); return r };
  switch(acao){
    case 'cartolaVer': {
      const c=await auth(); if(db.fake) await processarCartola(db,agora,true);
      const E=await cartolaEstado(db), A=rodadaAberta(agora), R=rodadaAtual(agora);
      const L=await listaJogadores(db,agora), {fp:parc}=await pontosDaRodada(db,R);
      const t=await db.kvGet('time',c.id);
      const ligas=[];
      for(const lid of (t&&t.ligas)||[]){ const lg=await db.kvGet('liga',lid); if(!lg) continue;
        const membros=[]; for(const cid of lg.membros){ const x=cid===c.id?t:await db.kvGet('time',cid); if(!x) continue;
          const tot=r1(Object.entries(x.pts||{}).filter(([k])=>k>=lg.desde).reduce((s,[,v])=>s+v,0)), p=R>=lg.desde?pontosTime(escDe(x,R),parc):0;
          membros.push({nome:x.nome,tecnico:x.tecnico,cor:x.cor,total:tot,parcial:p,ult:x.hist&&x.hist[0]?x.hist[0].pts:null,patr:x.patr,eu:cid===c.id}) }
        membros.sort((a,b)=>(b.total+b.parcial)-(a.total+a.parcial));
        ligas.push({id:lg.id,nome:lg.nome,dono:lg.dono===c.id,desde:lg.desde,membros}) }
      return {agora,aberta:{R:A,lock:lockDe(A)},atual:{R,lock:lockDe(R),fim:fimDe(R)},pronto:!!E.pronto,cursor:E.cursor,
        jogadores:L.map(p=>[p.id,p.nome,p.time,p.pos,p.preco,r1(p.fpTot/p.jogos),p.jogos,p.var||0]),parciais:parc,
        meu:t?{nome:t.nome,cor:t.cor,patr:t.patr,aberta:t.esc[A]||escDe(t,A),atual:escDe(t,R),pts:t.pts,hist:(t.hist||[]).slice(0,10)}:null,ligas};
    }
    case 'cartolaCriarTime': { const c=await auth();
      if(await db.kvGet('time',c.id)) erro('Você já tem um time no Cartola.');
      const nome=String(d.nome||'').trim().slice(0,24); if(normN(nome).length<2) erro('Dê um nome para o seu time.');
      const cor=/^#[0-9a-fA-F]{6}$/.test(d.cor||'')?d.cor:'#e2621b';
      await db.kvPut('time',c.id,{conta_id:c.id,nome,tecnico:c.nome,cor,patr:CART.orc,esc:{},pts:{},hist:[],ligas:[],criado:agora});
      return {ok:true};
    }
    case 'cartolaEscalar': { const c=await auth(), t=await meuTime(c), A=rodadaAberta(agora);
      const ids=[...new Set((Array.isArray(d.ids)?d.ids:[]).map(String))], cap=String(d.cap||'');
      if(ids.length!==5) erro('Escale 5 jogadores: 2 armadores, 2 alas e 1 pivô.');
      const L=await listaJogadores(db,0), por=Object.fromEntries(L.map(p=>[p.id,p]));
      const cont={G:0,F:0,C:0}; for(const id of ids){ const p=por[id]; if(!p) erro('Jogador fora do mercado.'); cont[p.pos]++ }
      for(const k of ['G','F','C']) if(cont[k]!==CART.vagas[k]) erro(`Precisa de ${CART.vagas[k]} ${CART_POSN[k].toLowerCase()}${CART.vagas[k]>1?'es':''}.`);
      if(!ids.includes(cap)) erro('Escolha um capitão entre os 5.');
      const custo=r1(ids.reduce((s,id)=>s+por[id].preco,0)); if(custo>t.patr+1e-9) erro(`O time custa C$ ${custo} e você tem C$ ${t.patr}.`);
      t.esc[A]={ids,cap,precos:Object.fromEntries(ids.map(id=>[id,por[id].preco])),custo};
      await db.kvPut('time',c.id,t); return {ok:true,custo};
    }
    case 'cartolaCriarLiga': { const c=await auth(), t=await meuTime(c);
      const nome=String(d.nome||'').trim().slice(0,30); if(normN(nome).length<2) erro('Dê um nome para a liga.');
      if((t.ligas||[]).length>=10) erro('Você já está em 10 ligas.');
      let id; do{ id=Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('') }while(await db.kvGet('liga',id));
      await db.kvPut('liga',id,{id,nome,dono:c.id,membros:[c.id],desde:rodadaAberta(agora),criado:agora});
      t.ligas=[...(t.ligas||[]),id]; await db.kvPut('time',c.id,t); return {ok:true,codigo:id};
    }
    case 'cartolaEntrarLiga': { const c=await auth(), t=await meuTime(c);
      const id=String(d.codigo||'').toUpperCase().trim(), lg=await db.kvGet('liga',id); if(!lg) erro('Não achei liga do Cartola com esse código.');
      if(!lg.membros.includes(c.id)){ if(lg.membros.length>=40) erro('Essa liga está cheia.'); lg.membros.push(c.id); await db.kvPut('liga',id,lg) }
      if(!(t.ligas||[]).includes(id)){ t.ligas=[...(t.ligas||[]),id]; await db.kvPut('time',c.id,t) }
      return {ok:true,nome:lg.nome};
    }
    case 'cartolaSairLiga': { const c=await auth(), t=await meuTime(c), id=String(d.codigo||''), lg=await db.kvGet('liga',id);
      if(lg){ lg.membros=lg.membros.filter(x=>x!==c.id); await db.kvPut('liga',id,lg) }
      t.ligas=(t.ligas||[]).filter(x=>x!==id); await db.kvPut('time',c.id,t); return {ok:true};
    }
  }
  erro('Ação desconhecida.');
}

// ---------- dados de mentira para o modo local e os testes ----------
function fakeESPN(url,agora){
  const emb=(a,r)=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a };
  const m=/dates=(\d{8})/.exec(url), e=/event=(\w+)/.exec(url);
  const jog=LIGAS.atual.jog, times=[...new Set(jog.map(p=>p.time))].sort();
  if(m){ const d=`${m[1].slice(0,4)}-${m[1].slice(4,6)}-${m[1].slice(6)}`, base=Date.parse(d+'T23:30:00Z'); if(d<CART.inicio) return {events:[]};
    const rnd=prng(+m[1]), ts=emb(times.slice(),rnd).slice(0,8), evs=[];
    for(let i=0;i<ts.length;i+=2) evs.push({id:`${m[1]}${i}`,date:new Date(base+i*600000).toISOString(),shortName:`${ts[i]} @ ${ts[i+1]}`,status:{type:{completed:base+3*3600000<agora}},_t:[ts[i],ts[i+1]]});
    return {events:evs} }
  if(e){ const id=e[1], d=id.slice(0,8), i=+id.slice(8), rnd=prng(+d), ts=emb(times.slice(),rnd).slice(0,8), par=[ts[i],ts[i+1]], r2=prng(+id);
    return {boxscore:{players:par.map(tm=>({team:{abbreviation:tm},statistics:[{keys:['minutes','points','threePointFieldGoalsMade-threePointFieldGoalsAttempted','rebounds','assists','turnovers','steals','blocks'],
      athletes:jog.filter(p=>p.time===tm).map(p=>{ const f=(p.ovr-60)/40, g=()=>r2();
        return {athlete:{id:'f'+p.id,displayName:p.nome,position:{abbreviation:p.pos[0]==='C'?'C':p.pos[0].includes('F')?'F':'G'}},didNotPlay:false,
          stats:[String(Math.round(18+f*18)),String(Math.round(f*26*(0.6+g()*0.8))),`${Math.round(f*3*g())}-6`,String(Math.round(2+f*8*g())),String(Math.round(1+f*7*g())),String(Math.round(g()*3)),String(Math.round(g()*2)),String(Math.round(g()*(p.pos[0]==='C'?3:1)))]} })}]}))}} }
  return {};
}

globalThis.__cestaApi=apiTudo;
