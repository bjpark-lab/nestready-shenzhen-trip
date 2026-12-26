const $=s=>document.querySelector(s),main=$('main'),family=location.pathname.includes('/family/')
const paths={plane:'M2 11l8 2 8-9q5-4 3 2l-7 9 2 7-3 1-4-6-5 1-2-2 4-2z',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M17 4q6 4 0 7 M18 15q5 1 4 6',calendar:'M3 5h18v16H3z M3 10h18M8 3v4m8-4v4M7 14h2m3 0h2m-7 3h2',pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',copy:'M8 8h13v13H8zM4 16H2V2h14v2',case:'M3 7h18v14H3z M8 7V3h8v4M3 12Q12 17 21 12M12 12v4',wallet:'M21 8H4q-3-2 0-4h14v4M3 7v14h18V8m0 5h-6v4h6',check:'M4 3h16v18H4zM7 12l4 4 6-7',lab:'M3 21V8l7 4V8l7 4 1-9h3v18zM7 17h1m4 0h1m4 0h1'}
const icon=k=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>'
const copy=(k,label='중국어 복사')=>'<button data-copy="'+k+'">'+icon('copy')+label+'</button>'
const loc=k=>'<div class="cn" lang="zh">'+data[k][1]+'</div><div class="tools">'+link('https://uri.amap.com/search?keyword='+encodeURIComponent(data[k][1])+'&city=深圳&view=map',icon('pin')+'고덕지도')+copy(k)+'</div>'
const panel=s=>'<section class="panel">'+s+'</section>'
const won=x=>x.toLocaleString('ko-KR')+'원'
const data={expo:['전시장','深圳国际会展中心（宝安）'],airport:['공항','深圳宝安国际机场']}
const shows=[
 ['VisionChina','https://www.nepconasia.com/en-gb/bandaoti/vc2027.html','산업용 카메라와 조명','같은 결함 샘플에서 노출과 조명을 바꾸면 검출 결과가 어떻게 달라질까?','在同一个样品上，改变曝光和光源会如何影响检出率？'],
 ['NEPCON ASIA','https://www.nepconasia.com/','전자 제조와 자동 광학 검사(AOI)','작업자가 오검출을 정정하면 다음 모델 학습에 어떻게 반영될까?','人工复判后的误报样本如何用于模型再训练？']
]
const days=[
 ['수','선전 도착','출국 · VisionChina','아침 인천 출발을 목표로 해요. 선전에 도착하면 연락하고, 입장이 가능하면 전시장을 둘러본 뒤 숙소로 이동해요.',[
 ['아침','인천 → 선전','오전 직항을 우선 검토. 발권 후 터미널과 8837번 동탄역 출발 시각을 맞춘다.'],
 ['도착 후','바오안 숙소에 짐 맡기기','입국과 수하물 수령 후 이동. 체크인 전 보관 여부를 예약할 때 확인한다.','airport'],
 ['오후','VisionChina 먼저 둘러보기','당일 입장 마감 전 도착하면 출입증을 받고 시연 부스를 표시한다. 늦으면 내일 오전부터 시작한다.','expo'],
 ['저녁','숙소 체크인 · 가족에게 연락','내일 볼 카메라와 검사 장비 부스를 각각 두 곳씩 고른다.']]],
 ['목','두 전시 집중 참관','머신비전 · 생산라인 검사','오전과 오후 모두 바오안 전시장에서 보내요. 저녁에 숙소로 돌아와 연락하고 다음 날 귀국 시간을 공유할게요.',[
 ['오전','VisionChina · 영상 취득','카메라와 조명 조합을 비교하고, 라인스캔과 면스캔에서 놓치기 쉬운 결함을 물어본다.','expo'],
 ['점심','전시관 이동','배치도에서 NEPCON 전시관과 출입 조건을 확인한다.'],
 ['오후','NEPCON ASIA · 검사 자동화','AOI 시연에서 불량 판정 → 작업자 재검 → 재학습 과정을 확인한다.'],
 ['마감 전','후보 장비 다시 보기','동일 해상도와 채널 수에서 촬영부터 판정까지 걸리는 시간을 비교한다.'],
 ['저녁','가족에게 연락 · 귀국 준비','자료를 정리하고 공항 이동 시간과 체크아웃을 확인한다.']]],
 ['금','한국으로 귀가','선전 → 인천','아침에 체크아웃하고 공항으로 이동해요. 인천 도착 후 귀가 예상 시간을 다시 알릴게요. 금요일 저녁 귀가가 목표예요.',[
 ['아침','체크아웃 · 공항 이동','전시 재방문 없이 귀국 우선. 발권 시각에 맞춰 차량을 예약한다.','airport'],
 ['낮','선전 → 인천','금요일 저녁까지 귀가할 수 있는 주간 직항을 우선 검토한다.'],
 ['도착 후','귀가 시간 공유','입국 후 터미널별 8837번 시간과 좌석을 확인하고 가족에게 연락한다.']]]
]

const prefix='sz-oct27:'
function read(k){try{return localStorage.getItem(prefix+k)||''}catch{return ''}}
function save(k,v){try{localStorage.setItem(prefix+k,v)}catch{$('#toast').textContent='이 브라우저에서 저장할 수 없어요.'}}
const todo=['8월 · 가족과 일정 및 필요한 도움 상의','9월 · 최종 참석 여부 결정','항공편과 공항 이동편 확정','바오안 전시장 인근 2박 예약','VisionChina 해외 관람객 등록 확인','NEPCON ASIA 입장 등록과 출입증 확인','여권 및 입국 요건 확인','개장 시간과 전시관 배치도 저장','가족에게 항공편과 숙소 공유']
const nav=['일정표','이동','전시 노트','경비','준비물']
const budget=[['왕복 항공',50],['숙소 2박',30],['식비·교통',20],['통신·기타',5]]
const date=i=>'<div class="date">10월<strong>'+(27+i)+'</strong>'+days[i][0]+'</div>'
const stack=a=>'<div class="stack">'+a.join('')+'</div>'
const links='<div class="tools">'+shows.map(s=>link(s[1],s[0]+' ↗')).join('')+'</div>'
const venue=panel('<h2>바오안 국제전시장</h2><p>Shenzhen World Exhibition & Convention Center · 두 전시 모두 이곳에서 열려요. 푸톈 전시장과 구분하세요.</p>'+loc('expo')+links)
$('nav').insertAdjacentHTML('beforebegin','<div class="intro"><b>VisionChina × NEPCON ASIA</b><small>바오안 국제전시장 · 항공·숙소 미예약</small></div>')
function render(){
 const [a,b]=location.hash.slice(1).split('-').map(Number)
 const tab=nav[a]?a:0,d=days[b]?b:0
 if(family){
 $('nav').style.display='none'
 main.innerHTML='<div class="family">'+stack([
 panel('<h2>수요일 출국 · 금요일 저녁 귀가 목표</h2><p>아직 검토 중인 일정이에요. 8월에 가족과 상의하고 9월에 결정할 예정이에요. 숙소는 전시장 근처에서 2박을 계획하고 있어요.</p><p class="note">선전은 한국보다 1시간 느려요. 선전 저녁 7시는 한국 저녁 8시예요.</p>'),
 ...days.map((s,i)=>'<div class="day">'+date(i)+'<div><b>'+s[1]+'</b><small>'+s[3]+'</small></div></div>'),venue])+'</div>'
 return
 }
 $('nav').innerHTML=nav.map((s,i)=>'<button data-go="'+i+'" aria-pressed="'+(i===tab)+'" class="'+(i===tab?'on':'')+'">'+icon(['calendar','pin','lab','wallet','check'][i])+s+'</button>').join('')
 if(tab===0)main.innerHTML='<div class="grid"><aside class="days">'+days.map((s,i)=>'<button data-go="0-'+i+'" aria-pressed="'+(i===d)+'" class="day '+(i===d?'on':'')+'">'+date(i)+'<div><b>'+s[1]+'</b><small>'+s[2]+'</small></div></button>').join('')+'</aside>'+panel('<div class="eyebrow">DAY 0'+(d+1)+'　·　10월 '+(27+d)+'일 '+days[d][0]+'요일</div><div class="row"><h2>'+days[d][1]+'</h2><span class="warn">예정 동선</span></div><div class="timeline">'+days[d][4].map(([t,h,p,k])=>'<div class="entry"><time>'+t+'</time><div class="track"></div><div class="event"><h3>'+h+'</h3><p>'+p+'</p>'+(k?loc(k):'')+'</div></div>').join('')+'</div>'+links)+'</div>'
 if(tab===1)main.innerHTML=stack([venue,panel('<h2>선전 바오안공항 ↔ 전시장 인근</h2><p>숙소 후보는 전시장까지 걸을 수 있거나 셔틀이 있는 곳으로 좁힌다. 전시관 번호가 나오면 가까운 출입구를 기준으로 차량 목적지를 정한다.</p>'+loc('airport')),panel('<h2>항공과 숙소</h2><p>10월 27일 오전 출국, 29일 낮 귀국이 목표. 공항버스는 항공편을 정한 뒤 예매한다.</p><div class="tools">'+link('https://www.skyscanner.co.kr/transport/flights/icn/szx/271027/271029/','왕복 항공 검색')+link('https://www.booking.com/searchresults.ko.html?ss=Shenzhen+World+Exhibition+Convention+Center&checkin=2027-10-27&checkout=2027-10-29&group_adults=1&no_rooms=1','2박 숙소 검색')+'</div>')])
 if(tab===2)main.innerHTML=stack([...shows.map(([s,u,h,p,q],i)=>{data[i]=[s,q];return panel('<div class="eyebrow">'+s+'</div><h2>'+h+'</h2><p>'+p+'</p><div class="cn">'+q+'</div><div class="tools">'+copy(i)+link(u,'공식 안내 ↗')+'</div>')}),panel('<h2>현장 메모</h2><p class="note">이 브라우저에만 저장돼요.</p><textarea aria-label="현장 메모" data-key="memo" placeholder="업체 · 시연 조건 · 관찰한 결과 · 추가 확인할 점"></textarea>')])
 if(tab===3)main.innerHTML=panel('<h2>2박 3일 예상 경비</h2><p class="note">계획용 예시 금액이에요. 실제 견적이 나오면 만원 단위로 수정하세요.</p>'+budget.map(([s,v],i)=>'<label class="line">'+s+' (만원)<input type="number" min="0" step="any" class="money" data-key="cost'+i+'" value="'+v+'"></label>').join('')+'<div class="line total">예상 합계<b id="sum"></b></div>')
 if(tab===4)main.innerHTML=panel('<div class="row"><h2>출발 전 확인</h2><b id="count"></b></div>'+todo.map((s,i)=>'<label><input type="checkbox" data-key="check'+i+'"><span>'+s+'</span></label>').join('')+'<p class="note">체크는 이 브라우저에만 저장되며 가족용 페이지에는 공유되지 않아요.</p>')
 document.querySelectorAll('[data-key]').forEach(el=>{const v=read(el.dataset.key);if(el.type==='checkbox')el.checked=v==='1';else if(v)el.value=v})
 update()
}
function update(){
 if($('#count'))$('#count').textContent=document.querySelectorAll(':checked').length+' / '+todo.length
 if($('#sum'))$('#sum').textContent=won(Math.round([...document.querySelectorAll('.money')].reduce((n,x)=>n+Math.max(0,Number(x.value)),0)*10000))
}
document.oninput=({target:t})=>{if(t.dataset.key){save(t.dataset.key,t.type==='checkbox'?Number(t.checked):t.value);update()}}
document.onclick=async e=>{
 const t=e.target.closest('button');if(!t)return
 if(t.dataset.go)location.hash=t.dataset.go
 if(t.dataset.copy){const v=data[t.dataset.copy][1];try{await navigator.clipboard.writeText(v);$('#toast').textContent='복사했어요';setTimeout(()=>$('#toast').textContent='',1700)}catch{prompt('복사할 내용',v)}}
}
window.onhashchange=()=>{render();if(!family)scrollTo(0,main.offsetTop-$('nav').offsetHeight-14)}
render()
