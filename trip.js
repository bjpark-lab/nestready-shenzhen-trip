const $=s=>document.querySelector(s),main=$('main'),family=location.pathname.includes('/family/')
const urls=["https://www.skyscanner.co.kr/transport/flights/sela/szx/270109/270112/itinerary/H4sIAAAAAAAA_-Py4_Lh4uLisDQ1Mzc2M7UU4ubiNDSyMDOzNDC2kOLmeM0vwCjBqcChwa8E53BrSGqx6RobAdUZQWkrZgtjUwdGLwYukHnIZgghGQ4zj0eBSUNSCc5h0zDCZp4FyDwAtka9x6AAAAA=?adultsv2=1&cabinclass=economy&childrenv2=&ref=home&rtn=1&outboundaltsenabled=false&inboundaltsenabled=false&duration=690&stops=!oneStop,!twoPlusStops&airlines=!-31883,!-31880,!-32690,!-32439,!-32442,!multiple","https://www.skyscanner.co.kr/transport/flights/sela/szx/270109/270112/itinerary/H4sIAAAAAAAA_-Py5fLm4uLisDQ1Mzc2M7UU4ubiNDSyMDOzNDC2kOLmeM0vwCjBqcCroavECeMIarHpGhuZGFsaQWkrFmMDSwMHRi8GLn8uXy5kI4SQzIYZx6PAocGvBOfwaChjM9DCEmQgAG8rNdSgAAAA?adultsv2=1&cabinclass=economy&childrenv2=&ref=home&rtn=1&outboundaltsenabled=false&inboundaltsenabled=false&duration=690&stops=!oneStop,!twoPlusStops"]
const early=new URLSearchParams(location.search).get('flight')!=='B'
const root=family?'../':'./',query=early?'?flight=A':'?flight=B'
$('.brand').href=root+query
$('#mode').href=root+'family/'+query
$('.tags').innerHTML='<span>4일 일정</span><span>인천 ↔ 선전</span><span>호텔 '+(early?'2박 + 새벽 귀국':'3박')+'</span>'
$('.hero').insertAdjacentHTML('afterend','<div class="switcher"><a class="'+(early?'active':'')+'" href="?flight=A"><b>A · 대한항공</b><small>11:25 도착 · 02:25 귀국편</small></a><a class="'+(!early?'active':'')+'" href="?flight=B"><b>B · 중국남방항공</b><small>17:00 도착 · 08:15 귀국편</small></a></div>')
const paths={plane:'M2 11l8 2 8-9q5-4 3 2l-7 9 2 7-3 1-4-6-5 1-2-2 4-2z',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M17 4q6 4 0 7 M18 15q5 1 4 6',calendar:'M3 5h18v16H3z M3 10h18M8 3v4m8-4v4M7 14h2m3 0h2m-7 3h2',pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',copy:'M8 8h13v13H8zM4 16H2V2h14v2',case:'M3 7h18v14H3z M8 7V3h8v4M3 12Q12 17 21 12M12 12v4',wallet:'M21 8H4q-3-2 0-4h14v4M3 7v14h18V8m0 5h-6v4h6',check:'M4 3h16v18H4zM7 12l4 4 6-7',lab:'M3 21V8l7 4V8l7 4 1-9h3v18zM7 17h1m4 0h1m4 0h1'}
const icon=k=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
if(family){$('#mode').href=root+query;$('#mode').innerHTML=icon('calendar')+'상세 일정';$('h1').textContent='선전 여행 한눈에';$('nav').hidden=true;$('nav').style.display='none'}
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const data={
hotel:['전계호텔 화신역점','全季酒店(深圳华强北华新地铁站店) 华强北路4014号长盛大厦','화창베이 숙소 후보 · 1/9 입실, 1/12 퇴실'],
air:['선전 바오안공항','深圳宝安国际机场T3航站楼','국제선 탑승 터미널은 발권 후 확인'],
dji:['DJI 만하점','DJI大疆授权体验店 华强北曼哈店','만하 A동 1층 · 늦으면 일요일로 이동'],
robot:['룽강 로봇 거리','龙岗机器人街区 星河WORLD','10호선 야바오역 B출구 · 6S 매장별 운영시간 확인'],
parts:['로봇 부품 매장','星河WORLD 机器人零部件超市','센서와 그리퍼, 교체 부품 비교'],
mall:['글로벌 로봇 선정센터','华强北曼哈数码广场','만하광장 2층 · 입구에서 全球机器人选品中心 문의'],
seg:['SEG 전자시장','赛格电子市场','카메라 모듈과 추론 장치의 가격·전력 비교'],
hw:['화창전자세계','华强电子世界 深圳一店','관심 제품의 모델명과 지원 형식 기록'],
inno:['INNO100','深圳湾文化广场北馆L1层 INNO100','북관 1층 동북문 · 매일 10~22시, 자유 관람'],
park:['선전 인재공원','深圳人才公园','선전만 야경을 보며 산책'],
lab:['Dimension Labs','南山区留仙大道3370号南山智园三期崇文园区3号楼10楼','예약 승인 필요 · 광학 검사와 자동 초점 시연 요청'],
hik:['Hikrobot 선전 지사','南山区科技南路18号深圳湾科技生态园11栋A座1208','방문 승인과 시연 장소 확인 후 이동'],
zd:['즈다 로봇 체험관','光明区中集智园大厦E301 智达机器人','외국인 개인 입장 사전 확인 · 평일 09~18시'],
flag:['DJI 플래그십','深圳欢乐海岸 大疆旗舰店','시연 가능 시 가림 뒤 추적 복구 관찰']}
const days=[['토','선전 도착','인천 · 바오안 · 화창베이','인천에서 13:45 출발해 선전 17:00 도착 예정이에요. 호텔에 짐을 풀고 근처에서 저녁을 먹어요.'],['일','로봇과 전자상가','룽강 · 화창베이 · 선전만','로봇 매장과 전자상가를 둘러보고 선전만에서 야경을 봐요.'],['월','제조 AI 탐방','검사 장비 · 제조 현장','승인을 받으면 검사 장비와 생산라인을 보고, 아니면 전자상가와 체험 매장을 둘러봐요.'],['화','인천 귀국','바오안 · 인천','선전 08:15 출발, 인천에 한국 시간 12:35 도착 예정이에요. ']]
const schedule=[
[['09:00','인천공항으로 출발','공항까지 이동 시간과 도로 상황 확인'],['10:45','인천공항 도착','출국 수속 · 발권 후 터미널 확인'],['13:45','인천 ICN → 선전 SZX','중국남방항공 직항 · 4시간 15분'],['17:00','선전 도착','입국 심사와 수하물 수령 후 18:15 디디 탑승 목표','air'],['19:15','호텔 체크인','18시 이후 도착 시 객실이 풀릴 수 있어 호텔에 미리 연락하세요','hotel'],['20:30','DJI 제품 구경','입국이 늦어지면 바로 숙소에서 휴식','dji'],['21:30','화창베이 야경','22:30 호텔 복귀','hotel']],
[['08:00','화창베이 딤섬','09:10 룽강으로 이동'],['10:00','로봇 6S 매장','로봇팔의 물체 인식과 파지 동작 관찰','robot'],['11:20','AI 6S 매장과 부품 거리','12:40 점심 후 13:30 화창베이로 복귀','parts'],['14:30','글로벌 로봇 선정센터','산업용과 서비스용 로봇 비교','mall'],['15:30','SEG 전자시장','지원하는 추론 모델과 동시 처리 채널 수 질문','seg'],['17:00','화창전자세계','18:00 난산구로 출발','hw'],['19:00','INNO100','레이저 가공·3D 프린팅과 AI 제품 체험','inno'],['20:30','저녁과 선전만 산책','22:30 호텔 복귀 목표','park']],
[],
[['04:30','기상과 짐 확인','전날 저녁에 차량과 탑승 터미널 확인'],['04:45','체크아웃 · 공항 이동','디디 이용, 05:40 도착 목표','air'],['08:15','선전 SZX → 인천 ICN','중국남방항공 직항 · 3시간 20분'],['12:35','인천공항 도착','한국 시각 기준'],['15:00','귀가','예상 귀가 시각']]]
const plans=[
[['09:30','화창베이 조사','일요일에 못 본 카메라와 부품 비교','seg'],['12:00','점심과 이동','난산구로 이동'],['14:00','카메라 추적 기능 체험','즈다 방문이 승인되면 이 일정 대신 광밍구로 이동','flag'],['16:30','선전만 산책','전날 놓친 INNO100 방문 가능','park']],
[['08:00','조식 · 09시 난산구 출발','방문 담당자와 출입 장소 재확인'],['10:00','광학 검사 실험실','자동 초점과 결함 대비 시연 · 11:30 질의응답','lab'],['12:00','점심 · 생산시설 이동','공장 위치가 멀면 오전 방문을 생략'],['14:00','SMT·AOI 생산라인','17시까지 견학 희망 · 주선사가 확인한 주소로만 이동']],
[['10:00','광학 검사 시연','개인 방문 승인을 받은 경우에만 입장','lab'],['12:00','난산구 점심','오후 면담 시간 확인'],['14:00','머신비전 기술 상담','지사 방문이 불가능하면 DJI 체험으로 변경','hik'],['16:00','DJI 플래그십','제품 체험과 질의응답','flag']]]
if(early){
data.hotel[2]='화창베이 숙소 후보 · 1/9 입실, 1/11 퇴실 · 짐 보관 확인'
days[0][3]='동탄역에서 8837번 첫차를 타고 인천 T2로 가요. 08:15 출발해 선전 11:25 도착, 디디로 13:00~13:20쯤 호텔에 도착할 예정이에요.'
days[1][3]='룽강 로봇 거리와 선전만의 AI 체험 매장을 둘러봐요.'
days[2][3]='아침에 체크아웃하고 짐을 맡길 계획이에요. 견학 또는 매장 방문 후 짐을 찾아 밤 10시 공항으로 출발해요.'
days[3][3]='화요일 새벽 02:25 선전 출발, 한국 시간 06:50 인천 도착 예정이에요.'
schedule[0]=[['04:00','동탄역 정류장 도착','포스코더샵·롯데캐슬 공항 방면(36465)'],['04:10','8837번 첫차 탑승','04:10~04:15 예상 · 예매한 승차권 시각 우선'],['06:05','인천공항 T2 도착 예상','06:05~06:10 예상 · 도착 즉시 수하물 위탁 및 출국 수속'],['08:15','KE835 · 인천 → 선전','대한항공 직항 · 한국 시각'],['11:25','선전 바오안공항 도착','중국 현지 시각 · 입국 심사와 수하물 수령에 약 1시간 배정','air'],['12:25','전계호텔 화신역점으로 이동','디디 호출·대기 포함 약 35~55분 예상. 지하철은 11호선 机场 → 福田에서 3호선 환승 → 华新 하차 후 도보 약 4분. 총 55~70분 예상.','hotel'],['13:00','호텔 도착 · 짐 보관과 점심','디디 기준 13:00~13:20 예상 · 월요일 밤 짐 회수 가능 여부 확인. 입실은 14시부터이므로 방이 준비되지 않으면 저녁에 체크인하세요.'],['14:30','글로벌 로봇 선정센터','만하광장 2층','mall'],['15:30','DJI 체험','추적 기능 시연 문의','dji'],['16:30','전자상가 탐방','카메라와 추론 장치 비교','seg'],['18:30','저녁과 휴식','체크인을 미뤘다면 호텔에 18시 이후 도착을 미리 알리세요.','hotel']]
schedule[1].splice(3,3,['13:30','룽강에서 난산구로','점심 후 이동 · 전날 놓친 매장이 있다면 화창베이 경유'],['15:00','선전만 산책과 카페','일몰 전 산책','park'],['17:00','INNO100','3D 프린팅·AI 기기 체험','inno'],['19:00','저녁과 휴식','내일 퇴실할 짐 정리','hotel'])
schedule[1].length=7
schedule[1][2][2]='12:40 점심 후 난산구 이동'
days[1][2]='룽강 · 난산 · 선전만'
schedule[3]=[['00:00','국제선 출국 수속','전날 밤 도착 · 12일 새벽 항공편 주의','air'],['02:25','KE838 · 선전 → 인천','대한항공 직항 · 호텔 추가 숙박 없음'],['06:50','인천 도착','한국 시각 · 수하물 수령 후 귀가']]
}else{schedule[0][2][1]='CZ3090 · 인천 → 선전';schedule[3][2][1]='CZ3089 · 선전 → 인천'}
const outward=early?'04:00 동탄역 정류장 도착 · 04:10~04:15경 8837번 첫차 탑승 예정 · 인천 T2 06:05~06:10 도착 예상. 08:15 비행기라 도착하면 바로 출국 수속을 진행해요.':'동탄역 08:20 전후 추천 · T1 약 09:55~10:00 도착 예상. 다음 편은 08:50 전후로 10:25~10:30 도착 예상이에요.'
const inbound=early?'06:50 착륙 후 T2 교통센터 지하 1층 38번 · 08:15 목표, 다음 08:30 / 08:50':'12:35 착륙 후 T1 1층 8B 구역 · 14:05 목표, 다음 14:25 / 14:40'
if(!early)schedule[0].splice(0,2,['08:10','동탄역 정류장 도착','포스코더샵·롯데캐슬 공항 방면'],['08:20','8837번 인천공항행','정확한 시각은 예매표 기준'],['09:55','인천공항 T1 도착 예상','교통 상황에 따라 변동 · 13:45 출발'])
if(!early)schedule[3].pop()
schedule[3].push([early?'08:15':'14:05','8837번 동탄역행 후보',inbound])
days[3][3]+=' '+(early?'08:15':'14:05')+' 동탄역행 버스를 탈 예정이에요.'
const read=(k,d='')=>{try{return localStorage.getItem('sz27'+k)??d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem('sz27'+k,v)}catch{say('이 브라우저에서 저장할 수 없어요')}}
let timer;function say(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2300)}
const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+'</a>'
const copy=(k,label='중국어 복사')=>'<button data-copy="'+k+'">'+icon('copy')+label+'</button>'
const loc=k=>'<div class="cn" lang="zh">'+data[k][1]+'</div><div class="tools">'+link('https://uri.amap.com/search?keyword='+encodeURIComponent(data[k][1])+'&city=深圳&view=map',icon('pin')+'고덕지도')+copy(k)+'</div>'
const bagQuestion='您好！请问我可以在2027年1月11日早上7点半退房后，免费寄存一个行李箱，当天晚上9点取走吗？需要提前预约吗？谢谢！'
const bagInfo=()=>'<details open><summary>1/11 퇴실 후 짐 보관 · 21시 회수</summary><div><p>전계호텔 화신역점은 무료 짐 보관과 24시간 프런트를 안내해요. 퇴실 당일 21시 수령은 미확인이라 체크인할 때 먼저 물어보세요.</p><p class="cn" lang="zh">'+bagQuestion+'</p><div class="tools">'+copy('bag','중국어 문의 복사')+link('https://www.trip.com/hotels/shenzhen-hotel-detail-129895244/ji-hotel/','호텔 안내')+'</div><br><h3>대안 · 화창베이역 C출구</h3><p>호텔 앞 화신역과 다른 역이에요. 途简单은 C출구 약 45m, 매일 08:30~22:00. 하루 한 개당 캐리어 20위안, 배낭 10위안이에요. 전날 예약해 상세 주소를 확인하고 08:30에 맡긴 뒤 21:00에 찾으세요. 여권과 귀중품은 직접 소지하세요.</p><p>存知己도 C출구 약 30m, 매일 09:00~22:00예요. 오전 견학이 있다면 늦을 수 있어요. 두 업체 모두 예약 후 매장 위치를 확인하세요.</p><div class="tools">'+link('https://www.toojd.com/marker_2652.html','途简单 · 08:30')+link('https://www.cunzj.com/shop/8690186','存知己 · 09:00')+'</div><p class="note">더 일찍 맡겨야 한다면 화창베이역 안 QR 보관함도 있어요. 빈칸과 이용 가능 시간은 현장 확인이 필요해요. 24시간 요금 상한은 30위안이에요.</p><div class="tools">'+link('https://qh.sz.gov.cn/en/news/content/post_12808003.html','선전시 보관함 안내')+'</div></div></details>'
const busInfo=(i)=>'<details open><summary>8837번 · '+(i===0?'동탄역에서 인천공항':'인천공항에서 동탄역')+'</summary><div><p>'+(i===0?outward:inbound)+'</p><p class="note">'+(i===0?'포스코더샵·롯데캐슬 공항 방면(36465). 04:00은 호수자이 기점이에요. 12/26 예매 조회 자료는 04:10·08:20·08:50, 다른 시간표는 04:15·08:25·08:55로 5분 차이가 있어요. 승차권의 출발 시각보다 10분 먼저 도착하세요.':'입국 심사와 짐 찾기가 끝난 뒤 탈 수 있는 편을 선택하세요. 승차홈은 당일 표시를 확인하세요.')+'</p><p class="note">2026.12.26 공개 시간표 기준 · 1월 운행과 잔여석은 미확정</p><div class="tools">'+link('https://airportbusguide.com/ko/routes/8837','정류장 시간표')+link('https://www.bustago.or.kr/','버스타고')+link('https://www.buspia.co.kr/subpage/bus/air_info.php?route=19','운수사')+'</div></div></details>'
const panel=s=>'<section class="panel">'+s+'</section>', btn=(i,c='')=>'<button class="day '+c+'" data-day="'+i+'"><div class="date"><strong>1/'+(9+i)+'</strong>'+days[i][0]+'요일</div><div><b>'+days[i][1]+'</b><small>'+days[i][family?3:2]+'</small></div></button>'
const nav=['일정표','장소','견학 문의','경비','준비물'],icons=['calendar','pin','lab','wallet','check']
const topLine=(a,b)=>'<div class="row"><h2>'+a+'</h2><span class="warn">'+b+'</span></div>'
let plan=+read('plan','0')
function timeline(i){
let rows=i===2?[...plans[plan],['18:00','탐방 결과 정리','관찰한 내용과 업체 설명을 구분해 기록'],['19:30','저녁 · 귀국 준비','차량 확인 후 22시 취침','hotel']]:schedule[i]
if(early&&i===2)rows=[['07:30','퇴실 후 짐 맡기기','호텔이 21시 수령을 허용할 때만 맡기기 · 불가 시 08:30 화창베이역 C출구 보관소','hotel'],...plans[plan].map(r=>r[0]==='08:00'?['08:00','조식과 이동 준비','외부 보관소 이용 시 08:30에 맡기고 바로 출발']:r),['18:30','저녁과 자유 시간','화창베이에서 식사와 마지막 쇼핑'],['21:00','맡긴 짐 회수','호텔 또는 예약한 보관소에서 수령 · 여권은 직접 소지'],['22:00','공항으로 출발','23:15 도착 목표 · 12일 02:25 항공편','air']]
return '<div class="eyebrow">DAY 0'+(i+1)+'　·　1월 '+(9+i)+'일 '+days[i][0]+'요일</div>'+topLine(days[i][1],['항공·숙소 미예약','운영시간 확인','방문 승인 필요','미발권'][i])+(i===2?'<select aria-label="월요일 동선" id="plan">'+['공개 매장 중심 · 기본','실험실 + 공장 · 승인 시','실험실 + 기업 상담 · 승인 시'].map((s,j)=>'<option value="'+j+'" '+(j===plan?'selected':'')+'>'+s+'</option>').join('')+'</select><p class="note">동선 선택은 예약과 별개예요. 견학 문의에서 연락처를 확인하세요.</p>':'')+(i===0||i===3?busInfo(i):i===2&&early?bagInfo():'')+'<div class="timeline">'+rows.map(([t,a,b,k])=>'<div class="entry"><time>'+t+'</time><div class="track"></div><div class="event"><h3>'+a+'</h3><p>'+b+'</p>'+(k?loc(k):'')+'</div></div>').join('')+'</div>'}
const sites=[
['Dimension Labs','광학 검사 · 10:00–11:30 희망','https://www.dimension-labs.com/laboratory?id=9','sales@dimension-labs.com','무료 시연 예약 운영 · +86 755 8600 9521 · 한국인 개인 1명 가능 여부 문의','lab'],
['SZ Hardware Hub','SMT · 자동 광학 검사 · 14:00–17:00 희망','https://szhardwarehub.com/factory-tour','','유료 조율 · 실제 가동, AOI 포함 여부, 영어 통역, 이동·총비용 확인'],
['Hikrobot','산업용 머신비전 · 대안','https://www.hikrobotics.com/','hikrobot@hikrobotics.com','선전 지사에서 산업용 카메라와 결함 검사 시연이 가능한지 확인','hik'],
['Orbbec','3D 카메라 · 대안','https://www.orbbec.com/','business@orbbec.com','선전 데모 가능 장소 및 영어 담당자 문의'],
['FUNTEK','디스플레이 제조 · 대안','https://www.funtek.com.cn/factory-tour/','sales@funtek.com.cn','평일 예약제 · 1.5~3시간 · 개인 방문 수락 여부와 검사 공정 문의'],
['가오쥐 드론 공장','드론 생산 · 대안','https://static.nfnews.com/content/202604/23/c12363820.html','','+86 199 2491 8168 · 단체 합류 및 생산라인 가동 확인']]
const texts={zh:'您好！我是一名韩国游客，想以个人身份于2027年1月11日（周一）参观贵公司的公开展示区域。我对工业机器视觉、自动光学检测及缺陷检测感兴趣。请问可以接待持韩国护照的个人访客（1人）吗？当天能否安排技术演示？请告知可预约时间、具体地址、费用以及是否提供英语讲解。本次为个人学习，不代表公司，也不涉及采购。谢谢！',en:'Hello, I am a solo visitor from South Korea traveling in a personal capacity. Could you arrange an English-guided visit to a working SMT line in Shenzhen on Monday, January 11, 2027, preferably 14:00–17:00? I am especially interested in AOI and false-call review. I am not visiting on behalf of a buyer. Please confirm whether a solo visitor is eligible, the meeting point, production schedule, registration requirements, total price including interpretation and transport, and cancellation terms.'}
const cost=early?[['대한항공 왕복 참고가',574054],['전계호텔 2박 VAT 포함',186102],['식비',150000],['현지 이동',100000],['국내 공항 이동',60000],['통신·보험',30000],['체험·기타',80000]]:[['중국남방항공 왕복',388000],['전계호텔 3박',270534],['식비',150000],['현지 이동',100000],['국내 공항 이동',60000],['통신·보험',30000],['체험·기타',80000]]
const won=x=>x.toLocaleString('ko-KR')+'원'
const flight='https://www.google.com/travel/flights?q=Flights%20from%20ICN%20to%20SZX%20on%202027-01-09%20returning%202027-01-12%20nonstop&curr=KRW&hl=ko',hotel='https://www.booking.com/hotel/cn/quan-ji-shen-zhen-hua-qiang-bei-ti-yu-zhong-xin-jiu-dian.html?checkin=2027-01-09&checkout=2027-01-12&group_adults=1&no_rooms=1&group_children=0&selected_currency=KRW'
const todo=[early?'호텔 21시 수령 확인 또는 외부 보관소 예약':'호텔 18시 이후 도착 사전 연락','항공권 발권 · 수하물과 터미널 확인','호텔 예약 · 취소 기한과 여권 체크인 확인','1월 11일 방문 가능 여부 문의','업체 답변에 맞춰 월요일 동선 선택','여권 · 입국 요건 · 여행자보험 확인','알리페이 · 위챗 · 디디 · 고덕지도 준비','데이터 로밍 또는 eSIM 준비','충전기 · 어댑터 · 보조배터리 챙기기','숙소와 방문지 주소 오프라인 보관','월요일 저녁에 귀국 차량 확인','8837 왕복 시간·좌석 및 터미널 재확인']
const checks=()=>todo.map((s,i)=>'<label><input type="checkbox" data-t="'+i+'" '+(read('t'+i)==='1'?'checked':'')+'><span>'+s+'</span></label>').join('')
function render(){
let [tab,d]=location.hash.slice(1).split('-').map(Number);tab=nav[tab]?tab:0;d=days[d]?d:0
if(family){main.innerHTML='<div class="stack family">'+panel(topLine('4일 일정','예약 전 계획')+'<p class="note">한국이 선전보다 한 시간 빨라요. 날짜를 누르면 상세 일정이 열려요.</p>')+days.map((_,i)=>btn(i)).join('')+panel('<h3>8837번 공항버스</h3><p>'+outward+'</p><p>'+inbound+'</p><small>예매 전 참고 시각 · 실제 승차권 우선</small>')+(early?bagInfo():'')+panel('<h3>전계호텔 화신역점 '+(early?'2박':'3박')+' 예정</h3>'+loc('hotel'))+'<div class="tools"><button onclick="window.print()">인쇄 · PDF 저장</button></div></div>';return}
$('nav').innerHTML=nav.map((s,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'on':'')+'" aria-pressed="'+(i===tab)+'">'+icon(icons[i])+s+'</button>').join('')
if(tab===0)main.innerHTML='<div class="grid"><aside class="days">'+days.map((_,i)=>btn(i,i===d?'on':'')).join('')+'</aside>'+panel(timeline(d))+'</div>'
if(tab===1)main.innerHTML='<div class="stack"><h2>중국어 주소와 지도</h2><div class="duo">'+Object.entries(data).map(([k,[a,,b]])=>panel('<h3>'+a+'</h3><p class="note">'+b+'</p>'+loc(k))).join('')+'</div><div class="tools">'+link('https://www.sz.gov.cn/en_szgov/aboutsz/whatson/content/post_12940287.html','선전시 관광 안내')+link('https://inno100.ai/visit','INNO100')+link('https://www.zd7s.com/visit','즈다 예약')+'</div></div>'
if(tab===2)main.innerHTML='<div class="stack">'+panel(topLine('1월 11일 월요일','전부 미승인')+'<p>오전 실험실과 오후 생산라인을 우선 문의해요. 공장이 멀면 생산라인 한 곳에 집중하세요.</p><p class="note">개인 방문으로 문의하고, 회신에서 출입·촬영 범위와 최종 주소를 확인하세요.</p><div class="tools"><button data-day="2">월요일 일정 보기</button></div>')+Object.entries(texts).map(([k,s])=>'<details><summary>'+(k==='zh'?'중국어 기업 방문 문의문':'영문 생산라인 견학 문의문')+'</summary><div>'+s+'<div class="tools">'+copy(k,'문의문 복사')+'</div></div></details>').join('')+'<div class="duo">'+sites.map(([a,b,u,m,n,k])=>panel('<h3>'+a+'</h3><b>'+b+'</b><p class="note">'+n+'</p><div class="tools">'+link(u,'방문 정보')+(m?link('mailto:'+m,m):'')+'</div>'+(k?loc(k):''))).join('')+'</div>'+panel('<h3>현장 질문과 관찰 메모</h3><p>오검출은 누가 검수하나요? 검수 결과는 재학습에 반영되나요? 카메라별 모델과 추론 장치는 어떻게 구성하나요?</p><textarea aria-label="관찰 메모" placeholder="직접 본 내용과 업체 설명을 나눠 기록하세요."></textarea><small>이 브라우저에만 저장돼요.</small>')+'</div>'
if(tab===3)main.innerHTML=panel('<h3>항공과 호텔 비교</h3><p>A · 대한항공과 호텔 2박 약 760,156원<br>B · 중국남방항공과 호텔 3박 약 658,534원</p><p class="note">A는 첫날 5시간 35분 일찍 도착해요. 숙박비를 반영하면 101,622원 차이예요. 수하물과 변경 조건은 결제 전에 확인하세요.</p>')+'<br>'+'<div class="duo">'+panel('<div class="eyebrow">1인 예상 경비</div><div class="line total"><b>기본 합계</b><b>'+won(cost.reduce((a,b)=>a+b[1],0))+'</b></div>'+cost.map(([k,v])=>'<div class="line">'+k+'<b>'+won(v)+'</b></div>').join('')+'<label><input type="checkbox" id="tour" '+(read('tour')==='1'?'checked':'')+'><span>견학 예비비 30~40만원 포함</span></label><b id="sum"></b><p class="note">견학비는 개인 예산이며 업체 견적은 미정이에요.</p>')+'<div class="stack">'+panel(topLine(early?'항공·숙소 약 760,156원':'항공·숙소 658,534원','미예약')+'<p class="note">2026.12.26 스카이스캐너·Booking.com 1인 조회가. A는 Mytrip, B는 하나투어 기준이며 중국남방항공 직판은 388,100원이에요. 숙박비는 조식 제외, 부가세 6% 포함 환산액이에요.</p><h3>'+(early?'대한항공 KE835 · KE838</h3><p>1/9 인천 08:15 → 선전 11:25<br>1/12 선전 02:25 → 인천 06:50':'중국남방항공 CZ3090 · CZ3089</h3><p>1/9 인천 13:45 → 선전 17:00<br>1/12 선전 08:15 → 인천 12:35')+'</p><div class="tools">'+link(urls[early?0:1],'스카이스캐너')+link(flight,'구글 항공편')+'</div>')+panel('<h3>전계호텔 화신역점</h3><p>'+(early?'1/9~11 · 2박 · 11일 밤 9시 15분 짐 회수 가능 여부 확인':'1/9~12 · 퀸룸 3박 · 18시 이후 도착 사전 연락 필수')+'</p><div class="tools">'+link(early?hotel.replace('checkout=2027-01-12','checkout=2027-01-11'):hotel,'객실 가격 확인')+'</div>'+loc('hotel'))+'</div></div>'
if(tab===4)main.innerHTML=(early?bagInfo():'')+'<div class="stack">'+panel(topLine('출발 전 체크리스트','<span id="count"></span>')+'<small>체크 결과는 현재 브라우저에만 저장돼요.</small>'+checks())+'</div>'
if($('textarea'))$('textarea').value=read('memo')
update()}
function update(){if($('#count'))$('#count').textContent=document.querySelectorAll('[data-t]:checked').length+' / '+todo.length;if($('#sum'))$('#sum').textContent=$('#tour').checked?(early?'총 1,480,156~1,580,156원':'총 1,378,534~1,478,534원'):'견학비 별도'}
function focusPanel(){scrollTo(0,scrollY+$('nav').getBoundingClientRect().top)}
document.onclick=async e=>{let b=e.target.closest('button');if(!b)return;let {tab,day,copy:k}=b.dataset;if(k){let s=k==="bag"?bagQuestion:texts[k]||data[k][1];try{await navigator.clipboard.writeText(s);say('복사했어요')}catch{prompt('아래 내용을 복사하세요',s)}}else if(day!==undefined||tab!==undefined){let h='#'+(tab??0)+'-'+(day??0);if(family)location.href=root+query+h;else{location.hash=h;focusPanel()}}}
document.onchange=e=>{let a=e.target;if(a.id==='plan'){plan=Number(a.value);save('plan',plan);render()}if(a.dataset.t!==undefined)save('t'+a.dataset.t,+a.checked);if(a.id==='tour')save('tour',+a.checked);update()}
document.oninput=e=>{if(e.target.tagName==='TEXTAREA')save('memo',e.target.value)}
window.onhashchange=()=>{render();focusPanel()};render();if(!family&&location.hash)focusPanel()
