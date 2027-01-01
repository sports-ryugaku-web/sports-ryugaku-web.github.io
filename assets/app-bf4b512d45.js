 
var __D=window.__D||{},__DF={"GEO":"d-geo-8ab9abe668.js","ATH":"d-ath-9e38e59e97.js","JGEO":"d-jgeo-9ac4e41888.js","JO":"d-jo-8530230304.js","TRK":"d-trk-7f5fe9c60a.js","TMX":"d-tmx-c80653d472.js","SCHX":"d-schx-44551fda98.js","ORGX":"d-orgx-6c44fcb58f.js","SP4":"d-sp4-947672c51a.js","GW":"d-gw-201e10c6fa.js","GU":"d-gu-84d59830df.js","SCH":"d-sch-1e89b0690f.js","UNIX":"d-unix-98e0e5eca0.js","UNIM":"d-unim-5c2d1db37e.js","UNIC":"d-unic-a2092784d1.js","MONEY_U":"d-money_u-8fb45b9b98.js","ENG":"d-eng-4fc1f76ec6.js","PROS":"d-pros-c7e433e17c.js","CARS":"d-cars-b84576668d.js","STF":"d-stf-015d5e25b3.js","UTZ":"d-utz-d37cdc3f72.js","GST":"d-gst-70072d315b.js"},__DB=document.currentScript.src.replace(/[^/]*$/,"");
function __lz(n){Object.defineProperty(window,n,{get(){if(!(n in __D)){const x=new XMLHttpRequest();x.open("GET",__DB+__DF[n],false);try{x.send()}catch(e){}
 if(x.status===200)(0,eval)(x.responseText);else{let r;try{r=sessionStorage.getItem("__dr");sessionStorage.setItem("__dr","1")}catch(e){r=1}if(!r)location.reload();throw new Error("データを読めませんでした："+n)}}return __D[n]}})}
addEventListener("load",()=>setTimeout(()=>{try{sessionStorage.removeItem("__dr")}catch(e){}const q=Object.keys(__DF).filter(n=>!(n in __D));(function nx(){const n=q.shift();if(!n)return;if(n in __D)return nx();const s=document.createElement("script");s.src=__DB+__DF[n];s.onload=s.onerror=nx;document.head.appendChild(s)})()},300));

 
const TABS=[{id:"story",jp:"データで見る",sj:"データ"},{id:"timeline",jp:"経緯"},{id:"factcheck",jp:"ファクトチェック",sj:"検証"},{id:"outlook",jp:"見通し"},{id:"sources",jp:"引用元"}];

const SRC=[
 {id:"hr",k:"p1",short:"H.R.10351 本文",title:"H.R. 10351（TEAM USA Act）法案本文｜GovInfo",url:"https://www.govinfo.gov/content/pkg/BILLS-119hr10351ih/html/BILLS-119hr10351ih.htm",m:"20%上限・10人未満のチームは1人まで・毎年の報告・2029年7月1日発効"},
 {id:"hrapi",k:"p1",short:"H.R.10351 審議経過",title:"H.R. 10351 の提出者・審議経過・関連法案｜Congress.gov API",url:"https://api.congress.gov/v3/bill/119/hr/10351",m:"提出・付託の3件のみ。上院の同一法案 S. 5392（Husted）"},
 {id:"rules",k:"p1",short:"下院議事運営委 S.4668",title:"S. 4668 Protect College Sports Act の修正案一覧｜House Rules Committee",url:"https://rules.house.gov/bill/119/s-4668",m:"修正案#18（Walberg・Harris）＝TEAM USA Actと同じ内容（状態は「提出」のまま）。12月10日、最初のルール（H.Res.1692）は205対220で否決。12月14日、2つ目のルール（H.Res.1698）を8対4で報告。採択扱いの修正案#63の要約に「adds the Team USA Act」"},
 {id:"s4668",k:"p1",short:"S.4668 本文",title:"S. 4668 Protect College Sports Act of 2026 法案本文｜GovInfo",url:"https://www.govinfo.gov/content/pkg/BILLS-119s4668is/xml/BILLS-119s4668is.xml",m:"2026年6月2日 Cruz 議員ほかが提出"},
 {id:"hear",k:"p1",short:"下院教育労働委 日程",title:"下院教育労働委員会 公聴会日程（2026年9月16日）",url:"https://edworkforce.house.gov/calendar/",m:"高等教育・労働力開発小委員会「Who Gets the Scholarship?」"},
 {id:"fr",k:"p1",short:"連邦官報 2026-14439",title:"DHS最終規則「duration of status」の廃止｜連邦官報 91 FR 44976",url:"https://www.govinfo.gov/content/pkg/FR-2026-07-17/html/2026-14439.htm",m:"2026年7月17日公示。F・Jの在留を課程の長さまで、最長4年に"},
 {id:"ncaa",k:"p1",short:"NCAA 年齢基準",title:"Division I adopts age-based eligibility model｜NCAA.org",url:"https://www.ncaa.org/news/division-i-adopts-age-based-eligibility-model/",m:"2026年6月23日承認"},
 {id:"ncaa2",k:"p1",short:"NCAA 資格センター",title:"Division I age-based eligibility rules｜NCAA Eligibility Center",url:"https://www.ncaa.org/eligibility-center/division-i-age-based-eligibility-rules/",m:"5年の時計がいつ始まるか"},
 {id:"nixon",k:"news",short:"Nixon Peabody",title:"Federal court vacates DHS rule replacing duration of status｜Nixon Peabody（2026年11月17日）",url:"https://www.nixonpeabody.com/insights/alerts/2026/11/17/federal-court-vacates-dhs-rule-replacing-duration-of-status-for-f-j-and-i-nonimmigrants",m:"法律事務所の解説。11月16日に規則全体を無効に"},
 {id:"nafsa",k:"news",short:"NAFSA",title:"Legal defense: duration of status｜NAFSA",url:"https://www.nafsa.org/legal-defense-DS",m:"原告団体の一つ。訴訟の経過"},
 {id:"aip",k:"news",short:"AIP",title:"Court temporarily blocks rule ending duration of status｜AIP",url:"https://www.aip.org/fyi/court-temporarily-blocks-rule-ending-duration-of-status-for-international-students",m:"9月14日の差し止め"},
 {id:"ihe",k:"news",short:"Inside Higher Ed",title:"How will new student visa rules impact athletics?｜Inside Higher Ed（2026年7月28日）",url:"https://www.insidehighered.com/news/students/athletics/2026/07/28/how-will-new-student-visa-rules-impact-athletics",m:"NCAAの5年枠と在留4年のずれ。留学生はNCAA全体の約4%、D1では7%"},
 {id:"opb",k:"news",short:"OPB",title:"Senate passes Protect College Sports Act｜OPB（2026年9月29日）",url:"https://www.opb.org/article/2026/09/29/senate-passes-protect-college-sports-act-bill-s-future-unclear/",m:"上院で77対22で可決"},
 {id:"rc",k:"news",short:"CQ-Roll Call 12/4",title:"College sports bill enters red zone with House vote scheduled next week｜CQ-Roll Call（2026年12月4日）",url:"https://rollcall.com/2026/12/04/college-sports-bill-enters-red-zone-with-house-vote-scheduled-next-week",m:"下院は来週、上院を通った法案を採決。規則（rule）による審議。下院独自の改訂版は見送り"},
 {id:"roll364",k:"p1",short:"下院 採決の記録 Roll 364",title:"Roll Call 364｜S. 4668 On Passage｜Clerk of the U.S. House（2026年12月15日）",url:"https://clerk.house.gov/Votes/2026364",m:"S.4668（修正版）の可決：賛成218・反対205（共和191・21、民主26・184、無所属1・0）。12月15日 午後8時38分（米東部時間）"},
 {id:"a63",k:"p1",short:"修正案#63 本文",title:"Amendment to S. 4668 offered by Mr. Walberg（修正案#63の本文、2026年12月13日付）｜House Rules Committee",url:"https://amendments-rules.house.gov/amendments/S4668_MA_xml261214093258434.pdf",m:"Sec.128：各代表チームの公式ロスターの20%まで（10人未満のチームは1人まで）。米国籍・永住者でない人、外国のオリンピック・パラリンピック委員会から支援を受けた人を数える。2029年7月1日発効、2029-30年度から"},
 {id:"clk15",k:"p1",short:"下院 本会議の記録 12/15",title:"Tuesday December 15th 2026｜House Republican Cloakroom（本会議の記録）",url:"https://repcloakroom.house.gov/floor/tuesday-december-15th-2026/",m:"H.Res.1698（S.4668の審議ルール）：previous question 212対211（Roll no. 360）、ルール本体 213対211で可決（Roll no. 361）。法案本体は218対205で可決（Roll no. 364）"},
 {id:"yh15",k:"news",short:"Yahoo Sports 12/15",title:"After slew of modifications, the Protect College Sports Act bill is back up for a House vote｜Yahoo Sports（2026年12月15日）",url:"https://sports.yahoo.com/college-football/article/after-slew-of-modifications-the-protect-college-sports-act-bill-is-back-up-for-a-house-vote--but-it-faces-an-uphill-climb-142506888.html",m:"手続きの採決が通れば、最終の採決は同じ日の午後8時ごろ（米東部時間）の予定。修正版には留学生をロスターの20%までとする上限。下院で可決されれば上院の再承認が必要"},
 {id:"rc14",k:"news",short:"CQ-Roll Call 12/14",title:"Overtime for college sports bill as Rules Committee tees up return to floor｜CQ-Roll Call（2026年12月14日）",url:"https://rollcall.com/2026/12/14/overtime-for-college-sports-bill-as-rules-committee-tees-up-return-to-floor",m:"議事運営委が8対4で新しいルール。修正版に20%上限。本会議は火曜（12月15日）の見込み。上院の共和党指導部は修正版を取り上げない考えと報道"},
 {id:"sdp16",k:"p1",short:"上院 本会議の記録 12/16",title:"Wednesday, December 16, 2026｜U.S. Senate Daily Press（上院記者席の本会議の記録）",url:"https://www.dailypress.senate.gov/wednesday-december-16-2026/",m:"午後11時56分、Thune 院内総務が S.4668 の下院の修正に同意する動議を取り上げ、クローチャーを申し立て、修正の枠を埋めた（fill the tree）"},
 {id:"sdp17",k:"p1",short:"上院 本会議の記録 12/17",title:"Thursday, December 17, 2026｜U.S. Senate Daily Press（上院記者席の本会議の記録）",url:"https://www.dailypress.senate.gov/thursday-december-17-2026/",m:"水曜に申し立てたクローチャーの一覧に S.4668（下院の修正に同意する動議）。12月17日は農業法案のクローチャー可決（92対7）。次の採決は未定"},
 {id:"sdp18",k:"p1",short:"上院 本会議の記録 12/18",title:"Friday, December 18, 2026｜U.S. Senate Daily Press（上院記者席の本会議の記録）",url:"https://www.dailypress.senate.gov/friday-december-18-2026/",m:"12月18日に採決できる状態になったクローチャーの一覧で、S.4668（下院の修正に同意する動議）は判事3人・指名103件の一括に続く5番目。12月18日中（午後11時15分の散会まで）に S.4668 の採決はない。午後10時19分、人事103件の一括のクローチャーを51対44で可決（討論の時間は土曜午前2時から数える）"},
 {id:"sdp19",k:"p1",short:"上院 本会議の記録 12/19〜20",title:"Saturday, December 19 – Sunday, December 20, 2026｜U.S. Senate Daily Press（上院記者席の本会議の記録）",url:"https://www.dailypress.senate.gov/saturday-december-19-2026/",m:"12月20日午前0時30分（米東部時間）に人事の一括（S.Res.979）を50対47で承認。午前1時10分からの採決で、S.4668 の下院の修正に同意する動議のクローチャーを71対27で可決。午前1時46分、同意の動議を71対27で可決し、S.4668 が上院を通過"},
 {id:"const17",k:"p1",short:"合衆国憲法 第1条第7節",title:"The Constitution of the United States: A Transcription｜National Archives（米国立公文書館）",url:"https://www.archives.gov/founding-docs/constitution-transcript",m:"大統領は、法案が届いてから10日以内（日曜を除く）に戻さなければ、署名したのと同じく成立する。ただし議会の閉会で戻せないときは成立しない"},
 {id:"bs24",k:"p1",short:"議会の公式データ S.4668",title:"Bill Status：S. 4668（119th Congress）｜米政府出版局 GovInfo",url:"https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s4668.xml",m:"12月30日21時50分（協定世界時）の更新分。最新の動きは12月21日「上院の可決を下院に通知」。大統領に提出・成立の記録はない"},
 {id:"enr",k:"p1",short:"S.4668 確定版の本文",title:"S. 4668 Enrolled Bill（上院・下院が可決し、大統領に送る確定版の本文）｜GovInfo",url:"https://www.govinfo.gov/content/pkg/BILLS-119s4668enr/html/BILLS-119s4668enr.htm",m:"第128条：各代表チームの公式ロスターの20%まで（10人未満のチームは1人まで）、2029年7月1日発効。大学をNCAAに限る定めはない"},
 {id:"dmn24",k:"news",short:"Dallas Morning News 12/24",title:"Protect College Sports Act hangs one group of athletes out to dry｜The Dallas Morning News（Jefferson City News Tribune 掲載、2026年12月24日）",url:"https://www.newstribune.com/news/2026/dec/24/protect-college-sports-act-hangs-one-group-of/",m:"NHLは「次の議会と協力し、この定めの適切な変更を求める」と声明。大学テニスの団体（ITA）は上限に強く反対。いま在籍している選手を除く定めはないと報道"},
 {id:"ncaab28",k:"p1",short:"NCAA 12/28",title:"DI Board of Directors takes first steps toward implementing PCSA｜NCAA（2026年12月28日）",url:"https://www.ncaa.org/news/di-board-of-directors-takes-first-steps-toward-implementing-pcsa/",m:"D1理事会が、法案の成立に備えた当面の扱いを決定。法案は1月上旬に成立する見込みと説明"},
 {id:"ap29",k:"news",short:"AP通信 12/29",title:"Trump to sign Protect College Sports Act into law on Monday｜AP通信（ESPN 掲載、2026年12月29日）",url:"https://www.espn.com/college-sports/story/_/id/50912697/protect-college-sports-act-signed-law-monday",m:"ホワイトハウスは、大統領が1月4日にイーストルームの式典で署名する予定だと明らかにした"},
 {id:"aa27",k:"news",short:"Awful Announcing 12/27",title:"Donald Trump opts for White House ceremony over on-site CFP signing of PCSA｜Awful Announcing（2026年12月27日）",url:"https://awfulannouncing.com/college-football/donald-trump-not-expected-protect-college-sports-act.html",m:"Yahoo Sports の記者の話として、署名は1月4日にホワイトハウスで行う見込み（暫定）と報道"},
 {id:"adn28",k:"news",short:"Anchorage Daily News 12/28",title:"How will the Protect College Sports Act affect Alaska universities?｜Anchorage Daily News（2026年12月28日）",url:"https://www.adn.com/sports/2026/12/28/how-will-the-protect-college-sports-act-affect-alaska-universities/",m:"クルーズ議員は声明で、上限の定めは、始まる前に次の議会で適切に調整されると確信していると述べた"},
 {id:"chi27",k:"news",short:"College Hockey Insider 12/27",title:"College hockey coaches continue to react to the international athlete cap in the PCSA｜College Hockey Insider（2026年12月27日）",url:"https://www.collegehockeyinsider.com/p/college-hockey-coaches-continue-to",m:"クーンズ議員が Front Office Sports に、大学全体で30%までとする案や撤廃を挙げ、1月中、遅くとも3月までに見直したいと話した"},
 {id:"globe26",k:"news",short:"The Boston Globe 12/26",title:"Mark the Protect College Sports Act as one in the win column for NCAA president Charlie Baker｜The Boston Globe（2026年12月26日）",url:"https://www.bostonglobe.com/2026/12/26/sports/christopher-gasper-ncaa-protect-college-sports-act-charlie-baker/",m:"NCAAのベーカー会長は、上限はNCAAが求めたものではないとし、見直される可能性に期待を示した"},
 {id:"edw32",k:"p1",short:"連邦最高裁 1932年の判決",title:"Edwards v. United States, 286 U.S. 482 (1932)｜Cornell Legal Information Institute",url:"https://www.law.cornell.edu/supremecourt/text/286/482",m:"議会が最終的に閉会したあとでも、法案が届いてから10日以内（日曜を除く）に大統領が署名すれば成立する"},
 {id:"alaz24",k:"news",short:"Alaz Law 12/24",title:"Duration of Status (D/S) After the 2026 Vacatur｜Alaz Law（2026年12月24日時点の解説）",url:"https://www.alazlaw.com/blog/duration-of-status-2026-f1-j1-explained/",m:"11月16日の判決への控訴は12月24日時点で記録なし。控訴の期限は判決から60日（2027年1月中旬）"},
 {id:"dnn21",k:"news",short:"Dakota News Now 12/21",title:"Protect College Sports Act draws both praise and concern from Midwest colleges｜Dakota News Now（2026年12月21日）",url:"https://www.dakotanewsnow.com/2026/12/22/protect-college-sports-act-draws-both-praise-concern-midwest-colleges/",m:"NAIAのカンファレンス（GPAC）が、20%上限の入学者数や出場の機会への影響を心配し、NAIA本部などと議員への働きかけを続けると声明"},
 {id:"cnn24",k:"news",short:"CNN 12/24",title:"A new restriction on international athletes is sending shock waves through college sports｜CNN（Yahoo Sports 掲載、2026年12月24日）",url:"https://sports.yahoo.com/college-sports/articles/restriction-international-athletes-sending-shock-150021068.html",m:"与野党の議員が上限の見直しに前向き。クルーズ議員は、少なくともアイスホッケーの問題は直すと発言"},
 {id:"eex20",k:"news",short:"ESPN 12/20（解説）",title:"Now that the Protect College Sports Act has passed, what does it actually do?｜ESPN（2026年12月20日）",url:"https://www.espn.com/college-sports/story/_/id/50820581/protect-college-sports-act-explained",m:"留学生の上限は2029年7月1日から。強い反発があるため、それまでに法律から外される可能性もあると報道"},
 {id:"espn20",k:"news",short:"ESPN 12/20",title:"Senate passes Protect College Sports Act; NCAA calls it 'huge win'｜ESPN（2026年12月20日）",url:"https://www.espn.com/college-sports/story/_/id/50835734/senate-passes-protect-college-sports-act-ncaa-calls-huge-win",m:"上院は12月20日未明に71対27で可決し、法案は大統領へ。ホワイトハウスは近く署名する意向と報道。NCAAのベーカー会長は歓迎の声明"},
 {id:"yh20",k:"news",short:"Yahoo Sports 12/20",title:"After Senate passage of modified 'Protect College Sports Act,' here's what you need to know｜Yahoo Sports（2026年12月20日）",url:"https://sports.yahoo.com/college-football/article/after-senate-passage-of-modified-protect-college-sports-act-heres-what-you-need-to-know-about-whats-in-the-bill-064613411.html",m:"大統領の署名で成立。1月1日に署名する見込みと報道。留学生の上限20%は2029年から"},
 {id:"wvva19",k:"news",short:"WVVA（WDBJ7掲載）12/18",title:"Senate expected to vote on college sports overhaul this weekend｜WVVA（WDBJ7 掲載、2026年12月18日米東部時間）",url:"https://www.wdbj7.com/2026/12/19/senate-expected-vote-college-sports-overhaul-this-weekend/",m:"上院は週末に下院の修正版を採決する見込み。下院はクリスマス明けまで休会で、上院がさらに修正すると1月3日までの成立は難しい"},
 {id:"cq17",k:"news",short:"CQ-Roll Call 12/17",title:"College sports bill finds House end zone — but Senate clock is ticking｜CQ-Roll Call（Jefferson City News Tribune 掲載、2026年12月17日）",url:"https://www.newstribune.com/news/2026/dec/17/college-sports-bill-finds-house-end-zone-but/",m:"Thune 院内総務は採決を約束しておらず、合意がなければ週末まで日程が埋まっていると発言。Cruz 委員長は下院の修正に異論なしと発言"},
 {id:"fos10",k:"news",short:"Front Office Sports 12/10",title:"Protect College Sports Act Fails in House Ahead of New Congress｜Front Office Sports（2026年12月10日）",url:"https://frontofficesports.com/article/protect-college-sports-act-fails-in-house-congress-start-over/",m:"審議のルールが205対220で否決。共和党の12人が反対"},
 {id:"bgov",k:"news",short:"Bloomberg Government 12/4",title:"House Leaders Plan Vote on College Sports Bill Without Changes｜Bloomberg Government（2026年12月4日）",url:"https://news.bgov.com/bloomberg-government-news/house-leaders-plan-vote-on-college-sports-bill-without-changes",m:"上院の法案を修正なしで採決する方針（関係者2人の話）"},
 {id:"wex",k:"news",short:"Washington Examiner",title:"Protect College Sports Act faces House amendments as deadline nears｜Washington Examiner（2026年12月2日）",url:"https://www.washingtonexaminer.com/news/house/4819192/protect-college-sports-act-house-amendments-deadline-nears/",m:"下院採決は12月7日の週が目標。年末休会は下院12月17日・上院12月18日の見込み"},
 {id:"legis",k:"news",short:"Legis1",title:"International college athletes hearing weighs 20% cap｜Legis1",url:"https://legis1.com/news/international-college-athletes-hearing-weighs-20",m:"9月16日の公聴会と証人"},
 {id:"nn",k:"news",short:"NewsNation",title:"TEAM USA Act would cap international athletes｜NewsNation",url:"https://www.newsnationnow.com/us-news/sports/team-usa-act-college-sports-tennis/amp/",m:"20%は法案の提案。留学生アスリートは約2万5千人（NCAA調べ）"},
 {id:"des",k:"news",short:"Deseret News",title:"Surprising change that's disrupting this college sport｜Deseret News（2025年11月20日）",url:"https://www.deseret.com/sports/2025/11/20/nil-changing-the-game-for-colleges-universties/",m:"上位3校の出場21人中18人が外国出身。出場者の外国人比率 男子43%・女子38%（LetsRun集計を引用）"},
 {id:"tfn",k:"news",short:"Track & Field News",title:"2025 NCAA XC: All-Americans by nationality｜Track & Field News（2025年11月24日）",url:"https://trackandfieldnews.com/?p=157043",m:"上位40人のうち国際選手 男子29人・女子25人"},
 {id:"wiki25",k:"news",short:"Wikipedia 2025大会",title:"2025 NCAA Division I Cross Country Championships｜Wikipedia",url:"https://en.wikipedia.org/wiki/2025_NCAA_Division_I_Cross_Country_Championships",m:"2025年11月22日、ミズーリ州コロンビア"},
 {id:"ai",k:"news",short:"Athletics Illustrated",title:"Habtom Samuel wins NCAA Championships｜Athletics Illustrated",url:"https://athleticsillustrated.com/habtom-samuel-wins-ncaa-championships-oklahoma-takes-the-team-title/",m:"男子上位16人のうちアメリカ人は3人"},
 {id:"rbr",k:"news",short:"RunBlogRun",title:"Alabama women, New Mexico men take first-ever NCAA cross country titles｜RunBlogRun（2026年11月）",url:"https://www.runblogrun.com/2026/11/alabama-women-new-mexico-men-take-first-ever-ncaa-cross-country-titles.html",m:"2026年11月21日、インディアナ州テレホート"},
 {id:"mh",k:"news",short:"Marathon Handbook",title:"NCAA Cross Country Championships results｜Marathon Handbook",url:"https://marathonhandbook.com/ncaa-mens-cross-country-championships-results/",m:"2026年大会の個人・団体結果"},
 {id:"lr",k:"news",short:"LetsRun",title:"The end of the 28-year-old freshman: inside the NCAA's new age cap｜LetsRun（2026年7月）",url:"https://www.letsrun.com/news/2026/07/the-end-of-the-28-year-old-freshman-inside-the-ncaas-new-age-cap/",m:"本文は取得できず、検索結果の要約で確認"},
 {id:"dw",k:"op",short:"Daily Wire",title:"America First? Not at NCAA cross country｜Daily Wire（2026年11月24日）",url:"https://www.dailywire.com/news/america-first-not-at-ncaa-cross-country-where-kenyan-led-schools-ran-off-with-titles",m:"主張のはっきりした媒体。議事堂前の集会の報道"},
 {id:"ss",k:"op",short:"Sport & State",title:"America First? Not at NCAA Cross Country Championships｜Sport & State（2026年11月24日）",url:"https://sportandstate.com/2026/11/24/america-first-not-at-ncaa-cross-country-championships-where-schools-led-by-kenyans-ran-off-with-mens-womens-titles/",m:"主張のはっきりした媒体"}
];

const SUMMARY={
 title:"「NCAAで留学生の人数制限が始まる」は、まだ事実ではない",
 lead:"NCAAが自分で決めたルールではありません。米議会に「各チームの留学生を20%までにする」法案が出ていて、12月20日までに、この上限を組み込んだ大学スポーツの大きな法案が上院・下院とも可決され、大統領の署名を待っています。",
 stamp:"未成立",
 verdict:"人数制限は、議会を通りましたが、まだ成立していません（1月1日の時点で大統領は<span class='nw'>未署名</span>）。成立しても、適用は<span class='nw'>2029-30</span>年度からです。",
 stats:[
  {lb:"法案の上限",v:"20",u:"%",nt:"各チームの公式ロスターのうち、留学生が占めてよい割合。10人未満のチームは1人まで"},
  {lb:"施行予定日（成立すれば）",v:"2029",u:"年7月1日",nt:"<span class='nw'>2029-30</span>年度から適用"},
  {lb:"2025年 男子上位40人の国際選手",v:"29",u:"人",nt:"オールアメリカン40人のうち（Track & Field News調べ）"},
  {lb:"上院の可決（12月20日）",v:"71",u:"対27",nt:"下院（12月15日、218対205）と同じ中身。大統領が署名すると成立"}
 ],
 why:"長距離、とくにクロスカントリーは、上位を留学生が占める割合が目立って高い種目です。2026年の全米選手権でも、上位を留学生が多く占めました。そのため、人数制限の話はまずこの種目で語られます。ただし法案の上限は、クロスカントリーに限らず、すべての競技のチームにかかります。",
 bars:[
  {lb:"2025年 男子 上位40人のうち国際選手",txt:"29 / 40人（72.5%）",pct:72.5,cap:20},
  {lb:"2025年 女子 上位40人のうち国際選手",txt:"25 / 40人（62.5%）",pct:62.5,cap:20},
  {lb:"2025年 男子 出場者のうち外国出身",txt:"112 / 261人（43%）",pct:43,cap:20,red:1},
  {lb:"2025年 女子 出場者のうち外国出身",txt:"99 / 262人（38%）",pct:38,cap:20,red:1}
 ],
 barsNote:"赤い縦線が法案の上限20%の位置です。ただし法案は大会の出場者ではなく、チームの公式ロスター全体に対する割合で数えます。この棒は話題の大きさを示すもので、そのまま上限と比べられる数字ではありません。",
 barsSrc:["tfn","des"],
 three:[
  ["NCAAのルールではない","NCAAには、国籍で人数を制限する規則は見当たりません。制限は議会の法案（TEAM USA Act）の中身です。"],
  ["議会は通過、大統領の署名はまだ","12月15日、20%上限（TEAM USA Act）を加えた修正版が、218対205で下院を通り、12月20日、上院も71対27で同じ中身を可決しました。大統領が署名すると成立します。1月1日の時点で、まだ署名していません。"],
  ["在留4年の規則は、裁判所が無効と判断","留学生の在留を4年までにする国の規則は、11月16日に裁判所が無効と判断しました（政府が控訴したという報道は、1月1日時点で見当たりません）。NCAAは年齢による新しい資格ルールを決めています。"]
 ]
};

const TL_LEAD="年齢の問題をきっかけに広がった議論が、国の法案と規則、裁判にまで広がりました。日付は一次資料で確かめたものを優先し、報道だけのものはそう書いています。";
const LAW=["法案・規則","law"],TALK=["議論・発言","un"];
const TL=[
 {era:"2024〜2025年　きっかけ"},
 {d:"秋",y:"2024年",h:"年齢の高い新入生の出場資格が議論になる",p:"海外で競技経験を積んでから、年齢が高くなって新入生として出場資格を得る選手の例が報じられ、コーチなどから疑問の声が上がりました。年齢の問題として語られ始めます。",tags:[TALK],src:["lr"]},
 {d:"11月20日",y:"2025年",h:"出場者の4割が外国出身と報道",p:"Deseret Newsは、LetsRunの集計を引いて、全米選手権の出場者の外国出身者は男子43%・女子38%と報じました。上位3校が大会に出した21人のうち18人が外国出身でした。",tags:[TALK],src:["des"]},
 {d:"11月22日",y:"2025年",key:1,h:"2025年の全米選手権",p:"男子はオクラホマ州立大が団体優勝し、個人はニューメキシコ大のハブトム・サミュエル選手（エリトリア）。女子はノースカロライナ州立大が団体優勝、個人はアラバマ大のドリス・レムンゴレ選手（ケニア）。上位40人のうち国際選手は男子29人・女子25人でした。",tags:[TALK],src:["wiki25","tfn"]},
 {era:"2026年　ルール・法案・裁判"},
 {d:"6月23日",y:"2026年",key:1,h:"NCAAが年齢基準の出場資格を決める",p:"ディビジョンIで、19歳の誕生日の翌年度までに入学すれば最長5年出場できる仕組みを全会一致で承認しました。2027年秋に初めて入学する選手から適用されます。",tags:[LAW],src:["ncaa","ncaa2"]},
 {d:"7月17日",y:"2026年",h:"国が留学生の在留を「最長4年」にする規則を公示",p:"国土安全保障省（DHS）の最終規則です。9月15日に発効する予定でした。NCAAの5年の出場期間と合わないことが懸念されました。",tags:[LAW],src:["fr","ihe"]},
 {d:"8月18日",y:"2026年",h:"大学団体などが規則の取り消しを求めて提訴",p:"マサチューセッツ州の連邦地裁に、NAFSAなどが訴えを起こしました。",tags:[LAW],src:["nafsa"]},
 {d:"9月14日",y:"2026年",key:1,h:"TEAM USA Act を提出／同じ日に在留規則が止まる",p:"ウォルバーグ下院議員（H.R. 10351）とハステッド上院議員（S. 5392）が、各チームの留学生を20%までにする法案を出しました。同じ日、連邦地裁は在留規則の発効を止めました。",tags:[LAW],src:["hrapi","hr","aip"]},
 {d:"9月16日",y:"2026年",h:"下院の小委員会で公聴会",p:"題は「奨学金は誰のものか」。法案そのものではなく、大学スポーツの国際化を広く扱う公聴会でした。",tags:[LAW],src:["hear","legis"]},
 {d:"9月28日",y:"2026年",h:"上院が大学スポーツの包括法案を可決",p:"Protect College Sports Act（S. 4668）を77対22で可決しました。留学生の人数制限は入っていません。",tags:[LAW],src:["opb","s4668"]},
 {d:"11月16日",y:"2026年",key:1,h:"裁判所が在留規則を無効にする",p:"連邦地裁は、規則全体を取り消しました。政府が最終判決に控訴したという報道は、1月1日時点で見当たりません。",tags:[LAW],src:["nixon","nafsa"]},
 {d:"11月18日ごろ",y:"2026年",h:"議事堂前で制限を求める集会",p:"ウォルバーグ議員が、留学生アスリートを減らす立法を支持する集会を開いたと報じられました。日付は報道によって食い違います。",tags:[TALK],src:["dw"]},
 {d:"11月21日",y:"2026年",key:1,h:"2026年の全米選手権",p:"男子はニューメキシコ大、女子はアラバマ大がともに初優勝しました。優勝した2校とも、得点した選手の多くが留学生でした。個人優勝はルイビル大のエルシンギ・キプルト選手（ケニア）と、ノースカロライナ州立大のハンナ・ゲイプス選手（ニュージーランド）でした。",tags:[TALK],src:["rbr","mh","ss"]},
 {d:"11月25日",y:"2026年",key:1,h:"包括法案に20%上限を入れる修正案",p:"下院の修正案の締め切りまでに、ウォルバーグ議員らが、TEAM USA Actと同じ中身の修正案（#18）を出しました。#18そのものは審議の対象になりませんでしたが、12月14日、同じ中身を加える修正案#63が採択扱いになり、12月15日に下院で可決されました。",tags:[LAW],src:["rules"]},
 {d:"12月2日",y:"2026年",h:"大統領と下院議長が年内の可決を後押し",p:"トランプ大統領とジョンソン下院議長が、会期末までの下院可決を目指していると報じられました。",tags:[TALK],src:["wex"]},
 {d:"12月4日",y:"2026年",key:1,h:"下院は上院の法案を修正なしで採決する方針と報道",p:"下院の共和党指導部が、上院を通った法案を修正なしで採決する方針だと報じられました（関係者の話）。この場合、20%上限の修正案#18は採決されません。",tags:[LAW],src:["bgov","rc"]},
 {d:"12月9日",y:"2026年",h:"議事運営委員会が、修正なしの審議ルールを決める",p:"上院の法案を修正なしで審議するルールを、7対6で本会議に送りました。20%上限の修正案#18は、審議の対象に入りませんでした。",tags:[LAW],src:["rules"]},
 {d:"12月10日",y:"2026年",key:1,h:"下院本会議が、審議のルールを否決",p:"205対220で否決され、法案の採決に進めませんでした。共和党の12人が、修正を認めない進め方に反対しました。",tags:[LAW],src:["rules","fos10"]},
 {d:"12月14日",y:"2026年",key:1,h:"20%上限を加えた修正版を本会議へ",p:"議事運営委員会が、新しいルールを8対4で決めました。採択扱いとなる修正案#63の要約に「TEAM USA Act を加える」とあります（のちに本文で、2029年7月1日から公式ロスターの20%までとする定めを確認）。収益分配の上限の開始を2028年1月1日に遅らせる変更なども含みます。",tags:[LAW],src:["rules","rc14"]},
 {d:"12月15日",y:"2026年",key:1,h:"下院本会議が、修正版の審議ルールを可決",p:"213対211の僅差で可決されました（その前の手続きの採決は212対211）。これで、20%上限を加える修正案#63が採択扱いとなりました。",tags:[LAW],src:["clk15","yh15"]},
 {d:"12月15日",y:"2026年",key:1,h:"下院が、20%上限を加えた修正版を可決",p:"同じ日の夜（米東部時間）、修正版の法案そのものを218対205で可決しました（共和党の21人が反対、民主党の26人が賛成）。修正案#63の本文では、留学生を各チームの公式ロスターの20%までとし、2029年7月1日に発効、2029-30年度から当てはめます。中身が変わったため、上院がもう一度可決する必要があります。",tags:[LAW],src:["roll364","a63"]},
 {d:"12月16日",y:"2026年",key:1,h:"上院の院内総務が、討論の打ち切りを申し立て",p:"深夜（米東部時間）、多数党の院内総務が、下院の修正に同意する動議を取り上げ、ほかの修正を出せないようにしたうえで、討論を打ち切る手続き（クローチャー）を申し立てました。討論を打ち切るには、上院議員100人のうち60人以上の賛成が必要です。",tags:[LAW],src:["sdp16"]},
 {d:"12月18日",y:"2026年",key:1,h:"上院で、「討論打ち切り」の採決ができる状態に（未採決）",p:"申し立てから1日おいて、採決できる状態になりました。ただし判事の人事など4件の後の5番目に並び、同じ日の午後5時（米東部時間）ごろまでに、この法案の採決はありませんでした。報道によると、院内総務は、全会一致の合意がなければ、週末まで日程が埋まっていると述べています。",tags:[LAW],src:["sdp18","cq17"]},
 {d:"12月19日",y:"2026年",key:1,h:"上院は人事の審議が続き、この法案はまだ採決されず",p:"前日の夜（米東部時間）、上院は、先に並んでいた人事103件の一括審議で討論打ち切りを可決しました。その討論の時間は12月20日午前8時（米東部時間。日本時間では同じ日の午後10時）に切れ、この法案はその後に並んでいます。12月19日午後1時半（米東部時間）ごろの時点で、まだ採決されていませんでした。実際には、12月20日午前0時半（米東部時間）に人事の一括が50対47で承認され、続けてこの法案の採決に移りました（下の12月20日）。",tags:[LAW],src:["sdp18","sdp19","wvva19"]},
  {d:"12月20日",y:"2026年",key:1,h:"上院が、20%上限入りの修正版を71対27で可決",p:"未明（米東部時間。日本時間では同じ日の午後）、人事の一括の承認に続いて、上院は討論打ち切りを71対27で可決し、続けて下院の修正に同意する動議を71対27で可決しました。上院と下院が同じ中身の法案を可決したので、法案は大統領に送られます。",tags:[LAW],src:["sdp19","espn20"]},
 {era:"これから"},
 {d:"1月4日（予定）",y:"2027年",fut:1,h:"大統領の署名式",p:"署名すると成立します。1月1日朝（日本時間）の時点で、まだ署名していません。ホワイトハウスは、1月4日（米国時間）に署名式を開く予定だと明らかにしました（12月29日、AP通信）。いまの議会は1月3日までですが、そのあとでも、法案が届いてから10日以内（日曜を除く）なら署名できます。くわしくは、「見通し」のページにまとめています。",src:["bs24","ap29","edw32"]},
 {d:"秋",y:"2027年",fut:1,h:"NCAAの年齢基準が新入生に適用",p:"2027年秋に初めて入学する選手から、新しい出場資格のルールで数えます。",src:["ncaa"]},
 {d:"7月1日",y:"2029年",fut:1,h:"20%上限の施行予定日（成立した場合）",p:"<span class='nw'>2029-30</span>年度から適用される定めです（議会を通った確定版の本文で確認）。",src:["enr"]}
];

const FC_LEAD="この話題でよく語られることと、このページの説明を、議会・裁判所・NCAAの一次資料と、複数の報道で確かめました。一次資料が読めなかったものは「確認しきれず」としています。";
const FC=[
 {v:"ok",q:"NCAAには、留学生の人数の上限はない",a:"確認できる範囲で、正しい内容です。NCAAの人数の上限は、ハウス和解に伴うロスター全体の人数だけで、国籍による上限は見当たりません。報道も20%は「法案の提案」として扱っています。",src:["nn"]},
 {v:"ok",q:"TEAM USA Act は、2026年9月14日に、ウォルバーグ下院議員とハステッド上院議員が出した",a:"正しい内容です。下院は H.R. 10351、上院は同じ中身の S. 5392 です。下院の共同提出者は11月までに5人になりました。正式名は「Training and Education for American Members in University Sports and Athletics Act」です。",src:["hrapi"]},
 {v:"ok",q:"連邦の資金援助を受ける大学で、各チームの留学生を20%までにする",a:"おおむね正しい内容です。正確には、連邦の学生支援（Title IV、ペル給付奨学金や連邦ローン）に参加する条件として、各チームの公式ロスターに占める留学生を20%以下にします。10人未満のチームは1人まで。比率は毎年報告します。米国籍でなくても永住者は数に入らず、外国のオリンピック委員会から支援を受けている（または過去に受けた）選手は、米国籍や永住権があっても数に入ります。",src:["hr","enr"]},
 {v:"ok",q:"適用は2029年からとする報道がある",a:"正しい内容です。法案本文で、2029年7月1日に発効し、<span class='nw'>2029-30</span>年度から適用すると定めています。",src:["hr"]},
 {v:"pt",q:"提出の2日後に、法案の公聴会が開かれた",a:"日付は正しいのですが、言い方に修正が必要です。9月16日に下院の小委員会で公聴会がありましたが、テーマは大学スポーツの国際化全体で、この法案を審議する場ではありませんでした。",src:["hear","legis"]},
 {v:"pt",q:"11月に、議会で支持のイベントがあった",a:"おおむね正しい内容です。ウォルバーグ議員が議事堂の外で集会を開いたと報じられています。日付は11月18日ごろとみられますが、報道によって食い違います。",src:["dw"]},
 {v:"pt",q:"法案が可決されたという報道は見当たらない",a:"言い方に修正が必要です。単独の法案は、下院・上院とも委員会に回されたところで止まっています。ただし、包括法案に入れた修正版は、12月15日に下院で218対205、12月20日に上院で71対27で可決されました。まだ成立していません（1月1日の時点で大統領は<span class='nw'>未署名</span>）。",src:["roll364","sdp19"]},
 {v:"ok",q:"上院は大学スポーツの包括法案「Protect College Sports Act」を可決した",a:"正しい内容です。S. 4668 を9月28日に77対22で可決しました。上院の公式の採決記録そのものは確認できず、報道で確かめています。",src:["opb","s4668"]},
 {v:"ok",q:"ウォルバーグ議員が、包括法案に20%上限を入れるよう求めている",a:"正しい内容です。下院の議事運営委員会の一覧に、修正案#18として載っています。中身はTEAM USA Actと同じです。状態は「提出」のままです。ただし12月14日に採択扱いとなった修正案#63の要約に「TEAM USA Act を加える」とあり、#63の本文にも同じ中身（Sec.128）が入っていることを確かめました。この修正版は12月15日に下院で可決されました。",src:["rules","rc14"]},
 {v:"pt",q:"下院には修正案が34本出ている",a:"数が合いません。報道は34本としていますが、議事運営委員会の一覧には#1〜#37が並び、うち1本は取り下げ済みです。締め切り後の追加や数え方の違いとみられます。",src:["wex","rules"]},
 {v:"ok",q:"大統領と下院議長が、会期中の可決を目指している",a:"そう報じられていることを確認しました。ホワイトハウスは12月10日に、早期の可決を支持する声明を出しました。ただし同じ日、下院は修正なしの審議のルールを否決しました。",src:["wex","fos10"]},
 {v:"un",q:"2025年の選手権で、男子の上位30人のうち25人が留学生だった",a:"出典の本文が読めず、確認しきれませんでした。LetsRunの集計とされますが、本文は取得できませんでした。別の数え方では、上位40人のうち29人が国際選手（Track & Field News）、上位16人のうちアメリカ人は3人（Athletics Illustrated）で、傾向は合っています。",src:["tfn","ai"]},
 {v:"un",q:"2025年の選手権で、女子の上位30人のうち21人が留学生だった",a:"出典が見つかりませんでした。確認できたのは、上位40人のうち25人が国際選手という数字です（Track & Field News）。このページでは、こちらを使っています。",src:["tfn"]},
 {v:"ok",q:"国が留学生の在留を原則4年にする規則を作った",a:"正しい内容です。2026年7月17日に連邦官報で公示されました。課程の長さまで、最長4年です。",src:["fr"]},
 {v:"ok",q:"裁判所が9月14日に規則を止め、11月16日に無効にした",a:"正しい内容です。マサチューセッツ州の連邦地裁が、9月14日に発効を止め、11月16日に規則全体を取り消しました。政府の控訴は、最初の差し止めに対するものが保留中で、最終判決への控訴は報じられていません。",src:["nixon","aip","nafsa"]},
 {v:"ok",q:"在留4年の規則は、NCAAの5年の出場期間とずれることが懸念された",a:"そう報じられていることを確認しました。留学生はNCAA全体の約4%、ディビジョンIでは7%です。",src:["ihe"]},
 {v:"pt",q:"NCAAは2026年6月に、5年・19歳から数え始める年齢ルールを決めた",a:"日付と5年は正しいのですが、「19歳から数える」は不正確です。19歳の誕生日の翌年度までに入学すれば、最長5年出場できます。時計が始まるのは、初めて入学した学期か、19歳の誕生日のあとの年度の初めの、早いほうです。承認は6月23日で、2027年秋に初めて入学する選手から適用されます。",src:["ncaa","ncaa2"]},
 {v:"un",q:"以前の下院案は、留学生のNIL収入を認める内容だった",a:"条文で確かめられませんでした。人数制限とは別の論点なので、このページには入れていません。",src:[]}
];

const OUTLOOK={
 lead:"焦点は、20%上限を加えた包括法案が成立するかどうかです。下院は12月15日に修正版を218対205で可決し、上院も12月20日に71対27で同じ中身を可決しました。残るのは大統領の署名で、1月1日の時点ではまだです。何が起きればどの道に進むのかを、3つの道すじで整理しました（予想ではありません）。",
 sc:[
  {tag:"道すじ A",c:"#c8372d",h:"20%上限を入れて成立",p:"次の3つがすべてそろった場合です（1つ目と2つ目は済みました）。",li:["下院が修正版を可決する（12月15日に済み）","中身が変わるので、上院がもう一度可決する（12月20日、<span class='nw'>71対27</span>で済み）","大統領が署名する、または議会の開会中に、署名も拒否もしないまま10日（日曜を除く）が過ぎる（1月1日の時点で<span class='nw'>未署名</span>）"]},
  {tag:"道すじ B",c:"#1c4468",h:"包括法案は成立、上限は入らない",p:"上院が20%上限を外した形で受け入れるなど、両院の調整で上限が落ちる場合でした。12月20日、上院は20%上限を残したまま可決したので、この道すじは、いまの法案ではなくなりました。",li:["上院は、下院と同じ中身（20%上限入り）で可決した","上限を外すには、成立したあとに別の法律で改める必要がある（ESPNは、2029年7月までに外される可能性もあると報じています）"]},
  {tag:"道すじ C",c:"#6b7681",h:"包括法案が成立しない",p:"大統領が拒否権を使い、議会が覆さない場合か、議会が閉会していて法案を戻せないまま、大統領が署名しない場合です。ホワイトハウスは、1月4日（米国時間）に署名式を開く予定だと明らかにしています。",li:["拒否権が使われた場合、上院・下院それぞれ3分の2の賛成で覆せる","覆せなければ、新しい議会で出し直しになる"]}
 ],
 impH:["項目","議会を通った法案の中身（確定版の本文で確認）"],
 imp:[
  ["対象","連邦の学生支援（Title IV）に参加する大学の、すべての競技の代表チーム。NCAAの大学だけに限る定めはなく、この制度に参加するNAIAの大学や短大にも当てはまる書き方です"],
  ["上限","公式ロスターの20%以下。たとえば17人のチームなら3人まで（17×20%＝3.4人）"],
  ["小さいチーム","10人未満なら1人まで"],
  ["数に入る人","米国籍でも永住者でもない人。外国のオリンピック・パラリンピック委員会から、競技のための支援を受けている人・過去に受けた人は、米国籍や永住権があっても数に入る"],
  ["報告","チームごとの比率を、毎年、教育長官と競技団体に報告"],
  ["守らないと","連邦の学生支援に参加する条件を満たさなくなる"],
  ["開始","2029年7月1日発効、<span class='nw'>2029-30</span>年度から"],
  ["すでに在籍している人","法案の本文に、すでに在籍している選手を数から外す定め（経過措置）は見当たりません"]
 ],
 watch:[
  ["大統領の署名",["<b>いま</b>1月1日朝（日本時間）の時点で、まだ署名していません。ホワイトハウスは、1月4日（米国時間）に署名式を開く予定だと明らかにしました（12月29日、AP通信）。予定なので、変わることもあります。議会の公式データ（1月1日未明、日本時間の更新分）には、法案が大統領に届いた記録はまだありません。","<b>1月4日でも間に合うか</b>いまの議会は1月3日までですが、そのあとでも、法案が届いてから10日以内（日曜を除く）なら大統領は署名できます（1932年の連邦最高裁の判決）。","<b>署名しなかったら</b>議会が開いているあいだに10日（日曜を除く）が過ぎれば、署名したのと同じく成立します。議会が閉会していて法案を戻せないときは、成立しません（合衆国憲法 第1条第7節）。"]],
  ["成立したあと、上限が見直されるか",["<b>決まっていること</b>上限の見直しは、何も決まっていません。変えるには別の法律が必要で、見直す法案が出たことは、1月1日の時点で確かめられていません。アイスホッケーのほかの種目も見直されるかは、わかっていません。","<b>議員の発言</b>法案をまとめたクルーズ議員（共和党、テキサス州）は、少なくともアイスホッケーについては直すと述べ、2027年に話し合うとしています（12月24日、CNN）。その後の声明でも、上限は、始まる日より十分前に、次の議会で調整されると確信していると述べ、特にアラスカ大学のアイスホッケー部への影響を挙げました（12月28日、Anchorage Daily News）。次の議会は、2027年1月に始まります。法案を支持したクーンズ議員（民主党、デラウェア州）は、1月中、遅くとも3月までに見直したいとし、チームごとの20%ではなく「大学の全チームを合わせて30%まで」とする案や、上限をなくす案を挙げました（Front Office Sports の取材。12月27日の College Hockey Insider が紹介）。","<b>団体の動き</b>NCAAのベーカー会長は、上限はNCAAが求めたものではないとし、見直しに期待を示しました（12月26日、The Boston Globe）。北米プロアイスホッケーリーグ（NHL）は次の議会に変更を求める考えで、大学テニスの団体（ITA）は上限に反対しています（12月24日、The Dallas Morning News）。NAIAのカンファレンスの一つ（GPAC）は、小さな大学への影響を議員に伝えていくとしています（12月21日、Dakota News Now）。"]],
  ["政府が在留規則の判決に控訴するか","最終判決への控訴は1月1日時点で報じられていません。政府が控訴できる期限は判決から60日で、2027年1月中旬です（法律事務所 Alaz Law の解説）。控訴して覆れば、在留4年の問題がもう一度浮上します。"],
  ["NCAAの年齢ルールの影響","2027年秋の新入生から適用されます。NCAA自身が決めたルールです。20%上限の入った法案にも、D1・D2の出場期間を5年とする、同じ数え方の定めがあります（第113条）。"]
 ],
 japan:"日本からアメリカの大学に進む選手も、この法案では留学生に数えられます。上限はクロスカントリーだけでなく、すべての競技にかかるので、留学生の多いテニスやゴルフ、アイスホッケーなどへの影響を取り上げる報道もあります。男子サッカーも、ディビジョンIで2022年に入学した1年生の34%が留学生でした（NCAAの集計。在籍するD1の全選手では、2025-26年度で19.9%）。28人のチームなら、留学生は5人まで（28×20%＝5.6人）になります。ただし成立しても、適用は<span class='nw'>2029-30</span>年度からです。すでに在籍している選手を数から外す定めは見当たらないため、いまの高1・高2・高3も、その年度に在籍していれば数に入る可能性があります。いまの高校生が入学を考える時期と重なるので、大統領の署名と、その後のNCAAの規則の動きを見ておく必要があります。",
 caution:"このページは2027年1月1日時点の情報です。大統領の署名で状況が変わります。道すじはどれが起きるかを予想したものではなく、条件の整理です。"
};

const METHOD="このページの記述の一つひとつを、議会の法案本文と審議経過（GovInfo、Congress.gov）、下院の議事運営委員会と教育労働委員会のページ、連邦官報、NCAAの公式発表で確かめました。大会の結果と国籍は、公式の記録で確認できないものは、複数の報道を照らし合わせて確かめています。一次資料で確かめられず、報道一つだけに頼るものは「確認しきれず」とし、このページの本文には使っていません。";
const FOOT="2027年1月1日時点の情報で作成。法案・規則・裁判は一次資料を優先し、報道で補いました。数字や日付が報道によって異なるものは、本文にその旨を書いています。";

const YEARS=["2011-12", "2012-13", "2013-14", "2014-15", "2015-16", "2016-17", "2017-18", "2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24", "2024-25", "2025-26"];
const TOT={"all": [[13403, 444209], [14120, 454127], [14981, 466297], [16563, 475596], [17698, 480975], [18496, 486898], [19632, 492841], [20920, 498740], [21516, 504711], [21334, 493297], [24206, 522165], [25228, 526161], [23071, 541209], [22624, 556687], [21802, 552245]], "d1": [[8087, 171066], [8247, 173443], [8437, 177981], [9109, 178820], [9808, 179473], [10424, 180675], [11187, 181048], [11719, 182658], [11999, 183755], [12540, 184028], [13556, 188682], [14220, 188541], [13198, 197082], [13458, 202951], [13395, 199290]], "d2": [[3766, 97257], [4379, 100473], [4973, 105125], [5660, 111563], [6146, 114238], [6264, 116481], [6529, 119762], [7125, 121575], [7403, 125548], [6962, 124957], [8099, 131688], [7981, 134666], [6838, 137938], [5925, 140858], [4888, 140873]], "d3": [[1550, 175886], [1494, 180211], [1571, 183191], [1794, 185213], [1744, 187264], [1808, 189742], [1916, 192031], [2076, 194507], [2114, 195408], [1832, 184312], [2551, 201795], [3027, 202954], [3035, 206189], [3241, 212878], [3519, 212082]]};
const SPORTS=[{"s":"スキー","g":"男子","n":[[24,174],[35,161],[29,162],[26,155],[32,152],[31,151],[30,149],[44,149],[41,144],[37,121],[45,145],[52,166],[45,151],[36,148],[51,139]]},{"s":"テニス","g":"男子","n":[[887,2674],[895,2692],[882,2717],[878,2727],[876,2685],[892,2592],[990,2592],[1003,2546],[1026,2511],[1035,2496],[1009,2393],[961,2370],[899,2395],[875,2420],[800,2311]]},{"s":"スキー","g":"女子","n":[[21,185],[34,183],[32,180],[24,175],[35,168],[32,163],[28,143],[45,153],[43,150],[42,136],[46,138],[44,140],[45,144],[33,159],[51,148]]},{"s":"テニス","g":"女子","n":[[884,2946],[845,2919],[909,2987],[973,2954],[974,2945],[1026,2899],[1068,2864],[1050,2844],[1066,2838],[1141,2873],[1111,2817],[1103,2781],[983,2806],[953,2787],[908,2745]]},{"s":"アイスホッケー","g":"女子","n":[[140,607],[168,611],[158,591],[157,612],[165,596],[171,592],[158,584],[169,588],[176,601],[165,557],[177,621],[187,618],[189,658],[184,654],[184,748]]},{"s":"アイスホッケー","g":"男子","n":[[185,957],[190,1017],[195,1056],[216,1062],[207,1051],[216,1103],[224,1100],[226,1114],[254,1113],[239,1122],[255,1125],[264,1107],[261,1161],[274,1171],[285,1229]]},{"s":"ゴルフ","g":"女子","n":[[327,2144],[329,2198],[350,2240],[367,2203],[406,2195],[439,2200],[471,2181],[455,2196],[467,2164],[540,2231],[540,2221],[557,2238],[523,2247],[522,2263],[490,2279]]},{"s":"サッカー","g":"男子","n":[[612,5566],[704,5682],[699,5793],[789,5860],[878,5983],[938,5969],[1079,5984],[1174,6044],[1255,6015],[1200,5921],[1327,6392],[1383,6441],[1272,6607],[1327,6901],[1387,6954]]},{"s":"フィールドホッケー","g":"女子","n":[[147,1746],[169,1755],[183,1782],[187,1730],[211,1770],[194,1777],[203,1778],[226,1747],[231,1788],[240,1763],[266,1874],[335,1904],[320,1920],[336,1964],[330,1983]]},{"s":"ゴルフ","g":"男子","n":[[319,2943],[312,2972],[353,3000],[380,3001],[382,2984],[388,2937],[401,2917],[402,2912],[408,2903],[480,2959],[484,2937],[505,2868],[486,2949],[474,2952],[422,2791]]},{"s":"水球","g":"男子","n":[[39,572],[43,581],[40,586],[38,566],[44,574],[56,581],[48,611],[49,603],[48,613],[62,614],[84,667],[92,692],[67,656],[77,714],[96,678]]},{"s":"フェンシング","g":"女子","n":[[19,388],[20,376],[26,386],[23,387],[31,394],[30,412],[36,416],[40,426],[42,433],[40,406],[48,477],[57,478],[58,446],[71,474],[58,447]]},{"s":"バスケットボール","g":"女子","n":[[193,4957],[198,5016],[216,5019],[244,5072],[302,5092],[363,5085],[389,5059],[443,5079],[456,5052],[471,5068],[492,5271],[515,5065],[493,5048],[520,5153],[617,5126]]},{"s":"水球","g":"女子","n":[[37,697],[40,683],[38,680],[53,659],[48,650],[57,678],[52,729],[60,713],[66,722],[82,730],[88,785],[98,816],[75,778],[84,819],[88,784]]},{"s":"フェンシング","g":"男子","n":[[17,390],[11,384],[18,396],[25,393],[27,398],[24,387],[25,400],[19,407],[23,376],[23,350],[26,397],[45,393],[37,407],[48,432],[45,402]]},{"s":"トライアスロン","g":"女子","n":[[null,null],[null,null],[null,null],[null,null],[null,null],[1,13],[3,19],[4,31],[6,52],[11,56],[13,73],[12,71],[15,106],[12,146],[15,153]]},{"s":"バスケットボール","g":"男子","n":[[296,5327],[333,5394],[340,5512],[378,5520],[397,5549],[430,5544],[468,5537],[491,5523],[498,5549],[534,5485],[525,5617],[528,5516],[484,5607],[472,5769],[538,5629]]},{"s":"バレーボール","g":"男子","n":[[19,447],[11,437],[22,456],[17,430],[16,416],[19,443],[20,433],[19,455],[30,446],[30,465],[39,526],[40,528],[34,537],[35,539],[53,561]]},{"s":"水泳","g":"女子","n":[[318,5484],[339,5538],[322,5520],[376,5477],[378,5532],[398,5643],[442,5780],[453,5765],[443,5755],[453,5718],[501,5886],[533,5863],[519,5874],[512,5858],[505,5558]]},{"s":"水泳","g":"男子","n":[[254,3821],[247,3873],[239,3901],[302,3888],[296,3781],[298,3854],[319,3763],[311,3771],[311,3757],[310,3708],[348,3826],[358,3821],[356,3790],[349,3940],[325,3731]]},{"s":"ライフル射撃","g":"男女","n":[[9,258],[7,266],[5,280],[5,282],[6,290],[6,285],[8,290],[5,292],[8,257],[4,257],[7,264],[12,245],[9,229],[9,227],[18,211]]},{"s":"クロスカントリー","g":"女子","n":[[234,6073],[220,6038],[205,6114],[236,6114],[238,6020],[268,6053],[316,5946],[320,5987],[316,5850],[324,5701],[382,5896],[407,5789],[412,6071],[421,6338],[404,5675]]},{"s":"ボート","g":"女子","n":[[155,5364],[141,5584],[165,5740],[210,5585],[213,5546],[210,5513],[266,5453],[280,5412],[272,5507],[253,4551],[297,5069],[336,5080],[344,5327],[350,5376],[362,5159]]},{"s":"陸上（屋外）","g":"女子","n":[[460,12605],[441,12843],[453,13199],[519,13310],[559,13324],[611,13647],[682,13413],[726,13511],[731,13649],[824,13679],[956,13672],[1030,13597],[986,14274],[1030,14593],[984,14068]]},{"s":"サッカー","g":"女子","n":[[437,8544],[427,8728],[427,8954],[450,9095],[495,9273],[570,9302],[619,9357],[667,9474],[692,9680],[678,9740],[786,10230],[749,10214],[667,10471],[746,10902],[732,10536]]},{"s":"ビーチバレー","g":"女子","n":[[16,204],[24,391],[34,612],[40,709],[64,772],[72,897],[66,935],[81,1068],[67,1068],[76,1097],[75,1112],[84,1156],[93,1269],[96,1284],[79,1278]]},{"s":"バレーボール","g":"女子","n":[[203,4943],[182,5044],[229,5205],[237,5249],[277,5315],[272,5424],[277,5460],[307,5567],[285,5572],[322,5639],[314,5910],[345,5791],[322,6036],[338,6454],[377,6540]]},{"s":"クロスカントリー","g":"男子","n":[[200,4804],[210,4793],[195,4839],[193,4931],[250,4888],[273,4885],[269,4872],[267,4920],[262,4957],[271,4811],[308,5032],[330,5023],[295,5195],[282,5354],[281,4935]]},{"s":"陸上（屋外）","g":"男子","n":[[405,10936],[416,11049],[421,11420],[418,11281],[557,11271],[542,11237],[548,11115],[542,11228],[573,11355],[625,11508],[715,11387],[771,11399],[647,12174],[656,12400],[609,12046]]},{"s":"ラグビー","g":"女子","n":[[0,40],[0,37],[0,86],[4,133],[2,184],[3,172],[7,216],[9,225],[12,258],[5,249],[14,281],[12,380],[10,381],[9,389],[24,477]]},{"s":"体操","g":"女子","n":[[40,1021],[36,1073],[46,1086],[33,1069],[36,1041],[52,1067],[43,1102],[43,1088],[36,1087],[37,1171],[50,1243],[39,1245],[38,1255],[33,1266],[40,1205]]},{"s":"ラクロス","g":"男子","n":[[71,2644],[73,2697],[81,2922],[77,2991],[99,3024],[121,3177],[117,3265],[115,3345],[112,3469],[121,3425],[120,3550],[133,3547],[120,3733],[125,3776],[119,3708]]},{"s":"ボウリング","g":"女子","n":[[8,313],[9,287],[7,276],[5,299],[5,283],[10,306],[12,308],[11,325],[13,323],[7,316],[10,331],[14,322],[14,349],[15,360],[9,352]]},{"s":"体操","g":"男子","n":[[9,317],[7,327],[5,348],[5,304],[2,304],[3,298],[4,320],[7,312],[12,294],[12,280],[12,250],[9,249],[7,259],[10,251],[6,239]]},{"s":"ラクロス","g":"女子","n":[[25,2532],[31,2754],[26,2990],[36,3169],[40,3340],[41,3425],[47,3616],[41,3626],[64,3867],[68,4068],[65,4041],[69,4146],[67,4261],[53,4343],[81,4503]]},{"s":"野球","g":"男子","n":[[70,10118],[72,10139],[88,10456],[90,10561],[81,10535],[93,10526],[87,10566],[121,10816],[128,10827],[159,11862],[156,11595],[157,11672],[148,12310],[164,12608],[142,11967]]},{"s":"馬術","g":"女子","n":[[13,763],[8,721],[8,747],[12,776],[8,701],[10,683],[9,683],[10,706],[6,767],[8,745],[15,758],[9,745],[11,741],[11,756],[6,709]]},{"s":"アメフト","g":"男子","n":[[109,27157],[119,27222],[107,27920],[118,28091],[122,28593],[131,28357],[154,29029],[220,29317],[215,29234],[217,29460],[232,30706],[303,30722],[261,33355],[260,34939],[271,35890]]},{"s":"ソフトボール","g":"女子","n":[[52,5813],[53,5879],[53,6053],[65,6160],[41,6169],[36,6317],[29,6394],[35,6452],[39,6495],[44,6892],[55,6704],[52,6737],[54,6983],[39,6956],[32,7130]]},{"s":"レスリング","g":"男子","n":[[6,2299],[5,2369],[5,2415],[2,2400],[5,2374],[6,2352],[4,2303],[4,2339],[7,2404],[2,2355],[5,2499],[2,2509],[3,2537],[3,2622],[4,2446]]}];
const NCY=YEARS[YEARS.length-1],NCN=YEARS.length-1;
const ncP=(g,s,i)=>{const n=SPORTS.find(r=>r.g===g&&r.s===s).n,x=n[i==null?n.length-1:i];return (x[0]/x[1]*100).toFixed(1)};
const ncMan=v=>{const k=Math.round(v/1e3);return (k>=10?Math.floor(k/10)+"万":"")+(k%10?k%10+"千":"")};

__lz("GEO");

 
const ASIA={"years": ["2016-17", "2017-18", "2018-19", "2019-20", "2020-21", "2021-22"], "intl": [19517, 20632, 21047, 22403, 22850, 23994], "tot": [703, 779, 868, 950, 984, 1105], "c": [["日本", [113, 141, 162, 172, 204, 247], 155, 92], ["インド", [97, 98, 103, 117, 140, 179], 96, 83], ["タイ", [88, 96, 103, 113, 119, 132], 100, 32], ["台湾", [36, 51, 67, 82, 86, 101], 77, 24], ["中国", [97, 108, 122, 115, 99, 98], 75, 23], ["マレーシア", [38, 45, 50, 64, 68, 66], 36, 30], ["フィリピン", [31, 35, 44, 57, 53, 51], 37, 14], ["シンガポール", [48, 48, 40, 42, 39, 47], 36, 11], ["香港", [44, 52, 52, 52, 37, 42], 38, 4], ["インドネシア", [25, 23, 31, 31, 35, 35], 24, 11], ["韓国", [28, 23, 23, 27, 27, 33], 22, 11], ["カザフスタン", [13, 14, 15, 18, 20, 24], 18, 6]], "jp22": [["Women's Tennis", 55], ["Men's Soccer", 52], ["Men's Tennis", 48], ["Women's Soccer", 21], ["Men's Golf", 15], ["Women's Golf", 12], ["Men's Baseball", 8], ["Men's Track & Field", 8], ["Men's Basketball", 6], ["Women's Basketball", 6], ["Men's Swim & Dive", 4], ["Men's Cross Country", 3], ["Men's Football", 2], ["Women's Lacrosse", 2], ["Men's Ice Hockey", 1], ["Men's Water Polo", 1], ["Rifle (Co-ed)", 1], ["Women's Cross Country", 1], ["Women's Ice Hockey", 1], ["Women's Rowing", 1], ["Women's Swim & Dive", 1], ["Women's Track & Field", 1], ["Women's Volleyball", 1], ["Women's Softball", 1]], "jp17": [["Women's Tennis", 24], ["Men's Soccer", 19], ["Men's Tennis", 12], ["Men's Baseball", 9], ["Women's Golf", 9], ["Men's Golf", 6], ["Men's Basketball", 5], ["Men's Swim & Dive", 5], ["Men's Track & Field", 4], ["Women's Swim & Dive", 4], ["Men's Football", 3], ["Women's Cross Country", 3], ["Women's Soccer", 3], ["Women's Track & Field", 3], ["Men's Cross Country", 2], ["Women's Basketball", 2], ["Women's Volleyball", 2], ["Women's Lacrosse", 1], ["Women's Rowing", 1], ["Women's Softball", 1]], "as22": [["Women's Tennis", 245], ["Women's Golf", 204], ["Men's Tennis", 177], ["Men's Golf", 133], ["Men's Soccer", 101], ["Men's Swim & Dive", 38], ["Women's Swim & Dive", 35], ["Women's Soccer", 32], ["Men's Track & Field", 22], ["Women's Track & Field", 22]], "cs22": {"日本": [["Women's Tennis", 55], ["Men's Soccer", 52], ["Men's Tennis", 48], ["Women's Soccer", 21], ["Men's Golf", 15], ["Women's Golf", 12]], "シンガポール": [["Men's Golf", 6], ["Men's Track & Field", 5], ["Women's Swim & Dive", 5], ["Men's Swim & Dive", 4], ["Men's Tennis", 4], ["Women's Golf", 4]], "台湾": [["Women's Golf", 26], ["Women's Tennis", 24], ["Men's Tennis", 23], ["Men's Golf", 11], ["Men's Soccer", 5], ["Men's Basketball", 2]], "香港": [["Men's Tennis", 9], ["Men's Soccer", 5], ["Women's Swim & Dive", 5], ["Women's Fencing", 4], ["Women's Tennis", 4], ["Men's Swim & Dive", 3]], "中国": [["Women's Golf", 22], ["Women's Tennis", 21], ["Men's Golf", 15], ["Men's Swim & Dive", 5], ["Men's Tennis", 5], ["Women's Soccer", 5]], "マレーシア": [["Women's Golf", 24], ["Men's Golf", 15], ["Women's Tennis", 7], ["Men's Soccer", 7], ["Men's Swim & Dive", 5], ["Women's Swim & Dive", 4]], "タイ": [["Women's Golf", 65], ["Men's Golf", 31], ["Women's Tennis", 14], ["Men's Tennis", 9], ["Men's Swim & Dive", 2], ["Women's Swim & Dive", 2]], "フィリピン": [["Women's Golf", 15], ["Men's Golf", 11], ["Men's Tennis", 8], ["Men's Soccer", 5], ["Women's Tennis", 4], ["Men's Swim & Dive", 2]], "インドネシア": [["Women's Golf", 12], ["Men's Golf", 8], ["Women's Tennis", 8], ["Men's Tennis", 3], ["Women's Rowing", 1], ["Women's Track & Field", 1]], "韓国": [["Men's Soccer", 12], ["Men's Golf", 7], ["Women's Tennis", 4], ["Women's Swim & Dive", 3], ["Men's Swim & Dive", 2], ["Men's Track & Field", 1]], "インド": [["Women's Tennis", 78], ["Men's Tennis", 52], ["Women's Golf", 12], ["Men's Golf", 8], ["Women's Track & Field", 6], ["Men's Soccer", 6]], "カザフスタン": [["Women's Tennis", 13], ["Men's Tennis", 5], ["Men's Golf", 2], ["Women's Cross Country", 2], ["Women's Swim & Dive", 2], ["Men's Ice Hockey", 1]]}, "intl22": {"Men's Soccer": 3741, "Women's Tennis": 2361, "Men's Tennis": 2171, "Women's Track & Field": 1732, "Women's Soccer": 1680, "Men's Track & Field": 1396, "Men's Golf": 1149, "Men's Basketball": 1074, "Women's Golf": 1040, "Women's Swim & Dive": 982, "Women's Basketball": 947, "Men's Swim & Dive": 762, "Women's Cross Country": 722, "Men's Cross Country": 662, "Women's Volleyball": 624, "Men's Ice Hockey": 556, "Men's Football": 544, "Women's Field Hockey": 540, "Men's Lacrosse": 450, "Women's Rowing": 448, "Women's Ice Hockey": 364, "Men's Baseball": 344, "Women's Lacrosse": 184, "Women's Water Polo": 171, "Women's Softball": 152, "Men's Water Polo": 129, "Men's Volleyball": 99, "Women's Beach Volleyball": 97, "Women's Skiing": 72, "Women's Gymnastics": 64, "Women's Fencing": 61, "Men's Skiing": 60, "Men's Wrestling": 29, "Women's Bowling": 29, "Men's Fencing": 27, "Men's Gymnastics": 16, "Rifle (Co-ed)": 12}, "all22": {"Men's Football": 42748, "Men's Baseball": 18191, "Women's Track & Field": 17081, "Women's Soccer": 16758, "Men's Track & Field": 14619, "Women's Softball": 12168, "Men's Soccer": 10872, "Men's Basketball": 9826, "Women's Basketball": 9647, "Women's Volleyball": 9488, "Women's Cross Country": 7516, "Men's Cross Country": 6806, "Women's Swim & Dive": 6710, "Women's Lacrosse": 6362, "Men's Lacrosse": 5915, "Men's Golf": 4727, "Men's Swim & Dive": 4315, "Women's Tennis": 4158, "Men's Wrestling": 3809, "Women's Golf": 3575, "Men's Tennis": 3403, "Women's Rowing": 3051, "Women's Field Hockey": 2498, "Men's Ice Hockey": 1686, "Women's Gymnastics": 928, "Women's Ice Hockey": 924, "Women's Water Polo": 833, "Men's Volleyball": 820, "Women's Beach Volleyball": 769, "Women's Bowling": 601, "Men's Water Polo": 526, "Women's Fencing": 292, "Rifle (Co-ed)": 236, "Men's Fencing": 200, "Men's Gymnastics": 168, "Women's Skiing": 156, "Men's Skiing": 135}, "asT": 1123, "asAll": {"Women's Tennis": 245, "Women's Golf": 204, "Men's Tennis": 177, "Men's Golf": 133, "Men's Soccer": 101, "Men's Swim & Dive": 38, "Women's Swim & Dive": 35, "Women's Soccer": 32, "Men's Track & Field": 22, "Women's Track & Field": 22, "Men's Basketball": 14, "Women's Basketball": 13, "Men's Baseball": 12, "Women's Fencing": 11, "Women's Cross Country": 9, "Men's Cross Country": 7, "Women's Rowing": 7, "Women's Volleyball": 7, "Men's Fencing": 6, "Men's Football": 4, "Women's Lacrosse": 4, "Women's Ice Hockey": 3, "Women's Softball": 3, "Men's Volleyball": 3, "Men's Ice Hockey": 2, "Women's Bowling": 2, "Men's Water Polo": 1, "Rifle (Co-ed)": 1, "Women's Gymnastics": 1, "Men's Gymnastics": 1, "Women's Beach Volleyball": 1, "Women's Field Hockey": 1, "Men's Wrestling": 1}};
const JSUM={"found": 479, "found_gone": 93, "found_unk": 2, "records": 384, "people": 384, "div": {"I": 218, "II": 106, "III": 60}, "sex": {"男子": 224, "女子": 160}, "route": [["直接", 226], ["短大経由", 105], ["他大学から", 47], ["日本の大学から", 6]], "sport": [["男子サッカー", 99], ["女子サッカー", 57], ["男子テニス", 53], ["女子テニス", 51], ["野球", 26], ["女子バレーボール", 16], ["男子陸上", 10], ["男子バスケットボール", 8], ["女子バスケットボール", 8], ["女子競泳", 7], ["女子ゴルフ", 6], ["女子陸上", 6], ["男子競泳", 5], ["男子レスリング", 5], ["男子ゴルフ", 4], ["男子アイスホッケー", 4], ["アメフト", 3], ["男子バレーボール", 3], ["フェンシング", 2], ["女子フラッグフットボール", 2], ["女子レスリング", 2], ["体操", 1], ["水球", 1], ["ソフトボール", 1], ["女子アイスホッケー", 1], ["女子ラクロス", 1], ["男子ラクロス", 1], ["馬術", 1]], "photo": 345, "cur": 384, "gone": 0, "unk": 0, "cur25": 5, "ach_ok": 249, "ach_hidden": 23, "nat": 59, "conf": [["Big 12", 18], ["ACC", 16], ["American", 16], ["Big Ten", 16], ["SEC", 13], ["America East", 10], ["Sun Belt", 9], ["UAC", 9], ["Mountain West", 9], ["A-10", 8], ["Southland", 8], ["Big West", 8]]};
__lz("ATH");

__lz("JGEO");
__lz("JO");
const PSI=[["Marshall University","","NCAA","WV",736.1,294.4,2,0],["Cowley County Community College","","短大","KS",479.3,342.5,1,0],["Iowa Western Community College","","短大","IA",501.4,246.1,1,0],["Monroe Community College","","短大","NY",799.2,175.1,2,0],["Monroe College","","短大","NY",870.7,211.9,1,0],["Northwest College","","短大","WY",293.4,152.8,2,0],["Juniata College","","NCAA","PA",803.7,234.8,1,0],["Murray State College","","短大","OK",485.4,407.5,1,0],["Marshalltown Community College","","短大","IA",549.8,228.6,1,0],["Bellevue University","","NAIA","NE",499.4,248.9,1,0],["Radford University","","NCAA","VA",773.6,318.4,1,0],["Barton College","","NCAA","NC",826.1,341.7,2,0],["Campbell University","","NCAA","NC",812.7,351.8,1,0],["Parkland College","","短大","IL",630.4,266.9,1,0],["Eastern Illinois University","","NCAA","IL",633.6,281.6,1,0],["Garden City Community College","","短大","KS",412.2,319.6,1,0],["Itawamba Community College","","短大","MS",639,400.7,1,0],["Felician University","","NCAA","NJ",867.4,212.7,1,0],["Phoenix College","","短大","AZ",197.1,399,1,0],["Otero College","","短大","CO",364.5,316.5,1,0],["The College of Idaho","","NAIA","ID",162.7,155.2,1,0],["Casper College","","短大","WY",327.5,201.2,1,0],["Angelina College","","短大","TX",522.5,474.4,1,0],["Dallas College","","短大","TX",483,440.8,1,0],["Gamba Osaka Academy","ガンバ大阪アカデミー","日本のクラブ","",187.1,374.2,1,1],["Kawasaki Frontale","川崎フロンターレ","日本のクラブ","",293.8,350.1,1,1],["University of Hawaii at Hilo","","NCAA","HI",326.4,585.3,1,0],["Eastern Florida State College","","短大","FL",804.3,520.6,1,0],["University of Central Arkansas","","NCAA","AR",563.2,386.8,2,0],["Indian Hills Community College","","短大","IA",559.2,250.2,1,0],["Wilmington University","","NCAA","DE",848.5,244.8,1,0],["Virginia Commonwealth University","","NCAA","VA",826.3,299.3,1,0],["University of Nebraska at Omaha","","NCAA","NE",497.9,246.4,1,0],["Arizona Western College","","短大","AZ",149.1,408.5,1,0],["University of Central Florida","","NCAA","FL",792.2,512.6,1,0],["Tyler Junior College","","短大","TX",511.7,450.6,1,0],["Campbellsville University","","NAIA","KY",687.9,325.5,1,0],["University of Memphis","","NCAA","TN",609.5,383.5,1,0],["Navarro College","","短大","TX",488.5,456.6,1,0],["Peninsula College","","短大","WA",84.8,31,1,0],["Salt Lake Community College","","短大","UT",227.3,237.1,1,0],["Valparaiso University","","NCAA","IN",649,234.7,1,0],["Butler Community College","","短大","KS",482.3,325.4,2,0],["University of the Pacific","","NCAA","CA",55,262.2,2,0],["Eastern Arizona College","","短大","AZ",238.2,420.2,1,0],["The University of Tennessee Southern","","NAIA","TN",662.5,377.4,1,0],["Clemson University","","NCAA","SC",740.9,380.3,1,0],["University of Miami","","NCAA","FL",821.1,573.7,2,0],["Baylor University","","NCAA","TX",476.4,468.5,1,0],["University of South Alabama","","NCAA","AL",650.1,481.8,1,0],["Hillsborough Community College","","短大","FL",769.6,531.2,1,0],["University of Louisville","","NCAA","KY",678.4,306.4,1,0],["University of Hawaii at Manoa","","NCAA","HI",267.8,549.4,2,0],["Southern Arkansas University Main Campus","","NCAA","AR",550.1,428.1,1,0],["Ventura College","","短大","CA",70.2,353.8,2,0],["Sendai University","仙台大学","日本の大学","",321.1,269.5,1,1],["Northeastern Junior College","","短大","CO",375.3,256,1,0],["Herkimer County Community College","","短大","NY",841.5,167.8,1,0],["Mid-America Christian University","","NAIA","OK",469.1,381.6,1,0],["Edmonds College","","短大","WA",99,41.8,1,0],["Pima Community College","","短大","AZ",214.9,431,1,0],["Cochise County Community College District","","短大","AZ",224.7,447.7,1,0],["Southwestern Oregon Community College","","短大","OR",41.3,129.3,1,0],["New Mexico Junior College","","短大","NM",361.9,435.9,1,0],["New Mexico Military Institute","","短大","NM",337.9,419,1,0],["The University of Texas at El Paso","","NCAA","TX",296.7,452.4,1,0],["Odessa College","","短大","TX",375.7,457.2,1,0],["Syracuse University","","NCAA","NY",823.3,171.7,1,0],["Central Wyoming College","","短大","WY",293.6,192.6,1,0],["College of Southern Idaho","","短大","ID",193.2,186.5,1,0],["San Diego State University","","NCAA","CA",101.7,396.5,1,0],["Cloud County Community College","","短大","KS",469.2,285.2,1,0],["Basketball Australia Centre of Excellence","","その他","",null,null,2,0],["Boston College","","NCAA","MA",907,168.1,1,0],["Yamanashi Gakuin University","山梨学院大学","日本の大学","",265,346,1,1],["Oklahoma State University-Main Campus","","NCAA","OK",478.6,364,1,0],["Kansas Wesleyan University","","NAIA","KS",469.9,302.2,1,0],["Lone Star Brahmas","","その他","TX",474.7,439.2,1,0],["University of Charleston","","NCAA","WV",750.6,294.3,1,0],["California State University-Dominguez Hills","","NCAA","CA",85.6,367.2,1,0],["Montgomery College","","短大","MD",824.5,263.4,2,0],["Canada College","","短大","CA",35.4,269.4,1,0],["Saginaw Valley State University","","NCAA","MI",694.6,182.5,1,0],["Academy of Art University","","NCAA","CA",35.2,261.2,1,0],["Iowa Lakes Community College","","短大","IA",517.1,197.4,1,0],["Emory & Henry University","","NCAA","VA",752.2,330.2,1,0],["Aoyama Gakuin University","青山学院大学","日本の大学","",293.8,346,1,1],["Ritsumeikan Asia Pacific University","立命館アジア太平洋大学","日本の大学","",84.3,419.7,2,1],["Community College of Baltimore County","","短大","MD",834.9,255.4,1,0],["Lincoln Memorial University","","NCAA","TN",720.1,339.2,1,0],["Colorado State University Pueblo","","NCAA","CO",347,307.2,1,0],["Winthrop University","","NCAA","SC",772.9,369.4,1,0],["University of the Cumberlands","","NAIA","KY",710.7,336.7,1,0],["The University of Texas at Tyler","","NCAA","TX",512.2,451.1,1,0],["St Petersburg College","","短大","FL",766.5,535.4,2,0],["Kinjo Gakuin University","金城学院大学","日本の大学","",222.6,361.1,2,1],["University of North Carolina at Charlotte","","NCAA","NC",777.1,360.3,2,0],["Barton County Community College","","短大","KS",449.9,311.1,1,0],["Los Angeles Mission College","","短大","CA",85,356.5,1,0],["Western Colorado University","","NCAA","CO",306.6,297.5,1,0],["University of South Carolina-Lancaster","","短大","SC",778.1,373.3,1,0],["Tacoma Community College","","短大","WA",92.5,53.3,1,0],["Grand Canyon University","","NCAA","AZ",196.5,398.1,1,0],["Sussex County Community College","","短大","NJ",855.4,210.7,1,0],["Meiji University","明治大学","日本の大学","",295.1,345.1,1,1],["Mt Hood Community College","","短大","OR",83.7,91.5,1,0],["North Arkansas College","","短大","AR",550.8,361,1,0],["Kansai University","関西大学","日本の大学","",187.1,374.2,1,1],["Concordia University-Chicago","","NCAA","IL",635.2,225.9,1,0],["Ellsworth Community College","","短大","IA",543.4,216.8,1,0],["Allen County Community College","","短大","KS",508.7,322.5,1,0],["Georgia Southwestern State University","","NCAA","GA",722.9,443.1,1,0],["Southern Nazarene University","","NCAA","OK",468.2,377.8,1,0],["Colby Community College","","短大","KS",410.3,287.2,1,0],["Cuesta College","","短大","CA",49.1,323.4,1,0],["Northern Essex Community College","","短大","MA",906.2,157.4,1,0],["Iowa Central Community College","","短大","IA",527.9,218,1,0],["Washburn University","","NCAA","KS",503.2,297.4,1,0],["Prince George Spruce Kings","","その他","",null,null,2,0],["Lane Community College","","短大","OR",64.4,121.6,1,0],["Austin Peay State University","","NCAA","TN",653.9,347.6,1,0],["Mount Marty University","","NAIA","SD",474.7,209.4,1,0],["Carolina University","","NAIA","NC",782.8,341.2,1,0],["Clackamas Community College","","短大","OR",79.8,94.9,1,0],["Middlebury College","","NCAA","VT",865.6,139.3,1,0],["Ontario Hockey Academy","","その他","",835.9,122.7,2,0]];
__lz("TRK");

const JPREF=[["東京都",118],["神奈川県",45],["大阪府",26],["埼玉県",25],["兵庫県",21],["千葉県",21],["愛知県",11],["京都府",10],["奈良県",7],["福岡県",7],["静岡県",7],["岡山県",6],["群馬県",6],["滋賀県",6],["沖縄県",6],["広島県",5],["岐阜県",4],["北海道",4],["福島県",4],["大分県",3],["佐賀県",3],["長野県",3],["鳥取県",3],["宮城県",2],["和歌山県",2],["岩手県",2],["香川県",2],["栃木県",2],["三重県",2],["鹿児島県",1],["熊本県",1],["高知県",1],["青森県",1],["山口県",1],["島根県",1],["愛媛県",1],["新潟県",1],["秋田県",1],["石川県",1]];
const STX={};

__lz("TMX");
__lz("SCHX");
const COACH_SHEET={w:120,h:150,cols:10,rows:4};

const CONFX={"I|Big 12":{"full":"Big 12 Conference","url":"https://big12sports.com/","region":"米国中南部・西部（テキサス、カンザス、アリゾナ、ユタ等）","members":16,"note":"D1のなかでも予算・競技規模が大きい「パワー4」カンファレンスの一つ"},"I|ACC":{"full":"Atlantic Coast Conference","url":"https://theacc.com/","region":"米国東海岸（ノースカロライナ、バージニア等）＋カリフォルニア・テキサス","members":18,"note":"D1のなかでも予算・競技規模が大きい「パワー4」カンファレンスの一つ"},"I|Big East":{"full":"Big East Conference","url":"https://www.bigeast.com/","region":"米国北東部・中西部","members":11},"I|American":{"full":"American Conference","url":"https://theamerican.org/","region":"米国南部（テキサス、フロリダ等）・東部","members":13,"note":"2025年に American Athletic Conference から American Conference に名称変更（サイト表記は American Conference）"},"I|America East":{"full":"America East Conference","url":"https://americaeast.com/","region":"米国北東部（ニューイングランド・ニューヨーク等）","members":9},"I|Big South":{"full":"Big South Conference","url":"https://bigsouthsports.com/","region":"米国南東部（サウスカロライナ、ノースカロライナ、バージニア）","members":9},"I|Sun Belt":{"full":"Sun Belt Conference","url":"https://sunbeltsports.org/","region":"米国南東部・南部","members":14},"I|A-10":{"full":"Atlantic 10 Conference","url":"https://atlantic10.com/","region":"米国東部（ペンシルベニア、バージニア、ニューヨーク等）＋中西部","members":14},"I|OVC":{"full":"Ohio Valley Conference","url":"https://ovcsports.com/","region":"米国中西部・南部（イリノイ、ミズーリ、テネシー等）","members":9},"I|Southland":{"full":"Southland Conference","url":"https://www.southland.org/","region":"米国南部（テキサス、ルイジアナ）","members":12},"I|WCC":{"full":"West Coast Conference","url":"https://wccsports.com/","region":"米国西部（主にカリフォルニア）","members":10},"I|Summit":{"full":"The Summit League","url":"https://thesummitleague.org/","region":"米国中西部（ダコタ両州、ネブラスカ等）","members":8},"I|UAC":{"full":"United Athletic Conference","url":"https://uacsports.com/","region":"米国南部（テキサス、アーカンソー、テネシー等）","members":7},"I|C-USA":{"full":"Conference USA","url":"https://conferenceusa.com/","region":"米国南部・東部ほか広域","members":10},"I|ASUN":{"full":"ASUN Conference","url":"https://asunsports.org/","region":"米国南東部（主にフロリダ）","members":8},"I|Horizon":{"full":"Horizon League","url":"https://horizonleague.org/","region":"米国中西部（オハイオ、ミシガン、ウィスコンシン等）","members":12},"I|CAA":{"full":"Coastal Athletic Association","url":"https://caasports.com/","region":"米国東海岸（ノースカロライナ、バージニア、ニューヨーク等）","members":13},"I|MAAC":{"full":"Metro Conference","url":"https://themetro.org/","region":"米国北東部（ニューヨーク、コネチカット、ニュージャージー等）","members":13,"note":"旧称 Metro Atlantic Athletic Conference（MAAC）。maacsports.com は themetro.org に転送され、サイトは「Metro Conference」と表記"},"I|Ivy":{"full":"The Ivy League","url":"https://ivyleague.com/","region":"米国北東部","members":8},"I|MVC":{"full":"Missouri Valley Conference","url":"https://mvc-sports.com/","region":"米国中西部（イリノイ、インディアナ、アイオワ等）","members":11},"I|SEC":{"full":"Southeastern Conference","url":"https://www.secsports.com/","region":"米国南東部・南部","members":16,"note":"D1のなかでも予算・競技規模が大きい「パワー4」カンファレンスの一つ"},"I|Big Ten":{"full":"Big Ten Conference","url":"https://bigten.org/","region":"米国中西部・北東部＋西海岸","members":18,"note":"D1のなかでも予算・競技規模が大きい「パワー4」カンファレンスの一つ"},"I|Mountain West":{"full":"Mountain West Conference","url":"https://themw.com/","region":"米国西部（ネバダ、カリフォルニア、ハワイ等）","members":10},"I|Pac-12":{"full":"Pac-12 Conference","url":"https://pac-12.com/","region":"米国西部（ワシントン、オレゴン、カリフォルニア等）＋テキサス","members":9,"note":"2024年の大量脱退後、2026-27年度から新加盟校を迎えて再編された"},"I|Big West":{"full":"Big West Conference","url":"https://bigwest.org/","region":"米国西部（主にカリフォルニア）","members":12},"I|SoCon":{"full":"Southern Conference","url":"https://soconsports.com/","region":"米国南東部（サウスカロライナ、テネシー、ノースカロライナ等）","members":11},"I|Big Sky":{"full":"Big Sky Conference","url":"https://bigskyconf.com/","region":"米国西部・山岳部（モンタナ、アイダホ、ユタ等）","members":11},"I|SWAC":{"full":"Southwestern Athletic Conference","url":"https://swac.org/","region":"米国南部（ミシシッピ、アラバマ、ルイジアナ、テキサス等）","members":12,"note":"加盟校はすべて歴史的黒人大学（HBCU）"},"I|MAC":{"full":"Mid-American Conference","url":"https://getsomemaction.com/","region":"米国中西部（オハイオ、ミシガン等）","members":12},"I|NEC":{"full":"Northeast Conference","url":"https://necsports.com/","region":"米国北東部（ニューヨーク、コネチカット等）","members":9},"II|MEC":{"full":"Mountain East Conference","url":"https://mountaineast.org/","region":"米国東部（主にウェストバージニア）","members":12},"II|MIAA":{"full":"Mid-America Intercollegiate Athletics Association","url":"https://themiaa.com/","region":"米国中部（カンザス、ミズーリ、オクラホマ等）","members":14},"II|CCAA":{"full":"California Collegiate Athletic Association","url":"https://goccaa.org/","region":"米国西部（カリフォルニア）","members":15},"II|PacWest":{"full":"Pacific West Conference","url":"https://thepacwest.com/","region":"米国西部（カリフォルニア、ハワイ）","members":10},"II|SAC":{"full":"South Atlantic Conference","url":"https://thesac.com/","region":"米国南東部（サウスカロライナ、テネシー、ノースカロライナ、バージニア）","members":12},"II|GLVC":{"full":"Great Lakes Valley Conference","url":"https://glvcsports.com/","region":"米国中西部（ミズーリ、イリノイ等）","members":15},"II|NSIC":{"full":"Northern Sun Intercollegiate Conference","url":"https://northernsun.org/","region":"米国中西部北部（ミネソタ、ダコタ両州等）","members":16},"II|RMAC":{"full":"Rocky Mountain Athletic Conference","url":"https://rmacsports.org/","region":"米国山岳部（主にコロラド）","members":15},"II|Gulf South":{"full":"Gulf South Conference","url":"https://gscsports.org/","region":"米国南東部（アラバマ、テネシー、ミシシッピ、ジョージア）","members":11},"II|Lone Star":{"full":"Lone Star Conference","url":"https://lonestarconference.org/","region":"米国南部（主にテキサス）＋ニューメキシコ・オクラホマ","members":18},"II|Sunshine State":{"full":"Sunshine State Conference","url":"https://sunshinestateconference.com/","region":"米国南東部（フロリダ）","members":11},"II|Peach Belt":{"full":"Peach Belt Conference","url":"https://peachbeltconference.org/","region":"米国南東部（ジョージア、サウスカロライナ、フロリダ）","members":11},"II|CACC":{"full":"Central Atlantic Collegiate Conference","url":"https://caccathletics.org/","region":"米国北東部・中部大西洋岸（ペンシルベニア、ニュージャージー等）","members":11},"II|ECC":{"full":"East Coast Conference","url":"https://eccsports.org/","region":"米国北東部（主にニューヨーク）","members":9},"II|GLIAC":{"full":"Great Lakes Intercollegiate Athletic Conference","url":"https://gliac.org/","region":"米国中西部（主にミシガン）","members":11},"II|Carolinas":{"full":"Conference Carolinas","url":"https://conferencecarolinas.com/","region":"米国南東部（ノースカロライナ、サウスカロライナ、ジョージア等）","members":16},"II|GAC":{"full":"Great American Conference","url":"https://greatamericanconference.com/","region":"米国南部（アーカンソー、オクラホマ）","members":12},"II|NEC":{"full":"Northeast Conference","url":"https://necsports.com/","region":"米国北東部（ニューヨーク、コネチカット等）","members":9,"note":"Northeast ConferenceはNCAAディビジョンIのカンファレンス"},"II|PSAC":{"full":"Pennsylvania State Athletic Conference","url":"https://psacsports.org/","region":"米国東部（主にペンシルベニア）","members":17},"II|G-MAC":{"full":"Great Midwest Athletic Conference","url":"https://greatmidwestsports.com/","region":"米国中西部（主にオハイオ）","members":13},"II|NE10":{"full":"Northeast-10 Conference","url":"https://northeast10.org/","region":"米国北東部（ニューイングランド・ニューヨーク）","members":10},"II|SIAC":{"full":"Southern Intercollegiate Athletic Conference","url":"https://thesiac.com/","region":"米国南東部（ジョージア、アラバマ等）","members":15,"note":"加盟校の多くが歴史的黒人大学（HBCU）"},"II|GNAC":{"full":"Great Northwest Athletic Conference","url":"https://gnacsports.com/","region":"米国北西部（ワシントン、アラスカ等）＋カナダ","members":10,"note":"カナダのサイモンフレーザー大学が加盟"},"III|Midwest":{"full":"Midwest Conference","url":"https://midwestconference.org/","region":"米国中西部（イリノイ、ウィスコンシン、アイオワ）","members":10},"III|NEWMAC":{"full":"New England Women's and Men's Athletic Conference","url":"https://newmacsports.com/","region":"米国北東部（主にマサチューセッツ）","members":12},"III|A-R-C":{"full":"American Rivers Conference","url":"https://rollrivers.com/","region":"米国中西部（主にアイオワ）","members":8},"III|Centennial":{"full":"Centennial Conference","url":"https://centennial.org/","region":"米国中部大西洋岸（ペンシルベニア、メリーランド）","members":12},"III|NWC":{"full":"Northwest Conference","url":"https://nwcsports.com/","region":"米国北西部（オレゴン、ワシントン）","members":9},"III|Liberty":{"full":"Liberty League","url":"https://libertyleagueathletics.com/","region":"米国北東部（ニューヨーク州）","members":12},"III|NESCAC":{"full":"New England Small College Athletic Conference","url":"https://nescac.com/","region":"米国北東部（ニューイングランド・ニューヨーク）","members":11},"III|SCAC":{"full":"Southern Collegiate Athletic Conference","url":"https://scacsports.com/","region":"米国南部（テキサス、アーカンソー、ルイジアナ）＋コロラド","members":10},"III|SLIAC":{"full":"St. Louis Intercollegiate Athletic Conference","url":"https://sliac.org/","region":"米国中西部・南部（ミズーリ、イリノイ等）","members":9},"III|Skyline":{"full":"Skyline Conference","url":"https://skylineconference.org/","region":"米国北東部（ニューヨーク州）","members":12},"III|UMAC":{"full":"Upper Midwest Athletic Conference","url":"https://umacathletics.com/","region":"米国中西部北部（ミネソタ、ウィスコンシン）","members":7},"III|SCIAC":{"full":"Southern California Intercollegiate Athletic Conference","url":"https://thesciac.org/","region":"米国西部（南カリフォルニア）","members":10},"III|MAC Commonwealth":{"full":"Middle Atlantic Conference (MAC Commonwealth)","url":"https://gomacsports.com/","region":"米国中部大西洋岸（ペンシルベニア、メリーランド等）","members":9,"note":"Middle Atlantic Conference内の部門の一つ（ほかに MAC Freedom がある）"},"III|UAA":{"full":"University Athletic Association","url":"https://uaasports.info/","region":"米国各地の大都市（全国に分散）","members":8},"III|MIAC":{"full":"Minnesota Intercollegiate Athletic Conference","url":"https://miacathletics.com/","region":"米国中西部北部（ミネソタ）","members":13},"III|CCIW":{"full":"College Conference of Illinois & Wisconsin","url":"https://cciw.org/","region":"米国中西部（イリノイ、ウィスコンシン）","members":9},"III|NCAC":{"full":"North Coast Athletic Conference","url":"https://northcoast.org/","region":"米国中西部（主にオハイオ）＋インディアナ","members":9},"III|Empire 8":{"full":"Empire 8 Athletic Conference","url":"https://empire8.com/","region":"米国北東部（ニューヨーク州）","members":12},"III|Michigan Intercollegiate Athletic Association":{"full":"Michigan Intercollegiate Athletic Association","url":"https://miaa.org/","region":"米国中西部（ミシガン、インディアナ）","members":9},"III|NACC":{"full":"Northern Athletics Collegiate Conference","url":"https://naccsports.org/","region":"米国中西部（イリノイ、ウィスコンシン）","members":13},"III|PAC":{"full":"Presidents' Athletic Conference","url":"https://pacathletics.org/","region":"米国東部（ペンシルベニア西部、オハイオ、ウェストバージニア）","members":13}};

const QX={};

__lz("ORGX");

 
const YRS4=["2016-17", "2017-18", "2018-19", "2019-20", "2020-21", "2021-22"];
__lz("SP4");
const CT4={"AFGHANISTAN":["アフガニスタン",932.3,187.6,"AFG"],"ALAND ISLANDS":["オーランド諸島",769.6,107.1,"FIN"],"ALBANIA":["アルバニア",803.8,166.9,"ALB"],"ALGERIA":["アルジェリア",772.7,209.3,"DZA"],"ANDORRA":["アンドラ",754.6,161,null],"ANGOLA":["アンゴラ",822.2,335.5,"AGO"],"ANGUILLA":["アンギラ",600,238.7,null],"ANTIGUA & BARBUDA":["アンティグア・バーブーダ",603.6,242.3,null],"ARGENTINA":["アルゼンチン",593.2,403.7,"ARG"],"ARMENIA":["アルメニア",866.6,167.5,"ARM"],"ARUBA":["アルバ",582,256.8,null],"AUSTRALIA":["オーストラリア",163.1,373.6,"AUS"],"AUSTRIA":["オーストリア",778.9,145.3,"AUT"],"AZERBAIJAN":["アゼルバイジャン",872.8,167.7,"AZE"],"BAHAMAS":["バハマ",560.8,212.5,"BHS"],"BAHRAIN":["バーレーン",900.8,213.5,null],"BANGLADESH":["バングラデシュ",44.6,219.5,"BGD"],"BARBADOS":["バルバドス",610.4,254.7,null],"BELARUS":["ベラルーシ",802.1,126,"BLR"],"BELGIUM":["ベルギー",751.3,135.2,"BEL"],"BELIZE":["ベリーズ",530.6,241.9,"BLZ"],"BENIN":["ベナン",780.1,263.8,"BEN"],"BERMUDA":["バミューダ",592.1,193.5,null],"BOLIVIA":["ボリビア",596.1,349.8,"BOL"],"BOSNIA-HERZEGOVINA":["ボスニア・ヘルツェゴビナ",793.1,156.6,"BIH"],"BOTSWANA":["ボツワナ",833.7,367.2,"BWA"],"BRAZIL":["ブラジル",637.8,335.2,"BRA"],"BRITISH VIRGIN ISLANDS":["英領バージン諸島",595.8,238,null],"BRUNEI":["ブルネイ",100.4,282.5,"BRN"],"BULGARIA":["ブルガリア",813.9,161,"BGR"],"BURKINA FASO":["ブルキナファソ",769.2,256.4,"BFA"],"BURUNDI":["ブルンジ",857.1,307.3,"BDI"],"CAMBODIA":["カンボジア",75.6,256.4,"KHM"],"CAMEROON":["カメルーン",809,282.1,"CMR"],"CANADA":["カナダ",495.7,106.7,"CAN"],"CAPE VERDE":["カーボベルデ",707.9,248.6,null],"CAYMAN ISLANDS":["ケイマン諸島",550.7,235.2,null],"CENTRAL AFRICAN REPUBLIC":["中央アフリカ共和国",831.7,274.5,"CAF"],"CHAD":["チャド",822.8,248.5,"TCD"],"CHILE":["チリ",570.8,418.5,"CHL"],"COLOMBIA":["コロンビア",573.7,286,"COL"],"COMMONWEALTH OF DOMINICA":["ドミニカ国",605.1,247.6,null],"CONGO, THE DEMOCRATIC REPUBLIC OF THE":["コンゴ民主共和国",839.9,305.9,"COD"],"COSTA RICA":["コスタリカ",543.6,264.7,"CRI"],"CROATIA":["クロアチア",787.1,150.7,"HRV"],"CUBA":["キューバ",559.3,228.7,"CUB"],"CYPRUS":["キプロス",844.6,185.2,"CYP"],"CZECH REPUBLIC":["チェコ",778.2,138,"CZE"],"DEMOCRATIC YEMEN":["イエメン",901.1,247.3,"YEM"],"DENMARK":["デンマーク",752.8,119.5,"DNK"],"DOMINICAN REPUBLIC":["ドミニカ共和国",579.3,235.8,"DOM"],"EAST TIMOR":["東ティモール",132.4,324.7,"TLS"],"ECUADOR":["エクアドル",560,300.7,"ECU"],"EGYPT":["エジプト",844.4,213.2,"EGY"],"EL SALVADOR":["エルサルバドル",530.3,253.1,"SLV"],"ERITREA":["エリトリア",875.9,246.4,"ERI"],"ESTONIA":["エストニア",786.2,111.4,"EST"],"ETHIOPIA":["エチオピア",881.3,271.1,"ETH"],"FALKLAND ISLANDS":["フォークランド諸島",598.5,460.7,"FLK"],"FIJI":["フィジー",277.8,353.5,"FJI"],"FINLAND":["フィンランド",779.4,98.3,"FIN"],"FRANCE":["フランス",751.8,147.9,"FRA"],"FRENCH GUIANA":["仏領ギアナ",628.8,284.2,null],"FRENCH POLYNESIA":["仏領ポリネシア",366.1,353,null],"GABON":["ガボン",807.5,298.1,"GAB"],"GAMBIA":["ガンビア",731.7,253.3,"GMB"],"GEORGIA":["ジョージア",861.5,163.1,"GEO"],"GERMANY":["ドイツ",762.7,134.7,"DEU"],"GHANA":["ガーナ",771.4,272.1,"GHA"],"GIBRALTAR":["ジブラルタル",743.9,181.3,null],"GREECE":["ギリシャ",809.5,170.6,"GRC"],"GRENADA":["グレナダ",604.7,258.1,null],"GUADELOUPE":["グアドループ",604.4,244.9,null],"GUATEMALA":["グアテマラ",525.9,249,"GTM"],"GUERNSEY":["ガーンジー",735.5,139.3,null],"GUINEA":["ギニア",746.2,262.9,"GIN"],"GUYANA":["ガイアナ",612.8,280.4,"GUY"],"HAITI":["ハイチ",575.1,235.3,"HTI"],"HONDURAS":["ホンジュラス",535.7,249.6,"HND"],"HONG KONG":["香港",108.4,225.5,null],"HUNGARY":["ハンガリー",792.6,146.7,"HUN"],"ICELAND":["アイスランド",676.3,94,"ISL"],"INDIA":["インド",981.3,224.4,"IND"],"INDONESIA":["インドネシア",65.2,299.7,"IDN"],"IRAN":["イラン",905,194,"IRN"],"IRAQ":["イラク",873.3,191,"IRQ"],"IRELAND":["アイルランド",718,128.2,"IRL"],"ISLE OF MAN":["マン島",723.9,124.7,null],"ISRAEL":["イスラエル",854,198,"ISR"],"ITALY":["イタリア",775.5,154,"ITA"],"IVORY COAST (COTE D'IVOIRE)":["コートジボワール",759,272.7,"CIV"],"JAMAICA":["ジャマイカ",561.4,238.9,"JAM"],"JAPAN":["日本",186.7,181.3,"JPN"],"JERSEY":["ジャージー",736.9,140.1,null],"JORDAN":["ヨルダン",858.1,198.4,"JOR"],"KAZAKHSTAN":["カザフスタン",908.7,140.6,"KAZ"],"KENYA":["ケニア",879.2,295,"KEN"],"KOSOVO":["コソボ",803,160.8,"KOS"],"KUWAIT":["クウェート",888.5,202.8,"KWT"],"KYRGYZSTAN":["キルギス",939.4,163.7,"KGZ"],"LAO PEOPLE'S DEMOCRATIC REPUBLIC":["ラオス",74.6,234.8,"LAO"],"LATVIA":["ラトビア",788.7,116.3,"LVA"],"LEBANON":["レバノン",853.1,187.7,"LBN"],"LESOTHO":["レソト",838.1,390.8,"LSO"],"LIBERIA":["リベリア",748.5,276.2,"LBR"],"LIBYA":["リビア",813.6,211.7,"LBY"],"LIECHTENSTEIN":["リヒテンシュタイン",768.3,146.4,null],"LITHUANIA":["リトアニア",789.4,122.1,"LTU"],"LUXEMBOURG":["ルクセンブルク",756,138.5,"LUX"],"MACAU":["マカオ",106.6,225.9,null],"MACEDONIA":["北マケドニア",806.6,163.9,"MKD"],"MADAGASCAR":["マダガスカル",896.9,356,"MDG"],"MALAWI":["マラウイ",864.4,339.3,"MWI"],"MALAYSIA":["マレーシア",98.2,288.7,"MYS"],"MALI":["マリ",765,237.1,"MLI"],"MALTA":["マルタ",795,181.9,null],"MARTINIQUE":["マルティニーク",606.1,250.1,null],"MAURITIUS":["モーリシャス",924.9,361.5,null],"MEXICO":["メキシコ",493.9,220.4,"MEX"],"MICRONESIA":["ミクロネシア連邦",220.7,274.7,null],"MONACO":["モナコ",767.8,157.2,null],"MONTENEGRO":["モンテネグロ",798.4,160.1,"MNE"],"MOROCCO":["モロッコ",743,195.7,"MAR"],"MOZAMBIQUE":["モザンビーク",875.6,341.1,"MOZ"],"MYANMAR":["ミャンマー",58.3,227.9,"MMR"],"NAMIBIA":["ナミビア",815.7,362.3,"NAM"],"NEPAL":["ネパール",33.4,206.4,"NPL"],"NETHERLANDS - HOLLAND":["オランダ",750.4,131.1,"NLD"],"NETHERLANDS ANTILLES":["オランダ領アンティル",584.9,258,null],"NEW CALEDONIA":["ニューカレドニア",244.4,363.8,"NCL"],"NEW ZEALAND":["ニュージーランド",278.5,423.6,"NZL"],"NICARAGUA":["ニカラグア",540.8,256.4,"NIC"],"NIGER":["ニジェール",796.9,241.1,"NER"],"NIGERIA":["ナイジェリア",794.4,266.7,"NGA"],"NORWAY":["ノルウェー",744.4,103.8,"NOR"],"OMAN":["オマーン",922.7,226.2,"OMN"],"PAKISTAN":["パキスタン",944.6,203.1,"PAK"],"PALESTINIAN TERRITORIES":["パレスチナ",853.8,194.7,"PSX"],"PANAMA":["パナマ",553.8,268.9,"PAN"],"PAPUA NEW GUINEA":["パプアニューギニア",181.2,314.8,"PNG"],"PARAGUAY":["パラグアイ",607.2,365.8,"PRY"],"PEOPLE'S REPUBLIC OF CHINA":["中国",98.7,192.9,"CHN"],"PERU":["ペルー",573.9,338,"PER"],"PHILIPPINES":["フィリピン",124,261.1,"PHL"],"POLAND":["ポーランド",784.4,131.5,"POL"],"PORTUGAL":["ポルトガル",733.1,170.2,"PRT"],"QATAR":["カタール",903.2,216.2,"QAT"],"REPUBLIC OF MOLDOVA":["モルドバ",814.2,145.6,"MDA"],"REUNION":["レユニオン",918.8,364,null],"ROMANIA":["ルーマニア",808.4,150.9,"ROU"],"RUSSIA":["ロシア",830.1,112.8,"RUS"],"RWANDA":["ルワンダ",857.7,302.7,"RWA"],"SAINT BARTHELEMY":["サン・バルテルミー",600.7,239.7,null],"SAINT LUCIA":["セントルシア",606.3,252.4,null],"SAINT MARTIN":["サン・マルタン",600.1,239.1,null],"SAMOA":["サモア",303.5,340.5,null],"SAUDI ARABIA":["サウジアラビア",887.3,220.8,"SAU"],"SCOTLAND":["スコットランド",721.3,118,"GBR"],"SENEGAL":["セネガル",731.9,248.5,"SEN"],"SERBIA":["セルビア",800.4,155.7,"SRB"],"SEYCHELLES":["セーシェル",927.1,311.6,null],"SIERRA LEONE":["シエラレオネ",741.8,269.3,"SLE"],"SINGAPORE":["シンガポール",70.6,292.4,null],"SLOVAKIA":["スロバキア",789,141.5,"SVK"],"SLOVENIA":["スロベニア",783.1,149.9,"SVN"],"SOLOMON ISLANDS":["ソロモン諸島",223.6,322.2,"SLB"],"SOUTH AFRICA":["南アフリカ",825.8,391.5,"ZAF"],"SOUTH KOREA":["韓国",160.5,180.5,"KOR"],"SPAIN":["スペイン",744.8,168.7,"ESP"],"SRI LANKA":["スリランカ",8.3,272.6,"LKA"],"ST. KITTS AND NEVIS":["セントクリストファー・ネービス",600.9,241.4,null],"ST. VINCENT & THE GRENADINES":["セントビンセント・グレナディーン",605.8,254.5,null],"SUDAN":["スーダン",851,244.7,"SDN"],"SURINAME":["スリナム",621.1,283.5,"SUR"],"SWEDEN":["スウェーデン",755.6,91,"SWE"],"SWITZERLAND":["スイス",763.8,147.8,"CHE"],"SYRIAN ARAB REPUBLIC":["シリア",857.9,184.9,"SYR"],"TAIWAN":["台湾",127.5,221.3,"TWN"],"TANZANIA, UNITED REPUBLIC OF":["タンザニア",870.2,317,"TZA"],"THAILAND":["タイ",67.8,247.5,"THA"],"TIMOR-LESTE":["東ティモール",132.4,324.7,"TLS"],"TONGA":["トンガ",297.6,364.2,null],"TRINIDAD & TOBAGO":["トリニダード・トバゴ",606.1,262.7,"TTO"],"TUNISIA":["チュニジア",783.5,189.1,"TUN"],"TURKEY":["トルコ",842.2,171.1,"TUR"],"TURKMENISTAN":["トルクメニスタン",902.8,169.5,"TKM"],"TURKS & CAICOS ISLANDS":["タークス・カイコス諸島",575.8,227.6,null],"UGANDA":["ウガンダ",865.5,290.4,"UGA"],"UKRAINE":["ウクライナ",818.9,138.5,"UKR"],"UNITED ARAB EMIRATES":["アラブ首長国連邦",914,221.9,"ARE"],"UNITED KINGDOM":["イギリス",729.4,124.2,"GBR"],"URUGUAY":["ウルグアイ",614.8,401.9,"URY"],"UZBEKISTAN":["ウズベキスタン",912.9,163.6,"UZB"],"VANUATU":["バヌアツ",246.8,345.6,"VUT"],"VENEZUELA":["ベネズエラ",597.1,273.8,"VEN"],"VIETNAM":["ベトナム",84.2,227.5,"VNM"],"YEMEN":["イエメン",896.8,247.9,"YEM"],"YUGOSLAVIA":["旧ユーゴスラビア",799.9,156.3,null],"ZAMBIA":["ザンビア",844.1,343.4,"ZMB"],"ZIMBABWE":["ジンバブエ",851.3,357,"ZWE"]};
__lz("GW");
__lz("GU");
__lz("SCH");
const ASCH={"78":"128","76":"128","77":"128","691":"768","145":"193","484":"490","725":"87","751":"169","127":"164","175":"229","625":"690","437":"458","400":"404","466":"471","107":"14","108":"14","381":"368","380":"368","379":"368","461":"469","462":"469","94":"1320","93":"1320","430":"456","429":"456","698":"792","699":"792","386":"388","362":"340","150":"201","153":"201","152":"201","151":"201","244":"2743","585":"631","238":"2707","237":"2707","445":"464","7":"1004","373":"355","607":"669","512":"52","239":"2711","707":"797","716":"810","17":"1014","18":"1014","28":"1068","477":"482","479":"482","478":"482","m_yutahata":"275","327":"302","759":"365","195":"235","213":"257","356":"334","51":"110","52":"110","593":"657","270":"28","81":"128","146":"193","486":"490","487":"490","406":"404","405":"404","403":"404","401":"404","402":"404","404":"404","590":"651","210":"254","211":"254","389":"388","602":"664","667":"740","452":"465","460":"466","609":"670","610":"670","653":"731","498":"508","538":"551","740":"99","741":"99","42":"109","164":"202","9":"1004","182":"231","183":"231","345":"316","346":"316","441":"459","605":"667","606":"667","442":"460","595":"659","631":"7","423":"433","516":"522","629":"694","628":"694","336":"306","503":"509","511":"518","300":"301","342":"312","271":"28","122":"157","353":"328","692":"768","758":"255","34":"107","643":"719","636":"706","635":"706","475":"48","603":"664","198":"236","453":"465","582":"626","681":"754","680":"754","500":"508","499":"508","586":"631","13":"101","15":"101","14":"101","421":"43","106":"1395","481":"487","709":"797","148":"198","537":"550","695":"774","427":"454","515":"522","626":"694","526":"539","420":"418","520":"529","282":"29","568":"603","467":"471","639":"716","666":"740","260":"277","261":"277","470":"474","215":"26172","480":"487","279":"28600","718":"817","411":"406","580":"625","535":"550","236":"270","337":"310","171":"222","525":"539","630":"698","563":"596","564":"596","254":"277","256":"277","255":"277","455":"466","749":"1356","20":"102","706":"797","348":"327","79":"128","490":"497","581":"626","8":"1004","616":"678","349":"327","761":"255","623":"688","622":"688","128":"164","592":"651","110":"14","418":"418","351":"328","417":"415","57":"112","539":"554","627":"694","33":"107","377":"367","574":"610","573":"610","760":"365","682":"756","611":"671","638":"716","748":"1356","202":"244","615":"674","752":"107","245":"2743","367":"346","527":"539","341":"311","131":"173","281":"29","502":"509","514":"522","552":"575","633":"702","308":"30136","31":"107","476":"482","463":"47","22":"1028","23":"1028","335":"shawnee","729":"9011","292":"30054","293":"30054","294":"30054","730":"92","739":"98","0":"100","1":"100","311":"30147","233":"2697","232":"2697","234":"2697","89":"13028","3":"1001","2":"1001","4":"1001","70":"1257","374":"356","424":"435","332":"30267","120":"155","242":"2720","19":"1015","97":"1334","205":"24639","58":"11276","189":"23157","92":"1318","544":"560","561":"591","727":"8875","315":"30152","414":"408","203":"246","134":"174","36":"1076","16":"1013","733":"9630","734":"9630","274":"2814","273":"2814","312":"30147","313":"30147","5":"1001","115":"1462","572":"608","124":"159","325":"30193","371":"35","39":"1079","735":"9630","11":"1009","275":"2814","314":"30147","235":"2697","72":"1257","492":"499","298":"30093","287":"30013","35":"1071","91":"1314","409":"405","408":"405","333":"30267","243":"2720","483":"49","192":"233","545":"560","75":"12799","224":"2696","226":"2696","225":"2696","73":"1266","722":"8577","316":"30153","296":"30090","113":"1439","375":"356","251":"2759","250":"2759","177":"230","165":"20576","125":"159","201":"241","249":"2755","648":"728","317":"30153","188":"23121","190":"23157","62":"1156","227":"2696","413":"407","324":"30191","49":"1098","366":"345","330":"30260","68":"1240","304":"30125","562":"591","309":"30138","112":"1433","64":"12","305":"30127","323":"30179","221":"264","613":"673","118":"150","119":"150","675":"750","676":"750","200":"239","48":"1094","553":"580","647":"727","686":"764","179":"23008","541":"555","385":"382","219":"264","218":"264","359":"337","674":"750","620":"686","696":"780","714":"804","533":"549","69":"1254","217":"264","85":"1297","570":"607","102":"137","178":"23008","363":"341","222":"266","129":"166","621":"686","697":"780","370":"348","685":"760","288":"30031","360":"337","365":"344","142":"185","199":"239","555":"581","756":"449","755":"449","473":"479","65":"120","289":"30035","138":"177","443":"461","395":"4","320":"30160","557":"582","426":"45","252":"276","637":"713","684":"760","358":"337","63":"1179","143":"19","678":"750","754":"449"};
const SCHN={"7":"Alabama State University","14":"University at Albany","29":"University of Arizona","28":"Arizona State University","43":"Austin Peay State University","47":"Ball State University","52":"Bellarmine University","87":"Butler University","101":"California State University, Northridge","102":"California State University, Sacramento","107":"University of California, Berkeley","109":"University of California, Irvine","110":"University of California, Los Angeles","112":"University of California, San Diego","1004":"University of Central Arkansas","128":"University of Central Florida","1014":"College of Charleston (South Carolina)","48":"Charleston Southern University","157":"University of Colorado Boulder","164":"University of Connecticut","169":"Creighton University","173":"Davidson College","193":"Duke University","198":"East Tennessee State University","201":"Eastern Illinois University","202":"Eastern Kentucky University","1068":"Elon University","222":"Fairleigh Dickinson University, Metropolitan Campus","235":"University of Florida","229":"Florida Atlantic University","231":"Florida International University","236":"Fordham University","244":"Furman University","257":"University of Georgia","255":"Georgia Institute of Technology","254":"Georgia State University","270":"Hampton University","275":"Harvard University","277":"University of Hawaii, Manoa","302":"University of Illinois Chicago","301":"University of Illinois Urbana-Champaign","2743":"University of the Incarnate Word","306":"Indiana University, Bloomington","310":"Iona University","312":"University of Iowa","311":"Iowa State University","316":"Jacksonville University","328":"University of Kansas","327":"Kansas State University","334":"University of Kentucky","340":"La Salle University","346":"Lamar University","355":"Liberty University","30136":"Lindenwood University","28600":"Lipscomb University","99":"Long Beach State University","365":"Louisiana State University","671":"University of Louisiana at Lafayette","367":"University of Louisville","388":"Marshall University","368":"University of Massachusetts Lowell","404":"University of Memphis","406":"Mercer University","408":"Mercyhurst University","415":"University of Miami (Florida)","418":"University of Michigan","433":"University of Mississippi","669":"Missouri State University","2707":"University of Missouri-Kansas City","454":"Murray State University","464":"University of Nebraska at Omaha","465":"University of Nevada, Las Vegas","466":"University of Nevada, Reno","469":"University of New Hampshire","471":"New Jersey Institute of Technology","474":"LSU New Orleans","482":"Niagara University","487":"University of North Alabama","456":"University of North Carolina Asheville","490":"North Carolina State University","460":"University of North Carolina Wilmington","458":"The University of North Carolina at Charlotte","459":"The University of North Carolina at Greensboro","2711":"University of North Florida","497":"University of North Texas","508":"Northwestern State University","509":"Northwestern University","518":"The Ohio State University","522":"University of Oklahoma","529":"University of Oregon","539":"Pennsylvania State University","551":"University of Portland","550":"Portland State University","1320":"Presbyterian College","554":"Princeton University","575":"University of Richmond","625":"Samford University","626":"San Diego State University","631":"Santa Clara University","1356":"Seattle University","651":"University of South Florida","657":"University of Southern California","659":"Southern Illinois University at Carbondale","664":"The University of Southern Mississippi","667":"Southern Utah University","596":"St. Bonaventure University","603":"St. John's University (New York)","610":"Saint Mary's College of California","674":"Stanford University","678":"Stetson University","688":"Syracuse University","1395":"Tarleton State University","690":"Temple University","694":"University of Tennessee, Knoxville","26172":"Texas A&M University-Corpus Christi","702":"University of Texas at Arlington","698":"Texas Christian University","670":"Texas State University","706":"University of Texas at San Antonio","716":"Troy University","719":"The University of Tulsa","731":"Utah State University","740":"Virginia Commonwealth University","756":"University of Washington","754":"Washington State University","768":"West Virginia University","774":"Western Michigan University","792":"Winthrop University","797":"University of Wisconsin-Milwaukee","810":"Wright State University","817":"Youngstown State University","12":"University of Alaska Fairbanks","13028":"Anderson University (South Carolina)","35":"Ashland University","30093":"Auburn University at Montgomery","49":"Barry University","92":"California State University, Dominguez Hills","98":"California State University, East Bay","100":"California State University, Los Angeles","1001":"Catawba College","1009":"University of Central Oklahoma","1013":"University of Charleston (West Virginia)","8875":"Chowan University","1015":"Christian Brothers University","20576":"Clayton State University","155":"Colorado School of Mines","2720":"Colorado State University Pueblo","159":"Columbus State University","1028":"Concord University","174":"Davis & Elkins College","30193":"Emmanuel University (Georgia)","1071":"Emporia State University","1076":"Fairmont State University","23157":"Felician University","1079":"University of Findlay","230":"Florida Institute of Technology","233":"Florida Southern College","9011":"Fort Hays State University","241":"Franklin Pierce University","30147":"Fresno Pacific University","246":"Gannon University","1098":"Glenville State University","2697":"University of Hawaii at Hilo","2696":"Hawaii Pacific University","30267":"University of Jamestown","345":"Lake Superior State University","30013":"Lee University","356":"Lincoln University (Missouri)","30138":"McKendree University","405":"Menlo College","407":"Mercy University","1240":"Minnesota State University Moorhead","30125":"Minot State University","435":"Missouri University of Science and Technology","1156":"University of Nebraska at Kearney","8577":"New Mexico Highlands University","1257":"Newberry College","30054":"Newman University","1266":"Northern State University","24639":"Nova Southeastern University","30179":"Oklahoma Christian University","1314":"Pittsburg State University","1318":"Post University","560":"Queens College (New York)","591":"Saginaw Valley State University","30127":"Simon Fraser University","11276":"University of South Carolina Aiken","30152":"Southern Nazarene University","2755":"Southwest Baptist University","30191":"Spring Hill College","1334":"St. Edward's University","608":"Saint Leo University","30090":"Texas A&M International University","499":"Truman State University","30153":"Union University","728":"Upper Iowa University","23121":"University of Texas at Dallas","2814":"Washburn University","1433":"Wayne State College (Nebraska)","1439":"West Virginia State University","9630":"West Virginia Wesleyan College","2759":"Western Colorado University","30260":"Westmont College","12799":"Wheeling University","1462":"Wingate University","4":"Adrian College","19":"Allegheny College","45":"Babson College","120":"Carroll University (Wisconsin)","137":"University of Chicago","150":"Coe College","166":"Cornell College","30035":"Crown College (Minnesota)","177":"DePauw University","185":"Dickinson College","239":"Franklin & Marshall College","1094":"George Fox University","264":"Grinnell College","266":"Gustavus Adolphus College","276":"Haverford College","30160":"Houghton University","337":"Knox College","341":"University of La Verne","344":"Lake Forest College","348":"Lawrence University","1179":"Linfield University","382":"Manhattanville University","449":"Mount Holyoke College","461":"Nazareth University","1254":"Neumann University","479":"New York University","30031":"University of Northwestern-St. Paul","23008":"University of the Ozarks (Arkansas)","1297":"Pacific Lutheran University","549":"Pomona-Pitzer Colleges","555":"Principia College","581":"University of Rochester","580":"Rochester Institute of Technology","582":"Rockford University","673":"Springfield College","607":"St. Lawrence University","686":"Swarthmore College","713":"Trinity College (Connecticut)","727":"Union College (New York)","750":"Wartburg College","760":"Wellesley College","764":"Wesleyan University (Connecticut)","780":"Whitman College","804":"University of Wisconsin-Superior"};



const NEWS={asof:"2027-01-01",
items:[
 {date:"2026-12-29",title:"ホワイトハウス、大学スポーツ法案の署名式を1月4日に開く予定と明らかに（まだ未成立）",sum:"留学生20%までの上限が入った大学スポーツ法案（S.4668）に、大統領が1月4日（米国時間）にホワイトハウスの式典で署名する予定だと、ホワイトハウスが明らかにしました（12月29日、AP通信）。12月27日の時点では、記者の話として伝えられていた日付です。署名すれば、法案は成立します。留学生の上限が始まるのは2029-30年度からです。浪人や入学の遅れがなければ、いまの高1が入学する年度にあたります。先に入学した人も、2029-30年度に大学にいれば、数に入る可能性があります。1月1日朝（日本時間）の時点では、まだ署名していません。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"AP通信（ESPN 掲載、2026年12月29日）",url:"https://www.espn.com/college-sports/story/_/id/50912697/protect-college-sports-act-signed-law-monday",status:"verified-news",eff:"成立すれば2029年7月1日発効（2029-30年度から）",at:{"b-outlook":"注目したいポイント"},pages:["b-now","b-outlook","b-timeline"]},
 {date:"2026-12-28",title:"NCAAのD1理事会、大学スポーツ法案の成立に備えて最初の決定。いま在籍している選手は、これまでの資格も使える",sum:"いま米国の大学にいる選手に関わる話です。これから入学する人は、NCAAがすでに決めた5年のルールのままです。NCAAのD1理事会は12月28日、大学スポーツ法案（S.4668）の成立に備えて、当面の扱いを決めました。①これまでの規則（5年のうち4シーズン）で出場してきた在籍中の選手は、成立したあとも、その資格を使い切るまで出られます。②2022年秋に入学した選手は、4シーズンを終えていても、成立したあと、成績などの条件を満たし、チームの登録人数に空きがあれば、この年度の残りの試合に出られます。③アメリカンフットボールは、2026-27年度だけ、転校の届け出ができる期間を1月4日から2月8日までにのばします。NCAAは、法案は1月上旬に成立する見込みとしています。まだ成立していません。",cat:"eligibility",div:["D1"],src:"NCAA（2026年12月28日）",url:"https://www.ncaa.org/news/di-board-of-directors-takes-first-steps-toward-implementing-pcsa/",status:"verified-primary",eff:"①②は法案が成立したとき",at:{"g-elig":"5年の時計"},pages:["g-elig","b-now"]},
 {date:"2026-12-28",title:"20%上限、法案をまとめた議員が「始まる前に、次の議会で調整される」と声明（報道。まだ決まっていない）",sum:"大学スポーツ法案（S.4668）をまとめた上院のクルーズ議員は、留学生20%までの上限について、始まる日より十分前に、次の議会で適切に調整されると確信している、と声明で述べました。特に、アラスカ大学とそのアイスホッケー部への影響に対応するとしています。大統領も協力する考えだとしています。アラスカ州のマカウスキー議員の事務所も、使いやすい形に直す法案を次の議会で進める約束を取りつけた、と説明しています。アラスカの2つの州立大学では、アイスホッケー部は、どちらも29人のうち15人が留学生です。調整されるという話は議員側の説明で、どう変えるかも、ほかの種目や大学が対象になるかも、決まっていません。次の議会は2027年1月に始まります。上限が始まるのは、法案が成立すれば2029-30年度からです。",cat:"legislation",div:["D1","D2","D3","NAIA"],sp:["m-icehockey","w-icehockey"],src:"Anchorage Daily News（2026年12月28日）",url:"https://www.adn.com/sports/2026/12/28/how-will-the-protect-college-sports-act-affect-alaska-universities/",status:"verified-news",at:{"b-outlook":"注目したいポイント"},pages:["b-outlook","b-now"]},
 {date:"2026-12-27",title:"大学スポーツ法案への署名は、1月4日にホワイトハウスで行う見込み（報道。まだ未成立）",sum:"留学生20%までの上限が入った大学スポーツ法案（S.4668）に、大統領が1月4日にホワイトハウスで署名する見込みだと、12月27日に報じられました。前は、1月1日にアメフトの試合会場で署名するという見方もありました。1月4日は確定した日ではなく、変わることもあります。いまの議会は1月3日までですが、そのあとでも、法案が届いてから10日以内（日曜を除く）なら署名できます。1月1日朝（日本時間）の時点で、まだ署名の記録はなく、成立していません。成立しても、20%上限が始まるのは2029-30年度からです。（追記：12月29日、ホワイトハウスが1月4日の署名式の予定を明らかにしました。上の12月29日の記事を参照。）",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"Awful Announcing（2026年12月27日。Yahoo Sports の記者の話）",url:"https://awfulannouncing.com/college-football/donald-trump-not-expected-protect-college-sports-act.html",status:"verified-news",at:{"b-outlook":"注目したいポイント"},pages:["b-now","b-outlook","b-timeline"]},
 {date:"2026-12-27",title:"20%上限、法案を支持した議員が「1月中、遅くとも3月までに見直したい」。NCAAの会長も変更に期待（報道）",sum:"大学スポーツ法案（S.4668）を支持した上院のクーンズ議員は、留学生20%までの上限を早く見直したいと話しました。チームごとの20%ではなく「大学の全チームを合わせて30%まで」とする案や、上限そのものをなくす案を挙げています（Front Office Sports の取材を、College Hockey Insider が紹介）。NCAAのベーカー会長は、上限はNCAAが求めたものではなく、2029年に始まるまでに見直される可能性があると期待を示しました（12月26日、The Boston Globe）。どちらも本人の考えで、上限を変えることが決まったわけではありません。変えるには、別の法律が必要です。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"College Hockey Insider（2026年12月27日。The Boston Globe のベーカー会長の記事も紹介）",url:"https://www.collegehockeyinsider.com/p/college-hockey-coaches-continue-to",status:"verified-news",at:{"b-outlook":"注目したいポイント"},pages:["b-outlook","b-now"]},
 {date:"2026-12-24",title:"20%上限、NHLも次の議会に変更を求める考え。大学テニスの団体は反対の声明（報道）",sum:"大学スポーツ法案（S.4668）に入った留学生20%までの上限について、北米プロアイスホッケーリーグ（NHL）が、2027年1月に始まる次の議会に、適切な変更を求めていくと声明を出したと、12月24日に報じられました。大学テニスの団体（ITA）は、テニス部そのものをなくす大学が出るおそれがあるとして反対しています。2022年にD1に入学したテニスの1年生では、男子の64%、女子の61%が留学生でした（NCAAの集計）。いま在籍している選手を数から外す定めはない、とも報じています。上限を変えるかどうかも、ほかの種目がどうなるかも、決まっていません。法案は大統領の署名待ちで、1月1日朝（日本時間）の時点では、まだ成立していません。",cat:"legislation",div:["D1","D2","D3","NAIA"],sp:["m-tennis","w-tennis","m-icehockey","w-icehockey"],src:"The Dallas Morning News（Jefferson City News Tribune 掲載、2026年12月24日）",url:"https://www.newstribune.com/news/2026/dec/24/protect-college-sports-act-hangs-one-group-of/",status:"verified-news",at:{"b-outlook":"注目したいポイント"},pages:["b-outlook","b-now","d-rookies"]},
 {date:"2026-12-24",title:"20%上限、成立したあとに見直す動き。法案をまとめた議員が「少なくともアイスホッケーは直す」（報道）",sum:"大学スポーツ法案（S.4668）に入った留学生20%までの上限について、与野党の議員が見直しに前向きだと、CNNが12月24日に報じました。法案をまとめた上院のクルーズ議員は、少なくともアイスホッケーについては直すと述べ、2027年に話し合うとしています。アイスホッケーには留学生が多く、上限で大きな影響を受けるチームがあるためです。どう直すか、ほかの種目も対象になるかは決まっていません。法案は、1月1日朝（日本時間）の時点で、まだ署名されていません。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"CNN（Yahoo Sports 掲載、2026年12月24日）",url:"https://sports.yahoo.com/college-sports/articles/restriction-international-athletes-sending-shock-150021068.html",status:"verified-news",at:{"b-outlook":"注目したいポイント"},pages:["b-outlook","b-now"]},
 {date:"2026-12-24",title:"20%上限入りの大学スポーツ法案（S.4668）、大統領に送る確定版の本文が公開（まだ未成立）",sum:"上院と下院が可決した法案の、確定版の本文が公開されました。第128条に、各チームの留学生を公式ロスターの20%まで（10人未満のチームは1人まで）とし、2029年7月1日に発効する定めがあります。対象は連邦の学生支援（Title IV）に参加する大学で、NCAAの大学だけに限る定めはなく、NAIAの大学や短大にも当てはまる書き方です。外国のオリンピック・パラリンピック委員会から、競技のための支援を受けた人は、米国籍や永住権があっても数に入ります。すでに在籍している選手を数から外す定めは見当たりません。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米政府出版局（S. 4668 Enrolled Bill）",url:"https://www.govinfo.gov/content/pkg/BILLS-119s4668enr/html/BILLS-119s4668enr.htm",status:"verified-primary",eff:"成立すれば2029年7月1日発効（2029-30年度から）",at:{"b-outlook":"もし20%上限ができたら"},pages:["b-outlook","b-now","d-cap"]},
 {date:"2026-12-23",title:"NCAA、大学スポーツ法案が成立したあとの扱いを説明。転校・5年の出場期間・入学前の試合の3点",sum:"NCAAは、大学スポーツ法案（S.4668）に大統領が署名したあとの扱いを説明しました。①転校：署名のあとの最初の転校を、出場資格を失わない「1回目」に数えます。法案では、4年制大学どうしの2回目の転校をすると、ヘッドコーチの退任などの例外を除き、次の1年は試合に出られません。②5年の出場期間：D1・D2が対象で、D3には当てはまりません。③入学前の試合：バスケットボールは、19歳の誕生日か大学へのフルタイム入学の、早いほうより前に出た試合を理由に、プロとは扱われません。ほかの種目にも広げる案を、D1が2027年1月12〜13日に審議します。NCAAの規則の改正は、2月初めと4月に分けて行い、5月初めに臨時の総会をオンラインで開く見込みです。①〜③の法案の定めは、本文（第112条・第113条）でも確かめました。法案は、まだ成立していません。",cat:"eligibility",div:["D1","D2","D3"],src:"Collegiate Water Polo Association（NCAA提供の文章を掲載、2026年12月23日）",url:"https://collegiatewaterpolo.org/national-collegiate-athletic-association-releases-additional-clarification-information-for-protect-college-sports-act/",status:"verified-news",eff:"法案が成立したとき",at:{"g-transfer":"法案が成立すると","g-elig":"アマチュア資格"},pages:["g-elig","g-transfer","u-rules"]},
 {date:"2026-12-22",title:"NCAA、大学スポーツ法案が成立すれば、裁判中の選手の多くが5シーズン目に出場できると大学に通知（報道）",sum:"NCAAは12月22日、大学スポーツ法案（S.4668）が成立すると、出場資格を裁判で争っている選手の多くが5シーズン目に出場できるようになる、と大学に文書で伝えました。法案も、D1・D2の出場期間を5年と定めています（第113条。大学へのフルタイム入学か、19歳の誕生日のあとの年度の始まりの、早いほうから数えます）。エージェントとの契約などでプロとみなされる選手は、別の手続きが要る場合があります。いまの選手の話です。これから入学する人には、NCAAがすでに決めた、同じ5年の数え方が当てはまります。法案は、大統領の署名待ちです。",cat:"eligibility",div:["D1"],src:"ESPN（2026年12月22日）",url:"https://www.espn.com/college-sports/story/_/id/50862393/ncaa-says-pcsa-clears-disputed-athletes-play-fifth-year",status:"verified-news",eff:"法案が成立したとき",pages:["g-elig","me-years"]},
 {date:"2026-12-20",title:"米上院、20%上限入りの大学スポーツ法案（S.4668の修正版）を71対27で可決。議会を通過し、大統領の署名待ち（まだ未成立）",sum:"12月20日未明（米東部時間。日本時間では同じ日の午後）、上院は討論打ち切りを71対27で可決し、続けて下院の修正に同意する動議を71対27で可決しました。これで上院と下院が同じ中身の法案を可決し、法案は大統領に送られます。大統領が署名すると成立し、各チームの留学生を公式ロスターの20%まで（2029-30年度から）とする定めも入ります。1月1日朝（日本時間）の時点で、大統領はまだ署名していません。議会の公式データ（1月1日未明、日本時間の更新分）には、法案が大統領に届いた記録はまだありません。ホワイトハウスが12月31日までに公表した、署名した法案の一覧にも、入っていません。ホワイトハウスは、1月4日（米国時間）に署名式を開く予定だと明らかにしました（上の12月29日の記事）。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米上院 記者席の本会議の記録（2026年12月19日〜20日）／ESPN・Yahoo Sports（2026年12月20日）",url:"https://www.dailypress.senate.gov/saturday-december-19-2026/",status:"verified-primary",eff:"成立すれば2029年7月1日発効（2029-30年度から）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-19",title:"上院、20%上限入りの大学スポーツ法案（S.4668の修正版）は12月19日午後（米東部時間）の時点でまだ採決されず。先に並ぶ人事の討論は12月20日朝（米東部時間。日本時間の同日夜）まで（まだ未成立）",sum:"12月18日夜（米東部時間）、上院は、先に並んでいた人事103件の一括審議で討論打ち切りを51対44で可決しました。その討論の時間は12月20日午前8時（米東部時間。日本時間では同じ日の午後10時）に切れ、この法案の討論打ち切りの採決はその後に並んでいます。12月19日午後1時半（米東部時間）ごろまでの上院の記録に、この法案の採決はありません。報道では、上院は週末に採決する見込みとされています。上院が可決し、大統領が署名するまで成立しません。（追記：12月20日未明（米東部時間）、上院は71対27で可決しました。上の12月20日の記事を参照。）",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米上院 記者席の本会議の記録（2026年12月18日・19日）／WVVA（2026年12月18日）",url:"https://www.dailypress.senate.gov/saturday-december-19-2026/",status:"verified-primary",eff:"成立すれば2029年7月1日発効（2029-30年度から）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-18",title:"上院、20%上限入りの大学スポーツ法案（S.4668の修正版）の「討論打ち切り」の採決ができる状態に。12月18日夕方の時点で未採決（まだ未成立）",sum:"12月16日に申し立てた討論打ち切り（クローチャー）は、12月18日に採決できる状態になりました。ただし上院の本会議の記録では、判事の人事など4件の後、5番目に並んでいます。12月18日午後5時（米東部時間）ごろまでに、上院はこの法案の採決をしていません。報道によると、上院の多数党の院内総務は、全会一致の合意がなければ、週末まで日程が埋まっていると述べています。上院が可決し、大統領が署名するまで成立しません。（追記：12月20日未明（米東部時間）、上院は71対27で可決しました。上の12月20日の記事を参照。）",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米上院 記者席の本会議の記録（2026年12月17日・18日）／CQ-Roll Call（2026年12月17日）",url:"https://www.dailypress.senate.gov/friday-december-18-2026/",status:"verified-primary",eff:"成立すれば2029年7月1日発効（2029-30年度から）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-16",title:"米上院、20%上限入りの大学スポーツ法案（S.4668の修正版）で討論打ち切りを申し立て（まだ未成立）",sum:"12月16日深夜（米東部時間）、上院の多数党の院内総務が、下院が可決した修正版に同意する動議を取り上げ、ほかの修正を出せないようにしたうえで、討論を打ち切る手続き（クローチャー）を申し立てました。討論を打ち切るには、上院議員100人のうち60人以上の賛成が必要です。12月18日朝（日本時間）の時点で採決の日時は決まっておらず、農業法案などの採決が先に控えています。上院が可決し、大統領が署名するまで成立しません。（追記：12月20日未明（米東部時間）、上院は71対27で可決しました。上の12月20日の記事を参照。）",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米上院 記者席の本会議の記録（2026年12月16日・17日）",url:"https://www.dailypress.senate.gov/wednesday-december-16-2026/",status:"verified-primary",eff:"成立すれば2029年7月1日発効（2029-30年度から）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-15",title:"米下院、留学生20%上限を加えた大学スポーツ法案（S.4668の修正版）を218対205で可決（まだ未成立）",sum:"12月15日夜（米東部時間）、下院は修正版の法案を218対205で可決しました（共和党の21人が反対、民主党の26人が賛成）。修正案#63の本文では、各代表チームの公式ロスターのうち、米国籍でも永住者でもない選手を20%まで（10人未満のチームは1人まで）とし、2029年7月1日に発効、2029-30年度から当てはめます。収益分配の上限の開始を2028年1月1日に遅らせる、コーチの違約金に上限を設ける、といった変更も含みます。中身が変わったため、上院がもう一度可決し、大統領が署名するまで成立しません。12月17日朝（日本時間）の時点で、上院の採決の日程は決まっていません。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米下院 採決の記録（Roll Call 364）／修正案#63の本文（下院議事運営委員会）／ESPN・AP（2026年12月15日）",url:"https://clerk.house.gov/Votes/2026364",status:"verified-primary",eff:"成立すれば2029年7月1日発効（2029-30年度から）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-15",title:"20%上限の入った大学スポーツ法案、下院で採決の段階に（まだ未成立。審議の進め方を213対211で可決）",sum:"12月14日に議事運営委員会が決めた新しいルール（H.Res.1698）が、本会議で213対211の僅差で可決されました（その前の手続きの採決は212対211）。このルールにより、TEAM USA Act（各チームの留学生を20%まで）を加える修正案#63が採択扱いとなり、修正版の法案そのものの採決に進みます。法案本体の採決は同じ日の夜に予定されていると報じられましたが、（追記：同じ日の夜、法案は218対205で可決されました。上の12月15日の記事を参照。）上院がもう一度可決し、大統領が署名するまでは成立しません。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米下院 共和党クロークルーム（本会議の記録、Roll no. 360・361）／Yahoo Sports（2026年12月15日）",url:"https://repcloakroom.house.gov/floor/tuesday-december-15th-2026/",status:"verified-primary",eff:"成立すれば2029-30年度から（TEAM USA Act の定め）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-14",title:"下院の議事運営委員会、20%上限（TEAM USA Act）を加えた大学スポーツ法案を本会議へ",sum:"12月10日の否決を受けて委員会がもう一度開かれ、新しい審議のルールを8対4で決めました。同時に採択扱いとなるウォルバーグ議員の修正案（#63）の要約には「TEAM USA Act を加える」とあり、各チームの留学生を20%までとする内容が入っています（のちに修正案の本文で確認）。収益分配の上限の開始を2028年1月1日に遅らせる、コーチの違約金に上限を設ける、といった変更も含みます。本会議の採決は12月15日の見込みと報じられています。下院で中身が変わるため、成立には上院がもう一度可決する必要があります。",cat:"legislation",div:["D1","D2","D3","NAIA"],src:"米下院 議事運営委員会／CQ-Roll Call（2026年12月14日）",url:"https://rules.house.gov/bill/119/s-4668",status:"verified-primary",eff:"成立すれば2029-30年度から（TEAM USA Act の定め）",pages:["b-now","b-timeline","b-outlook"]},
 {date:"2026-12-10",title:"米下院、大学スポーツ法案（S.4668）の審議のルールを205対220で否決",sum:"上院を通った法案を修正なしで審議するためのルール（H.Res.1692）が、本会議で否決されました。共和党の12人が反対に回りました。法案そのものの採決には進んでいません。ホワイトハウスは同じ日、早期の可決を支持する声明を出していました。",cat:"legislation",div:["D1","D2","D3"],src:"米下院 議事運営委員会（採決の記録）／Front Office Sports",url:"https://rules.house.gov/bill/119/s-4668",status:"verified-primary",pages:["b-now","b-timeline"]},
 {date:"2026-12-04",title:"米下院、上院の大学スポーツ法案（S.4668）を修正なしで採決する方針と報道",sum:"下院の共和党指導部は、上院を通過した Protect College Sports Act を、12月7日の週に修正なしで採決する方針だと報じられました（関係者の話。正式な発表はまだありません）。この場合、留学生を各チーム20%までとする修正案#18は採決されない見込みです。",cat:"legislation",div:["D1","D2","D3"],src:"Bloomberg Government・CQ-Roll Call（2026年12月4日）",url:"https://rollcall.com/2026/12/04/college-sports-bill-enters-red-zone-with-house-vote-scheduled-next-week",status:"verified-news",pages:["b-now"]},
 {date:"2026-12-03",title:"D3：年齢ベースの5年ルールなど、2027年1月の総会で審議",sum:"D3の総会の議案に、年齢ベースの出場期間（2027-3。19歳の基準を外す修正案2027-3-1つき）と、入学前のエージェント契約を認める案（2027-4）が載りました。D3の学長会議は、2027-3には賛否を示さず、運営の組織に回して検討を続けるよう勧めています。",cat:"rule-proposed",div:["D3"],src:"NCAA「2027 Division III Official Notice」",url:"https://ncaaorg.s3.amazonaws.com/governance/d3/legislation/2027/2027D3Gov_OfficialNotice.pdf",status:"verified-primary",eff:"採択されれば2027-28年度の新入生から",pages:["me-years","g-div"]},
 {date:"2026-12-03",title:"D3：入学を遅らせて試合に出た場合の「1年間の在籍」の罰を廃止",sum:"猶予期間のあとに組織的な試合に出ると、12か月ごとに1シーズン失う規則は残ります。そのうえで課されていた、さらに1年間の在籍の義務がなくなります（運営評議会がすでに採択し、すぐに適用。1月の総会で追認）。",cat:"rule-adopted",div:["D3"],src:"NCAA「2027 Division III Official Notice」付録C",url:"https://ncaaorg.s3.amazonaws.com/governance/d3/legislation/2027/2027D3Gov_OfficialNotice.pdf",status:"verified-primary",eff:"すぐに適用",pages:["me-years"]},
 {date:"2026-11-25",title:"留学生20%上限の修正案#18、下院の議事運営委員会に提出",sum:"Walberg議員らが、TEAM USA Act と同じ内容（2029-30年度から各チームの留学生を20%まで）を、大学スポーツ法案の修正案として提出しました。37本の修正案の一つです。その後、12月14日に、TEAM USA Act を加える修正案#63（マネージャーの修正案）が採択扱いとなり、12月15日に下院で可決されました。",cat:"legislation",div:["D1","D2","D3"],src:"米下院 議事運営委員会",url:"https://rules.house.gov/bill/119/s-4668",status:"verified-primary",eff:"成立すれば2029-30年度から",pages:["b-now","b-timeline"]},
 {date:"2026-11-24",title:"D2：大学がNILの仲介をできる案、2027年1月に採決",sum:"大学が選手と外部のNIL契約を結びつけられるようにする案（2027-4）と、男子種目（アメフトとバスケットボールを除く）の奨学金の総数60の上限をなくす案（2027-2）が、1月15日の総会で採決されます。大学がNILの対価を払うことは、引き続きできません。",cat:"rule-proposed",div:["D2"],src:"NCAA「2027 Division II Official Notice」",url:"https://ncaaorg.s3.amazonaws.com/governance/d2/legislation/2027/2027D2Gov_OfficialNotice.pdf",status:"verified-primary",eff:"採択されれば2027年8月1日",pages:["g-visa"]},
 {date:"2026-11-24",title:"D2：コア科目の「実験の授業」の条件を削除",sum:"D2の学業基準から、「理科に実験の授業があれば1つ含める」という条件がなくなりました。",cat:"rule-adopted",div:["D2"],src:"NCAA「2027 Division II Official Notice」付録",url:"https://ncaaorg.s3.amazonaws.com/governance/d2/legislation/2027/2027D2Gov_OfficialNotice.pdf",status:"verified-primary",eff:"2026年8月1日",pages:["g-elig"]},
 {date:"2026-11-16",title:"F-1学生の滞在期間を固定する国土安全保障省の規則、連邦地裁が取り消し",sum:"マサチューセッツ連邦地裁が、F-1学生の「在学中は滞在できる（D/S）」扱いをやめる規則を取り消しました。D/Sは全米で続きます。政府が控訴するとの見方もありましたが、1月1日時点で、この判決への控訴は確かめられていません。控訴の期限は、判決から60日の2027年1月中旬です。F-1の就労の制限は変わりません。",cat:"visa-nil",div:["D1","D2","D3","NAIA"],src:"Klasko Immigration Law Partners（法律事務所の解説）",url:"https://www.klaskolaw.com/duration-of-status-elimination-update-court-vacates-rule/",status:"verified-news",pages:["g-visa"]},
 {date:"2026-11-06",title:"男子サッカーを秋と春の2学期制にする改正、加盟校の投票で取り消し",sum:"D1が10月に採択した男子サッカーの春の選手権への移行は、加盟校の3分の2以上の賛成で取り消されました。選手権は今までどおり秋です。",cat:"other",div:["D1"],sp:["m-soccer"],src:"NCAA",url:"https://www.ncaa.org/news/ncaa-members-rescind-mens-soccer-season-proposal/",status:"verified-primary",pages:["sp-m-soccer"]},
 {date:"2026-11-06",title:"5シーズン目を認めた仮差し止め、連邦控訴裁が取り消し",sum:"第10巡回区控訴裁判所が、2022年に高校を卒業した選手に5シーズン目を認めた仮差し止め（Wisne対NCAA）を取り消しました。裁判そのものは続きます。いまの選手の問題で、これから入学する人には直接は関係しません。",cat:"eligibility",div:["D1"],src:"Cogent Law Group（判決の要約。判決文は未確認）",url:"https://cogentlaw.com/latest-news/10th-circuit-vacates-ncaa-eligibility-injunction",status:"verified-news",pages:["g-elig"]},
 {date:"2026-11-04",title:"NAIA、出場を5シーズンに（年齢の時計はなし）",sum:"NAIAの加盟校が、5シーズン目の出場を認めました。10学期（クォーター制は15回）の在籍の上限は残り、年齢や年数の時計は設けません。2027年秋の試合から使えます。",cat:"rule-adopted",div:["NAIA"],src:"NAIA「5 Seasons of Competition FAQs」",url:"https://www.naia.org/wp-content/uploads/2026/11/5-Seasons-of-Competition-FAQs.pdf",status:"verified-primary",eff:"2027年5月1日",pages:["g-div","me-years"]},
 {date:"2026-10-28",title:"D3の学長会議、年齢ベースの案に賛否を示さず",sum:"D3の学長会議は、年齢ベースの出場期間の案に立場を示さず、総会でさらに検討するよう差し戻すことを支持しました。",cat:"rule-proposed",div:["D3"],src:"NCAA",url:"https://www.ncaa.org/news/division-iii-presidents-council-takes-no-position-on-the-age-based-eligibility-proposal/",status:"verified-primary",pages:["g-elig"]},
 {date:"2026-10-16",title:"NCAA、オハイオ州知事の大統領令をめぐり提訴",sum:"NCAAが出場資格がないとした選手を、州内の大学が出場させられるようにする州の命令に対し、NCAAが連邦地裁に提訴しました。いまの選手の5シーズン目の問題です。",cat:"eligibility",div:["D1"],src:"NCAA",url:"https://www.ncaa.org/news/ncaa-president-charlie-baker-announces-legal-filing-in-ohio-federal-court/",status:"verified-primary"},
 {date:"2026-10-08",title:"留学生の実習（OPT）に、大学が払う7万ドルの手数料を設ける案（まだ決まっていない）",sum:"国土安全保障省が、F-1の留学生が使うOPT（専攻に関係する実習）に、新しい手数料を設ける規則の案を連邦官報に載せました。留学生1人につき、最初のOPTで7万ドル、2回目から（STEM OPTもふくむ）は3万ドルです。払うのは大学ですが、案には、大学が留学生や勤め先に負担を回すこともありうると書かれています。意見の募集は11月9日に終わりました。1月1日の時点で、最終の規則は見当たらず、まだ決まっていません。卒業後にアメリカで働くことを考えている人に関わります。大学に入るときのビザの料金の話ではありません。",cat:"visa-nil",div:["D1","D2","D3","NAIA"],src:"連邦官報（2026年10月8日、規則の案）",url:"https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees",status:"verified-primary",at:{"g-work":"OPTの手数料"},pages:["g-work"]},
 {date:"2026-10-07",title:"D1：入学前の賞金・プロチームとの関わりの制限をなくす案",sum:"5年の出場期間が始まる前なら、経費・賞金・プロチームとの関わりの制限を当てはめない案が出されました。Jリーグやプロのツアーに関わった選手に影響します。2027年1月に採決予定です。",cat:"rule-proposed",div:["D1"],src:"NCAA D1 Cabinet 報告（2026年10月6〜7日）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Oct2026D1Cabinet_Report.pdf",status:"verified-primary",eff:"2027年8月1日以降に入学する人",pages:["g-elig"]},
 {date:"2026-10-07",title:"D1：公式訪問で、本人と家族など4人までの費用を大学が出せる案",sum:"公式訪問の交通・宿泊・食事などを、本人に加えて4人まで大学が負担できるようにする案が、1月の審議に入りました。コーチの人数の上限やシーズンの日程も見直されます。",cat:"rule-proposed",div:["D1"],src:"NCAA D1 Cabinet 報告（2026年10月6〜7日）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Oct2026D1Cabinet_Report.pdf",status:"verified-primary",eff:"採択されれば2027年7月1日",pages:["g-cal"]},
 {date:"2026-10-07",title:"D1：女子アイスホッケーの解禁日を変更、ほかリクルートの細かい改正",sum:"女子アイスホッケーの連絡の解禁は、高2（米国の11年生）のレイバーデー翌日の火曜日からになりました。入学を決めた選手に、地元近くの試合の招待券を出せる改正なども採択されています。",cat:"recruiting",div:["D1"],sp:["w-icehockey","football"],src:"NCAA D1 Cabinet 報告（2026年10月6〜7日）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Oct2026D1Cabinet_Report.pdf",status:"verified-primary",eff:"すぐに適用",pages:["sp-w-icehockey","g-cal"]},
 {date:"2026-10-07",title:"D1：転校の申請期間（トランスファー・ウィンドウ）を一部変更",sum:"アメフトは1月1日のあとの最初の平日から10日間になりました。陸上・クロスカントリーと女子体操の期間も変わっています。",cat:"recruiting",div:["D1"],sp:["football","m-track","w-track","m-xc","w-xc","w-gymnastics"],src:"NCAA",url:"https://www.ncaa.org/news/division-i-cabinet-approves-new-transfer-windows-in-several-sports/",status:"verified-primary",pages:["g-transfer"]},
 {date:"2026-09-28",title:"米上院、大学スポーツ法案（S.4668）を77対22で可決",sum:"NIL、エージェントの登録、転校、D1・D2の5年の出場期間、大学から選手への支払いの上限（2026-27年度は1校あたり約2,160万ドル）を定める法案です。条文には「大学は国内の学生を優先すべき」とする一文がありますが、数の上限はありません。",cat:"legislation",div:["D1","D2"],src:"米政府出版局（法案本文）／Cozen O'Connor の解説",url:"https://www.govinfo.gov/content/pkg/BILLS-119s4668es/html/BILLS-119s4668es.htm",status:"verified-primary",pages:["b-now","g-visa"]},
 {date:"2026-09-14",title:"TEAM USA Act 提出：各チームの留学生を20%までに",sum:"大学が連邦の奨学金制度（Title IV）に加わる条件として、各チームの留学生を20%まで（10人未満のチームは1人まで）とする法案です。成立すれば2029-30年度から適用されます。",cat:"legislation",div:["D1","D2","D3"],src:"米政府出版局（H.R.10351 本文）",url:"https://www.govinfo.gov/content/pkg/BILLS-119hr10351ih/xhtml/BILLS-119hr10351ih.html",status:"verified-primary",eff:"成立すれば2029-30年度から",pages:["b-now","d-cap"]},
 {date:"2026-09-09",title:"D1：5年の時計の始まりを明確化（9月〜12月に19歳になる人）",sum:"5年は、アメリカの学校の年度（8月〜翌7月）で5つ分です。9月1日から12月31日に19歳になる人は、誕生日の翌年の秋学期から時計が動き出します。兵役などの除外は学期単位で扱います。",cat:"rule-adopted",div:["D1"],src:"NCAA D1 Cabinet 報告（2026年9月9日）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Sep2026D1Cabinet_Report.pdf",status:"verified-primary",pages:["me-years","g-elig"]},
 {date:"2026-09-09",title:"D1：年度の途中で入学した人は、翌年度まで試合に出られない案",sum:"バスケットボールやアイスホッケー、ゴルフなど、シーズンが学期をまたぐ種目で、1月などに初めて入学した人は翌年度まで出場できなくなる案です。1月12〜13日に採決予定で、バスケットボールだけに絞られる可能性もあります。",cat:"rule-proposed",div:["D1"],sp:["m-basketball","w-basketball","m-icehockey","w-icehockey","m-golf","w-golf"],src:"NCAA D1 Cabinet 報告（2026年8月・9月）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Sep2026D1Cabinet_Report.pdf",status:"verified-primary",eff:"採択されれば2027年8月1日",pages:["g-road"]},
 {date:"2026-07-23",title:"D1理事会、訴訟があっても年齢ベースの5年ルールは変えないと表明",sum:"6月に採択した5年の出場期間を見直す予定はないとしました。例外は妊娠・宗教活動・兵役に限られます。",cat:"eligibility",div:["D1"],src:"ESPN（AP）",url:"https://www.espn.com/espn/story/_/id/49435899/no-plans-change-age-based-eligibility",status:"verified-news",pages:["g-elig"]}
],
rules:[
 {sec:"now",what:"年齢ベースの5年の出場期間（D1・D2）",note:"大学へのフルタイム入学か、19歳の誕生日のあとの年度の、早いほうから5年。2026-27年度に初めて入学した人までは、旧ルールと有利なほうを使えます。",div:["D1","D2"],eff:"2026-27年度から",status:"verified-primary",src:"NCAA（2026年6月・8月・9月）",url:"https://www.ncaa.org/eligibility-center/division-i-and-division-ii-age-based-eligibility-rules/",date:"2026-09-09",pages:["me-years","g-elig"]},
 {sec:"now",what:"入学前のエージェント契約・賞金（D1）",note:"2026年8月1日以降に入学する人は、入学前にプロのエージェントと契約しても出場資格を失いません。",div:["D1"],eff:"2026年8月1日の入学者から",status:"verified-primary",src:"NCAA「DI Preenrollment Athletics Eligibility FAQs」",url:"https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/ECMIP/Amateurism_Certification/DI_Eligibility_FAQs.pdf",pages:["g-elig"]},
 {sec:"now",what:"D2のコア科目から「実験の授業」の条件を削除",note:"理科に実験の授業を含める条件がなくなりました。",div:["D2"],eff:"2026年8月1日",status:"verified-primary",src:"NCAA「2027 Division II Official Notice」",url:"https://ncaaorg.s3.amazonaws.com/governance/d2/legislation/2027/2027D2Gov_OfficialNotice.pdf",date:"2026-11-24",pages:["g-elig"]},
 {sec:"y27",what:"NAIAの出場が5シーズンに",note:"10学期の在籍の上限は残ります。年齢の時計はありません。2027年秋の試合から。",div:["NAIA"],eff:"規則の発効は2027年5月1日（5シーズン目の試合は2027年秋から）",status:"verified-primary",src:"NAIA「5 Seasons of Competition FAQs」",url:"https://www.naia.org/wp-content/uploads/2026/11/5-Seasons-of-Competition-FAQs.pdf",date:"2026-11-04",pages:["me-years","g-div"]},
 {sec:"y27",what:"2027年秋以降に初めて入学する人は、年齢ベースの5年だけ（D1・D2）",note:"旧ルール（4シーズン）と比べて選ぶことはできなくなります。",div:["D1","D2"],eff:"2027年秋の入学者から",status:"verified-primary",src:"NCAA「Division I adopts age-based eligibility model」",url:"https://www.ncaa.org/news/division-i-adopts-age-based-eligibility-model/",pages:["me-years"]},
 {sec:"now",what:"D1アメフトの専任リクルーターを17人に",note:"FBSの大学が学外のリクルート担当を17人まで指定できます。",div:["D1"],eff:"2027年1月1日",status:"verified-primary",src:"NCAA D1 Cabinet 報告（2026年10月）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Oct2026D1Cabinet_Report.pdf"},
 {sec:"tbd",what:"年度の途中で入学した人は翌年度まで出場できない（D1・案2026-68）",note:"バスケットボール・アイスホッケー・ゴルフなど。1月入学を考えている人は注意。バスケットボールだけに絞られる可能性があります。",div:["D1"],eff:"採択されれば2027年8月1日",status:"verified-primary",src:"NCAA D1 Cabinet 報告（2026年9月）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Sep2026D1Cabinet_Report.pdf",date:"2026-09-09",pages:["g-road"]},
 {sec:"tbd",what:"入学前の経費・賞金・プロチームとの関わりの制限をなくす（D1）",note:"5年の期間が始まる前の活動には、これらの制限を当てはめない案。2027年1月12〜13日に採決予定。大会の賞金は、2026年8月1日以降に入学する人なら、いまも金額の上限なく受け取れます。この案で新しく変わるのは、プロチームから実費を超える報酬を受け取った場合などです。いまは、そのままでは試合に出られず、資格を回復する手続きが要ります。期間が始まったあとの扱いも、同じ会議で話し合いが続きます（<a href='https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Nov2026D1Cabinet_Report.pdf' target='_blank' rel='noopener'>11月の会議の報告</a>）。バスケットボールは、大学スポーツ法案が成立すれば、19歳の誕生日か大学へのフルタイム入学の、早いほうより前に出た試合を理由に、プロとは扱われなくなります（法案の第113条。12月23日のニュースを参照）。",div:["D1"],eff:"2027年8月1日以降の入学者",status:"verified-primary",src:"NCAA D1 Cabinet 報告（2026年10月）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Oct2026D1Cabinet_Report.pdf",date:"2026-10-07",pages:["g-elig"]},
 {sec:"tbd",what:"公式訪問の費用を本人と4人まで、コーチの人数の上限の見直し（D1）",note:"シーズンの日程の統一、シーズン中の海外の試合の制限の撤廃も含みます。",div:["D1"],eff:"採択されれば2027年7月1日",status:"verified-primary",src:"NCAA D1 Cabinet 報告（2026年10月）",url:"https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Oct2026D1Cabinet_Report.pdf",date:"2026-10-07",pages:["g-cal"]},
 {sec:"tbd",what:"D3の年齢ベースの出場期間（案2027-3）・入学前のエージェント（案2027-4）",note:"2027年1月15日のD3総会で採決。学長会議は2027-3の差し戻しを勧めています。",div:["D3"],eff:"採択されれば2027-28年度の新入生から",status:"verified-primary",src:"NCAA「2027 Division III Official Notice」",url:"https://ncaaorg.s3.amazonaws.com/governance/d3/legislation/2027/2027D3Gov_OfficialNotice.pdf",date:"2026-12-03",pages:["me-years"]},
 {sec:"tbd",what:"D2：大学によるNILの仲介（案2027-4）、男子の奨学金総数の上限撤廃（案2027-2）",note:"2027年1月15日のD2総会で採決。",div:["D2"],eff:"採択されれば2027年8月1日",status:"verified-primary",src:"NCAA「2027 Division II Official Notice」",url:"https://ncaaorg.s3.amazonaws.com/governance/d2/legislation/2027/2027D2Gov_OfficialNotice.pdf",date:"2026-11-24",pages:["g-visa"]},
 {sec:"tbd",what:"留学生の実習（OPT）に手数料（国の規則の案）",note:"F-1の留学生が専攻に関係する実習（OPT）をするとき、1人につき最初は7万ドル、2回目からは3万ドルを、大学が払う案。負担が留学生に回ることもありうると、案に書かれています。意見の募集は11月9日に終わり、1月1日の時点で最終の規則は見当たりません。",div:["D1","D2","D3","NAIA"],eff:"決まれば、最終の規則が出てから60日後",status:"verified-primary",src:"連邦官報（2026年10月8日）",url:"https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees",date:"2026-10-08",pages:["g-work"]},
 {sec:"tbd",what:"留学生を各チーム20%までとする法案（TEAM USA Act）",note:"12月15日、下院が、TEAM USA Act を加えた修正版の大学スポーツ法案（S.4668）を218対205で可決しました。議会を通った確定版の本文で、公式ロスターの20%まで（10人未満のチームは1人まで）、2029年7月1日発効を確かめました。NCAAの大学だけに限る定めはなく、連邦の学生支援に参加するNAIAの大学や短大にも当てはまる書き方です。12月20日未明（米東部時間）、上院も討論打ち切りを71対27で可決し、続けて下院の修正に同意する動議を71対27で可決しました。上院と下院が同じ中身を可決したので、残るのは大統領の署名です。1月1日朝（日本時間）の時点で、まだ署名していません（ホワイトハウスは、1月4日（米国時間）に署名式を開く予定だと明らかにしています）。まだ成立していません。署名も拒否もしないまま、届いてから10日（日曜を除く）が過ぎたときも成立しますが、議会が閉会していて法案を戻せないときは成立しません。",div:["D1","D2","D3","NAIA"],eff:"成立すれば2029-30年度から",status:"verified-primary",src:"S. 4668 確定版の本文／米下院 採決の記録（Roll Call 364）／米上院 記者席の本会議の記録（12月16日〜20日）／ESPN・Yahoo Sports（12月20日）",url:"https://www.govinfo.gov/content/pkg/BILLS-119s4668enr/html/BILLS-119s4668enr.htm",date:"2026-12-24",pages:["b-now","b-outlook"]},
 {sec:"tbd",what:"転校は、4年制大学どうしで1回目だけ出場資格を失わない（大学スポーツ法案）",note:"2回目は、転校した次の1年、試合に出られません。ヘッドコーチの退任、競技の廃止、大学院への進学などは例外です（第112条）。いまのD1は、学業などの条件を満たせば、前に転校したことがあっても、すぐ試合に出られます。NCAAは、署名のあとの最初の転校を1回目に数えると説明しています。これまでの転校は数えませんが、2026-27年度の途中に転校する人は1回使ったと数えられると報じられています（12月28日、ESPN）。大統領の署名待ちで、まだ成立していません。",div:["D1","D2","D3"],eff:"法案が成立したとき",status:"verified-primary",src:"S. 4668 確定版の本文／ESPN（12月28日）",url:"https://www.govinfo.gov/content/pkg/BILLS-119s4668enr/html/BILLS-119s4668enr.htm",date:"2026-12-23",pages:["g-transfer"]}
],
log:[
 {date:"2027-01-01",route:"g-visit",what:"「大学の見学」のページを作りました。公式訪問と非公式訪問のちがい、大学が出せるお金、行く前に必要なこと、見学で見ることと、英語のメールをのせています。"},
 {date:"2027-01-01",route:"g-area",what:"「地域と気候」のページを作りました。アメリカの4つの地域の費用と日本出身の選手の数、町ごとの気温、冬の練習や空港で確かめることと、英語のメールをのせています。"},
 {date:"2027-01-01",route:"g-engup",what:"「英語が足りないとき」のページを作りました。試験の受け直し、条件付きの入学がある大学の一覧、英語コースの間の練習や試合の注意と、英語のメールをのせています。"},
 {date:"2027-01-01",route:"g-docs",what:"「英文の書類」のページを作りました。英文の成績証明書の頼み方、卒業後にもらえる期間、訳していい人のちがい、成績のつけ方の説明の見本をのせています。"},
 {date:"2027-01-01",route:"g-call",what:"「コーチとの面談」のページを作りました。オンライン面談の準備、よく聞かれる質問と英語の答えの例、聞き取れないときの一言、お礼のメールをのせています。"},
 {date:"2027-01-01",route:"m-save",what:"「費用をおさえる」のページを作りました。短大・州立・私立の費用のちがい、奨学金の組み合わせ、短大から始めた場合の差、学内で働く決まりと、大学に聞く英語のメールをのせています。"},
 {date:"2027-01-01",route:"g-drug",what:"「薬とサプリ」のページを作りました。NCAAが2026-27年度に禁止している薬の種類と、日本のかぜ薬や漢方薬の注意、検査の流れ、日本から薬を持っていく手続きをのせています。"},
 {date:"2027-01-01",route:"g-offer",what:"「オファーと署名」のページを作りました。奨学金のオファーが来てから署名するまでの順番と、書面で見るところ、コーチに聞く質問と返事の英語の例文をのせています。"},
 {date:"2027-01-01",route:"g-compare",what:"「日本の大学とくらべる」のページを作りました。スポーツ留学のよい点と大変な点を、日本の大学で競技を続けるときとくらべ、1年間の費用の平均ものせています。"},
 {date:"2027-01-01",route:"g-late",what:"「卒業後・社会人から」のページを作りました。何歳まで試合に出られるかを団体ごとにくらべ、生まれた月と入学する年でわかる、残りの年数の表をのせています。"},
 {date:"2027-01-01",route:"g-major",what:"「スポーツを学ぶ」のページを作りました。スポーツマネジメントや運動科学の専攻のちがい、アスレティックトレーナーの資格、専攻の番号で卒業後に働ける期間が変わることをまとめています。"},
 {date:"2027-01-01",route:"g-camp",what:"「短期留学・キャンプ」のページを作りました。大学のキャンプの費用の例、ESTAとビザ、高校生向けの奨学金「トビタテ！留学JAPAN」の2027年度の日程をまとめています。"},
 {date:"2027-01-01",route:"g-life",what:"「寮と生活」のページを作りました。寮、食事、銀行と電話、車、治安、日本とちがう法律と、行く前に大学に聞く英語の質問をまとめています。"},
 {date:"2027-01-01",route:"g-trouble",what:"「うまくいかないとき」のページを作りました。試合に出られない、奨学金が減る、授業や心がつらい、大学を移りたい、日本に戻りたいときの決まりと、相談する人をまとめています。"},
 {date:"2027-01-01",route:"g-ivy",what:"「難関大学」のページを作りました。アイビーリーグなどの大学の、家計にもとづく奨学金、留学生の審査、コーチの後押しと合格の関係、出願の時期をまとめています。"},
 {date:"2027-01-01",route:"g-junior",what:"「中学生の方へ」のページを作りました。学年ごとにすること、中学3年生からの成績の数え方、高校の選び方、英語、競技の記録の残し方、けが、コーチへの連絡と無料の登録をまとめています。"},
 {date:"2027-01-01",route:"g-women",what:"「女子選手の方へ」のページを作りました。女子の種目ごとのチームの数、新しく増えている種目、男子との奨学金の上限のちがい、男女の平等の決まり、月経や体のこと、困ったときの相談先をまとめています。"},
 {date:"2027-01-01",route:"g-work",find:"2026年に動いたこと",what:"在学中の実習（CPT）を狭める国の通知の説明を、裁判所の決定文に合わせて直しました。単位になる実習でも、課程の学生全員に必須でなければ認めない、という内容でした。裁判所が止めていて、いまは適用されていません。"},
 {date:"2027-01-01",route:"u-rules",find:"何が変わるか",what:"入学前の賞金・プロとの関わりの案に、いまの規則との違いを書き足しました。D1アメフトの専任リクルーターの規則は、1月1日に始まったので「いま適用中」に移しました。"},
 {date:"2027-01-01",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月31日の発表分まで）と議会の公式データ（1月1日未明、日本時間の更新分）で確かめました。ホーム・データの表紙・経緯・見通しの確認日も1月1日にしました。"},
 {date:"2027-01-01",route:"g-teach",what:"学年ごとの表で、NCAAの最後の審査を申しこむ時期を「卒業したあと」に直しました。8月に入学する人は、入学の年の4月1日から申しこめます。"},
 {date:"2027-01-01",route:"g-after",what:"卒業後の実習（OPT）に手数料を設ける国の案があることを書き足しました。まだ決まっていません。"},
 {date:"2027-01-01",route:"m-jpaid",what:"2027年に入学する人の日程で、受付が終わった奨学金に印をつけました。"},
 {date:"2026-12-31",route:"g-depart",what:"「渡米の準備」のページを作りました。合格したあとの、ビザ、予防接種、運動部の健康診断、薬、入国できる日と手荷物の書類をまとめています。マイプランの予定にも、予防接種を足しました。"},
 {date:"2026-12-31",route:"g-agent",what:"「エージェントは必要？」のページを作りました。自分でできる手続き、料金の決め方とNCAAの出場資格、実際にあったトラブル、契約の前に聞くことをまとめています。"},
 {date:"2026-12-31",route:"g-after",what:"「卒業したあと」のページを作りました。日本での就職活動の時期、アメリカで働けるビザと期間、大学院、プロになれる人の割合、卒業率をまとめています。"},
 {date:"2026-12-31",route:"g-hs",what:"「高校から行く」のページを作りました。アメリカの高校に通える期間、学校の代表チームに出られるかの州ごとの決まり、NCAAの出場資格への影響、日本の高校の単位をまとめています。"},
 {date:"2026-12-31",route:"m-jpaid",what:"「日本の奨学金」のページを作りました。アメリカの大学に行くときに使える給付型の奨学金の例と締め切り、運動部の奨学金といっしょに受けられるか、教育ローンをまとめています。"},
 {date:"2026-12-31",route:"g-tryout",what:"「トライアウト」のページを作りました。高校生が受けられるかを区分ごとにまとめ、キャンプやウォークオンとのちがい、コーチに聞く英語のメールの例文をのせています。"},
 {date:"2026-12-31",route:"g-choose",what:"「大学の選び方」のページを作りました。くらべること、しぼり方、コーチに聞く質問の英語の例文、大学をくらべるメモをのせています。"},
 {date:"2026-12-31",route:"sp",what:"種目ごとのページに、その種目の奨学金の上限と、1人あたりの平均の目安をのせました。40種目すべてです。"},
 {date:"2026-12-31",route:"me",what:"マイプランの予定に、学校への書類の依頼、大学への出願、NCAAの最後の審査、保険の確認を足しました。"},
 {date:"2026-12-31",route:"g-start",what:"ホームと「はじめての方へ」に、進学ガイドのページを目的から選べる一覧をのせました。上のメニューも、準備の順に並べかえました。"},
 {date:"2026-12-31",route:"g-teach",what:"「先生・指導者の方へ」のページを作りました。成績と卒業の証明の送り方、英語の推薦状の見本、部活動で気をつけること、学年ごとに手伝えることをのせています。"},
 {date:"2026-12-31",route:"g-apply",what:"「大学への出願」のページを作りました。勧誘・出願・NCAAへの登録のちがい、用意する書類、締め切りの種類と4つの大学の例、コーチに聞く英語のメールをのせています。"},
 {date:"2026-12-31",route:"g-care",what:"「けがと保険」のページを作りました。留学生の保険と部活動のけが、大学とNCAAが払う分、日本の健康保険、大学に聞く英語のメールをのせています。"},
 {date:"2026-12-31",route:"g-video",what:"「コーチに送る動画は、どう作る？」のページを作りました。動画の長さと入れる順番、YouTubeの公開のしかた、コピーして使える英語のプロフィールの見本をのせています。"},
 {date:"2026-12-31",route:"g-week",what:"「選手の1週間」のページを作りました。NCAAの調査から、競技と勉強の時間を区分と種目ごとにまとめ、練習時間の決まりとシーズンの時期を説明しています。"},
 {date:"2026-12-31",route:"g-reg",what:"「NCAAへの登録のしかた」のページを作りました。アカウントの選び方、学校に頼む書類、英語の訳の決まりを、NCAAの2026-27年度のガイドで確かめました。"},
 {date:"2026-12-31",route:"g-mail",what:"「コーチへの英語のメール」のページを作りました。NCAAのガイドにある書くことと、英語の例文を3つのせています。"},
 {date:"2026-12-31",route:"g-naia",what:"「NAIAとは」のページを作りました。成績の条件・年数・登録のしかたを、NAIAの規則集と留学生向けの案内で確かめました。"},
 {date:"2026-12-31",route:"g-juco",what:"「アメリカの短大から行く」のページを作りました。NJCAAの2026-27年度の規則集で、奨学金・成績・出場できる年数を確かめました。"},
 {date:"2026-12-31",route:"m-aid",what:"NJCAA（短大）の奨学金の出典を、NJCAAの2026-27年度の規則集（一次資料）に替えました。"},
 {date:"2026-12-31",route:"g-suisen",what:"「スポーツ推薦で入れる？」のページを作りました。コーチのスカウト・大学の合格・NCAAの出場資格のちがいと、ウォークオンの説明です。"},
 {date:"2026-12-31",route:"d-growth",find:"どれくらい増えた",what:"NCAAの統計の新しい版（2026年12月公表）に合わせ、2025-26年度の数字に更新しました。D1の留学生は13,395人（前の年度は13,458人）です。D2で減り、D3で増えていることも書き足しました。"},
 {date:"2026-12-31",route:"d-sports",find:"留学生が多い種目は",what:"種目ごとの割合を、2025-26年度に更新しました。20%を超えるのは、前の年度と同じ7種目です。ライフル射撃は、女子だけのチームが抜けていたので、過去の年度も含めて足しました。"},
 {date:"2026-12-31",route:"g-div",what:"D1・D2・D3の留学生の人数と割合を、2025-26年度に更新しました。"},
 {date:"2026-12-31",route:"g-work",find:"OPTの手数料",what:"OPT（専攻に関係する実習）に、最初は7万ドル、2回目からは3万ドルの手数料を設ける国の規則の案（2026年10月8日、連邦官報）を足しました。案では、払うのは大学です。まだ決まっていません。"},
 {date:"2026-12-31",route:"b-outlook",find:"これから、どうなる",what:"上限の見直しについて、法案をまとめたクルーズ議員の声明（12月28日、Anchorage Daily News）を足しました。在留期間の規則の最終判決に政府が控訴したという報道は、12月31日の時点でも見当たりません。"},
 {date:"2026-12-31",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月30日分まで）と議会の公式データ（12月31日朝、日本時間の更新分）で確かめました。公式データに、法案が大統領に届いた記録はまだありません。ホーム・データの表紙・経緯・見通しの確認日も12月31日にしました。"},
 {date:"2026-12-30",route:"b-now",find:"いまどうなっている",what:"署名の見込みを、ホワイトハウスが明らかにした1月4日（米国時間）の署名式の予定（12月29日、AP通信）に直しました。長かった「いま」の段落を、「いま」と「議会が終わったあとでも署名できるか」に分けました。大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月29日分まで）と議会の公式データ（12月29日午後、日本時間の更新分）で確かめました。ホーム・データの表紙の確認日も12月30日にしました。"},
 {date:"2026-12-30",route:"b-timeline",find:"どんな経緯で",what:"これからの予定の「大統領の署名」の日付を、「未定」から「1月4日（予定）」に直しました。"},
 {date:"2026-12-30",route:"me-years",find:"あと何年、プレーできる",what:"D3・NAIAの残りのシーズンが、多く出ることがあったのを直しました。前の学校で在籍した学期を、始まった学期ごとに1回と数えるようにしました（例：2026年4月に入学し、2027年8月にアメリカの大学へ移ると3学期）。"},
 {date:"2026-12-30",route:"m-calc",find:"自分で払うのは",what:"「学外に住む」を選んだときに、1年間の費用が、大学の公表している合計より少なく出ていたのを直しました（「そのほかの生活費」が入っていませんでした）。"},
 {date:"2026-12-30",route:"b-outlook",find:"これから、どうなる",what:"「大統領の署名」に、1月4日の署名式の予定を足しました。在留期間の規則の最終判決に政府が控訴したという報道は、12月30日の時点でも見当たりません。"},
 {date:"2026-12-29",route:"g-elig",find:"試合に出るための条件",what:"5年の時計の説明に、大学スポーツ法案が成立したあとも、いま在籍している選手は、これまでの規則の資格を使い切るまで出場できること（12月28日、NCAAのD1理事会）を足しました。"},
 {date:"2026-12-29",route:"g-transfer",find:"時計は進んでいる",what:"大学スポーツ法案が成立したときの転校の数え方（これまでの転校は数えず、2026-27年度の途中の転校は1回に数える、という12月28日のESPNの報道）を足しました。単位の図の「≒」が読みにくかったのも直しました。"},
 {date:"2026-12-29",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月28日分まで）と議会の公式データ（12月29日早朝、日本時間の更新分）で確かめました。NCAAも、1月上旬に成立する見込みとしていることを足しました。ホーム・データの表紙・経緯・見通しの確認日も12月29日にしました。"},
 {date:"2026-12-28",route:"u-news",find:"いま、何が起きている",what:"12月23日からあとの法案の記事で、「見通し」「編入・単位」「出場資格」のリンクを押すと、ページの先頭ではなく、関係する見出しに着くようにしました。"},
 {date:"2026-12-28",route:"b-now",find:"いまどうなっている",what:"署名の見込みの日を、1月1日から1月4日（ホワイトハウス。報道、まだ確定ではない）に直しました。長かった「いま」の段落を「いま」「対象」「成立したあと」に分けました。大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月25日分まで）と議会の公式データ（12月28日早朝、日本時間の更新分）で確かめ、ホーム・データの表紙・経緯・見通しの確認日も12月28日にしました。"},
 {date:"2026-12-28",route:"b-outlook",find:"これから、どうなる",what:"上限の見直しについて、法案を支持した議員の案（大学全体で30%まで、または撤廃）とNCAAの会長の発言（どちらも報道）を足しました。議会が終わったあとでも、届いてから10日以内なら署名できること（1932年の連邦最高裁の判決）と、在留期間の規則の判決に政府が控訴できる期限（2027年1月中旬）も足しました。"},
 {date:"2026-12-28",route:"b-timeline",find:"どんな経緯で",what:"これからの予定の「大統領の署名」を、1月4日の見込み（報道）に直しました。"},
 {date:"2026-12-27",route:"u-rules",what:"大学スポーツ法案の転校の決まり（第112条）を、一覧とカードに足しました。"},
 {date:"2026-12-27",route:"g-transfer",find:"時計は進んでいる",what:"大学スポーツ法案が成立した場合の転校の回数（1回目は出場資格を失わず、2回目は次の1年、試合に出られない）と、いまのD1の決まりとの違いを足しました。日本の大学からの編入が1回に数えられるかは、NCAAの説明にも法案にも書かれていません。"},
 {date:"2026-12-27",route:"g-elig",find:"試合に出るための条件",what:"アマチュア資格の表の下に、大学スポーツ法案が成立した場合の賞金と入学前の試合の扱い（法案の第113条）を足しました。"},
 {date:"2026-12-27",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月25日分まで）と議会の公式データ（12月27日早朝、日本時間の更新分）で確かめました。公式データに、法案が大統領に届いた記録はまだありません。ホーム・データの表紙・経緯・見通しの確認日も12月27日にしました。"},
 {date:"2026-12-26",route:"u-news",find:"いま、何が起きている",what:"分野や区分で絞ったあと、ほかのページから戻ると、一覧は絞られたままなのにボタンが「すべて」に戻っていたのを直しました。"},
 {date:"2026-12-26",route:"b-outlook",find:"これから、どうなる",what:"「注目したいポイント」に、NHL・大学テニスの団体（ITA）・NAIAのカンファレンスが、上限の変更や影響について声を上げていること（報道）を足しました。在留期間の規則の判決に政府が控訴したという報道は、まだ見当たりません。"},
 {date:"2026-12-26",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月25日分まで）と議会の公式データ（12月25日午後、日本時間の更新分）で確かめました。公式データに、法案が大統領に届いた記録はまだありません。ホーム・データの表紙・経緯・見通しの確認日も12月26日にしました。"},
 {date:"2026-12-25",route:"b-outlook",find:"これから、どうなる",what:"「もし20%上限ができたら」の表を、議会を通った確定版の本文（第128条）で確かめ直しました。NCAAの大学だけに限る定めがないこと、外国のオリンピック委員会などから支援を受けた人は米国籍や永住権があっても数に入ることを書き足しました。「注目したいポイント」に、上限の見直しに前向きな議員の発言（CNNの報道）を足しました。"},
 {date:"2026-12-25",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月24日分まで）と議会の公式データ（12月24日深夜、日本時間の更新分）で確かめました。長い経過の説明を「いま」「下院」「上院」の3つに分け、いまの状況を先に出しました。NAIAの大学や短大にも当てはまる書き方であることも足しました。ホーム・データの表紙・経緯・見通しの確認日も12月25日にしました。"},
 {date:"2026-12-25",route:"d-cap",find:"どのチームに効く",what:"上限が、NCAAの大学だけでなくNAIAの大学や短大にも当てはまる書き方であることを、確定版の本文を出典に足しました。"},
 {date:"2026-12-25",route:"u-rules",what:"20%上限の法案の説明を確定版の本文に合わせ、区分にNAIAを足しました。"},
 {date:"2026-12-24",route:"g-elig",find:"試合に出るための条件",what:"5年の時計の図で、帯の「5年の出場期間」の文字が帯の色と近くて読みにくかったのを、読める色に直しました。"},
 {date:"2026-12-24",route:"u-rules",what:"20%上限の法案の説明を、署名がなくても成立する場合があることに合わせて直しました。"},
 {date:"2026-12-24",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであることを、ホワイトハウスの発表の一覧（12月23日分まで）と議会の公式データ（12月24日午前、日本時間の更新分）で確かめました。公式データに、法案が大統領に届いた記録はまだありません。ホーム・データの表紙・経緯・見通しの確認日も12月24日にしました。"},
 {date:"2026-12-24",route:"b-outlook",find:"これから、どうなる",what:"「注目したいポイント」に、成立したあとに上限が見直される可能性（ESPNの報道）を足しました。在留期間の規則の判決に政府が控訴したという報道は、まだ見当たりません。"},
 {date:"2026-12-23",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであること（ホワイトハウスの大統領の文書の一覧で、12月21日までに署名の記録なし。12月22日（米国時間）までの報道でも署名の知らせなし）を確かめ、確認日を12月23日にしました。署名の期限（届いてから10日以内、日曜を除く）と、議会の閉会中は署名しないと成立しないこと（いまの議会は1月3日まで）を、合衆国憲法を出典に足しました。"},
 {date:"2026-12-23",route:"b-outlook",find:"これから、どうなる",what:"確認日を12月23日にし、在留期間の規則の判決に政府が控訴したという報道がまだないことを確かめました。「3つの道すじ」の図を、問い（大統領が署名する？）に合わせて「署名する→A／拒否する・閉会中に署名しない→C」に組み直し、なくなった道すじBは注記にしました。"},
 {date:"2026-12-22",route:"b-timeline",find:"どんな経緯で",what:"大統領の署名がまだであることを確かめ、確認日を12月22日にしました。"},
 {date:"2026-12-22",route:"b-outlook",find:"これから、どうなる",what:"確認日を12月22日にし、男子サッカーの「1年生の34%」に、在籍するD1の全選手では19.2%（2024-25年度）であることを書き添えました。"},
 {date:"2026-12-22",route:"d-sports",find:"留学生が多い種目は",what:"男子サッカーの割合（全選手19.2%・1年生34%・出身国の集計34.4%）が、数え方のちがいで変わることを書き添えました。"},
 {date:"2026-12-22",route:"me",find:"いつ何をすればいい",what:"目指す区分が4つとも選ばれた状態で1つを押すと、それだけが選ばれるようにしました（ホームのフォームも同じ）。"},
 {date:"2026-12-22",route:"b-now",find:"いまどうなっている",what:"大統領の署名がまだであること（ホワイトハウスの大統領の文書の一覧で、12月21日までに署名の記録なし）を確かめ、確認日を12月22日にしました。"},
 {date:"2026-12-21",route:"b-now",find:"いまどうなっている",what:"12月20日未明（米東部時間）、上院が20%上限入りの修正版を71対27で可決し、議会を通過したことを、上院記者席の本会議の記録で確かめて反映しました。大統領はまだ署名していません。"},
 {date:"2026-12-21",route:"b-timeline",find:"どんな経緯で",what:"12月20日の上院の可決（71対27）を足し、これからの予定を「大統領の署名」に更新。"},
 {date:"2026-12-21",route:"b-outlook",find:"これから、どうなる",what:"道すじAの2つ目（上院の再可決）が済み、残りは大統領の署名だけになったことを反映。道すじB・Cの条件も書き直しました。"},
 {date:"2026-12-20",route:"b-now",find:"いまどうなっている",what:"12月18日夜に先に並ぶ人事103件の討論打ち切りが可決され、この法案は12月19日午後（米東部時間）の時点でまだ採決されていないことを、上院記者席の本会議の記録で確かめて反映しました。"},
 {date:"2026-12-20",route:"b-timeline",find:"どんな経緯で",what:"12月19日の上院の状況（人事の採決が続き、この法案は未採決）を足し、これからの予定を更新。"},
 {date:"2026-12-20",route:"b-outlook",find:"これから、どうなる",what:"道すじAの2つ目（上院の再可決）を、12月19日午後の時点に更新しました。"},
 {date:"2026-12-19",route:"me",find:"いつ何をすればいい",what:"「今日」の日付が12月5日に固定されていて、次の解禁日までの日数や「解禁ずみ」の判定、カレンダーの「今日」の印がずれていたのを、見る日の日付で計算するように直しました（ペルソナ検証の指摘）。"},
 {date:"2026-12-19",route:"b-now",find:"いまどうなっている",what:"12月18日、上院で討論打ち切りが採決できる状態になったものの、5番目に並んでいて同日夕方まで未採決であることを、上院記者席の本会議の記録で確かめて反映しました。"},
 {date:"2026-12-19",route:"b-timeline",find:"どんな経緯で",what:"12月18日の上院の状況（採決できる状態になったが未採決）を足し、これからの予定を更新。"},
 {date:"2026-12-19",route:"b-outlook",find:"これから、どうなる",what:"道すじAの2つ目（上院の再可決）に、12月18日の時点でまだ採決されていないことを書き足しました。"},
 {date:"2026-12-18",route:"b-now",find:"いまどうなっている",what:"12月16日深夜（米東部時間）、上院で討論打ち切り（クローチャー）が申し立てられたことを、上院記者席の本会議の記録で確かめて反映しました。"},
 {date:"2026-12-18",route:"b-timeline",find:"どんな経緯で",what:"12月16日の上院の申し立てを足し、これからの予定を更新。"},
 {date:"2026-12-18",route:"b-outlook",find:"これから、どうなる",what:"道すじAの2つ目（上院の再可決）に、討論打ち切りの申し立てと60票の条件を書き足しました。"},
 {date:"2026-12-17",route:"b-now",find:"いまどうなっている",what:"12月15日、下院が20%上限を加えた修正版を218対205で可決したことを反映し、修正案#63の本文で上限の中身と開始時期を確かめました。"},
 {date:"2026-12-17",route:"b-timeline",find:"どんな経緯で",what:"12月15日の下院の可決（218対205）を足し、上院の見通しを更新。"},
 {date:"2026-12-17",route:"b-outlook",find:"これから、どうなる",what:"道すじAの1つ目（下院の可決）が済んだことと、上院の日程が未定であることを反映しました。"},
 {date:"2026-12-16",route:"b-now",find:"いまどうなっている",what:"12月15日、下院が20%上限を加えた修正版の審議ルールを213対211で可決したことを反映しました（法案本体の採決結果は未確認）。"},
 {date:"2026-12-16",route:"b-timeline",find:"どんな経緯で",what:"12月15日の下院のルール採決（213対211で可決）を足し、これからの予定を更新。"},
 {date:"2026-12-16",route:"b-outlook",find:"これから、どうなる",what:"道すじAの最初の段階（審議ルールの可決）が済んだことを反映しました。"},
 {date:"2026-12-15",route:"g-elig",find:"試合に出るための条件",what:"GPAの換算を「コア科目の評定だけの平均」と明記し、調査書の評定平均値とは別の数字であることを書きました。"},
 {date:"2026-12-15",route:"b-now",find:"いまどうなっている",what:"12月10日の下院での否決と、12月14日に20%上限を加えた修正版が議事運営委員会を通ったことを反映。"},
 {date:"2026-12-15",route:"b-outlook",find:"これから、どうなる",what:"道すじの条件を、12月14日の修正版（TEAM USA Act を含む）に合わせて書き直しました。"},
 {date:"2026-12-15",route:"b-timeline",find:"どんな経緯で",what:"12月9日・10日・14日の動きを足し、これからの予定を更新。"},
 {date:"2026-12-05",route:"j-people",find:"どんな先輩がいる",what:"選手名鑑を、最新ロスターで名前を確認できた384人だけにしました。"},
 {date:"2026-12-05",route:"me",find:"いつ何をすればいい",what:"条件を選ぶと必要な情報だけが出る「マイプラン」ページを新設。"},
 {date:"2026-12-05",route:"me-years",find:"あと何年、プレーできる",what:"生年月日などから残りの出場期間を計算するページを新設。9月9日のD1の明確化（5年）と、NAIAの5シーズン化を反映。"},
 {date:"2026-12-05",route:"g-div",find:"アメリカの短大",what:"名鑑の人数を最新ロスターの人数に合わせ、NAIAの5シーズン化（2027年5月から）を反映。"},
 {date:"2026-12-05",route:"u-news",what:"最新ニュース、規則の改正、更新履歴のページを新設。"}
]};

Object.assign(CONFX,{"III|American Southwest Conference": {"full": "American Southwest Conference", "url": "https://ascsports.org/", "members": 6}, "III|Atlantic East Conference": {"full": "Atlantic East Conference", "url": "https://atlanticeast.com", "members": 6}, "|Eastern College Athletic Conference": {"full": "Eastern College Athletic Conference", "url": "https://ecacsports.com/", "members": 220}, "II|Heartland Conference": {"full": "Heartland Conference", "url": "http://heartlandsports.org", "members": 9}, "I|Mid-Eastern Athletic Conference": {"full": "Mid-Eastern Athletic Conference", "url": "https://meacsports.com/index.aspx", "members": 8}, "III|Middle Atlantic Conferences": {"full": "Middle Atlantic Conferences", "url": "https://gomacsports.com/", "members": 18}, "II|Mountain Pacific Sports Federation": {"full": "Mountain Pacific Sports Federation", "url": "https://mpsports.org/", "members": 70}, "III|Northern Collegiate Hockey Association": {"full": "Northern Collegiate Hockey Association", "url": "http://www.nchahockey.org", "members": 10}, "III|Ohio Athletic Conference": {"full": "Ohio Athletic Conference", "url": "https://www.oac.org", "members": 9}});
__lz("UNIX");
__lz("UNIM");
const CONFW={"cf:I|America East": {"fd": 1979, "hq": "Boston, Massachusetts", "cm": "Brad Walker", "w": "https://en.wikipedia.org/wiki/America_East_Conference"}, "cf:I|American": {"fd": 1979, "hq": "Irving, Texas", "cm": "Tim Pernetti", "w": "https://en.wikipedia.org/wiki/American_Conference_%28NCAA%29"}, "cf:III|A-R-C": {"fd": 1922, "hq": "Cedar Rapids, Iowa", "cm": "Marie Stroman", "w": "https://en.wikipedia.org/wiki/American_Rivers_Conference"}, "cf:III|American Southwest Conference": {"hq": "New Braunfels, Texas", "cm": "David Flores", "w": "https://en.wikipedia.org/wiki/American_Southwest_Conference"}, "cf:I|A-10": {"fd": 1976, "hq": "Washington, D.C.", "cm": "Dan Leibovitz", "w": "https://en.wikipedia.org/wiki/Atlantic_10_Conference"}, "cf:I|ACC": {"fd": 1953, "hq": "Charlotte, North Carolina", "cm": "James J. Phillips", "w": "https://en.wikipedia.org/wiki/Atlantic_Coast_Conference"}, "cf:III|Atlantic East Conference": {"fd": 2018, "hq": "Lancaster, Pennsylvania", "cm": "Rebecca Mullen", "w": "https://en.wikipedia.org/wiki/Atlantic_East_Conference"}, "cf:I|Big 12": {"fd": 1994, "hq": "Irving, Texas", "cm": "Brett Yormark", "w": "https://en.wikipedia.org/wiki/Big_12_Conference"}, "cf:I|Big East": {"fd": 1979, "hq": "New York City", "cm": "Tim Brosnan", "w": "https://en.wikipedia.org/wiki/Big_East_Conference"}, "cf:I|Big Sky": {"fd": 1963, "hq": "Farmington, Utah", "cm": "Tom Wistrcill", "w": "https://en.wikipedia.org/wiki/Big_Sky_Conference"}, "cf:I|Big South": {"fd": 1983, "hq": "Charlotte, North Carolina", "cm": "Sherika A. Montgomery", "w": "https://en.wikipedia.org/wiki/Big_South_Conference"}, "cf:I|Big Ten": {"fd": 1896, "hq": "Rosemont, Illinois", "cm": "Tony Petitti", "w": "https://en.wikipedia.org/wiki/Big_Ten_Conference"}, "cf:I|Big West": {"fd": 1969, "hq": "Irvine, California", "cm": "Dan Butterly", "w": "https://en.wikipedia.org/wiki/Big_West_Conference"}, "cf:II|CCAA": {"fd": 1938, "hq": "Aliso Viejo, California", "cm": "Allen Hardison", "w": "https://en.wikipedia.org/wiki/California_Collegiate_Athletic_Association"}, "cf:III|Centennial": {"fd": 1981, "hq": "Lancaster, Pennsylvania", "cm": "Portia Hoeg", "w": "https://en.wikipedia.org/wiki/Centennial_Conference"}, "cf:II|CACC": {"fd": 1961, "hq": "New Haven, Connecticut", "cm": "Daniel Mara", "w": "https://en.wikipedia.org/wiki/Central_Atlantic_Collegiate_Conference"}, "cf:I|CAA": {"fd": 1979, "hq": "Richmond, Virginia", "cm": "Joe D'Antonio", "w": "https://en.wikipedia.org/wiki/Coastal_Athletic_Association"}, "cf:III|CCIW": {"fd": 1946, "hq": "Naperville, Illinois", "cm": "Lexie Vernon", "w": "https://en.wikipedia.org/wiki/College_Conference_of_Illinois_and_Wisconsin"}, "cf:II|Carolinas": {"fd": 1930, "hq": "Greenville, South Carolina", "cm": "Chris Colvin", "w": "https://en.wikipedia.org/wiki/Conference_Carolinas"}, "cf:I|C-USA": {"fd": 1995, "hq": "Dallas, Texas", "cm": "Judy MacLeod", "w": "https://en.wikipedia.org/wiki/Conference_USA"}, "cf:II|ECC": {"fd": 1989, "hq": "Colonia, New Jersey", "cm": "Jessica Grasso", "w": "https://en.wikipedia.org/wiki/East_Coast_Conference"}, "cf:|Eastern College Athletic Conference": {"fd": 1938, "hq": "Danbury, Connecticut", "cm": "Dan Coonan", "w": "https://en.wikipedia.org/wiki/Eastern_College_Athletic_Conference"}, "cf:III|Empire 8": {"fd": 1964, "hq": "Rochester, New York", "cm": "Chuck Mitrano", "w": "https://en.wikipedia.org/wiki/Empire_8"}, "cf:II|GAC": {"fd": 2011, "hq": "Russellville, Arkansas", "cm": "Will Prewitt", "w": "https://en.wikipedia.org/wiki/Great_American_Conference"}, "cf:II|GLIAC": {"fd": 1972, "hq": "Bay City, Michigan", "cm": "Kris Dunbar", "w": "https://en.wikipedia.org/wiki/Great_Lakes_Intercollegiate_Athletic_Conference"}, "cf:II|GLVC": {"fd": 1978, "hq": "Indianapolis, Indiana", "cm": "Jim Naumovich", "w": "https://en.wikipedia.org/wiki/Great_Lakes_Valley_Conference"}, "cf:II|G-MAC": {"fd": 2011, "hq": "Indianapolis, Indiana", "cm": "Tom Daeger", "w": "https://en.wikipedia.org/wiki/Great_Midwest_Athletic_Conference"}, "cf:II|GNAC": {"fd": 2001, "hq": "Portland, Oregon", "cm": "David Haglund", "w": "https://en.wikipedia.org/wiki/Great_Northwest_Athletic_Conference"}, "cf:II|Gulf South": {"fd": 1970, "hq": "Birmingham, Alabama", "cm": "Matt Wilson", "w": "https://en.wikipedia.org/wiki/Gulf_South_Conference"}, "cf:II|Heartland Conference": {"fd": 1999, "hq": "Waco, Texas", "cm": "Tony Stigliano", "w": "https://en.wikipedia.org/wiki/Heartland_Conference"}, "cf:I|Horizon": {"fd": 1979, "hq": "Indianapolis, Indiana", "cm": "Jill Bodensteiner", "w": "https://en.wikipedia.org/wiki/Horizon_League"}, "cf:I|Ivy": {"fd": 1954, "hq": "Princeton, New Jersey", "cm": "Robin Harris", "w": "https://en.wikipedia.org/wiki/Ivy_League"}, "cf:III|Liberty": {"fd": 1995, "hq": "Troy, New York", "cm": "Tracy King", "w": "https://en.wikipedia.org/wiki/Liberty_League"}, "cf:II|Lone Star": {"fd": 1931, "hq": "Richardson, Texas", "cm": "Jay Poerner", "w": "https://en.wikipedia.org/wiki/Lone_Star_Conference"}, "cf:III|Michigan Intercollegiate Athletic Association": {"fd": 1888, "hq": "Jamestown, Michigan", "cm": "Lauren Bryne-Dunn", "w": "https://en.wikipedia.org/wiki/Michigan_Intercollegiate_Athletic_Association"}, "cf:II|MIAA": {"fd": 1912, "hq": "Kansas City, Missouri", "cm": "Mike Racy", "w": "https://en.wikipedia.org/wiki/Mid-America_Intercollegiate_Athletics_Association"}, "cf:I|MAC": {"fd": 1946, "hq": "Cleveland, Ohio", "cm": "Jon Steinbrecher", "w": "https://en.wikipedia.org/wiki/Mid-American_Conference"}, "cf:I|Mid-Eastern Athletic Conference": {"fd": 1970, "hq": "Norfolk, Virginia", "cm": "Sonja O. Stills", "w": "https://en.wikipedia.org/wiki/Mid-Eastern_Athletic_Conference"}, "cf:III|Middle Atlantic Conferences": {"fd": 1912, "hq": "Annville, Pennsylvania", "cm": "Megan Morrison", "w": "https://en.wikipedia.org/wiki/Middle_Atlantic_Conferences"}, "cf:III|Midwest": {"fd": 1921, "hq": "Grinnell, Iowa", "cm": "Heather Benning", "w": "https://en.wikipedia.org/wiki/Midwest_Conference"}, "cf:III|MIAC": {"fd": 1920, "hq": "Bloomington, Minnesota", "cm": "Dan McKane", "w": "https://en.wikipedia.org/wiki/Minnesota_Intercollegiate_Athletic_Conference"}, "cf:I|MVC": {"fd": 1907, "hq": "St. Louis, Missouri", "cm": "Jeff Jackson", "w": "https://en.wikipedia.org/wiki/Missouri_Valley_Conference"}, "cf:II|MEC": {"fd": 2012, "hq": "207 Jefferson Street, Fairmont, West Virginia", "cm": "Reid Amos", "w": "https://en.wikipedia.org/wiki/Mountain_East_Conference"}, "cf:II|Mountain Pacific Sports Federation": {"fd": 1992, "hq": "Seattle, Washington", "cm": "Foti Mellis", "w": "https://en.wikipedia.org/wiki/Mountain_Pacific_Sports_Federation"}, "cf:I|Mountain West": {"fd": 1998, "hq": "Las Vegas, Nevada", "cm": "Gloria Nevarez", "w": "https://en.wikipedia.org/wiki/Mountain_West_Conference"}, "cf:III|NESCAC": {"fd": 1971, "hq": "Hadley, Massachusetts", "cm": "Andrea Savage", "w": "https://en.wikipedia.org/wiki/New_England_Small_College_Athletic_Conference"}, "cf:III|NEWMAC": {"fd": 1985, "hq": "Westwood, Massachusetts", "cm": "Patrick B. Summers", "w": "https://en.wikipedia.org/wiki/New_England_Women%27s_and_Men%27s_Athletic_Conference"}, "cf:III|NCAC": {"fd": 1983, "hq": "Cleveland, Ohio", "cm": "Keri Alexander Luchowski", "w": "https://en.wikipedia.org/wiki/North_Coast_Athletic_Conference"}, "cf:I|NEC": {"fd": 1981, "hq": "Bridgewater, New Jersey", "cm": "Dan Lynch", "w": "https://en.wikipedia.org/wiki/Northeast_Conference"}, "cf:II|NE10": {"fd": 1980, "hq": "Mansfield, Massachusetts", "cm": "Julie Ruppert", "w": "https://en.wikipedia.org/wiki/Northeast-10_Conference"}, "cf:III|NACC": {"fd": 2006, "hq": "Milwaukee, Wisconsin", "cm": "Jeff Ligney", "w": "https://en.wikipedia.org/wiki/Northern_Athletics_Collegiate_Conference"}, "cf:III|Northern Collegiate Hockey Association": {"fd": 1980, "hq": "Adrian, Michigan", "cm": "G. Steven Larson", "w": "https://en.wikipedia.org/wiki/Northern_Collegiate_Hockey_Association"}, "cf:II|NSIC": {"fd": 1932, "hq": "Saint Paul, Minnesota", "cm": "Erin Lind", "w": "https://en.wikipedia.org/wiki/Northern_Sun_Intercollegiate_Conference"}, "cf:III|NWC": {"fd": 1925, "hq": "Hillsboro, Oregon", "cm": "Shana Levine", "w": "https://en.wikipedia.org/wiki/Northwest_Conference"}, "cf:III|Ohio Athletic Conference": {"fd": 1902, "hq": "Westerville, Ohio", "cm": "Bethany Dannelly", "w": "https://en.wikipedia.org/wiki/Ohio_Athletic_Conference"}, "cf:I|OVC": {"fd": 1948, "hq": "Brentwood, Tennessee", "cm": "Matt Wilson", "w": "https://en.wikipedia.org/wiki/Ohio_Valley_Conference"}, "cf:I|Pac-12": {"fd": 1915, "hq": "San Ramon, California", "cm": "Teresa Gould", "w": "https://en.wikipedia.org/wiki/Pac-12_Conference"}, "cf:II|PacWest": {"fd": 1992, "hq": "Irvine, California", "cm": "Brad Jones", "w": "https://en.wikipedia.org/wiki/Pacific_West_Conference"}, "cf:II|Peach Belt": {"fd": 1990, "hq": "Augusta, Georgia", "cm": "Diana Kling", "w": "https://en.wikipedia.org/wiki/Peach_Belt_Conference"}, "cf:II|PSAC": {"fd": 1951, "hq": "Lock Haven, Pennsylvania", "cm": "Steve Murray", "w": "https://en.wikipedia.org/wiki/Pennsylvania_State_Athletic_Conference"}, "cf:III|PAC": {"fd": 1955, "hq": "New Wilmington, Pennsylvania", "cm": "Joe Onderko", "w": "https://en.wikipedia.org/wiki/Presidents%27_Athletic_Conference"}, "cf:II|RMAC": {"fd": 1909, "hq": "Colorado Springs, Colorado", "cm": "Lexie Vernon", "w": "https://en.wikipedia.org/wiki/Rocky_Mountain_Athletic_Conference"}, "cf:III|Skyline": {"fd": 1989, "hq": "New York, New York", "cm": "Melissa Reiley", "w": "https://en.wikipedia.org/wiki/Skyline_Conference"}, "cf:II|SAC": {"fd": 1975, "hq": "Rock Hill, South Carolina", "cm": "Patrick Britz", "w": "https://en.wikipedia.org/wiki/South_Atlantic_Conference"}, "cf:I|SEC": {"fd": 1932, "hq": "Roy F. Kramer Building、2201 Richard Arrington Jr. Blvd.、Birm", "cm": "Greg Sankey", "w": "https://en.wikipedia.org/wiki/Southeastern_Conference"}, "cf:III|SCIAC": {"fd": 1915, "hq": "Laguna Niguel, California", "cm": "Jennifer Dubow", "w": "https://en.wikipedia.org/wiki/Southern_California_Intercollegiate_Athletic_Conference"}, "cf:III|SCAC": {"fd": 1962, "hq": "Suwanee, Georgia", "cm": "D. Dwayne Hanberry", "w": "https://en.wikipedia.org/wiki/Southern_Collegiate_Athletic_Conference"}, "cf:I|SoCon": {"fd": 1921, "hq": "Spartanburg, South Carolina", "cm": "Michael Cross", "w": "https://en.wikipedia.org/wiki/Southern_Conference"}, "cf:II|SIAC": {"fd": 1913, "hq": "Atlanta, Georgia", "cm": "Anthony L. Holloman", "w": "https://en.wikipedia.org/wiki/Southern_Intercollegiate_Athletic_Conference"}, "cf:I|Southland": {"fd": 1963, "hq": "Frisco, Texas", "cm": "Chris Grant", "w": "https://en.wikipedia.org/wiki/Southland_Conference"}, "cf:I|SWAC": {"fd": 1920, "hq": "Birmingham, Alabama", "cm": "Charles McClelland", "w": "https://en.wikipedia.org/wiki/Southwestern_Athletic_Conference"}, "cf:III|SLIAC": {"fd": 1989, "hq": "St. Louis, Missouri", "cm": "Dr. Dick Kaiser", "w": "https://en.wikipedia.org/wiki/St._Louis_Intercollegiate_Athletic_Conference"}, "cf:I|Sun Belt": {"fd": 1976, "hq": "New Orleans, Louisiana", "cm": "Keith Gill", "w": "https://en.wikipedia.org/wiki/Sun_Belt_Conference"}, "cf:II|Sunshine State": {"fd": 1975, "hq": "Orlando, Florida", "cm": "Chris Graham", "w": "https://en.wikipedia.org/wiki/Sunshine_State_Conference"}, "cf:I|Summit": {"fd": 1982, "hq": "Sioux Falls, South Dakota", "cm": "Josh Fenton", "w": "https://en.wikipedia.org/wiki/Summit_League"}, "cf:I|UAC": {"fd": 1962, "hq": "Jacksonville, Florida", "cm": "Jeff Bacon、Rebekah Ray", "w": "https://en.wikipedia.org/wiki/United_Athletic_Conference"}, "cf:III|UAA": {"fd": 1986, "hq": "Rochester, New York", "cm": "Sarah Otey", "w": "https://en.wikipedia.org/wiki/University_Athletic_Association"}, "cf:III|UMAC": {"fd": 1972, "hq": "Saint Paul, Minnesota", "cm": "Mark Becker", "w": "https://en.wikipedia.org/wiki/Upper_Midwest_Athletic_Conference"}, "cf:I|WCC": {"fd": 1952, "hq": "San Mateo, California", "cm": "Stu Jackson", "w": "https://en.wikipedia.org/wiki/West_Coast_Conference"}};
__lz("UNIC");

 
__lz("MONEY_U");
const MONEY_META={"cy": "2024-25", "ay": "2023-24", "got": "2026-12-05", "n": 611};
 
const MONEY_SP=[{"k":"baseball","ja":"野球","d1o":11.7,"d1t":"e","d1f":0.28,"d1r":34,"d2":9.0,"d2f":0.19,"na":12,"rs":{"pct":29,"p50":12000,"p75":30000,"n":712,"np50":7500},"nil":{"p50":8000,"p75":20120,"n":711,"np50":1000}},{"k":"m-basketball","ja":"男子バスケットボール","d1o":13,"d1t":"h","d1f":0.8,"d1r":15,"d2":10,"d2f":0.53,"na":8},{"k":"w-basketball","ja":"女子バスケットボール","d1o":15,"d1t":"h","d1f":1.03,"d1r":15,"d2":10,"d2f":0.63,"na":8},{"k":"m-soccer","ja":"男子サッカー","d1o":9.9,"d1t":"e","d1f":0.29,"d1r":28,"d2":9.0,"d2f":0.23,"na":12,"rs":{"pct":14,"p50":1500,"p75":2500,"n":109,"np50":1500},"nil":{"p50":2222,"p75":2613,"n":89,"np50":600}},{"k":"w-soccer","ja":"女子サッカー","d1o":14,"d1t":"e","d1f":0.44,"d1r":28,"d2":9.9,"d2f":0.31,"na":12,"rs":{"pct":17,"p50":1000,"p75":5500,"n":315,"np50":1000},"nil":{"p50":1500,"p75":4975,"n":363,"np50":600}},{"k":"softball","ja":"ソフトボール","d1o":12,"d1t":"e","d1f":0.52,"d1r":25,"d2":7.2,"d2f":0.3,"na":10,"rs":{"pct":23,"p50":6000,"p75":20000,"n":310,"np50":2000},"nil":{"p50":2500,"p75":7448,"n":408,"np50":500}},{"k":"w-volleyball","ja":"女子バレーボール","d1o":12,"d1t":"h","d1f":0.63,"d1r":18,"d2":8.0,"d2f":0.41,"na":8,"rs":{"pct":40,"p50":10000,"p75":25500,"n":466,"np50":3000},"nil":{"p50":3200,"p75":8000,"n":423,"np50":650}},{"k":"m-volleyball","ja":"男子バレーボール","d1o":4.5,"d1t":"e","d1f":0.22,"d1r":18,"d2":4.5,"d2f":0.24,"na":8,"rs":{"pct":null,"p50":null,"p75":null,"n":null,"np50":13500}},{"k":"m-tennis","ja":"男子テニス","d1o":4.5,"d1t":"e","d1f":0.44,"d1r":10,"d2":4.5,"d2f":0.4,"na":5,"rs":{"pct":12,"p50":3000,"p75":9000,"n":66,"np50":6000},"nil":{"p50":7172,"p75":24917,"n":56,"np50":2000}},{"k":"w-tennis","ja":"女子テニス","d1o":8,"d1t":"h","d1f":0.87,"d1r":10,"d2":6.0,"d2f":0.66,"na":5,"rs":{"pct":15,"p50":2000,"p75":6000,"n":96,"np50":3000},"nil":{"p50":1262,"p75":3446,"n":61,"np50":870}},{"k":"m-golf","ja":"男子ゴルフ","d1o":4.5,"d1t":"e","d1f":0.46,"d1r":9,"d2":3.6,"d2f":0.32,"na":5,"rs":{"pct":15,"p50":500,"p75":4500,"n":92,"np50":3000},"nil":{"p50":5000,"p75":12000,"n":117,"np50":1500}},{"k":"w-golf","ja":"女子ゴルフ","d1o":6,"d1t":"e","d1f":0.72,"d1r":9,"d2":5.4,"d2f":0.66,"na":5,"rs":{"pct":15,"p50":1000,"p75":6500,"n":82,"np50":3000},"nil":{"p50":2500,"p75":9438,"n":112,"np50":1000}},{"k":"m-swim","ja":"男子水泳・飛込","d1o":9.9,"d1t":"e","d1f":0.33,"d1r":30,"d2":8.1,"d2f":0.36,"na":8,"rs":{"pct":null,"p50":500,"p75":500,"n":56,"np50":null},"nil":{"p50":825,"p75":3875,"n":70,"np50":1000}},{"k":"w-swim","ja":"女子水泳・飛込","d1o":14,"d1t":"e","d1f":0.47,"d1r":30,"d2":8.1,"d2f":0.4,"na":8,"rs":{"pct":null,"p50":1000,"p75":1000,"n":112,"np50":500},"nil":{"p50":755,"p75":2150,"n":146,"np50":336}},{"k":"m-track","ja":"男子陸上","d1o":12.6,"d1t":"e","d1f":0.3,"d1r":45,"d2":12.6,"d2f":0.3,"na":12,"rs":{"pct":null,"p50":1000,"p75":3500,"n":215,"np50":1000},"nil":{"p50":5000,"p75":22000,"n":129,"np50":440}},{"k":"w-track","ja":"女子陸上","d1o":18,"d1t":"e","d1f":0.43,"d1r":45,"d2":12.6,"d2f":0.39,"na":12,"rs":{"pct":10,"p50":500,"p75":4000,"n":290,"np50":500},"nil":{"p50":2500,"p75":11935,"n":229,"np50":720}},{"k":"w-gym","ja":"女子体操","d1o":12,"d1t":"h","d1f":0.58,"d1r":20,"d2":6.0,"d2f":0.24,"na":null,"rs":{"pct":15,"p50":6000,"p75":14500,"n":93,"np50":1500},"nil":{"p50":2478,"p75":7920,"n":234,"np50":1150}},{"k":"m-wrestling","ja":"レスリング","d1o":9.9,"d1t":"e","d1f":0.28,"d1r":30,"d2":9.0,"d2f":0.25,"na":10,"rs":{"pct":11,"p50":10000,"p75":30500,"n":89,"np50":6000},"nil":{"p50":4500,"p75":13500,"n":145,"np50":2000}},{"k":"m-icehockey","ja":"男子アイスホッケー","d1o":18,"d1t":"e","d1f":0.63,"d1r":26,"d2":13.5,"d2f":0.45,"na":null,"rs":{"pct":56,"p50":6500,"p75":15000,"n":104,"np50":7500},"nil":{"p50":9050,"p75":14832,"n":102,"np50":2000}},{"k":"w-icehockey","ja":"女子アイスホッケー","d1o":18,"d1t":"e","d1f":0.71,"d1r":26,"d2":18.0,"d2f":0.72,"na":null},{"k":"m-lacrosse","ja":"男子ラクロス","d1o":12.6,"d1t":"e","d1f":0.24,"d1r":48,"d2":10.8,"d2f":0.23,"na":12,"rs":{"pct":11,"p50":500,"p75":500,"n":66,"np50":5000}},{"k":"w-lacrosse","ja":"女子ラクロス","d1o":12,"d1t":"e","d1f":0.35,"d1r":38,"d2":9.9,"d2f":0.36,"na":12,"rs":{"pct":null,"p50":500,"p75":4000,"n":90,"np50":500}},{"k":"w-rowing","ja":"女子ボート","d1o":20,"d1t":"e","d1f":0.34,"d1r":68,"d2":20,"d2f":0.88,"na":null,"rs":{"pct":null,"p50":500,"p75":500,"n":146,"np50":500}},{"k":"w-fieldhockey","ja":"女子フィールドホッケー","d1o":12,"d1t":"e","d1f":0.48,"d1r":27,"d2":6.3,"d2f":0.26,"na":null,"rs":{"pct":null,"p50":500,"p75":null,"n":33,"np50":500}},{"k":"football","ja":"アメリカンフットボール","d1o":85,"d1t":"h","d1f":0.58,"d1r":105,"d2":36,"d2f":0.27,"na":24}];

__lz("ENG");

__lz("PROS");

 
__lz("CARS");

 
__lz("STF");



const OPTOUT={ath:[],coach:[]}; 
(()=>{
 const LAB=typeof JGEO!=="undefined"&&JGEO.lab||{};
 const PREF_EN={hokkaido:"北海道",aomori:"青森県",iwate:"岩手県",miyagi:"宮城県",akita:"秋田県",yamagata:"山形県",fukushima:"福島県",ibaraki:"茨城県",tochigi:"栃木県",gunma:"群馬県",saitama:"埼玉県",chiba:"千葉県",tokyo:"東京都",kanagawa:"神奈川県",niigata:"新潟県",toyama:"富山県",ishikawa:"石川県",fukui:"福井県",yamanashi:"山梨県",nagano:"長野県",gifu:"岐阜県",shizuoka:"静岡県",aichi:"愛知県",mie:"三重県",shiga:"滋賀県",kyoto:"京都府",osaka:"大阪府",hyogo:"兵庫県",nara:"奈良県",wakayama:"和歌山県",tottori:"鳥取県",shimane:"島根県",okayama:"岡山県",hiroshima:"広島県",yamaguchi:"山口県",tokushima:"徳島県",kagawa:"香川県",ehime:"愛媛県",kochi:"高知県",fukuoka:"福岡県",saga:"佐賀県",nagasaki:"長崎県",kumamoto:"熊本県",oita:"大分県",miyazaki:"宮崎県",kagoshima:"鹿児島県",okinawa:"沖縄県"};
 const prefOf=(a,t)=>{if(t&&t.h&&t.h[0])return t.h[0];const s=(a.h||"").toLowerCase();if(!s)return"";
  if(/japan/.test(s)){for(const k in PREF_EN)if(new RegExp("\\b"+k+"\\b").test(s))return PREF_EN[k];return"日本"}
  const p=(a.h||"").split(",").map(x=>x.trim()).filter(Boolean);return p.length?p[p.length-1]:""};
 const hideA=new Set(OPTOUT.ath.map(String));
 if(typeof ATH!=="undefined")ATH.forEach((a,i)=>{const t=typeof TRK!=="undefined"?TRK[i]:null;
  a.ph=0;a.nil=0;a.h=prefOf(a,t);
  if(t&&t.h){const pf=t.h[0],c=LAB[pf];t.h[4]="";if(c){t.h[1]=c[0];t.h[2]=c[1]}}
  if(/日本国籍/.test(a.b||""))a.b=/競技歴/.test(a.b)?"日本での競技歴（大学の公式ロスターの記載）":"大学の公式ロスターの記載";
  if(a.b==="japan_comp")a.b="日本での競技歴";
  if(hideA.has(String(a.i))||a.st==="gone"){a.hide=1}});
  
 if(typeof ATH!=="undefined"&&ATH.some(a=>a.hide)){const keep=[],T2={};ATH.forEach((a,i)=>{if(!a.hide){if(typeof TRK!=="undefined"&&TRK[i])T2[keep.length]=TRK[i];keep.push(a)}});
  ATH.splice(0,ATH.length,...keep);if(typeof TRK!=="undefined"){Object.keys(TRK).forEach(k=>delete TRK[k]);Object.assign(TRK,T2)}}
 if(typeof STX!=="undefined")Object.values(STX).forEach(x=>{if(x&&!x.src)x.st=[]});
 const hideC=new Set(OPTOUT.coach.map(String));
 if(typeof TMX!=="undefined")Object.entries(TMX).forEach(([k,t])=>{if(t&&t.co){t.co.ph=null;t.co.em=null;t.co.es=null;if(hideC.has(String(k)))t.co=null}});
})();

 
__lz("UTZ");
const STZ={};

__lz("GST");

const PH=[{"key": "hero1", "sport": "general", "title": "File:Michigan Stadium, University of Michigan, Ann Arbor, Michigan (21123537124).jpg", "author": "Ken Lund from Reno, Nevada, USA", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "source": "https://commons.wikimedia.org/wiki/File:Michigan_Stadium,_University_of_Michigan,_Ann_Arbor,_Michigan_(21123537124).jpg", "focus": "50% 55%", "ja": "満員のミシガン・スタジアムでの大学フットボール"}, {"key": "stadium1", "sport": "general", "title": "File:Fitton Field, Holy Cross football stadium, Worcester MA west view.jpg", "author": "Quintin Soloviev", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "source": "https://commons.wikimedia.org/wiki/File:Fitton_Field,_Holy_Cross_football_stadium,_Worcester_MA_west_view.jpg", "focus": "50% 60%", "ja": "青空の下のホーリークロス大学のフットボール場"}, {"key": "stadium2", "sport": "general", "title": "File:Aerial view of Richmond Spiders football stadium - E. Claiborne Robins Stadium.jpg", "author": "Quintin Soloviev", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "source": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Richmond_Spiders_football_stadium_-_E._Claiborne_Robins_Stadium.jpg", "focus": "50% 50%", "ja": "紅葉に囲まれたリッチモンド大学のフットボール場（空撮）"}, {"key": "campus2", "sport": "campus", "title": "File:Stanford University Main Quad May 2011 002.jpg", "author": "King of Hearts", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Stanford_University_Main_Quad_May_2011_002.jpg", "focus": "50% 50%", "ja": "晴れた日のスタンフォード大学のメイン・クアッド"}, {"key": "graduation", "sport": "study", "title": "File:View of graduation at Camp Randall Statium.jpg", "author": "Yinan Chen", "license": "Public Domain", "licenseUrl": "https://web.archive.org/web/20230926203737/https://creativecommons.org/licenses/publicdomain/", "source": "https://commons.wikimedia.org/wiki/File:View_of_graduation_at_Camp_Randall_Statium.jpg", "focus": "50% 60%", "ja": "青空の下、キャンプ・ランドール・スタジアムでのウィスコンシン大学マディソン校の卒業式"}, {"key": "library", "sport": "study", "title": "File:Loker Reading Room.jpg", "author": "jerem43", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Loker_Reading_Room.jpg", "focus": "50% 50%", "ja": "ハーバード大学ワイドナー図書館のローカー閲覧室"}, {"key": "travel", "sport": "travel", "title": "File:Airplane wing sky and clouds.jpg", "author": "Tobias1984", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Airplane_wing_sky_and_clouds.jpg", "focus": "50% 50%", "ja": "飛行機の窓から見た、晴れた雲の上の主翼"}];


const SEO_HOME="アメリカの大学へのスポーツ留学（NCAA）の条件・費用・奨学金"; 
 
const SEO_T={
"g-start":"アメリカのスポーツ留学とは？大学への入り方・費用・奨学金（NCAA）",
"me":"NCAA進学プラン：種目と卒業年から、いつ何をするかがわかる",
"me-board":"わたしの進捗：志望校とやることをまとめる",
"me-years":"NCAAの残りの出場期間を計算する（D1・D2の5年ルール）",
"c-about":"Nスポ留学とは：アメリカの大学（NCAA）へのスポーツ留学の情報サイト",
"g-road":"アメリカの大学へのスポーツ留学：高1から渡米まで、いつ何をするか（NCAA）",
"g-elig":"アメリカの大学スポーツに出る条件：NCAAの出場資格・GPA・コア科目",
"g-cal":"NCAAのリクルート解禁日：コーチと連絡できるのはいつから（種目別）",
"g-div":"NCAAとは？D1・D2・D3の違いと、NAIA・短大との比べ方",
"g-transfer":"日本の大学からアメリカの大学（NCAA）へ：編入の単位と出場できる年数",
"g-tryout":"アメリカの大学のトライアウト：高校生は受けられる？キャンプ・ウォークオンとのちがい",
"g-trouble":"スポーツ留学で失敗・後悔しないために｜奨学金・転校・帰国と相談先",
"g-life":"アメリカの大学の寮と生活｜食事・お金・治安と、行く前に聞くこと",
"g-camp":"短期のスポーツ留学・サマーキャンプ｜費用・ビザ・高校生の奨学金",
"g-major":"アメリカの大学でスポーツを学ぶ｜スポーツマネジメント・トレーナー・運動科学",
"g-late":"スポーツ留学は何歳まで？｜高校卒業後・社会人・日本の大学から行く",
"g-compare":"スポーツ留学のメリット・デメリット｜日本の大学で競技を続けるときとのちがい",
"g-offer":"アメリカの大学の奨学金オファー：書面の見方・署名日・断り方（スポーツ留学）",
"g-drug":"NCAAの禁止薬物とサプリ：日本のかぜ薬・漢方薬・ADHDの薬の注意（スポーツ留学）",
"g-call":"アメリカの大学のコーチとのオンライン面談：質問と英語の答え方（スポーツ留学）",
"g-docs":"英文の成績証明書・卒業証明書の用意のしかた：高校への頼み方と翻訳（アメリカの大学）",
"g-engup":"TOEFLの点数が足りないとき：条件付き入学があるアメリカの大学と受け直し（スポーツ留学）",
"g-area":"アメリカ留学の地域の選び方：気候・気温・費用のちがい（スポーツ留学）",
"g-visit":"オフィシャルビジット（公式訪問）とは？アメリカの大学の見学と費用（スポーツ留学）",
"g-ivy":"アイビーリーグにスポーツで入れる？奨学金と合格のしくみ（ハーバードなど難関大学）",
"g-junior":"中学生からのスポーツ留学の準備：アメリカの大学をめざすなら、いつ何をする？",
"g-women":"女子のスポーツ留学：アメリカの大学の種目・奨学金・安全と相談先",
"g-depart":"アメリカ留学の準備：合格後の予防接種・ビザ・健康診断・持ち物",
"g-agent":"スポーツ留学にエージェントは必要？自分でできることと、契約前の注意",
"g-after":"アメリカの大学を卒業したあとの進路：日本での就職、アメリカで働く、プロになれる割合",
"g-hs":"アメリカの高校へのスポーツ留学：ビザ、代表チームに出られるか、NCAAへの影響",
"g-choose":"アメリカの大学の選び方：スポーツ留学の志望校のくらべ方と、コーチに聞く質問（NCAA）",
"g-teach":"高校の先生・部活動の指導者の方へ：生徒のスポーツ留学（NCAA）で学校がすること",
"g-apply":"アメリカの大学への出願のしかた：書類・締め切り・Common App（スポーツ留学）",
"g-care":"スポーツ留学のけがと医療保険：治療費はだれが払う？（アメリカの大学）",
"g-video":"コーチに送るプレー動画と英語のプロフィールの作り方（スポーツ留学）",
"g-week":"アメリカの大学の選手の1週間：練習時間・授業・シーズン（NCAA）",
"g-reg":"NCAAへの登録のしかた：Eligibility Centerのアカウント・料金・成績証明書の送り方",
"g-mail":"アメリカの大学のコーチへの英語のメールの書き方と例文（スポーツ留学）",
"g-naia":"NAIAとは：NCAAとのちがい、成績の条件、奨学金、日本からの行き方",
"g-juco":"アメリカの短大（NJCAA・JUCO）へのスポーツ留学：費用・奨学金とNCAAへの編入",
"g-suisen":"アメリカの大学にスポーツ推薦で入れる？コーチのスカウトと合格のしくみ（NCAA）",
"g-parent":"子どものスポーツ留学：保護者が確かめる費用・けが・契約（アメリカの大学）",
"g-eng":"スポーツ留学に必要な英語力：アメリカの大学のTOEFL・IELTSは何点？",
"g-visa":"学生ビザ（F-1）でスポーツ留学：できること・できないこと",
"g-work":"学生ビザで働けるのはどんな仕事？CPT・OPTの決まり",
"g-nil":"留学生のNIL：学生ビザで気をつけること",
"g-faq":"スポーツ留学のよくある質問：成績・英語・費用・奨学金・コーチへの連絡",
"g-terms":"NCAA・スポーツ留学の用語集",
"m-aid":"アメリカの大学のスポーツ奨学金はどこまで出る？NCAAの区分と競技ごとの違い",
"m-pay":"NCAAの収益分配とNIL：大学からお金はもらえるか",
"m-calc":"アメリカの大学へのスポーツ留学の費用：自分で払う額を計算する",
"m-save":"アメリカ留学の費用を安くする方法：奨学金の組み合わせ・短大・学内の仕事（スポーツ留学）",
"m-jpaid":"アメリカの大学への留学に使える日本の奨学金：給付型・教育ローンと締め切り（スポーツ留学）",
"m-cost":"アメリカの大学の学費：大学ごとの1年間の費用（NCAA加盟校など）",
"sp":"アメリカの大学スポーツの種目一覧（NCAA）：留学生の割合と日本出身の選手",
"j-people":"アメリカの大学（NCAA）でプレーする日本出身の選手（名鑑）",
"j-pros":"NCAAからプロ・日本代表になった日本出身の選手",
"j-careers":"NCAAを経て、競技以外の道に進んだ先輩",
"j-staff":"アメリカの大学スポーツで働く日本出身のスタッフ",
"j-map":"NCAAの日本出身選手の出身地マップ（都道府県別）",
"j-orgs":"NCAAに進んだ選手の出身高校・クラブ",
"j-track":"アメリカの大学（NCAA）への進学ルート：日本出身の先輩がたどった道",
"j-schools":"日本出身の選手がいるアメリカの大学（NCAA）",
"j-japan":"NCAAの日本出身選手は何人？",
"j-asia":"NCAAのアジア出身の留学生は何人？",
"l-top":"スポーツ留学で何が壁になる？留学生アスリートの適応の研究",
"l-model":"留学生アスリートが新しい環境に慣れていく過程",
"l-cope":"スポーツ留学の前に準備できること：適応の研究から",
"l-papers":"留学生アスリートの適応に関する論文一覧",
"l-time":"アメリカの大学と日本の時差",
"u-news":"NCAA・大学スポーツの最新ニュース（日本語）",
"u-rules":"NCAAの規則改正：これから何が変わるか",
"d-growth":"NCAAの留学生は何人？増え方の推移",
"d-sports":"NCAAで留学生が多い種目",
"d-rookies":"NCAAの1年生に占める留学生の割合",
"d-world":"NCAAの留学生はどの国から来ている？",
"d-rules":"NCAAの規則が変わると、留学生に何が起きる？",
"d-top":"NCAAのトップ選手に占める留学生",
"d-cap":"留学生20%上限は、どのチームに効く？",
"b-now":"留学生20%上限の法案は、いまどうなっている？（米議会）",
"b-timeline":"留学生20%上限の法案の経緯",
"b-outlook":"留学生20%上限の法案の見通し"};
 
function seoTitle(r){if(SEO_T[r])return SEO_T[r];
 if(r.startsWith("sp-")&&typeof SP4!=="undefined"){const s=SP4.find(x=>"sp-"+x.k===r);if(s)return `${s.ja}でアメリカ留学：大学（NCAA）の${spHasAid(s.k)?"奨学金・":""}${s.iy?"留学生の割合と":""}日本出身の選手`}
 return RT[r]?RT[r].jp:""}
 
 
const SEO_D={
"g-start":"アメリカのスポーツ留学とは、アメリカの大学のチームで競技を続けながら学ぶことです。必要な成績と英語、スポーツ推薦のしくみ、費用と奨学金、中学生・高校生がいつ何をするかを、日本語でまとめました。",
"g-faq":"アメリカの大学（NCAA）へのスポーツ留学で、よくある質問に答えます。必要な成績、英語の試験、1年間の費用、奨学金、アルバイト、コーチへの連絡、日本の大学や短大からの進み方がわかります。",
"g-road":"アメリカの大学（NCAA）へのスポーツ留学は、いつ何をすればいい？日本の高校1年生から8月の入学まで、成績の準備、コーチへの連絡、NCAAへの登録、ビザの申請を、学年の順にまとめています。",
"g-elig":"アメリカの大学（NCAA）で試合に出るための条件を日本語で説明します。D1はコア科目16単位でGPA 2.3以上、D2は2.2以上。日本の高校の評定の換算、卒業の証明、アマチュア資格、登録の費用も。",
"g-cal":"アメリカの大学（NCAA）のコーチから、いつ連絡が来る？メール・電話、対面、公式訪問、奨学金のオファーの解禁日を種目ごとに一覧にしました。卒業する年を選ぶと、実際の日付で出ます。",
"g-div":"NCAAのD1・D2・D3は、強さだけのちがいではありません。運動部の奨学金があるか、学業の基準、出場できる期間、コーチと話せる時期、留学生の割合を、NAIA・短大とも比べて日本語で説明します。",
"g-transfer":"日本の大学や短大から、アメリカの大学（NCAA）に編入してプレーできる？5年の出場期間がいつ始まるか、何年残るか、日本の単位がどう移るか、移ってすぐ試合に出るための条件を説明します。",
"g-tryout":"アメリカの大学の運動部のトライアウトやセレクションに、日本の高校生は参加できる？D1・D2・D3・NAIA・短大ごとの決まり、大学のキャンプとのちがい、コーチに聞く英語のメールの例文、申しこむ前に確かめることをまとめました。",
"g-trouble":"アメリカのスポーツ留学がうまくいかないときの決まりと相談先。試合に出られない、奨学金が減る、授業や心がつらい、大学を移りたい、日本に戻りたいときに、だれに、何を、どの順番で相談するかをまとめました。",
"g-life":"アメリカの大学の寮、食事のプラン、銀行と電話、車、治安、お酒の年齢などの法律を、スポーツ留学をする高校生と保護者に向けてまとめました。休みの間に閉まる寮と、行く前に大学に聞く英語の質問ものせています。",
"g-camp":"高校生が夏休みなどにアメリカへ行く、短期のスポーツ留学とサマーキャンプの説明です。大学のキャンプの費用の例、ESTAとビザ、返さなくてよい奨学金「トビタテ！留学JAPAN」の締め切り、主催者に聞く英語のメールをまとめました。",
"g-major":"スポーツマネジメント留学や、アスレティックトレーナーを目指す人に向けて、アメリカの大学の専攻のちがい、資格に必要な学位、卒業後に働ける期間が変わるSTEMの一覧、大学に聞く英語のメールをまとめました。",
"g-late":"スポーツ留学は何歳まで？高校を卒業したあとや、社会人になってからアメリカの大学で競技をするときに、試合に出られる年数を、D1・D2・D3・NAIA・短大ごとにまとめました。働いていた人の注意と、コーチに送る英語のメールものせています。",
"g-compare":"スポーツ留学のメリットとデメリットを、日本の大学で競技を続けるときとくらべました。1年間の費用、奨学金、試合に出られる期間、英語、就職のちがいと、行く前に自分と家族で考える質問をまとめています。",
"g-offer":"アメリカの大学のコーチから、スポーツ奨学金のオファーが来たら。書面で見る8つのところ、署名できる日、公式訪問の費用、通話で使える英語の質問、返事を待ってもらうメールと断るメールをまとめました。",
"g-drug":"アメリカの大学（NCAA）の選手が気をつける薬とサプリをまとめました。2026-27年度の禁止の種類、日本のかぜ薬や漢方薬の注意、ADHDやぜんそくの薬の例外の申請、検査の流れ、日本から薬を持っていく手続きと英語のメール。",
"g-call":"アメリカの大学のコーチとビデオ通話で話すときの準備をまとめました。よく聞かれる質問と英語の答えの例、こちらから聞くこと、聞き取れないときの一言、保護者の参加、終わったあとのお礼のメール。",
"g-docs":"アメリカの大学への出願とNCAAの登録に使う、英文の成績証明書や卒業証明書の用意のしかたをまとめました。高校への頼み方、卒業後にもらえる期間、だれが訳せるか、成績のつけ方の説明と英語のメールの見本。",
"g-engup":"アメリカの大学が求める英語の点数に届かないときの方法をまとめました。TOEFLの受け直し、条件付き入学（Conditional Admission）がある大学の一覧、英語コースの間の練習や試合、費用の注意と英語のメール。",
"g-area":"スポーツ留学でアメリカのどの地域に行くかを、北東部・中西部・南部・西部でくらべました。町ごとの1月と7月の気温、大学の費用の真ん中の額、日本出身の選手の数と、冬の練習や空港についての質問の例。",
"g-visit":"NCAAの大学の見学について、公式訪問（オフィシャルビジット）と非公式訪問のちがいをまとめました。大学が出せる交通費・宿泊・食事、先に必要な登録と書類、見学で見ること、招かれたときの英語のメール。",
"g-ivy":"ハーバードなどアイビーリーグの大学に、スポーツで入れる？運動部の奨学金がないこと、家計にもとづく奨学金と留学生の審査、コーチの後押しと合格の関係、高校3年生の7月から3月までの時期をまとめました。",
"g-junior":"アメリカの大学（NCAA）でスポーツをしたい中学生が、いまからできる準備。中学3年生の成績から審査されること、高校の選び方、英語、試合の記録の残し方、けがの予防、コーチへの連絡、無料の登録をまとめました。",
"g-women":"女子選手がアメリカの大学（NCAA）にスポーツ留学するときに知っておきたいこと。サッカーやバレーボールなど種目ごとのチームの数、男子との奨学金のちがい、男女の平等の決まり、月経や体のこと、困ったときの相談先をまとめました。",
"g-depart":"アメリカの大学に合格してから渡米するまでの準備を、順番にまとめました。I-20と学生ビザ、大学が求める予防接種、運動部の健康診断、薬の持ち込みとNCAAの禁止物質、入国できる日と手荷物の書類。",
"g-agent":"スポーツ留学のエージェント（業者・仲介会社）は必要？自分でできる手続き、料金とNCAAの出場資格の関係、サッカー留学で実際にあったトラブル、契約の前に聞くことを、公的な資料をもとにまとめました。",
"g-after":"スポーツ留学でアメリカの大学を卒業したあと、どうなる？日本での就職活動の時期、アメリカで働けるビザと期間、大学院、プロになれる人の割合と卒業率を、公式の資料をもとにまとめました。",
"g-hs":"高校からアメリカにスポーツ留学できる？私立・公立・交換留学で通える期間、学校の代表チームに出られるか（州ごとの決まり）、大学でNCAAの選手になるときの注意、日本の高校の単位、学校に聞くことをまとめました。",
"g-choose":"スポーツ留学で、アメリカの大学をどう選ぶ？英語、費用、専攻、チームの人数のくらべ方、留学生を受け入れられる大学かの確かめ方、コーチに聞く質問の英語の例文と、大学をくらべるメモをのせています。",
"g-teach":"生徒がアメリカの大学で競技を続けたいと言ったら、学校は何をする？NCAAへの成績と卒業の証明の送り方、英語の推薦状の見本、賞金や契約で気をつけること、学年ごとに手伝えることをまとめました。",
"g-apply":"コーチに誘われても、合格ではありません。アメリカの大学への出願の順番、成績証明や推薦状などの書類、Early DecisionとEarly Actionのちがい、大学ごとの締め切りと出願料の例を説明します。",
"g-care":"アメリカの大学でけがをしたら、治療費はだれが払う？留学生の保険で部活動のけがが対象外になる例、大学とNCAAが払う分、日本の健康保険の海外療養費、大学に保険を聞く英語のメールをまとめました。",
"g-video":"アメリカの大学のコーチに送るプレー動画は、何分で、何を入れる？長さの目安、入れる順番、YouTubeの限定公開での送り方、音楽の注意と、コピーして使える英語のプロフィールの見本をのせました。",
"g-week":"アメリカの大学（NCAA）の選手は、1週間に何時間練習して、何時間勉強する？D1・D2・D3と種目ごとの時間、1日4時間・週20時間の決まり、秋・冬・春のシーズン、学生ビザで取る授業の数を説明します。",
"g-reg":"NCAA Eligibility Centerへの登録を、日本の高校生に合わせて日本語で説明します。3種類のアカウントの選び方と料金、中学3年からの成績証明書と英訳、学校からの送り方、先生に渡せるお願いの文、最後の審査の申しこみまで。",
"g-mail":"アメリカの大学のコーチに、高校生から送る英語のメールの例文です。はじめて送るとき、返事がないとき、返事をもらったときの3つ。NCAAが書くようすすめていること、返事が来ない理由、送る前に確かめることも説明します。",
"g-naia":"NAIAは、NCAAとは別の、アメリカの大学スポーツの団体です。高校の成績の条件（GPA 2.3など）、運動部の奨学金と1年間の費用、出場できる年数、登録のしかたを、NCAAとくらべて説明します。",
"g-juco":"アメリカの短大（ジュニアカレッジ）でスポーツを続け、NCAAの4年制大学に移る道の説明です。NJCAAの1部・2部・3部のちがい、奨学金、1年間の費用、成績の条件、出場できる年数がわかります。",
"g-suisen":"アメリカの大学に、日本のようなスポーツ推薦はある？コーチのスカウト（リクルート）、大学の合格、NCAAの出場資格のちがいと、声がかからなかったときの入り方（ウォークオン）を説明します。",
"g-parent":"子どもに「アメリカの大学でスポーツを続けたい」と言われたら。用意するお金、けがの治療費をだれが払うか、成績を親が見られるか、業者と契約する前の注意、大学に聞くことを、保護者の方に向けてまとめました。",
"g-eng":"アメリカの大学へのスポーツ留学に、英語はどのくらい必要？大学の公式ページで確かめたTOEFL iBT・IELTS・Duolingoの最低点を、D1・D2・D3・NAIA・短大の区分ごとにまとめ、自分の点で届く大学を探せます。",
"g-visa":"学生ビザ（F-1）でアメリカにスポーツ留学すると、何ができる？奨学金、学内の仕事、CPT・OPTの実習、NIL、大学からの収益分配について、できることと注意がいることを分けて説明します。",
"g-work":"アメリカ留学中に学生ビザ（F-1）で働けるのは、決まった形だけです。学内の仕事、CPT、OPTなど、それぞれの条件と手続き、NCAAの選手が気をつけることを、一次資料をもとに説明します。",
"g-nil":"留学生の選手は、NIL（名前・肖像の利用）で収入を得てよい？NCAAの規則では認められていますが、学生ビザでの扱いは別の問題です。2026年12月時点の状況と、始める前に確かめることをまとめました。",
"m-aid":"アメリカの大学のスポーツ奨学金は、どこまで出る？「全額」にふくまれるもの、D1・D2・D3・NAIA・短大のちがい、競技ごとの平均、留学生がもらえる競技以外の奨学金、税金を日本語で説明します。",
"m-pay":"アメリカの大学スポーツでは、大学が選手にお金を払えるようになりました。収益分配とNILのしくみ、競技ごとの全体の分布と、学生ビザの留学生が受け取る前に確かめることを説明します。",
"m-calc":"アメリカの大学へのスポーツ留学は、いくらかかる？大学・住まい方・奨学金の形を選ぶと、1年間と卒業までに自分で払う額の目安を、円とドルで計算できます。無料で、入れた数字は送られません。",
"m-save":"アメリカの大学への留学費用をおさえる方法をまとめました。短大・州立・私立の1年間の費用のくらべ方、成績の奨学金と運動部の奨学金、短大から始めた場合の差、学内で働く決まりと、大学に聞く英語のメール。",
"m-jpaid":"高校生がアメリカの大学に進むときに使える日本の奨学金は？JASSO、柳井正財団、笹川奨学金などの条件・金額・締め切りと、運動部の奨学金といっしょに受けられるか、短大から行くときの注意、教育ローンをまとめました。",
"m-cost":"アメリカの大学の学費は、いくら？NCAAなどに入っている大学の、2024-25年度の学費・寮と食事・年間の費用を、高い順・安い順や区分で比べられます。奨学金をもらう前の公表価格です。",
"j-track":"日本からアメリカの大学（NCAA）に進んだ選手は、どんな道を通った？日本から直接、短大を経由、米国の他大学から移籍、日本の大学からの4つのルートの人数を、公式の名簿をもとに数えました。",
"l-top":"スポーツ留学で、何が大変？言葉、孤独、文化のちがい、コーチとの関係について、査読つきの学術誌に載った留学生アスリートの研究から、わかっていることを図で説明します。",
"l-cope":"スポーツ留学の前に、何を準備すればいい？渡る前から競技を終えたあとまでを4つの時期に分け、留学生アスリートの研究をもとに、このサイトが考えた行動をまとめました。",
"sp":"アメリカの大学スポーツ（NCAA）40種目の一覧です。サッカー、テニス、野球、陸上、ゴルフなど、種目ごとに、留学生の割合と出身国、日本出身の選手がどこでプレーしているかを見られます。"};
 
const spHasAid=k=>typeof MONEY_SP!=="undefined"&&(MONEY_SP.some(x=>x.k===({"w-gymnastics":"w-gym"}[k]||k))||SP15.some(x=>x.k===k));
function seoDesc(r){
 if(SEO_D[r])return SEO_D[r];
 if(r==="u-log")return `「${SITE_NAME}」の更新履歴です。NCAAの規則の改正、留学生に関わる法案、費用や奨学金の情報を、いつ、どのページで直したかを新しい順に並べています。`;
 const s=r.startsWith("sp-")&&typeof SP4!=="undefined"&&SP4.find(x=>"sp-"+x.k===r);if(!s)return "";
 const all=s.ay&&sum2(s.ay[5]),it=spIntl(s),jp=s.jp&&s.jp[5];
 return `アメリカの大学（NCAA）の${s.ja}でプレーしたい中高生へ。`+(all&&it!=null?`2021-22年度のD1・D2の選手${all.toLocaleString("en-US")}人のうち、留学生は${it.toLocaleString("en-US")}人（${(it/all*100).toFixed(1)}%）`+(jp?`、日本出身は${jp}人です。`:"です。"):"")+`${it!=null?"国別の人数と推移、":""}日本出身の選手${spHasAid(s.k)?"、奨学金の上限":""}についてまとめています。`}

 
const $=s=>document.querySelector(s);
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const EASE="cubic-bezier(.2,.7,.2,1)";
const VB={ok:["確認できた","ok"],pt:["修正が必要","pt"],ng:["誤り","ng"],un:["確認しきれず","un"]};
const bd=k=>`<span class="bd ${VB[k][1]}">${VB[k][0]}</span>`;
const S=id=>{const s=SRC.find(x=>x.id===id);return s?`<a href="${s.url}" target="_blank" rel="noopener">${s.short}</a>`:""};
const srcs=ids=>ids&&ids.length?`<div class="src nokp">出典：${ids.map(S).join("")}</div>`:"";

 
const VIEWS={
 "b-timeline"(){return `<p class="chn">法案の行方</p><h1 class="ch1">議論の始まりから今まで</h1><p class="lead">${TL_LEAD}</p>
  <div class="legend"><span><span class="bd law">法案・規則</span></span><span><span class="bd un">議論・発言</span></span><span>赤い丸＝大きな転機</span><span>点線＝これからの予定</span></div>
  <ol class="tl">${TL.map(e=>e.era?`<li style="display:block;padding:0"><span class="era">${e.era}</span></li>`:`<li class="${e.key?"key":""}${e.fut?" fut":""}"><div class="d">${e.d}<small>${e.y||""}</small></div><span class="dot"></span><div class="c"><h3>${e.h}</h3><p>${e.p}</p><div class="tags">${(e.tags||[]).map(t=>`<span class="bd ${t[1]}">${t[0]}</span>`).join("")}${e.v?bd(e.v):""}</div>${srcs(e.src)}</div></li>`).join("")}</ol>
  ${nextBtn()}`},
 "b-outlook"(){const O=OUTLOOK;return `<p class="chn">法案の行方</p><h1 class="ch1">これからどうなるか</h1><p class="lead">${O.lead}</p>
  <h2>3つの道すじ</h2><figure class="ux-fig flo" aria-label="どの道すじに進むかの分かれ道"><div class="flo-s">12月15日、下院が<span class="nwr">20%上限を加えた修正版</span>を可決</div><div class="flo-ar"></div>
 <div class="flo-q">上院も、<span class="nwr">下院と同じ中身で可決</span>（12月20日、<span class="nw">71対27</span>）。<span class="nwr">大統領が署名する？</span></div>
 <div class="flo-br"><div class="flo-c"><p class="flo-l">署名する</p><ol><li>下院が修正版を可決（12月15日、<span class="nw">218対205</span>。済み）</li><li>上院が<span class="nwr">同じ中身で可決</span>（12月20日、<span class="nw">71対27</span>。済み）</li><li>大統領が署名（1月1日の時点で<span class="nw">未署名</span>）</li></ol><div class="flo-o flo-a"><b>道すじ A</b>20%上限を入れて成立</div></div>
 <div class="flo-c"><p class="flo-l">拒否する、または閉会中に署名しない</p><ol><li>拒否権を使い、議会が覆さない</li><li>または、議会が閉会していて法案を戻せないまま、署名しない（いまの議会は2027年1月3日まで。<span class="nwr">そのあとでも、</span>届いてから10日以内なら署名できる）</li></ol><div class="flo-o flo-x"><b>道すじ C</b>包括法案は成立しない</div></div></div>
 <div class="flo-o flo-cc"><b>道すじ B</b>20%上限を外して可決する道は、上院が上限を残したまま可決した（12月20日）ため、なくなりました</div>
 <figcaption>どれが起きるかの予想ではなく、条件の整理です（2027年1月1日時点）。</figcaption></figure><div class="grid g3">${O.sc.map(s=>`<div class="sc" style="border-top-color:${s.c}"><span class="pct">${s.tag}</span><h3>${s.h}</h3><p>${s.p}</p><ul>${s.li.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
  <h2>もし20%上限ができたら</h2><div class="tbl"><table><thead><tr>${O.impH.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${O.imp.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <h2>注目したいポイント</h2><ol class="watch">${O.watch.map(w=>`<li><b>${w[0]}</b>${[].concat(w[1]).map(x=>`<span class="wt">${x}</span>`).join("")}</li>`).join("")}</ol>
  <h2>日本の大学・選手にとって</h2><div class="card"><p style="margin:0">${O.japan}</p></div>
  <div class="note" style="margin-top:22px">${O.caution}</div>
  ${cite("roll364","enr","a63","ap29","cnn24","dmn24","dnn21","adn28","chi27","globe26","sdp16","sdp17","sdp18","sdp19","bs24","espn20","eex20","aa27","yh20","const17","edw32","alaz24","cq17","rules")}
  ${nextBtn()}`},
 "s-list"(){const g=[["p1","一次情報（議会・裁判所・公式記録など）"],["news","報道"],["op","論評・意見を含む媒体"]];return `<p class="chn">出典</p><h1 class="ch1">引用元</h1><p class="lead">このページで使った情報源です。一次情報を優先し、報道だけで確かめた内容は、本文にそう書いています。</p>
  ${g.map(([k,t])=>{const L=SRC.filter(s=>s.k===k);return L.length?`<h2>${t}</h2><ul class="srcl">${L.map(s=>`<li><span class="k ${k}">${{p1:"一次",news:"報道",op:"論評"}[k]}</span><a href="${s.url}" target="_blank" rel="noopener">${String(s.title).replace(/(\d)(?=[年月日])/g,"$1\u2060")}</a><span class="m">${String(s.m||"").replace(/(\d)(?=[年月日])/g,"$1\u2060")}</span></li>`).join("")}</ul>`:""}).join("")}
  <h2>データの出典（「データで見る」の図表）</h2><ul class="srcl">${Object.values(STORY_SRC).map(s=>`<li><span class="k p1">データ</span><a href="${s[1]}" target="_blank" rel="noopener">${String(s[0]).replace(/(\d)(?=[年月日])/g,"$1\u2060")}</a></li>`).join("")}</ul>
  ${nextBtn()}`}
};
function nextBtn(){const i=ORDER.indexOf(cur),p=ORDER[i-1],n=ORDER[i+1],lb=id=>RT[id].jp;return `<nav class="pn" aria-label="ページの移動">${p?`<button class="pv" data-go="${p}"><small>前へ</small>${lb(p)}</button>`:"<span></span>"}${n?`<button class="nx" data-go="${n}"><small>次へ</small>${lb(n)}</button>`:`<button class="nx" data-go="home"><small>最初へ</small>表紙</button>`}</nav>`}
VIEWS["c-method"]=()=>`<p class="chn">検証</p><h1 class="ch1">データの定義と調べ方</h1>
 <p class="body">${METHOD}</p>
 <h2>数字の数え方</h2>
 ${uxCmp(["資料","数える単位","対象","年度","使っている章"],[["NCAA Demographics Database", "ビザで滞在している学生（永住権は含まない）。延べ人数", "—", "<span class='nw'>2011-12</span>〜<span class='nw'>"+NCY+"</span>年度", "第1・2・3・6・7章"], ["NCAA<wbr>「留学生<wbr>アスリートの<wbr><span class=\"nw\">傾向」</span>", "入学時の住所が国外にある1年生", "—", "2017年・2022年の入学者", "第3・4・6章"], ["College Hockey Inc.", "選手の出身地", "—", "—", "第4・5章"], ["NCAA<wbr>「Country of Origin <span class=\"nw\">Spreadsheet」</span>", "出身国（home country）。種目ごとに延べで数える", "D1・D2", "<span class='nw'>2016-17</span>〜<span class='nw'>2021-22</span>年度", "日本・アジア"], ["日本出身の選手名鑑", "日本国籍、または日本の中学・高校・クラブでの競技歴", "D1〜D3（1,096校）", "2026年11月に調査、12月5日に照合", "日本・アジア"], ["報道・競技団体", "各媒体の集計", "—", "—", "第4・6・7章"]],{cap:"資料ごとの数え方",note:"数える単位がちがう資料どうしの数字は、そのまま比べたり足したりできません。「—」は、この表では扱っていない項目です。"})}
 <div class="defs">${DEFS.map(d=>`<div class="def"><b>${d[0]}</b><p>${d[1]}</p></div>`).join("")}</div>
 ${nextBtn()}`;
 
const B="#2f6fb8",R="#d0402f",G="#9aa6b2",INK="#14202b",MUT="#6b7681",GRID="#e6e9ec";
const pct=(a,b)=>b?a/b*100:null;
const f1=x=>x==null?"—":(Math.round(x*10)/10).toFixed(1);
const n0=x=>x==null?"—":x.toLocaleString("ja-JP");
const yl=y=>y.replace(/^20(\d\d)-(\d\d)$/,"$1-$2");
const STORY_SRC={demo:["NCAA Demographics Database（2011-12〜"+NCY.replace("20","")+"、2026年12月公表）","https://ncaaorg.s3.amazonaws.com/research/demographics/data/RES_DemographicsSpreadsheetSport.xlsx"],
 trends:["NCAA Research「Trends in the Participation of International Student-Athletes」2023年版（第三者が保存した写し）","https://swimswam.com/wp-content/uploads/2026/09/2023RES_ISATrendsDivSprt.pdf"],
 chi:["College Hockey Inc. メディアキット 2018-19〜2026-27","https://www.collegehockeyinc.com/wp/wp-content/uploads/2026/09/2026-27CHIMediaKit_Men.pdf"],
 tfn:["Track & Field News（2025年11月24日）","https://trackandfieldnews.com/?p=157043"],
 lr:["LetsRun 2026年選手権の記事（本文は取得できず、検索結果の要約で確認）","https://www.letsrun.com/news/2026/11/2026-ncaa-xc-elsingi-kipruto-smashes-course-record-28"],
 des:["Deseret News（2025年11月20日）","https://www.deseret.com/sports/2025/11/20/nil-changing-the-game-for-colleges-universties/"],
 thn:["The Hockey News（2026年9月16日）","https://thehockeynews.com/womens/college/by-the-numbers-if-new-us-bill-passes-heres-a-look-at-the-impact-to-ncaa-womens-hockey-programs"],
 bb:["NCAA 発表（2025年3月、バスケットボールの留学生）","https://www.ncaa.org/"],
 rbr:["RunBlogRun（2026年11月）","https://www.runblogrun.com/2026/11/alabama-women-new-mexico-men-take-first-ever-ncaa-cross-country-titles.html"],
 hr:["H.R. 10351 法案本文","https://www.govinfo.gov/content/pkg/BILLS-119hr10351ih/html/BILLS-119hr10351ih.htm"],
 rules:["下院議事運営委員会 S. 4668 修正案一覧・採決の記録","https://rules.house.gov/bill/119/s-4668"],
 roll364:["米下院 採決の記録 Roll Call 364（2026年12月15日）","https://clerk.house.gov/Votes/2026364"],
 sdp16:["米上院 記者席の本会議の記録（2026年12月16日）","https://www.dailypress.senate.gov/wednesday-december-16-2026/"],
 sdp17:["米上院 記者席の本会議の記録（2026年12月17日）","https://www.dailypress.senate.gov/thursday-december-17-2026/"],
 sdp18:["米上院 記者席の本会議の記録（2026年12月18日）","https://www.dailypress.senate.gov/friday-december-18-2026/"],
 sdp19:["米上院 記者席の本会議の記録（2026年12月19日・20日）","https://www.dailypress.senate.gov/saturday-december-19-2026/"],
 const17:["合衆国憲法 第1条第7節（米国立公文書館の転写）","https://www.archives.gov/founding-docs/constitution-transcript"],
 bs24:["議会の公式データ S.4668 の動き（米政府出版局、2027年1月1日未明、日本時間の更新分）","https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s4668.xml"],
 enr:["S. 4668 確定版の本文（米政府出版局）","https://www.govinfo.gov/content/pkg/BILLS-119s4668enr/html/BILLS-119s4668enr.htm"],
 dmn24:["The Dallas Morning News（Jefferson City News Tribune 掲載、2026年12月24日）","https://www.newstribune.com/news/2026/dec/24/protect-college-sports-act-hangs-one-group-of/"],
 ncaab28:["NCAA「DI Board of Directors takes first steps toward implementing PCSA」（2026年12月28日）","https://www.ncaa.org/news/di-board-of-directors-takes-first-steps-toward-implementing-pcsa/"],
 ap29:["AP通信（ESPN 掲載、2026年12月29日）","https://www.espn.com/college-sports/story/_/id/50912697/protect-college-sports-act-signed-law-monday"],
 aa27:["Awful Announcing（2026年12月27日）","https://awfulannouncing.com/college-football/donald-trump-not-expected-protect-college-sports-act.html"],
 adn28:["Anchorage Daily News（2026年12月28日）","https://www.adn.com/sports/2026/12/28/how-will-the-protect-college-sports-act-affect-alaska-universities/"],
 chi27:["College Hockey Insider（2026年12月27日）","https://www.collegehockeyinsider.com/p/college-hockey-coaches-continue-to"],
 globe26:["The Boston Globe（2026年12月26日）","https://www.bostonglobe.com/2026/12/26/sports/christopher-gasper-ncaa-protect-college-sports-act-charlie-baker/"],
 edw32:["連邦最高裁 Edwards v. United States（1932年）","https://www.law.cornell.edu/supremecourt/text/286/482"],
 alaz24:["Alaz Law の解説（2026年12月24日時点）","https://www.alazlaw.com/blog/duration-of-status-2026-f1-j1-explained/"],
 dnn21:["Dakota News Now（2026年12月21日）","https://www.dakotanewsnow.com/2026/12/22/protect-college-sports-act-draws-both-praise-concern-midwest-colleges/"],
 cnn24:["CNN（Yahoo Sports 掲載、2026年12月24日）","https://sports.yahoo.com/college-sports/articles/restriction-international-athletes-sending-shock-150021068.html"],
 eex20:["ESPN 法案の解説（2026年12月20日）","https://www.espn.com/college-sports/story/_/id/50820581/protect-college-sports-act-explained"],
 espn20:["ESPN（2026年12月20日）","https://www.espn.com/college-sports/story/_/id/50835734/senate-passes-protect-college-sports-act-ncaa-calls-huge-win"],
 yh20:["Yahoo Sports（2026年12月20日）","https://sports.yahoo.com/college-football/article/after-senate-passage-of-modified-protect-college-sports-act-heres-what-you-need-to-know-about-whats-in-the-bill-064613411.html"],
 wvva19:["WVVA（WDBJ7 掲載、2026年12月18日）","https://www.wdbj7.com/2026/12/19/senate-expected-vote-college-sports-overhaul-this-weekend/"],
 cq17:["CQ-Roll Call「College sports bill finds House end zone — but Senate clock is ticking」（2026年12月17日）","https://www.newstribune.com/news/2026/dec/17/college-sports-bill-finds-house-end-zone-but/"],
 a63:["修正案#63の本文（下院議事運営委員会）","https://amendments-rules.house.gov/amendments/S4668_MA_xml261214093258434.pdf"],
 clk15:["米下院 共和党クロークルーム 本会議の記録（2026年12月15日）","https://repcloakroom.house.gov/floor/tuesday-december-15th-2026/"],
 rc14:["CQ-Roll Call（2026年12月14日）","https://rollcall.com/2026/12/14/overtime-for-college-sports-bill-as-rules-committee-tees-up-return-to-floor"],
 fos10:["Front Office Sports（2026年12月10日）","https://frontofficesports.com/article/protect-college-sports-act-fails-in-house-congress-start-over/"]};
const cite=(...ks)=>`<p class="cite nokp">出典：${ks.map(k=>`<a href="${STORY_SRC[k][1]}" target="_blank" rel="noopener">${STORY_SRC[k][0].replace(/(\d)-(\d)/g,"$1\u2011$2")}</a>`).join("／")}</p>`;

 
const FY=[["男子","テニス",64],["女子","テニス",61],["女子","アイスホッケー",41],["男子","アイスホッケー",38],["男子","サッカー",34],["男子","水球",34],["女子","ゴルフ",34],["女子","フィールドホッケー",30],["男子","ゴルフ",26],["女子","水球",20],["女子","クロスカントリー",11],["男子","クロスカントリー",9]];
 
const CTRY=[["カナダ",733,687],["イギリス",216,208],["スペイン",131,172],["オーストラリア",169,154],["ドイツ",194,138],["スウェーデン",118,102],["イタリア",66,81],["オランダ",66,78],["ニュージーランド",91,67],["フランス",76,64]];
const JPN=[["2017",113],["2018",141],["2019",162],["2020",172],["2021",204],["2022",247]];
const HOCKEY=[["18-19",30],["19-20",29],["20-21",26],["21-22",27],["22-23",27],["23-24",28],["24-25",29],["25-26",36],["26-27",39]];
const KEN=[["2017",10],["2018",3],["2019",5],["2021",7],["2022",3],["2023",9],["2024",10],["2025",23],["2026",27]];
const PAIRS=[["種目","国（人数）","数え方"],
 ["男子アイスホッケー","カナダ 531人・スウェーデン・フィンランド","D1全選手 2024-25"],
 ["女子アイスホッケー","カナダ 374人（全体の33%）","D1全選手 2025-26"],
 ["テニス","スペインが男女とも1位（女子33人・男子21人）","D1の1年生 2022"],
 ["女子サッカー","カナダ 93人","D1の1年生 2022"],
 ["陸上","男子はジャマイカ 23人、女子はカナダ 55人","D1の1年生 2022"],
 ["男子バスケットボール","カナダ 163人・オーストラリア 64人・イギリス 41人・ナイジェリア 39人","D1全選手 2024-25"],
 ["女子バスケットボール","スペイン 163人・カナダ 149人・オーストラリア 113人","D1全選手 2024-25"],
 ["長距離（クロスカントリー）","ケニア：2026年の男子上位40人のうち27人","選手権の順位"]];

function spLatest(r,i){const x=r.n[i==null?r.n.length-1:i];return pct(x[0],x[1])}
const OVER=()=>SPORTS.filter(r=>spLatest(r)>20);

 
const L_=TOT.d1.length-1,D1L=TOT.d1[L_],D1F=TOT.d1[0],D1P=TOT.d1.reduce((m,x,i)=>x[0]>TOT.d1[m][0]?i:m,0);
const TEN=SPORTS.find(r=>r.s==="テニス"&&r.g==="男子");
const DAYS_LEFT=()=>Math.max(0,Math.ceil((new Date(2027,0,3)-new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate()))/864e5));
const CHAPS=[
 ["d-growth","留学生の推移","留学生は、どれくらい増えた？"],
 ["d-sports","種目別の割合","留学生が多い種目は？"],
 ["d-rookies","新入生の割合","1年生では、どうなっている？"],
 ["d-world","出身国","留学生は、どの国から来ている？"],
 ["d-rules","規則の影響","規則が変わると、何が起きる？"],
 ["d-top","上位選手","トップの選手では、どうなっている？"],
 ["d-cap","20%上限の影響","20%の上限は、どのチームに効く？"]];
function chHead(id){const i=CHAPS.findIndex(c=>c[0]===id);return `<div class="chhead"><span class="chno">第${i+1}章<small>／全${CHAPS.length}章</small></span><div class="chbar"><i style="--w0:${i/CHAPS.length*100}%;width:${(i+1)/CHAPS.length*100}%"></i></div></div><p class="chn">${CHAPS[i][1]}</p>`}
function chFoot(id,bridge){const i=CHAPS.findIndex(c=>c[0]===id),p=CHAPS[i-1],n=CHAPS[i+1];return `${bridge?`<p class="bridge">${bridge}</p>`:""}<nav class="pn" aria-label="章の移動">${p?`<button class="pv" data-go="${p[0]}"><small>前の章</small>${p[1]}</button>`:`<button class="pv" data-go="u-log"><small>前へ</small>更新履歴</button>`}${n?`<button class="nx" data-go="${n[0]}"><small>次の章</small>${n[1]}：${n[2]}</button>`:`<button class="nx" data-go="b-now"><small>次へ</small>20%法案はいまどこに</button>`}</nav>`}

VIEWS.home=()=>{const dl=DAYS_LEFT();return `
<section class="cover bleed">
 <picture><source media="(max-width:700px)" srcset="img/cover_s.jpg"><img class="cimg" src="img/cover.jpg" alt="全米大学クロスカントリー選手権で、大勢の選手がこちらに向かって走ってくる様子" fetchpriority="high" decoding="async"></picture>
 <div class="cshade"></div>
 <div class="cin">
  <p class="ceyebrow">データレポート｜2027年1月1日</p>
  <h1 class="ctitle"><span class="l1">アメリカの大学スポーツに、</span><span class="l2">世界から${ncMan(D1L[0])}人。</span><span class="l3">その数に、<em>20%</em>の線が引かれようとしている。</span></h1>
  <p class="clead">NCAAディビジョンIの留学生アスリートは${NCN}年で${(D1L[0]/D1F[0]).toFixed(1)}倍に増えました。テニスでは約3人に1人を占め、全米クロスカントリーの上位40人では7割に達します。米議会は2026年12月、各チームの留学生を20%までにする定めを加えた法案を可決し、大統領の署名を待っています。</p>
  <div class="cta"><button class="go1" data-go="d-growth">データで読む<small>全7章・約8分</small></button><button class="go2" data-go="b-now">結論を先に見る</button></div>
 </div>
 <p class="credit">写真：2016年 NCAA ディビジョンI クロスカントリー選手権（jenaragon94、<a href="https://commons.wikimedia.org/wiki/File:2016_NCAA_Division_I_Cross_Country_Championships_4320_(30309521814).jpg" target="_blank" rel="noopener">CC BY 2.0</a>）</p>
</section>
<section class="kpis">
 <div class="kpi"><span class="kv nokp"><b class="mo-num">${n0(D1L[0])}</b>人</span><span class="kl">D1の留学生（<span class="nw">${NCY}</span>年度）</span></div>
 <div class="kpi"><span class="kv nokp"><b class="mo-num">123</b></span><span class="kl">選手を送り出す国と地域</span></div>
 <div class="kpi"><span class="kv nokp"><b class="mo-num">${OVER().length}</b>種目</span><span class="kl">留学生が20%を超える種目</span></div>
 <div class="kpi hot"><span class="kv nokp"><b class="mo-num">71</b>対27</span><span class="kl">上院の可決（12月20日。大統領は未署名）</span></div>
</section>
<p class="trust">NCAAの一次データ${YEARS.length}年分、議会の法案本文、裁判所の判断、競技団体の名簿、日本出身の選手${JSUM.records}人の公式ロスターをもとに、出典つきで検証しています。</p>
<section class="toc">
 <h2>この資料でわかること</h2>
 <ol class="tocl">${CHAPS.map((c,i)=>`<li><button data-go="${c[0]}"><span class="tn">${i+1}</span><span class="tt"><b>${c[1]}</b><span>${c[2]}</span></span><span class="ta" aria-hidden="true">→</span></button></li>`).join("")}<li class="jp"><button data-go="j-asia"><span class="tn">日</span><span class="tt"><b>日本・アジア</b><span>アジアと日本の選手、${JSUM.records}人の選手名鑑</span></span><span class="ta" aria-hidden="true">→</span></button></li><li class="last"><button data-go="b-now"><span class="tn">◎</span><span class="tt"><b>結論</b><span>法案はいまどこにあり、いつ決まるのか</span></span><span class="ta" aria-hidden="true">→</span></button></li></ol>
</section>
<section class="vbox">
 <div class="verdict v3"><span class="stamp">未成立</span><p>人数の上限は、議会の上院・下院を通りましたが、2027年1月1日の時点で、大統領はまだ署名していません。成立しても、適用は<span class="nw">2029-30</span>年度からです。</p></div>
</section>`};

VIEWS["d-growth"]=()=>`${chHead("d-growth")}
 <h1 class="ch1">ディビジョンIの留学生は、${NCN}年で${n0(D1F[0])}人から${n0(D1L[0])}人に</h1>
 <p class="body">いちばん多かったのは${YEARS[D1P]}年度の${n0(TOT.d1[D1P][0])}人です。その後は少し減りましたが、選手全体に占める割合は${f1(pct(D1F[0],D1F[1]))}%から${f1(pct(D1L[0],D1L[1]))}%に上がりました。およそ${Math.round(D1L[1]/D1L[0])}人に1人が留学生です。</p>
 <p class="body">区分によって、動きがちがいます。ディビジョンIIの留学生は、2021-22年度の${n0(TOT.d2[YEARS.indexOf("2021-22")][0])}人から、${NCY}年度は${n0(TOT.d2[L_][0])}人に減りました。ディビジョンIIIは、同じ間に${n0(TOT.d3[YEARS.indexOf("2021-22")][0])}人から${n0(TOT.d3[L_][0])}人に増えました。</p>
 <div class="fig2"><div class="fh"><b>ディビジョンIの留学生の人数</b><span>延べ人数・年度</span></div><div class="cv" data-c="trend" role="img" aria-label="ディビジョンIの留学生数の推移、${YEARS[0]}年度${n0(D1F[0])}人から${NCY}年度${n0(D1L[0])}人"></div></div>
 <div class="sm3">${[["d1","ディビジョンI"],["d2","ディビジョンII"],["d3","ディビジョンIII"]].map(([k,t])=>`<div class="fig2 sm"><div class="fh"><b>${t}</b><span>${f1(pct(TOT[k][L_][0],TOT[k][L_][1]))}%</span></div><div class="cv" data-c="share" data-k="${k}" role="img" aria-label="${t}の留学生の割合の推移"></div></div>`).join("")}</div>
 <p class="mut2">下の3つは、選手全体に占める留学生の割合です。縦の目盛りをそろえています。増えたり減ったりした理由は、このデータからは分かりません。</p>
 ${tbl("表で見る：年度ごとの人数と割合",["年度","D1 留学生","D1 割合","全体 留学生","全体 割合"],YEARS.map((y,i)=>[y,n0(TOT.d1[i][0]),f1(pct(TOT.d1[i][0],TOT.d1[i][1]))+"%",n0(TOT.all[i][0]),f1(pct(TOT.all[i][0],TOT.all[i][1]))+"%"]))}
 ${cite("demo")}
 ${chFoot("d-growth","では、増えた留学生はどの種目にいるのでしょうか。")}`;

VIEWS["d-sports"]=()=>{const over=OVER();return `${chHead("d-sports")}
 <h1 class="ch1">平均は${f1(pct(D1L[0],D1L[1]))}%。でも${over.length}つの種目は20%を超えている</h1>
 <p class="body">テニス、アイスホッケー、スキー、女子ゴルフは、20%の線より右にあります。男子サッカー（${ncP("男子","サッカー",0)}%→${ncP("男子","サッカー")}%）とフィールドホッケー（${ncP("女子","フィールドホッケー",0)}%→${ncP("女子","フィールドホッケー")}%）は、この${NCN}年で大きく上がり、線に近づいています。逆に、アメフトや野球にはほとんど留学生がいません。</p>
 <p class="mut2">男子サッカーの割合は、数え方で変わります。この章は在籍するD1の全選手（${NCY}年度）で${ncP("男子","サッカー")}%。2022年に入学したD1の1年生だけなら34%（次の章）。種目のページの34.4%は、NCAAの「出身国」の集計（D1・D2、2021-22年度）です。年度も対象もちがうので、どれも正しく、比べるときは同じ数え方どうしで見てください。スキーは、ディビジョンIの選手が男女とも150人ほどと少ないため、数人のちがいで割合が大きく動きます。</p>
 <div class="fig2"><div class="fh"><b>種目ごとの留学生の割合（ディビジョンI）</b><span class="lg2"><i class="o"></i>2011-12　<i class="f"></i>${NCY}</span></div>
  <div class="seg" role="group" aria-label="男女で絞り込む"><button aria-pressed="true" data-gs="">すべて</button><button aria-pressed="false" data-gs="男子">男子</button><button aria-pressed="false" data-gs="女子">女子</button><span class="segi" data-h="1" aria-hidden="true"></span></div>
  <div class="cv" data-c="dumb" role="img" aria-label="種目ごとの留学生の割合。2011-12年度と${NCY}年度の比較"></div></div>
 ${tbl("表で見る：種目ごとの割合",["種目","2011-12",NCY,NCY+" 人数"],SPORTS.map(r=>[r.g+" "+r.s,r.n[0][1]>=100?f1(spLatest(r,0))+"%":"—",f1(spLatest(r))+"%",n0(r.n[r.n.length-1][0])+" / "+n0(r.n[r.n.length-1][1])]))}
 ${cite("demo")}
 ${chFoot("d-sports","ここまでは、在籍しているすべての選手の数字です。入ってきたばかりの1年生だけを見ると、景色が変わります。")}`};

VIEWS["d-rookies"]=()=>`${chHead("d-rookies")}
 <h1 class="ch1">1年生で見ると、男女のテニスは6割を超えている</h1>
 <p class="body">2022年に入学した1年生では、20%を超える種目が9つありました。同じ年の在籍選手全体より、どの種目でも高くなっています。ただし1年生と在籍選手全体では数え方が違うため、単純には比べられません。</p>
 <div class="fig2"><div class="fh"><b>在籍選手全体と1年生の留学生の割合（ディビジョンI・2022年）</b><span class="lg2"><i class="sb"></i>在籍選手全体　<i class="sr"></i>1年生</span></div><div class="cv" data-c="fy" role="img" aria-label="種目ごとに在籍選手全体と1年生の留学生の割合を比べた横棒グラフ"></div></div>
 <p class="mut2">数え方が少し違います。在籍選手全体はビザで滞在している人（2022-23年度）、1年生は住所が国外の人（2022年入学）を数えています。1年生の数字のほうが、定義の分だけやや高めに出ます。</p>
 ${cite("demo","trends")}
 ${chFoot("d-rookies","では、その1年生はどこから来ているのでしょうか。")}`;

const LAYERS={
 all:{t:"1年生の出身国",cap:"ディビジョンIに2022年に入った留学生の1年生、上位10か国（全3,137人、123の国と地域）",src:["trends"],v:{canada:687,uk:208,spain:172,australia:154,germany:138,sweden:102,italy:81,netherlands:78,nz:67,france:64}},
 hockey:{t:"男子アイスホッケー",cap:"ディビジョンI男子の全選手、出身国別（2024-25シーズン）。アメリカ出身は1,131人",src:["chi"],v:{canada:531,sweden:58,finland:28,latvia:18,slovakia:14,russia:10,norway:8,czechia:7}},
 wbb:{t:"女子バスケ",cap:"ディビジョンI女子の全選手、出身国の上位5か国（2024-25シーズン）",src:["bb"],v:{spain:163,canada:149,australia:113,france:36,sweden:35}},
 mbb:{t:"男子バスケ",cap:"ディビジョンI男子の全選手、出身国の上位5か国（2024-25シーズン）",src:["bb"],v:{canada:163,australia:64,uk:41,nigeria:39,france:36}},
 xc:{t:"長距離",cap:"2026年の全米クロスカントリー選手権、男子の上位40人のうちケニア出身の選手",src:["lr"],v:{kenya:27}},
 jpn:{t:"日本",cap:"ディビジョンI・IIの日本出身の選手（2021-22年度、全競技）",src:["coo"],v:{japan:247}}};
const PLN={usa:"アメリカ",canada:"カナダ",uk:"イギリス",spain:"スペイン",australia:"オーストラリア",germany:"ドイツ",sweden:"スウェーデン",italy:"イタリア",netherlands:"オランダ",nz:"ニュージーランド",france:"フランス",kenya:"ケニア",japan:"日本",nigeria:"ナイジェリア",finland:"フィンランド",latvia:"ラトビア",slovakia:"スロバキア",russia:"ロシア",norway:"ノルウェー",czechia:"チェコ",jamaica:"ジャマイカ",eritrea:"エリトリア"};
let LAYER="all";
VIEWS["d-world"]=()=>`${chHead("d-world")}
 <h1 class="ch1">留学生の1年生の5人に1人はカナダから。種目ごとに「送り出す国」がある</h1>
 <p class="body">2022年にディビジョンIへ入った留学生の1年生は3,137人で、123の国と地域から来ました。いちばん多いのはカナダで、2割を超えます。種目を切り替えると、ホッケーは北欧、女子バスケはスペイン、長距離はケニアの出身者が多いなど、種目によって出身国の分布が違うことが分かります。</p>
 <div class="fig2 mapfig"><div class="lay" role="tablist" aria-label="地図に表示する種目">${Object.entries(LAYERS).map(([k,l])=>`<button role="tab" aria-selected="${k===LAYER}" data-layer="${k}">${l.t}</button>`).join("")}<span class="layi" data-h="1" aria-hidden="true"></span></div>
  <div class="mapgrid" id="wbox"><div class="wmap" id="wmap"></div><div class="mside"><p class="msum" id="wsum"></p><ol class="mlist" id="wlist"></ol></div></div>
  <p class="mcap" id="mcap"></p></div>
 <div class="g2x">
  <div class="fig2"><div class="fh"><b>出身国トップ10の変化（D1の1年生）</b><span class="lg2"><i class="tk"></i>2017年　<i class="sb"></i>2022年</span></div><div class="cv" data-c="ctry" role="img" aria-label="ディビジョンIの留学生1年生の出身国トップ10、2017年と2022年"></div><p class="mut2" style="margin:8px 0 0">スペインは5年で3割増え、ドイツは3割減りました。</p></div>
  <div class="fig2"><div class="fh"><b>日本からNCAAへ（D1・D2）</b><span>全競技・人数</span></div><div class="cv" data-c="jpn" role="img" aria-label="日本出身の選手数 2017年113人から2022年247人"></div><p class="mut2" style="margin:8px 0 0">5年で2.2倍。種目別の内訳は「日本・アジア」のページで見られます。</p></div>
 </div>
 ${cite("trends","chi","bb","lr","coo")}
 ${chFoot("d-world","国と種目の結びつきは、ルールひとつで強くも弱くもなります。いちばん分かりやすい例がアイスホッケーです。")}`;

VIEWS["d-rules"]=()=>`${chHead("d-rules")}
 <h1 class="ch1">NCAAが規則を変えた<span class="nw">翌シーズン</span>、カナダ出身の選手が一気に増えた</h1>
 <p class="body">NCAAは2024年11月、カナダのメジャージュニアリーグ（CHL）でプレーした選手も、大学でプレーできるようにしました。それまで3割弱で安定していたディビジョンI男子のカナダ出身者は、翌シーズンに36%、その次に39%まで上がりました。</p>
 <div class="fig2"><div class="fh"><b>D1男子アイスホッケーに占めるカナダ出身の選手</b><span>シーズン・%</span></div><div class="cv" data-c="hockey" role="img" aria-label="カナダ出身選手の割合 2018-19年30%から2026-27年39%"></div></div>
 <p class="mut2">競技団体が出身地で数えた数字です。ビザで数えるNCAAの数字（${NCY}年度${ncP("男子","アイスホッケー")}%）とは数え方が違います。</p>
 <div class="rulebox"><b>この資料に出てくる3つのルール</b><ol><li><span>NCAAの規則</span>CHL出身者の出場解禁（2024年11月）、年齢による出場資格（2026年6月）</li><li><span>国の規則</span>留学生の在留を最長4年にする規則（2026年7月公示、11月に裁判所が無効に）</li><li><span>議会の法案</span>各チームの留学生を20%までにする法案（2026年12月に議会を通過、大統領の署名待ち）</li></ol></div>
 ${cite("chi")}
 ${chFoot("d-rules","規則が流れを変えるのは、ホッケーだけではありません。法案の議論のきっかけになったクロスカントリーでは、偏りが別の形で表れています。")}`;

const USL={
 y26:{t:"2026年の選手権",cap:"2026年11月21日、インディアナ州テレホートで開かれた選手権。赤い線は、ケニアなど国外から来た選手のいる大学を示します。",pts:[["unm","ニューメキシコ大","男子団体優勝","r"],["bama","アラバマ大","女子団体優勝","r"],["lou","ルイビル大","男子個人優勝 キプルト選手（ケニア）","r"],["ncsu","ノースカロライナ州立大","女子個人優勝 ゲイプス選手（ニュージーランド）","b"],["th","会場：テレホート","","v"]],arcs:[["E","unm"],["E","bama"],["E","lou"],["W","ncsu"]]},
 y25:{t:"2025年の選手権",cap:"2025年11月22日、ミズーリ州コロンビアで開かれた選手権。大会前の順位で1〜3位の3校が出した21人のうち、18人が外国出身でした。",pts:[["okst","オクラホマ州立大","男子団体優勝","r"],["isu","アイオワ州立大","大会前の順位2位","r"],["unm","ニューメキシコ大","大会前の順位3位。男子個人優勝 サミュエル選手（エリトリア）","r"],["bama","アラバマ大","女子個人優勝 レムンゴレ選手（ケニア）","r"],["ncsu","ノースカロライナ州立大","女子団体優勝","b"],["mizzou","会場：コロンビア","","v"]],arcs:[["E","okst"],["E","isu"],["E","unm"],["E","bama"]]},
 age:{t:"年齢の議論",cap:"ケニア出身の陸上の選手が、28歳で新入生としてテキサス工科大に入り、翌年ワシントン州立大に移りました。年齢をめぐる議論のきっかけになりました。",pts:[["ttu","テキサス工科大","2024年秋、28歳で入学","r"],["wsu","ワシントン州立大","2025年、29歳の2年生として転校","r"]],arcs:[["E","ttu"],["ttu","wsu"]]}};
let USLAYER="y26";
VIEWS["d-top"]=()=>`${chHead("d-top")}
 <h1 class="ch1">男子クロスカントリー全体では${ncP("男子","クロスカントリー")}%。でも上位40人では7割を超える</h1>
 <p class="body">クロスカントリーは、種目全体で見ると留学生が少ない種目です。ところが強いチームほど、そして順位が上になるほど、留学生の割合は高くなります。全体の平均だけを見ていると、この差は見えません。</p>
 <div class="fig2"><div class="fh"><b>男子クロスカントリーの留学生の割合</b><span>段階ごと</span></div>
  <div class="funnel">${[["在籍選手全体",`D1・${NCY}年度`,ncP("男子","クロスカントリー")],["1年生","D1・2022年入学",9],["全米選手権の出場者","2025年・261人中112人",43],["上位40人（オールアメリカン）","2025年・40人中29人",72.5]].map(s=>`<div class="fs"><div class="fl"><b>${s[0]}</b><span>${s[1]}</span></div><div class="ft"><div class="fb" style="width:${s[2]}%"></div><span class="fv">${s[2]}%</span></div></div>`).join("")}</div>
  <p class="mut2" style="margin:10px 0 0">4つの段階は、出どころも数え方も違う数字を並べたものです。傾向を見るためのもので、厳密に比べられる値ではありません。</p></div>
 <div class="fig2 mapfig"><div class="lay" role="tablist" aria-label="地図に表示する内容">${Object.entries(USL).map(([k,l])=>`<button role="tab" aria-selected="${k===USLAYER}" data-uslayer="${k}">${l.t}</button>`).join("")}<span class="layi" data-h="1" aria-hidden="true"></span></div>
  <div class="mapgrid us" id="ubox"><div class="umap" id="umap"></div><ol class="ulist" id="ulist"></ol></div><p class="mcap" id="ucap"></p></div>
 
 ${cite("demo","trends","des","tfn","lr","rbr")}
 ${chFoot("d-top","偏りは「種目全体」ではなく「チーム」に表れます。そして法案の上限も、チームごとにかかります。")}`;

VIEWS["d-cap"]=()=>`${chHead("d-cap")}
 <h1 class="ch1">上限はチームごと。強いチームほど、影響は大きい</h1>
 <p class="body">TEAM USA Act は、各チームの公式ロスターに占める留学生を20%以下にする内容です。10人未満のチームは1人までです。議会を通った法案の本文も同じ内容で、NCAAの大学だけに限る定めはなく、NAIAの大学や短大にも当てはまる書き方です。種目の平均では20%を下回っていても、留学生の多いチームは大きく減らす必要があります。</p>
 <div class="caps">
  ${capCard("男子テニス","10人のチーム",10,Math.round(spLatest(TEN)/10),2,`いまの平均（${f1(spLatest(TEN))}%。D1・<span class="nw">${NCY}</span>年度、ビザで数えた割合）なら約${Math.round(spLatest(TEN)/10)}人。上限は2人です。種目のページの割合は、D1・D2の出身国で数えた別の資料の数字なので、値が違います。`)}
  ${capCard("クロスカントリー","17人のチーム",17,4,3,"17人のチームの上限は3人です。強いチームの中には、得点した5人のうち4人が留学生というチームもあり、その場合はこれを超えます。")}
  ${capCard("9人以下のチーム","9人のチーム",9,2,1,"10人未満のチームは、20%ではなく1人までになります。")}
 </div>
 <div class="fig2"><div class="fh"><b>女子アイスホッケー：20%を超えているチーム</b><span>四角1つ＝1チーム</span></div><div class="waffle">${Array.from({length:45},(_,i)=>`<i class="${i<37?"r":""}" style="--i:${i}"></i>`).join("")}</div><p class="mut2" style="margin:10px 0 0"><span class="key r"></span>20%を超えている <span class="nw">37チーム</span>　<span class="key g"></span>20%以下 <span class="nw">8チーム</span>（ディビジョンI・45チーム・2025-26年度）。報道による集計で、留学生の数え方は書かれていません。</p></div>
 ${cite("hr","enr","thn","demo","rbr")}
 ${chFoot("d-cap","上限ができれば、日本から渡る選手にも関わります。では、法案はいまどこにあるのでしょうか。")}`;

VIEWS["b-now"]=()=>`<p class="chn">法案はいまどこに</p>
 <h1 class="ch1">20%上限を加えた修正版が、上院も通過。あとは大統領の署名（<span class="nw">1月1日</span>の時点で未署名）</h1>
 <p class="body"><b>まだ成立していません。</b>議会での採決は終わり、大統領が署名すると成立します。成立すれば、<span class="nw">2029-30</span>年度から、各チームの留学生が20%（10人未満のチームは1人）までになります。法案には、すでに在籍している選手を数から外す定めが見当たらないため、その年度に大学にいれば、学年に関係なく数に入る可能性があります。浪人や入学の遅れがなければ、いまの<span class="nw">高1</span>は大学1年目、<span class="nw">高2</span>は2年目、<span class="nw">高3</span>は3年目にあたります。</p>
 <p class="body"><b>いま：</b>1月1日朝（日本時間）の時点で、大統領はまだ署名していません。ホワイトハウスは、1月4日（米国時間）に署名式を開く予定だと明らかにしました（12月29日、AP通信）。日本では、時刻によって1月5日になります。予定なので、変わることもあります。議会の公式データ（1月1日未明、日本時間の更新分）には、法案が大統領に届いた記録はまだありません。</p>
 <p class="body"><b>議会が終わったあとでも署名できるか：</b>できます。いまの議会は1月3日で終わりますが、法案が大統領に届いてから10日以内（日曜を除く）なら署名できます。署名の期限や、署名しなかった場合の扱いは、<button type="button" class="lnk0" data-go="b-outlook" data-sec="注目したいポイント">見通し</button>にまとめています。</p>
 <p class="body"><b>対象：</b>連邦の学生支援に参加する大学です。NCAAの大学だけに限る定めはなく、NAIAの大学や短大にも当てはまる書き方です。</p>
 <p class="body"><b>成立したあと：</b>上限が見直される可能性もあります。法案を支持した議員の中にも、上限をなくすか、ゆるめるべきだと話す人がいます。ただし、変えるには別の法律が必要で、変わるかどうかは決まっていません。</p>
 <p class="body"><b>下院：</b>9月に上院を通った大学スポーツの包括法案（S.4668）を、修正なしで審議するルールは、12月10日の下院本会議で205対220で否決されました。これを受けて12月14日、下院の議事運営委員会は、ウォルバーグ議員の修正案（#63）を採択扱いにする新しいルールを8対4で決めました。この修正案は「TEAM USA Act を加える」内容で、各チームの留学生を20%までとする上限が入っています（修正案の本文で、2029年7月1日から、各チームの公式ロスターの20%までとする定めを確かめました）。12月15日、本会議はこの新しいルールを213対211の僅差で可決し、同じ日の夜（米東部時間）、修正版の法案そのものを218対205で可決しました。中身が変わったため、成立には上院がもう一度可決し、大統領が署名する必要がありました。</p>
 <p class="body"><b>上院：</b>12月16日深夜（米東部時間）、多数党の院内総務が、下院の修正に同意する動議を取り上げ、ほかの修正を出せないようにしたうえで、討論を打ち切る手続き（クローチャー）を申し立てました。討論を打ち切るには、上院議員100人のうち60人以上の賛成が必要です。12月18日に討論打ち切りの採決ができる状態になり、先に並んでいた人事の採決のあと、12月20日の未明（米東部時間。日本時間では同じ日の午後）に採決されました。討論打ち切りは71対27で可決され、続けて下院の修正に同意する動議も71対27で可決されました。これで、上院と下院が同じ中身の法案を可決したことになります。</p>
 <div class="verdict v3 lightv"><span class="stamp">未成立</span><p>人数の上限は、議会の上院・下院を通りましたが、2027年1月1日の時点で、大統領はまだ署名していません。成立しても、適用は<span class="nw">2029-30</span>年度からです。</p></div>
 <ol class="pipe">${[["法案の提出","2026年9月14日","done"],["上院が包括法案を<span class='nw'>可決</span>","9月28日（上限なし）","done"],["下院の最初の採決","12月10日、審議のルールを否決","done"],["議事運営委員会","12月14日、20%上限を加えた修正版","done"],["下院のルール採決","12月15日、<span class='nw'>213対211</span>で可決","done"],["下院が修正版を可決","12月15日夜、<span class='nw'>218対205</span>","done"],["上院がもう一度可決","12月20日未明<span class='nw'>（米東部時間）</span>、<span class='nw'>71対27</span>","done"],["大統領の署名","1月1日の時点で<span class='nw'>未署名</span>。<span class='nw'>1月4日</span>に署名式の予定","now"],["上限の適用","<span class='nw'>2029-30</span>年度から",""]].map(s=>`<li class="${s[2]}"><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>
 <h2>3行でいうと</h2><div class="grid g3">${SUMMARY.three.map((t,i)=>`<div class="card"><h3>${t[0]}</h3><p style="margin:0;color:var(--ink2);font-size:14.5px">${t[1]}</p></div>`).join("")}</div>
 ${cite("roll364","enr","a63","clk15","sdp16","sdp17","sdp18","sdp19","bs24","ap29","edw32","chi27","espn20","yh20","cq17","rules","fos10")}
 <nav class="pn"><button class="pv" data-go="d-cap"><small>前へ</small>20%の線</button><button class="nx" data-go="b-timeline"><small>次へ</small>ここまでの経緯</button></nav>`;

const DEFS=[
 ["NCAA Demographics Database（第1・2・3・6・7章）","「留学生」は、ビザで滞在している学生です。永住権を持つ人は含みません。人数は延べ人数で、一人が複数の種目に登録していれば、それぞれで数えます（長距離の選手がクロスカントリーと陸上の両方に登録していれば2人）。対象は2011-12年度から"+NCY+"年度です。"],
 ["NCAA「留学生アスリートの傾向」（第3・4・6章）","1年生は、入学時の住所が国外にある学生を数えています。2017年と2022年の入学者です。ビザで数える在籍選手全体の数字より、やや高めに出ます。"],
 ["College Hockey Inc.（第4・5章）","選手の出身地で数えています。アメリカ国籍を持つカナダ育ちの選手はカナダに入るため、NCAAの数字とは一致しません。"],
 ["報道・競技団体の数字（第4・6・7章）","大会の順位や国籍、チームごとの割合は、各媒体の集計です。"],
 ["NCAA「Country of Origin Spreadsheet」（日本・アジア）","選手の出身国（home country）で数えています。ディビジョンIとIIの、<span class=\"nw\">2016-17</span>年度から<span class=\"nw\">2021-22</span>年度です。種目別の表は、複数の種目に出ている選手をそれぞれで数えます。同じ選手が毎年数えられるため、年度を足し合わせることはできません。NCAAのサイトからは削除されているため、Internet Archive に保存された同じファイル（手元の原本と中身を照合済み）を出典にしています。"],
 ["日本出身の選手名鑑（日本・アジア）","2026年11月に、NCAAの全加盟校1,096校（D1〜D3）の公式ロスターを調べました。公式ロスターに、日本の中学・高校・クラブでの競技歴の記載がある人を載せています。ロスターを読めなかった大学が63校あります。2026年12月5日に、全員を各チームの最新ロスターと照らし合わせ、名前を確認できた人だけを載せています。実績は本人の公式プロフィールの記述と1件ずつ確かめました。選手の写真は載せていません。奨学金の有無は載せていません。"],
 ["地図（第4・6章）","国の位置は、首都付近などの代表点です。選手一人ひとりの出身地ではありません。線の太さは、人数の平方根に比例させています。大学の位置は本部キャンパスです。"]];

 
const SVGNS="http://www.w3.org/2000/svg";
const MOTION=()=>!(RM||window.__nomotion);
let FLOW=null;
function qpt(a,c,b,t){const u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]}
function ctrl(a,b,lift){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;let nx=-dy/L,ny=dx/L;if(ny>0){nx=-nx;ny=-ny}return [mx+nx*L*lift,my+ny*L*lift]}
function mk(tag,at,cls){const e=document.createElementNS(SVGNS,tag);for(const k in at)e.setAttribute(k,at[k]);if(cls)e.setAttribute("class",cls);return e}
 
function startFlow(svg,arcs){stopFlow();if(!MOTION())return;
 const g=svg.querySelector(".parts"),P=[];
 arcs.forEach(a=>{for(let k=0;k<a.n;k++){const c=mk("circle",{r:a.r},"pt");c.style.opacity=0;g.appendChild(c);P.push({c,a,o:k/a.n})}});
 let vis=true,raf=0;const t0=performance.now();
 const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(tick)});io.observe(svg);
 function tick(now){raf=0;if(!vis||!svg.isConnected)return;const T=(now-t0)/1000;
  for(const p of P){const t=(T/p.a.dur+p.o)%1,e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,q=qpt(p.a.A,p.a.C,p.a.B,e);p.c.setAttribute("transform",`translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})`);p.c.style.opacity=(t<.1?t/.1:t>.88?(1-t)/.12:1).toFixed(2)}
  raf=requestAnimationFrame(tick)}
 raf=requestAnimationFrame(tick);
 FLOW={stop(){cancelAnimationFrame(raf);io.disconnect();P.forEach(p=>p.c.remove())}}}
function stopFlow(){if(FLOW){FLOW.stop();FLOW=null}}
 
function drawArc(g,A,B,C,cls,w,delay,k){const p=mk("path",{d:`M${A[0]},${A[1]} Q${C[0]},${C[1]} ${B[0]},${B[1]}`},cls);if(w)p.style.strokeWidth=w;if(k)p.dataset.k=k;g.appendChild(p);
 if(MOTION()){p.setAttribute("pathLength","1");p.style.strokeDasharray=1;p.style.strokeDashoffset=1;p.style.transition=`stroke-dashoffset 1.4s cubic-bezier(.2,.7,.2,1) ${delay}s,opacity .45s`;{const q=p;requestAnimationFrame(()=>requestAnimationFrame(()=>q.style.strokeDashoffset=0))}}return p}
function clearOld(el){el.querySelectorAll(".arcs>*,.dots>*,.mlabels>.ml").forEach(x=>{x.classList.add("out");x.removeAttribute("data-k");setTimeout(()=>x.remove(),MOTION()?480:0)})}
 
function linkHover(root){root.addEventListener("pointerover",e=>{const t=e.target.closest("[data-k]");const svg=root.querySelector("svg");if(!svg)return;root.querySelectorAll(".hl").forEach(x=>x.classList.remove("hl"));if(t){svg.classList.add("focus");root.querySelectorAll(`[data-k="${t.dataset.k}"]`).forEach(x=>x.classList.add("hl"))}else svg.classList.remove("focus")});
 root.addEventListener("pointerleave",()=>{const svg=root.querySelector("svg");svg&&svg.classList.remove("focus");root.querySelectorAll(".hl").forEach(x=>x.classList.remove("hl"))})}

 
const WV=[140,58,800,420];
let WRO=null;
function worldMap(){const box=$("#wbox");if(!box)return;const el=$("#wmap"),L=LAYERS[LAYER],G=GEO.W,hub=G.p.usa,vals=Object.entries(L.v).sort((a,b)=>b[1]-a[1]),mx=vals[0][1],tot=vals.reduce((s,v)=>s+v[1],0);
 if(!el.firstChild){el.innerHTML=`<svg viewBox="${WV.join(" ")}" aria-hidden="true"><defs><radialGradient id="glow"><stop offset="0" stop-color="#ff7a68" stop-opacity=".85"/><stop offset="1" stop-color="#ff7a68" stop-opacity="0"/></radialGradient></defs><path class="sph" d="${G.sphere}"/><path class="grat" d="${G.grat}"/><path class="land" d="${G.land}"/><path class="usa" d="${G.usa}"/><g class="arcs"></g><g class="parts"></g><g class="dots"></g><circle class="hubg" cx="${hub[0]}" cy="${hub[1]}" r="30" fill="url(#glow)"/><circle class="hub" cx="${hub[0]}" cy="${hub[1]}" r="5"/></svg><div class="mlabels"><span class="hubl" style="left:${(hub[0]-WV[0])/WV[2]*100}%;top:${(hub[1]-WV[1])/WV[3]*100}%">アメリカ</span></div>`;
  linkHover(box);WRO=new ResizeObserver(()=>wLabels(false));WRO.observe(el)}
 const svg=el.querySelector("svg"),ga=svg.querySelector(".arcs"),gd=svg.querySelector(".dots");clearOld(el);
 const arcs=[];
 vals.slice().reverse().forEach(([k,v],j)=>{const i=vals.length-1-j,A=G.p[k],C=ctrl(A,hub,.22),s=Math.sqrt(v/mx);
  drawArc(ga,A,hub,C,"arc",1.2+7*s,i*.09,k);
  const d=mk("circle",{cx:A[0],cy:A[1],r:(2.6+4.5*s).toFixed(1)},"odot");d.style.animationDelay=(i*.09)+"s";d.dataset.k=k;gd.appendChild(d);
  const hit=mk("circle",{cx:A[0],cy:A[1],r:13,fill:"transparent"});hit.dataset.k=k;hit.dataset.tip=`${PLN[k]}：${n0(v)}人`;gd.appendChild(hit);
  arcs.push({A,B:hub,C,n:Math.max(1,Math.round(1+5*v/mx)),r:(1.5+1.7*s).toFixed(1),dur:3.4+i*.12})});
 wLabels(true);
 const list=$("#wlist");list.innerHTML=vals.map(([k,v],i)=>`<li data-k="${k}" style="--i:${i}"><span class="mr">${i+1}</span><span class="mn">${PLN[k]}</span><span class="mb"><i data-w="${(v/mx*100).toFixed(1)}"></i></span><b>${n0(v)}</b></li>`).join("");
 requestAnimationFrame(()=>requestAnimationFrame(()=>list.querySelectorAll("i[data-w]").forEach(i=>i.style.width=i.dataset.w+"%")));
 $("#wsum").innerHTML=vals.length>1?`上位${vals.length}か国で<b>${n0(tot)}</b>人`:`<b>${n0(tot)}</b>人`;
 $("#mcap").innerHTML=`${L.cap}<span class="mcs nokp">出典：${L.src.map(k=>`<a href="${STORY_SRC[k][1]}" target="_blank" rel="noopener">${STORY_SRC[k][0].replace(/（[^）]*）$/,"")}</a>`).join("／")}</span>`;phrases($("#mcap"));
 setTimeout(()=>startFlow(svg,arcs),MOTION()?600:0)}
 
function wLabels(anim){const el=$("#wmap");if(!el)return;const lab=el.querySelector(".mlabels"),W=el.clientWidth,H=W*WV[3]/WV[2];if(!W)return;
 lab.querySelectorAll(".ml:not(.out)").forEach(x=>x.remove());
 const L=LAYERS[LAYER],vals=Object.entries(L.v).sort((a,b)=>b[1]-a[1]),hub=GEO.W.p.usa,px=p=>[(p[0]-WV[0])/WV[2]*W,(p[1]-WV[1])/WV[3]*H];
 const fs=W<560?11:13,hp=px(hub),placed=[[hp[0]-fs*2.6,hp[1]-8,hp[0]+fs*2.6,hp[1]+10+fs*1.5]];
 vals.forEach(([k,v],i)=>{const p=px(GEO.W.p[k]),w=Math.max(PLN[k].length*fs*1.05,String(n0(v)).length*fs*.7)+10,h=fs*2.9,rt=p[0]+w+10>W;
  const b=rt?[p[0]-w-10,p[1]-h/2,p[0]-4,p[1]+h/2]:[p[0]+4,p[1]-h/2,p[0]+w+10,p[1]+h/2];
  if(i>0&&(b[1]<0||b[3]>H)||i>0&&placed.some(q=>!(b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3])))return;placed.push(b);
  const s=document.createElement("span");s.className="ml"+(rt?" rt":"")+(i===0?" top":"");s.dataset.k=k;s.style.left=(p[0]/W*100)+"%";s.style.top=(p[1]/H*100)+"%";s.innerHTML=`<b>${PLN[k]}</b>${n0(v)}人`;
  if(anim&&MOTION()){s.style.transitionDelay=(.5+i*.07)+"s";lab.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add("in")))}else{s.classList.add("in");lab.appendChild(s)}})}

 
function usMap(){const box=$("#ubox");if(!box)return;const el=$("#umap"),L=USL[USLAYER],G=GEO.U;
 if(!el.firstChild){el.innerHTML=`<svg viewBox="0 0 ${G.w} ${G.h}" aria-hidden="true"><path class="nation" d="${G.nation}"/><path class="mesh" d="${G.mesh}"/><g class="arcs"></g><g class="parts"></g><g class="dots"></g></svg><div class="mlabels"></div><span class="edge e">アフリカなど<br>大西洋の向こうから</span><span class="edge w">太平洋の<br>向こうから</span>`;linkHover(box)}
 const svg=el.querySelector("svg"),ga=svg.querySelector(".arcs"),gd=svg.querySelector(".dots");clearOld(el);
 const W=[-30,G.h*.62],arcs=[],ms=Math.min(2.2,Math.max(1,.5*G.w/(el.clientWidth||G.w)));let ne=0;
 el.querySelector(".edge.e").classList.toggle("on",L.arcs.some(a=>a[0]==="E"));el.querySelector(".edge.w").classList.toggle("on",L.arcs.some(a=>a[0]==="W"));
 L.arcs.forEach(([f,t],i)=>{const ext=f==="E"||f==="W",A=f==="E"?[G.w+30,G.h*(.36+.07*ne++)]:f==="W"?W:G.p[f],B=G.p[t],C=ctrl(A,B,ext?.16:.32);drawArc(ga,A,B,C,"arc"+(f==="W"?" b":"")+(ext?"":" mv"),ext?3:3.5,.15+i*.14,t);arcs.push({A,B,C,n:ext?3:2,r:3.2,dur:3.6+i*.25})});
 let no=0;const items=L.pts.map(([k,name,txt,c],i)=>{const P=G.p[k],v=c==="v";if(!v)no++;
  const g=mk("g",{transform:`translate(${P[0]} ${P[1]}) scale(${ms.toFixed(2)})`},"mk "+c);g.dataset.k=k;g.style.setProperty("--d",(.25+i*.1)+"s");
  g.innerHTML=v?`<polygon points="0,-10 10,0 0,10 -10,0"/>`:`<circle r="13"/><text y="4.5" text-anchor="middle">${no}</text>`;
  g.dataset.tip=name+(txt?"："+txt:"");gd.appendChild(g);
  return `<li data-k="${k}" class="${c}" style="--i:${i}"><span class="mr">${v?"":no}</span><span><b>${name}</b>${txt?`<span>${txt}</span>`:""}</span></li>`});
 $("#ulist").innerHTML=items.join("");
 $("#ucap").innerHTML=L.cap;phrases($("#ucap"));
 setTimeout(()=>startFlow(svg,arcs),MOTION()?600:0)}

document.addEventListener("click",e=>{const w=e.target.closest("[data-layer]"),u=e.target.closest("[data-uslayer]");
 if(w&&w.dataset.layer!==LAYER){LAYER=w.dataset.layer;selTab(w);worldMap()}
 if(u&&u.dataset.uslayer!==USLAYER){USLAYER=u.dataset.uslayer;selTab(u);usMap()}});

function runner(n,k){return Array.from({length:n},(_,i)=>`<svg viewBox="0 0 24 40" class="rn ${i<k?"r":""}" aria-hidden="true"><circle cx="13" cy="5" r="4.2"/><path d="M12 10 L9 22 L4 30 M9 22 L15 26 L13 38 M12 12 L18 17 L22 15 M12 12 L6 16 L3 21" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join("")}
function capCard(t,sub,n,now,cap,note){const fig=Array.from({length:n},(_,i)=>`<svg viewBox="0 0 20 34" class="pp ${i<now?(i<cap?"r":"r cut"):""}" aria-hidden="true"><circle cx="10" cy="6" r="5"/><path d="M3 32 V19 a7 7 0 0 1 14 0 V32 Z"/></svg>`).join("");
 return `<div class="cap"><b>${t}</b><span class="cs">${sub}・上限${cap}人</span><div class="row">${fig}</div><p>${note}</p><p class="mut2" style="margin:6px 0 0"><span class="key r"></span>上限内の留学生 <span class="key x"></span>上限を超える分</p></div>`}
function tbl(t,h,rows){return `<details class="tv"><summary>${t}</summary><div class="tbl"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i?' class="num"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`}

 
function people(svg){const p=+svg.dataset.p,full=Math.floor(p),part=p-full;let h="";for(let i=0;i<100;i++){const x=(i%10)*20+10,y=Math.floor(i/10)*22+4;const col=i<full?R:"#d5dbe0";h+=`<g transform="translate(${x-6},${y})"><circle cx="6" cy="3.6" r="3.4" fill="${col}"/><path d="M1 18 V11 a5 5 0 0 1 10 0 V18 Z" fill="${col}"/>${i===full&&part>0?`<clipPath id="pc${p|0}"><rect x="0" y="0" width="${12*part}" height="20"/></clipPath><g clip-path="url(#pc${p|0})"><circle cx="6" cy="3.6" r="3.4" fill="${R}"/><path d="M1 18 V11 a5 5 0 0 1 10 0 V18 Z" fill="${R}"/></g>`:""}</g>`}svg.innerHTML=h;
 if(!RM&&!window.__nomotion)[...svg.children].slice(0,Math.ceil(p)).forEach((g,i)=>g.animate([{opacity:0,transform:g.getAttribute("transform")+" translate(0,6)"},{opacity:1,transform:g.getAttribute("transform")}],{duration:500,delay:300+i*28,easing:EASE,fill:"backwards"}))}

 
const CH={};
function svgOf(el,H){const W=el.clientWidth;el.style.height=H+"px";return [W,H]}
function ax(x,y,t,a="middle",c=MUT,s=12){return `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${s}">${t}</text>`}
 
const TWX=document.createElement("canvas").getContext("2d");let TWF="";
function tw(t,s=12){if(!TWF)TWF=getComputedStyle(document.body).fontFamily;TWX.font=`${s}px ${TWF}`;return TWX.measureText(String(t).replace(/<[^>]*>/g,"")).width}
 
function axIn(W,x,y,t,a="middle",c=MUT,s=12,pad=2){const w=tw(t,s),l=a==="middle"?x-w/2:a==="end"?x-w:x,d=Math.max(0,pad-l)-Math.max(0,l+w-(W-pad));return ax(x+d,y,t,a,c,s)}
 
function tickStep(dx,lw,gap=8){return Math.max(1,Math.ceil((lw+gap)/dx))}
function tickOn(i,L,st){return i===L||(i%st===0&&L-i>=st)}
 
function labFit(names,s,W,cap=.42){const full=Math.max(...names.map(n=>tw(n,s)));if(full+14<=W*cap)return{lab:Math.ceil(full+14),wrap:false};
 const part=Math.max(...names.map(n=>{const p=n.split(" ");return p.length>1?Math.max(tw(p[0],s),tw(p.slice(1).join(" "),s)):tw(n,s)}));return{lab:Math.ceil(part+14),wrap:true}}
function axLab(lab,y,t,c,s){if(tw(t,s)<=lab-12||!t.includes(" "))return ax(lab-10,y,t,"end",c,s);const i=t.indexOf(" ");
 return `<text x="${lab-10}" y="${y}" text-anchor="end" fill="${c}" font-size="${s}"><tspan x="${lab-10}" dy="${-s*.6}">${t.slice(0,i)}</tspan><tspan x="${lab-10}" dy="${s*1.2}">${t.slice(i+1)}</tspan></text>`}
CH.trend=el=>{const [W,H]=svgOf(el,W0(el)<520?240:300),narrow=W<520,P={l:narrow?44:54,r:16,t:18,b:30},d=TOT.d1.map(x=>x[0]),mx=16000,xs=i=>P.l+i*(W-P.l-P.r)/(d.length-1),ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 for(let v=0;v<=mx;v+=4000)g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-8,ys(v)+4,v?(v/1000)+"千":"0","end");
 const st=tickStep(xs(1)-xs(0),tw("00-00",12));YEARS.forEach((y,i)=>{if(tickOn(i,d.length-1,st))g+=axIn(W,xs(i),H-8,yl(y))});
 const pts=d.map((v,i)=>`${xs(i)},${ys(v)}`).join(" ");
 g+=`<polygon points="${xs(0)},${ys(0)} ${pts} ${xs(d.length-1)},${ys(0)}" fill="${B}" opacity=".1"/><polyline class="ln" points="${pts}" fill="none" stroke="${B}" stroke-width="2.5" stroke-linejoin="round"/>`;
 const pk=d.indexOf(Math.max(...d)),L=d.length-1;
 d.forEach((v,i)=>g+=`<circle cx="${xs(i)}" cy="${ys(v)}" r="${i===pk||i===0||i===L?5:3}" fill="${i===pk||i===L||i===0?B:"#fff"}" stroke="${B}" stroke-width="2"/><rect x="${xs(i)-14}" y="${P.t}" width="28" height="${H-P.t-P.b}" fill="transparent" data-tip="${YEARS[i]}年度：${n0(v)}人（${f1(pct(v,TOT.d1[i][1]))}%）"/>`);
 g+=ax(xs(0)+8,ys(d[0])-12,n0(d[0])+"人","start",INK,13)+axIn(W,xs(pk),ys(d[pk])-12,"最多 "+n0(d[pk])+"人","middle",INK,13)+ax(xs(L)-2,ys(d[L])+22,n0(d[L])+"人","end",INK,13);
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
function W0(el){return el.clientWidth}
CH.share=el=>{const k=el.dataset.k,[W,H]=svgOf(el,150),P={l:30,r:10,t:12,b:24},d=TOT[k].map(x=>pct(x[0],x[1])),mx=8,xs=i=>P.l+i*(W-P.l-P.r)/(d.length-1),ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 [0,4,8].forEach(v=>g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-6,ys(v)+4,v+"%","end",MUT,11));
 g+=ax(xs(0),H-6,yl(YEARS[0]),"start",MUT,11)+ax(xs(d.length-1),H-6,yl(YEARS[d.length-1]),"end",MUT,11);
 g+=`<polyline class="ln" points="${d.map((v,i)=>`${xs(i)},${ys(v)}`).join(" ")}" fill="none" stroke="${B}" stroke-width="2" stroke-linejoin="round"/>`;
 d.forEach((v,i)=>g+=`<rect x="${xs(i)-8}" y="${P.t}" width="16" height="${H-P.t-P.b}" fill="transparent" data-tip="${YEARS[i]}年度：${f1(v)}%（${n0(TOT[k][i][0])}人）"/>`);
 g+=`<circle cx="${xs(d.length-1)}" cy="${ys(d[d.length-1])}" r="4" fill="${B}"/>`;el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
let GS="";
CH.dumb=el=>{const rows=SPORTS.filter(r=>!GS||r.g===GS),W=el.clientWidth,narrow=W<560,fs=narrow?11.5:13,LF=labFit(rows.map(r=>(GS?"":r.g+" ")+r.s),fs,W),lab=LF.lab,rh=LF.wrap?32:narrow?26:24,P={l:lab,r:narrow?44:56,t:30,b:28},H=P.t+rows.length*rh+P.b;el.style.height=H+"px";const mx=40,xs=v=>P.l+v/mx*(W-P.l-P.r);let g="";
 const tst=tickStep(xs(10)-xs(0),tw("40%",12));for(let v=0;v<=mx;v+=10)g+=`<line x1="${xs(v)}" x2="${xs(v)}" y1="${P.t-6}" y2="${H-P.b}" stroke="${GRID}"/>`+((v/10)%tst===0?axIn(W,xs(v),H-8,v+"%"):"");
 g+=`<rect x="${xs(20)}" y="${P.t-6}" width="${xs(mx)-xs(20)}" height="${H-P.b-P.t+6}" fill="${R}" opacity=".05"/><line x1="${xs(20)}" x2="${xs(20)}" y1="${P.t-14}" y2="${H-P.b}" stroke="${R}" stroke-width="1.5"/>`+axIn(W,xs(20)+6,P.t-14,"法案の上限 20%","start",R,12);
 rows.forEach((r,i)=>{const y=P.t+i*rh+rh/2,old=r.n[0][1]>=100,a=old?spLatest(r,0):spLatest(r),b=spLatest(r),hot=b>20,c=r.n[r.n.length-1];
  g+=`<g class="dr" data-i="${i}">`+axLab(lab,y+4,(GS?"":r.g+" ")+r.s,hot?INK:"#46525e",fs)+`<line x1="${xs(Math.min(a,b))}" x2="${xs(Math.max(a,b))}" y1="${y}" y2="${y}" stroke="${hot?R:B}" stroke-width="2" opacity=".55"/>${old?`<circle cx="${xs(a)}" cy="${y}" r="4.5" fill="#fff" stroke="${G}" stroke-width="2"/>`:""}<circle cx="${xs(b)}" cy="${y}" r="5.5" fill="${hot?R:B}"/>`+ax(xs(Math.max(a,b))+10,y+4,f1(b)+"%","start",hot?INK:MUT,12)+`<rect x="0" y="${y-rh/2}" width="${W}" height="${rh}" fill="transparent" data-tip="${r.g} ${r.s}：${old?f1(a)+"% → ":"2011-12年度は人数が少ないため省略 → "}${f1(b)}%（${n0(c[0])}人 / ${n0(c[1])}人）"/></g>`});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
CH.fy=el=>{const W=el.clientWidth,narrow=W<560,fs=narrow?11.5:13,lab=Math.max(narrow?0:180,labFit(FY.map(f=>f[0]+" "+f[1]),fs,W).lab),rh=34,P={l:lab,r:46,t:10,b:28},H=P.t+FY.length*rh+P.b;el.style.height=H+"px";const mx=70,xs=v=>P.l+v/mx*(W-P.l-P.r),i22=YEARS.indexOf("2022-23");let g="";
 const tst=Math.max(2,tickStep(xs(10)-xs(0),tw("60%",12)));for(let v=0;v<=mx;v+=10)g+=`<line x1="${xs(v)}" x2="${xs(v)}" y1="${P.t}" y2="${H-P.b}" stroke="${GRID}"/>`+((v/10)%tst===0?axIn(W,xs(v),H-8,v+"%"):"");
 g+=`<line x1="${xs(20)}" x2="${xs(20)}" y1="${P.t}" y2="${H-P.b}" stroke="${R}" stroke-width="1.5" stroke-dasharray="0"/>`;
 FY.forEach((f,i)=>{const y=P.t+i*rh,s=SPORTS.find(r=>r.s===f[1]&&r.g===f[0]),all=s?pct(s.n[i22][0],s.n[i22][1]):null;
  g+=axLab(lab,y+rh/2+4,f[0]+" "+f[1],INK,fs);
  if(all!=null)g+=`<rect class="hb" x="${xs(0)}" y="${y+5}" width="${xs(all)-xs(0)}" height="10" rx="1" fill="${B}" data-tip="${f[0]} ${f[1]}：在籍選手全体 ${f1(all)}%（2022-23年度）"/>`+ax(xs(all)+6,y+14,f1(all)+"%","start",MUT,11);
  g+=`<rect class="hb" x="${xs(0)}" y="${y+17}" width="${xs(f[2])-xs(0)}" height="10" rx="1" fill="${R}" data-tip="${f[0]} ${f[1]}：1年生 ${f[2]}%（2022年入学）"/>`+ax(xs(f[2])+6,y+26,f[2]+"%","start",INK,11)});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
 
CH.ctry=el=>{const W=el.clientWidth,lw=Math.ceil(Math.max(...CTRY.map(c=>tw(c[0],13)))+14),top=lw>W*.36,lab=top?8:lw,rh=top?46:30,P={l:lab,r:Math.ceil(Math.max(...CTRY.map(c=>tw(c[2],12)+tw("（-00）",11)))+12),t:6,b:24},H=P.t+CTRY.length*rh+P.b;el.style.height=H+"px";const mx=800,xs=v=>P.l+v/mx*(W-P.l-P.r);let g="";
 const ts=tickStep(xs(200)-xs(0),tw("800",12)),tst=ts<=1?1:ts<=2?2:4;for(let v=0;v<=mx;v+=200)g+=`<line x1="${xs(v)}" x2="${xs(v)}" y1="${P.t}" y2="${H-P.b}" stroke="${GRID}"/>`+((v/200)%tst===0?axIn(W,xs(v),H-6,v):"");
 CTRY.forEach((c,i)=>{const y=P.t+i*rh,by=top?y+22:y+8,d=c[2]-c[1];g+=(top?ax(P.l,y+15,c[0],"start",INK,13):ax(lab-10,y+rh/2+4,c[0],"end",INK,13))+`<rect class="hb" x="${xs(0)}" y="${by}" width="${xs(c[2])-xs(0)}" height="14" rx="1" fill="${i===0?R:B}" data-tip="${c[0]}：2017年 ${c[1]}人 → 2022年 ${c[2]}人"/><line x1="${xs(c[1])}" x2="${xs(c[1])}" y1="${by-4}" y2="${by+18}" stroke="${INK}" stroke-width="2"/>`+ax(Math.max(xs(c[2]),xs(c[1]))+8,by+12,c[2]+(d?`<tspan fill="${MUT}" font-size="11">（${d>0?"+":""}${d}）</tspan>`:""),"start",INK,12)});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
CH.jpn=el=>{const [W,H]=svgOf(el,220),P={l:36,r:10,t:22,b:26},mx=250,bw=(W-P.l-P.r)/JPN.length,ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 [0,100,200].forEach(v=>g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-6,ys(v)+4,v,"end"));
 JPN.forEach((j,i)=>{const x=P.l+i*bw+bw*.2,w=bw*.6,last=i===JPN.length-1;g+=`<rect class="vb" x="${x}" y="${ys(j[1])}" width="${w}" height="${ys(0)-ys(j[1])}" rx="1" fill="${last?R:B}" data-tip="${j[0]}年：${j[1]}人"/>`+ax(x+w/2,H-8,j[0])+((i===0||last)?ax(x+w/2,ys(j[1])-6,j[1]+"人","middle",INK,12):"")});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
CH.hockey=el=>{const [W,H]=svgOf(el,260),narrow=W<520,P={l:40,r:16,t:30,b:28},mx=45,xs=i=>P.l+i*(W-P.l-P.r)/(HOCKEY.length-1),ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 [0,15,30,45].forEach(v=>g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-6,ys(v)+4,v+"%","end"));
 const ev=(xs(6)+xs(7))/2;g+=`<rect x="${ev}" y="${P.t-10}" width="${W-P.r-ev}" height="${H-P.b-P.t+10}" fill="${R}" opacity=".06"/><line x1="${ev}" x2="${ev}" y1="${P.t-16}" y2="${H-P.b}" stroke="${R}" stroke-width="1.5"/>`+ax(ev-6,P.t-6,narrow?"規則変更":"2024年11月 規則変更","end",R,12);
 const st=tickStep(xs(1)-xs(0),tw("00-00",12));HOCKEY.forEach((h,i)=>{if(tickOn(i,HOCKEY.length-1,st))g+=axIn(W,xs(i),H-8,h[0])});
 g+=`<polyline class="ln" points="${HOCKEY.map((h,i)=>`${xs(i)},${ys(h[1])}`).join(" ")}" fill="none" stroke="${B}" stroke-width="2.5" stroke-linejoin="round"/>`;
 HOCKEY.forEach((h,i)=>g+=`<circle cx="${xs(i)}" cy="${ys(h[1])}" r="${i>6?5:3.5}" fill="${i>6?R:"#fff"}" stroke="${i>6?R:B}" stroke-width="2"/><rect x="${xs(i)-14}" y="${P.t}" width="28" height="${H-P.t-P.b}" fill="transparent" data-tip="${h[0]}：${h[1]}%"/>`);
 g+=ax(xs(8),ys(39)-12,"39%","middle",INK,13)+ax(xs(0),ys(30)-12,"30%","start",INK,13);el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
CH.ken=el=>{const [W,H]=svgOf(el,220),P={l:30,r:8,t:22,b:26},mx=30,bw=(W-P.l-P.r)/KEN.length,ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 [0,10,20,30].forEach(v=>g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-6,ys(v)+4,v,"end"));
 KEN.forEach((k,i)=>{const x=P.l+i*bw+bw*.18,w=bw*.64,hot=k[1]>=20;if(k[1]!=null)g+=`<rect class="vb" x="${x}" y="${ys(k[1])}" width="${w}" height="${ys(0)-ys(k[1])}" rx="1" fill="${hot?R:B}" data-tip="${k[0]}年：${k[1]}人"/>`+(hot||i===0?ax(x+w/2,ys(k[1])-6,k[1],"middle",INK,12):"");if(i%(W<420?3:1)===0||i===KEN.length-1)g+=ax(x+w/2,H-8,W<420?k[0].slice(2):k[0],"middle",MUT,11)});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};

let ROs=[];
function drawCharts(root){ROs.forEach(o=>o.disconnect());ROs=[];
 root.querySelectorAll("svg.people").forEach(people);
 root.querySelectorAll(".cv[data-c]").forEach(el=>{const f=CH[el.dataset.c];let w=0;const ro=new ResizeObserver(()=>{if(el.clientWidth===w)return;w=el.clientWidth;f(el);animIn(el)});ro.observe(el);ROs.push(ro)});
}
function animIn(el){if(RM||window.__nomotion||el.dataset.seen)return;el.dataset.seen=1;const go=()=>{el.querySelectorAll(".ln").forEach(l=>{const n=l.getTotalLength?l.getTotalLength():0;if(!n)return;l.style.strokeDasharray=n;l.animate([{strokeDashoffset:n},{strokeDashoffset:0}],{duration:1400,easing:EASE}).onfinish=()=>l.style.strokeDasharray=""});el.querySelectorAll(".hb").forEach((b,i)=>b.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:1000,delay:i*35,easing:EASE,fill:"backwards"}));el.querySelectorAll(".vb").forEach((b,i)=>b.animate([{transform:"scaleY(0)"},{transform:"none"}],{duration:900,delay:i*60,easing:EASE,fill:"backwards"}));el.querySelectorAll(".dr").forEach((r,i)=>r.animate([{opacity:0},{opacity:1}],{duration:700,delay:i*25,easing:EASE,fill:"backwards"}))};
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();go()}},{threshold:.2});io.observe(el)}

 
(()=>{const tip=document.createElement("div");tip.id="tip";tip.setAttribute("role","tooltip");document.body.appendChild(tip);
 const show=(t,x,y)=>{tip.textContent=t;tip.classList.add("on");const w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+"px";tip.style.top=Math.max(8,y-h-14)+"px"};
 document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest("[data-tip]");if(t)show(t.dataset.tip,e.clientX,e.clientY);else tip.classList.remove("on")});
 document.addEventListener("pointerdown",e=>{const t=e.target.closest&&e.target.closest("[data-tip]");if(t)show(t.dataset.tip,e.clientX,e.clientY)});
 addEventListener("scroll",()=>tip.classList.remove("on"),{passive:true});})();

document.addEventListener("click",e=>{const s=e.target.closest("[data-gs]"),j=e.target.closest("[data-jump]");
 if(s&&s.dataset.gs!==GS){GS=s.dataset.gs;s.parentNode.querySelectorAll("[data-gs]").forEach(b=>b.setAttribute("aria-pressed",b===s));slideInd(s.parentNode);const el=document.querySelector('[data-c="dumb"]'),h0=el.offsetHeight;CH.dumb(el);
  if(!RM&&!window.__nomotion){const h1=el.offsetHeight;el.animate([{height:h0+"px"},{height:h1+"px"}],{duration:520,easing:EASE});el.querySelectorAll(".dr").forEach((r,i)=>r.animate([{opacity:0,transform:"translateX(-10px)"},{opacity:1,transform:"none"}],{duration:520,delay:i*28,easing:EASE,fill:"backwards"}))}}
 if(j){e.preventDefault();const t=document.getElementById(j.dataset.jump);if(t)t.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"})}});

const usLoc=(ci,st)=>{const j=st?(USJ[st]||st):"";return ci&&j?`${ci}（${j}）`:(ci||j||"")},usLocS=x=>{if(!x)return"";const m=String(x).match(/^(.*?),?\s*([A-Z]{2})$/);return m&&USJ[m[2]]?usLoc(m[1].trim(),m[2]):x};
const USJ={AL:"アラバマ州",AK:"アラスカ州",AZ:"アリゾナ州",AR:"アーカンソー州",CA:"カリフォルニア州",CO:"コロラド州",CT:"コネチカット州",DE:"デラウェア州",DC:"ワシントンD.C.",FL:"フロリダ州",GA:"ジョージア州",HI:"ハワイ州",ID:"アイダホ州",IL:"イリノイ州",IN:"インディアナ州",IA:"アイオワ州",KS:"カンザス州",KY:"ケンタッキー州",LA:"ルイジアナ州",ME:"メイン州",MD:"メリーランド州",MA:"マサチューセッツ州",MI:"ミシガン州",MN:"ミネソタ州",MS:"ミシシッピ州",MO:"ミズーリ州",MT:"モンタナ州",NE:"ネブラスカ州",NV:"ネバダ州",NH:"ニューハンプシャー州",NJ:"ニュージャージー州",NM:"ニューメキシコ州",NY:"ニューヨーク州",NC:"ノースカロライナ州",ND:"ノースダコタ州",OH:"オハイオ州",OK:"オクラホマ州",OR:"オレゴン州",PA:"ペンシルベニア州",RI:"ロードアイランド州",SC:"サウスカロライナ州",SD:"サウスダコタ州",TN:"テネシー州",TX:"テキサス州",UT:"ユタ州",VT:"バーモント州",VA:"バージニア州",WA:"ワシントン州",WV:"ウェストバージニア州",WI:"ウィスコンシン州",WY:"ワイオミング州",PR:"プエルトリコ"};
 
STORY_SRC.coo=["NCAA「Country of Origin Spreadsheet for Student-Athletes」2023年版（ディビジョンI・II、2016-17〜2021-22年度。NCAAのサイトからは削除済みのため、Internet Archive の保存版）","https://web.archive.org/web/20260317020950/https://ncaaorg.s3.amazonaws.com/research/demographics/data/2023RES_DIandDII-SACountryofOriginData.xlsx"];
const SPJ={"Women's Tennis":"女子テニス","Men's Tennis":"男子テニス","Women's Golf":"女子ゴルフ","Men's Golf":"男子ゴルフ","Men's Soccer":"男子サッカー","Women's Soccer":"女子サッカー","Men's Baseball":"野球","Men's Track & Field":"男子陸上","Women's Track & Field":"女子陸上","Men's Basketball":"男子バスケットボール","Women's Basketball":"女子バスケットボール","Men's Swim & Dive":"男子競泳・飛込","Women's Swim & Dive":"女子競泳・飛込","Men's Cross Country":"男子クロスカントリー","Women's Cross Country":"女子クロスカントリー","Men's Football":"アメフト","Women's Lacrosse":"女子ラクロス","Men's Ice Hockey":"男子アイスホッケー","Women's Ice Hockey":"女子アイスホッケー","Men's Water Polo":"男子水球","Rifle (Co-ed)":"ライフル射撃","Women's Rowing":"女子ボート","Women's Volleyball":"女子バレーボール","Women's Softball":"ソフトボール"};
const spj=s=>SPJ[s]||s;
 
const OVER_EN=["Men's Tennis","Women's Tennis","Women's Ice Hockey","Men's Skiing","Women's Skiing","Men's Ice Hockey","Women's Golf"];
const AY=ASIA.years.length-1,AS0=ASIA.tot[0],AS1=ASIA.tot[AY],ASP=i=>ASIA.tot[i]/ASIA.intl[i]*100;
const JPC=ASIA.c.find(c=>c[0]==="日本"),JP0=JPC[1][0],JP1=JPC[1][AY];
const jpSum=L=>L.reduce((s,x)=>s+x[1],0),JP22T=jpSum(ASIA.jp22),JP17T=jpSum(ASIA.jp17);
const jpOver=ASIA.jp22.filter(x=>OVER_EN.includes(x[0])).reduce((s,x)=>s+x[1],0);
const asOver=Object.entries(ASIA.asAll).filter(x=>OVER_EN.includes(x[0])).reduce((s,x)=>s+x[1],0);
const jpGet=(L,k)=>(L.find(x=>x[0]===k)||[0,0])[1];
const JTEN=jpGet(ASIA.jp22,"Women's Tennis")+jpGet(ASIA.jp22,"Men's Tennis"),JSOC=jpGet(ASIA.jp22,"Men's Soccer")+jpGet(ASIA.jp22,"Women's Soccer");
const ASOC=(ASIA.asAll["Men's Soccer"]||0)+(ASIA.asAll["Women's Soccer"]||0);
const pc0=(a,b)=>Math.round(a/b*100);
const DIVJ={I:"D1",II:"D2",III:"D3"};

 
CH.asia=el=>{const L=ASIA.c.slice(0,11),W=el.clientWidth,lab=Math.max(W<420?84:104,Math.ceil(Math.max(...L.map(c=>tw(c[0],13)))+14)),rh=30,P={l:lab,r:70,t:6,b:24},H=P.t+L.length*rh+P.b;el.style.height=H+"px";const mx=250,xs=v=>P.l+v/mx*(W-P.l-P.r);let g="";
 for(let v=0;v<=mx;v+=50)g+=`<line x1="${xs(v)}" x2="${xs(v)}" y1="${P.t}" y2="${H-P.b}" stroke="${GRID}"/>`+(v%100===0||W>560?ax(xs(v),H-6,v):"");
 L.forEach((c,i)=>{const y=P.t+i*rh,a=c[1][0],b=c[1][AY],jp=c[0]==="日本",gr=(b/a).toFixed(1);
  g+=ax(lab-10,y+rh/2+4,c[0],"end",INK,13)+`<rect class="hb" x="${xs(0)}" y="${y+8}" width="${xs(b)-xs(0)}" height="14" rx="1" fill="${jp?R:B}" data-tip="${c[0]}：2016-17年度 ${a}人 → 2021-22年度 ${b}人（${gr}倍）"/><line x1="${xs(a)}" x2="${xs(a)}" y1="${y+4}" y2="${y+26}" stroke="${INK}" stroke-width="2"/>`+ax(xs(b)+6,y+20,`${b}人`,"start",jp?INK:"#46525e",12)});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};

 
CH.jpsp=el=>{const keys=[...new Set([...ASIA.jp22.slice(0,8).map(x=>x[0])])],W=el.clientWidth,narrow=W<520,lab=narrow?112:150,rh=34,P={l:lab,r:46,t:6,b:26},H=P.t+keys.length*rh+P.b;el.style.height=H+"px";const mx=60,xs=v=>P.l+v/mx*(W-P.l-P.r);let g="";
 for(let v=0;v<=mx;v+=10)g+=`<line x1="${xs(v)}" x2="${xs(v)}" y1="${P.t}" y2="${H-P.b}" stroke="${GRID}"/>`+(v%20===0?ax(xs(v),H-8,v):"");
 keys.forEach((k,i)=>{const y=P.t+i*rh,a=jpGet(ASIA.jp17,k),b=jpGet(ASIA.jp22,k),hot=OVER_EN.includes(k);
  g+=ax(lab-10,y+rh/2+4,spj(k),"end",INK,narrow?12:13);
  g+=`<rect class="hb" x="${xs(0)}" y="${y+5}" width="${Math.max(1,xs(a)-xs(0))}" height="10" rx="1" fill="#b8c2cc" data-tip="${spj(k)}：2016-17年度 ${a}人"/>`+ax(xs(a)+6,y+14,a,"start",MUT,11);
  g+=`<rect class="hb" x="${xs(0)}" y="${y+17}" width="${xs(b)-xs(0)}" height="10" rx="1" fill="${hot?R:B}" data-tip="${spj(k)}：2021-22年度 ${b}人${hot?"（"+NCY+"年度に留学生が20%を超えている種目）":""}"/>`+ax(xs(b)+6,y+26,b,"start",INK,11)});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};

 
function band(title,rows,tot,cols){return `<div class="band"><div class="bh"><b>${title}</b><span>${tot}人</span></div><div class="bbar">${rows.map((r,i)=>`<i class="fill" style="width:${r[1]/tot*100}%;background:${cols[i%cols.length]}" data-tip="${r[0]}：${r[1]}人（${Math.round(r[1]/tot*100)}%）"></i>`).join("")}</div><ul class="bl">${rows.map((r,i)=>`<li><i style="background:${cols[i%cols.length]}"></i>${r[0]} <b>${r[1]}</b></li>`).join("")}</ul></div>`}

 
VIEWS["j-asia"]=()=>`<p class="chn">日本・アジア</p>
 <h1 class="ch1">アジアからの選手は5年で${(AS1/AS0).toFixed(1)}倍。いちばん多いのは日本</h1>
 <p class="body">NCAAのディビジョンI・IIで、アジア出身の選手は<span class="nw">2016-17</span>年度の${n0(AS0)}人から、<span class="nw">2021-22</span>年度には${n0(AS1)}人になりました。留学生全体の伸び（${(ASIA.intl[AY]/ASIA.intl[0]).toFixed(2)}倍）より速く、割合は${f1(ASP(0))}%から${f1(ASP(AY))}%に上がっています。国別では日本が${JP1}人で最も多く、出身国ランキングでも35位から21位に上がりました。</p>
 <div class="grid g3 kp3">
  <div class="stat"><div class="lb">アジア出身の選手</div><div class="v">${n0(AS1)}<small>人</small></div><div class="nt"><span class="nw">2021-22</span>年度・D1とD2</div></div>
  <div class="stat"><div class="lb">留学生に占める割合</div><div class="v">${f1(ASP(AY))}<small>%</small></div><div class="nt">5年前は${f1(ASP(0))}%</div></div>
  <div class="stat"><div class="lb">日本出身の選手</div><div class="v">${JP1}<small>人</small></div><div class="nt">アジアで1位・全体で21位</div></div>
 </div>
 <div class="fig2"><div class="fh"><b>アジアの国・地域別の人数（D1・D2）</b><span class="lg2"><i class="tk"></i>2016-17年度　<i class="sb"></i>2021-22年度</span></div><div class="cv" data-c="asia" role="img" aria-label="アジアの国と地域別の選手数。2016-17年度と2021-22年度の比較。日本が113人から247人で最多"></div>
  <p class="mut2" style="margin:8px 0 0">伸びが最も大きいのは台湾（${ASIA.c.find(c=>c[0]==="台湾")[1][0]}人→${ASIA.c.find(c=>c[0]==="台湾")[1][AY]}人）、中国は横ばいです。</p></div>
 ${tbl("表で見る：アジアの国・地域別の人数",["国・地域",...ASIA.years.map(y=>y.replace(/^20(\d\d)-(\d\d)$/,"$1-$2")),"うちD1","うちD2"],ASIA.c.map(c=>[c[0],...c[1],c[2],c[3]]))}
 <h2>国によって、選ぶ種目がちがう</h2>
 <p class="body">アジアの選手が多いのは、テニスとゴルフです。この2つは、留学生がすでに20%を超えている種目と重なります。アジア出身の選手（種目別の延べ${n0(ASIA.asT)}人）のうち、${pc0(asOver,ASIA.asT)}%にあたる${asOver}人が、そうした種目にいます。その中で日本は、サッカーが多い点がほかの国とちがいます。アジア出身のサッカー選手${ASOC}人のうち、${JSOC}人が日本出身です。</p>
 <div class="cgrid">${ASIA.c.slice(0,8).map(c=>{const sp=ASIA.cs22[c[0]]||[],t=sp.slice(0,3);return `<div class="cc${c[0]==="日本"?" jp":""}"><b>${c[0]}</b><ol>${t.map(x=>`<li><span>${spj(x[0])}</span><em>${x[1]}</em></li>`).join("")}</ol></div>`}).join("")}</div>
 <p class="mut2" style="margin:8px 0 0">各国の上位3種目（<span class="nw">2021-22</span>年度、D1とD2の合計）。種目別の数字は、2つの種目に出ている選手をそれぞれで数えます。</p>
 ${cite("coo")}
 <div class="note" style="margin-top:18px">この表は、選手の「出身国（home country）」で数えています。ビザや入学時の住所で数える第1〜3章の数字とは、数え方がちがいます。ディビジョンIIIは入っていません。年度の数字を足し合わせることはできません（同じ選手が毎年数えられるため）。</div>
 <nav class="pn"><button class="pv" data-go="j-japan"><small>前へ</small>日本出身の選手</button><button class="nx" data-go="l-top"><small>次へ</small>研究から学ぶ：適応の壁</button></nav>`;

 
VIEWS["j-japan"]=()=>{const S=JSUM,T=S.records,D=S.div,SX=S.sex,sp=S.sport,top=sp.slice(0,6),rest=T-top.reduce((s,x)=>s+x[1],0);
 return `<p class="chn">日本・アジア</p>
 <h1 class="ch1">日本出身は5年で${(JP1/JP0).toFixed(1)}倍。7割がテニスとサッカー</h1>
 ${dataKey()}
 <h2 class="dh">NCAA集計で見る、5年間の推移${DBG.old}</h2>
 <p class="body">ディビジョンI・IIの日本出身の選手は、<span class="nw">2016-17</span>年度の${JP0}人から<span class="nw">2021-22</span>年度の${JP1}人に増えました。種目別に見ると、テニス（男女${JTEN}人）とサッカー（男女${JSOC}人）で、全体の${pc0(JTEN+JSOC,JP22T)}%を占めます。女子テニスは${jpGet(ASIA.jp17,"Women's Tennis")}人から${jpGet(ASIA.jp22,"Women's Tennis")}人、男子サッカーは${jpGet(ASIA.jp17,"Men's Soccer")}人から${jpGet(ASIA.jp22,"Men's Soccer")}人に増えました。</p>
 <div class="fig2"><div class="fh"><b>日本出身の選手、種目別（D1・D2）</b><span class="lg2"><i class="gy"></i>2016-17年度　<i class="sb"></i>2021-22年度　<i class="rd"></i>留学生20%超えの種目</span></div><div class="cv" data-c="jpsp" role="img" aria-label="日本出身の選手の種目別人数。女子テニス24人から55人、男子サッカー19人から52人、男子テニス12人から48人"></div></div>
 ${tbl("表で見る：日本出身の選手、種目別",["種目","2016-17","2021-22"],[...new Set([...ASIA.jp22.map(x=>x[0]),...ASIA.jp17.map(x=>x[0])])].map(k=>[spj(k),jpGet(ASIA.jp17,k),jpGet(ASIA.jp22,k)]))}
 <h2 class="dh">20%の上限と、日本の選手${DBG.old}</h2>
 <div class="verdict v3 lightv"><span class="stamp">${pc0(jpOver,JP22T)}%</span><p>日本出身の選手の${pc0(jpOver,JP22T)}%（${jpOver}人）は、留学生がすでに20%を超えている種目にいます。男女のテニスと女子ゴルフが中心です。上限ができた場合、影響が大きいと考えられるのはこれらの種目です（成立しても、適用は2029-30年度からです）。ただし法案が数えるのは、アメリカの国籍も永住権も持たない選手です。日本出身でも、アメリカ国籍や永住権を持つ選手は数に入りません。</p></div>
 <figure class="ux-fig ovb" aria-label="日本出身の選手${JP22T}人の内訳"><div class="ovb-bar"><i class="ovb-a" style="width:${pc0(jpOver,JP22T)}%"><b>${jpOver}人</b></i><i class="ovb-b" style="width:${100-pc0(jpOver,JP22T)}%"><b>${JP22T-jpOver}人</b></i></div>
 <figcaption><span class="ovb-k ovb-ka"></span>留学生がすでに20%を超えている種目　<span class="ovb-k ovb-kb"></span>それ以外の種目（合計${JP22T}人）</figcaption></figure>
 <p class="mut2">日本出身の人数は<span class="nw">2021-22</span>年度、20%を超えているかどうかはD1の<span class="nw">${NCY}</span>年度（第2章）で判定しています。年度がちがう2つの資料を組み合わせた目安です。</p>
 ${cite("coo","demo")}
 <h2 class="dh">いまのロスターで数えると${DBG.now}</h2>
 <p class="body">NCAAの数字は<span class="nw">2021-22</span>年度までで止まっています。そこで、全加盟校（D1〜D3）の公式ロスターを調べ、日本の学校やクラブでの競技歴があるか、日本国籍が確認できる選手を数えました。各チームの最新ロスター（<span class="nw">2026年12月5日</span>時点）で名前を確認できた人だけを載せています。</p>
 <div class="grid g3 kp3">
  <div class="stat"><div class="lb">日本出身の学生アスリート</div><div class="v">${T}<small>人</small></div><div class="nt">D1 ${D.I}・D2 ${D.II}・D3 ${D.III}</div></div>
  <div class="stat"><div class="lb">男子・女子</div><div class="v">${SX["男子"]}<small>人</small>・${SX["女子"]}<small>人</small></div><div class="nt">最新ロスターで確認（12月5日）</div></div>
  <div class="stat"><div class="lb">日本の学校・クラブでの競技歴</div><div class="v">${S.records}<small>人</small></div><div class="nt">公式ロスターの記載で判断</div></div>
 </div>
 <div class="fig2">${band("種目",[...top.map(x=>[x[0],x[1]]),["その他",rest]],T,[R,"#e58a7f",B,"#7fa6d4","#2f8f6a","#8c6bb1","#b8c2cc"])}${band("男女",[["男子",SX["男子"]],["女子",SX["女子"]]],T,[B,R])}${band("NCAAまでの道のり",S.route.map(r=>[{直接:"日本の高校などから直接",短大経由:"短大（JUCO）を経由",他大学から:"米国の他大学から転校",日本の大学から:"日本の大学から"}[r[0]]||r[0],r[1]]),T,[B,"#e5a03b","#2f8f6a","#8c6bb1"])}</div>
 <div class="note">この${T}人は、NCAAの「出身国」の数字（<span class="nw">2021-22</span>年度247人、D1とD2のみ）とは数え方も年度もちがうため、そのまま比べることはできません。国籍を確認できたのは${S.nat}人だけで、日本で育った外国籍の選手や、アメリカ国籍を持つ選手も含みます。ロスターを読めなかった大学が63校あります。2つの種目に載っている人は、1人として数えています。</div>
 <nav class="pn"><button class="pv" data-go="j-schools"><small>前へ</small>受け入れ大学</button><button class="nx" data-go="j-asia"><small>次へ</small>アジアから</button></nav>`};

 
const JF={q:"",d:"",x:"",sp:"",cur:false};let JLIST=[],JSHOWN=0,JIO=null;
const jInit=n=>{const p=n.replace(/^J\. /,"").split(/\s+/);return (p[0][0]+(p.length>1?p[p.length-1][0]:"")).toUpperCase()};
 
const SPC={soccer:"#0f5c4a",tennis:"#3f5f14",golf:"#1f5a3c",baseball:"#8a1c24",softball:"#9a3412",basketball:"#9a420f",volleyball:"#7a4f00",beach:"#0e6574",run:"#4c2a85",xc:"#4c2a85",swim:"#0b4f8a",football:"#5b3418",flag:"#5b3418",wrestling:"#6b1f4f",icehockey:"#1e3a5f"};
const spKeyJa=ja=>{const s=typeof SP4!=="undefined"&&SP4.find(x=>x.ja===ja);return s?s.k:""};
const spCol=k=>SPC[(typeof PGK!=="undefined"&&PGK[k])||""]||"#0b2a4a";
 
const fnFit=n=>{const cw=c=>/[ijl'.]/.test(c)?.3:/[ftr]/.test(c)?.42:/[mw]/.test(c)?.92:/[MW]/.test(c)?1:/[A-Z]/.test(c)?.7:.6;return Math.max(1,...String(n||"").split(/\s+/).map(w=>[...w].reduce((t,c)=>t+cw(c),0)*1.08)).toFixed(2)};  
const athBand=(a,big)=>{const k=spKeyJa(a.sp);return`<span class="p-band" style="--sc:${spCol(k)}">${typeof pict==="function"?pict(k,"pg p-pg"):""}${big?`<span class="p-fn nokp"><b style="--fe:${fnFit(a.n)}">${a.n}</b></span>`:""}<span class="p-dv">${DIVJ[a.d]||""}</span></span>`};
const jCard=(a,i)=>`<div class="pr" style="--sc:${spCol(spKeyJa(a.sp))}"><button type="button" class="pr-b" data-ath="${a.i}"><span class="pr-t"><b class="pr-n">${a.n}</b><span class="pr-s">${a.s}</span><span class="pr-g">${DIVJ[a.d]}・${a.sp}</span></span></button>${a.u?`<a class="pr-u" href="${a.u}" target="_blank" rel="noopener" aria-label="${a.n}の大学公式プロフィール（新しいタブ）">公式<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 5 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`:""}</div>`;
 
function athOpen(id){if(typeof dlgGo==="function")dlgGo("a",id);else jOpen(id)}
const ATHS=[...ATH].sort((a,b)=>(a.st!=="cur")-(b.st!=="cur"));
function jFilter(){const q=JF.q.trim().toLowerCase();return ATHS.filter(a=>(!JF.d||a.d===JF.d)&&(!JF.x||a.x===JF.x)&&(!JF.sp||(JF.sp==="他"?!JTOP.includes(a.sp):a.sp===JF.sp))&&(!JF.cur||a.st==="cur")&&(!q||[a.n,a.s,a.c,a.sp].join(" ").toLowerCase().includes(q)))}
const JTOP=JSUM.sport.slice(0,6).map(x=>x[0]);
function jMore(){const box=$("#pgrid");if(!box)return;const n=Math.min(JLIST.length,JSHOWN+48),frag=JLIST.slice(JSHOWN,n).map((a,k)=>jCard(a,k)).join("");box.insertAdjacentHTML("beforeend",frag);
 if(MOT())[...box.children].slice(JSHOWN).forEach((c,k)=>c.animate([{opacity:0,transform:"translateY(10px) scale(.98)"},{opacity:1,transform:"none"}],{duration:520,delay:(k%12)*30,easing:EASE,fill:"backwards"}));
 JSHOWN=n;const pm=$("#pmore");pm.hidden=JSHOWN>=JLIST.length;if(JIO&&!pm.hidden){JIO.unobserve(pm);JIO.observe(pm)}}
function jRender(anim){const box=$("#pgrid");if(!box)return;const h0=box.offsetHeight;JLIST=jFilter();JSHOWN=0;box.innerHTML="";jMore();
 $("#pcount").innerHTML=`<span class="pc-l">該当</span><b>${JLIST.length}</b>人`;$("#pnone").hidden=JLIST.length>0;
 if(anim&&MOT()){const h1=box.offsetHeight;if(Math.abs(h1-h0)>4)box.animate([{height:h0+"px"},{height:h1+"px"}],{duration:420,easing:EASE})}}
VIEWS["j-people"]=()=>{const S=JSUM;return `<p class="chn">日本・アジア</p>
 <h1 class="ch1">日本出身の学生アスリート${S.records}人</h1>
 ${typeof senSw==="function"&&typeof PROS!=="undefined"?senSw("j-people"):""}
 <p class="body">2026年12月5日に、各チームの最新ロスターで名前を確認できた日本出身の選手です。名前は、公式ロスターの英語表記で書いています。名前を押すと、所属チームと大学の情報がまとまった画面が開きます。<b>右の「公式」を押すと、大学の公式サイトにある本人のプロフィール（写真・学年・出身校・成績など）が開きます。</b></p>
 <div class="pctl">
  <label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input id="pq" type="search" placeholder="名前・大学・種目で探す" aria-label="名前・大学・種目で探す" autocomplete="off"></label>
  <div class="prow">
   <div class="seg" role="group" aria-label="ディビジョンで絞り込む">${[["","すべて"],["I","D1"],["II","D2"],["III","D3"]].map(([k,t])=>`<button aria-pressed="${k===JF.d}" data-pd="${k}">${t}</button>`).join("")}<span class="segi" data-h="1" aria-hidden="true"></span></div>
   <div class="seg" role="group" aria-label="男女で絞り込む">${[["","男女"],["男子","男子"],["女子","女子"]].map(([k,t])=>`<button aria-pressed="${k===JF.x}" data-px="${k}">${t}</button>`).join("")}<span class="segi" data-h="1" aria-hidden="true"></span></div>
  </div>
  <div class="chips" role="group" aria-label="種目で絞り込む">${[["","すべての種目"],...JTOP.map(s=>[s,s]),["他","その他の種目"]].map(([k,t])=>`<button aria-pressed="${k===JF.sp}" data-psp="${k}">${t}</button>`).join("")}</div>
  <div class="prow2"><span class="pcount" id="pcount" aria-live="polite"></span></div>
 </div>
 <div class="pgrid" id="pgrid"></div>
 <p class="pnone" id="pnone" hidden>条件に合う選手がいません。</p>
 <button class="pmore" id="pmore" hidden>もっと見る</button>
 <p class="mut2" style="margin-top:18px">このサイトには、選手の名前・大学・区分・種目だけを載せています。写真・学年・出身地・出身校・成績などの個人の情報は載せず、大学の公式サイトのプロフィールで見ていただく形にしています（2026年12月5日に確認）。</p>
 <nav class="pn"><button class="pv" data-go="sp"><small>前へ</small>種目一覧</button><button class="nx" data-go="j-map"><small>次へ</small>出身の都道府県</button></nav>`};
function jTeamOf(a){if(typeof TMX==="undefined")return null;const k=Object.keys(TMX).find(k=>TMX[k].ids&&TMX[k].ids.includes(a.i));return k?[k,TMX[k]]:null}
const JX=`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 5 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function jRec(rec){const m=/^(\d+)-(\d+)(?:-(\d+))?/.exec(rec||"");if(!m)return"";const w=+m[1],l=+m[2],t=+(m[3]||0),n=w+l+t;if(!n)return"";const pc=v=>(v/n*100).toFixed(1);
 return`<div class="jd-rec"><div class="jd-recb" role="img" aria-label="前シーズン ${w}勝${l}敗${t?t+"分":""}"><i class="w" style="width:${pc(w)}%"></i><i class="l" style="width:${pc(l)}%"></i>${t?`<i class="t" style="width:${pc(t)}%"></i>`:""}</div><p class="jd-recl"><span><i class="w"></i>勝ち ${w}</span><span><i class="l"></i>負け ${l}</span>${t?`<span><i class="t"></i>引き分け ${t}</span>`:""}</p></div>`}
function jProfile(a){const T=jTeamOf(a),tk=T&&T[0],t=T&&T[1],sk=ASCH[a.i],S=typeof SCHX!=="undefined"&&SCHX[sk],co=t&&t.co,k=spKeyJa(a.sp),mates=t?t.ids.filter(i=>i!==a.i).map(i=>ATH.find(x=>x.i===i)).filter(Boolean):[];
 const st=a.st==="cur"?`最新ロスターに掲載<span class="nw">（${a.se}）</span>`:"ロスター未確認";
 const loc=usLoc(S&&S.ci,S&&S.st)||usLocS(typeof SCH!=="undefined"&&SCH[sk]?SCH[sk][3]:"");
 return `<div class="pdh jdh" style="--sc:${spCol(k)}"><div class="pdt"><p class="pds">${DIVJ[a.d]}${a.c?`・${a.c}`:""}</p><h2 id="pdn">${a.n}</h2><p class="jd-sp">${typeof pict==="function"?pict(k,"pg jd-pg"):""}${a.sp}</p>
 <p class="jd-tags">${typeof schBtn==="function"?schBtn(a,a.s):a.s}</p>
 <p class="jd-tags">${a.u?`<a class="jd-ro" href="${a.u}" target="_blank" rel="noopener">${st}${JX}</a>`:`<span class="jd-ro">${st}</span>`}${typeof favBtn==="function"?favBtn("athlete",a.i,a.n+"（"+a.s+"）"):""}</p></div><button class="pdx jd-x" aria-label="閉じる" data-close>×</button></div>
 <div class="jdw">
 ${a.u?`<a class="jd-main" href="${a.u}" target="_blank" rel="noopener"><span><b>写真・学年・成績は、大学公式のプロフィールで</b><small>${hostOf(a.u)}</small></span>${JX}</a>`:""}
 ${typeof trProfile==="function"?trProfile(a):""}
 <h3 class="jd-h">所属チーム</h3>
 <div class="jd-kp">
  <div><span class="jd-kl">区分</span><span class="jd-dv">${["I","II","III"].map(d=>`<i class="${d===a.d?"on":""}">${DIVJ[d]}</i>`).join("")}</span></div>
  <div><span class="jd-kl">カンファレンス</span><b>${a.c||(S&&S.cf)||"—"}</b></div>
  <div><span class="jd-kl">ロスターの人数</span><b>${t&&t.n?`${t.n}<small>人</small>`:"—"}</b>${t&&t.se?`<span class="jd-ks">${t.se}年度</span>`:""}</div>
  <div><span class="jd-kl">チームの日本出身の選手</span><b>${t?t.ids.length:1}<small>人</small></b></div>
 </div>
 ${t&&t.rec?`<p class="jd-kl jd-kl2">前シーズンの成績（${t.rec}）</p>${jRec(t.rec)}`:""}
 ${S?`<div class="jd-map">${typeof schPin==="function"?schPin(sk):""}<div><span class="jd-kl">大学の場所</span><b>${loc||"—"}</b>${S.au?`<a href="${S.au}" target="_blank" rel="noopener">Athleticsの公式サイト${JX}</a>`:""}</div></div>`:""}
 <h3 class="jd-h">ヘッドコーチ</h3>
 ${co?`<a class="jd-co" ${co.bu||co.sd?`href="${co.bu||co.sd}" target="_blank" rel="noopener"`:""}><span><small>${co.ti}</small><b>${co.nm}</b></span><em>公式プロフィール${JX}</em></a>`:`<p class="mut2">いまのヘッドコーチは、大学の公式サイトで確認中です。</p>`}
 ${mates.length?`<h3 class="jd-h">同じチームの日本出身の選手（${mates.length}人）</h3><div class="pgrid">${mates.map(jCard).join("")}</div>`:""}
 <p class="jd-links">${t&&t.ro?`<a href="${t.ro}" target="_blank" rel="noopener">チームの公式ロスター${JX}</a>`:""}${t&&t.url?`<a href="${t.url}" target="_blank" rel="noopener">チームの公式ページ${JX}</a>`:""}${S?`<button type="button" class="lnk0" data-sch="${sk}">大学の詳しい情報</button>`:""}</p>
 <p class="jd-note">このサイトには、選手の名前・大学・区分・種目と、大学の公式ロスターに書かれている出身の都道府県・日本の出身校／クラブ・前の所属だけを載せています。写真・学年・ポジション・成績は、大学の公式サイトでご覧ください（2026年12月5日に確認）。載せてほしくない方は「削除・訂正のご依頼」からお知らせください。</p></div>`}
function jOpen(id){const a=ATH.find(x=>x.i===id),d=$("#pdlg");if(!a||!d)return;d.innerHTML=jProfile(a);d.showModal();d.scrollTop=0;
 if(MOT())d.animate([{opacity:0,transform:"translateY(16px) scale(.98)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.16,1,.3,1)"})}
function jClose(){const d=$("#pdlg");if(!d||!d.open)return;if(!MOT()){d.close();return}const an=d.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(10px) scale(.98)"}],{duration:200,easing:"cubic-bezier(.4,0,1,1)"});an.onfinish=()=>d.close()}
function jSetup(){if(!$("#pgrid"))return;const hh=()=>document.documentElement.style.setProperty("--hdrh",$("#hdr").offsetHeight+"px");hh();setTimeout(hh,600);jRender(false);
 if(JIO)JIO.disconnect();JIO=new IntersectionObserver(es=>{if(es[0].isIntersecting&&JSHOWN<JLIST.length)jMore()},{rootMargin:"600px"});JIO.observe($("#pmore"));
 let t=0;$("#pq").value=JF.q;$("#pq").addEventListener("input",e=>{clearTimeout(t);t=setTimeout(()=>{JF.q=e.target.value;jRender(true)},160)});
 
}
document.addEventListener("click",e=>{const c=e.target.closest("[data-ath]"),pd=e.target.closest("[data-pd]"),px=e.target.closest("[data-px]"),ps=e.target.closest("[data-psp]"),m=e.target.closest("#pmore");
 if(c){athOpen(c.dataset.ath);return}
 const set=(b,k,attr)=>{JF[k]=b.dataset[attr];b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));slideInd(b.parentNode);jRender(true)};
 if(pd)set(pd,"d","pd");else if(px)set(px,"x","px");else if(ps)set(ps,"sp","psp");else if(m)jMore()});

 
const SPK=Object.fromEntries(SP4.map(s=>[s.k,s]));
const sum2=a=>a?a[0]+a[1]:0;
const spIntl=(s,i=5)=>s.iy?sum2(s.iy[i]):null;
const spAll=(s,i=5)=>s.ay?sum2(s.ay[i]):null;
const spShare=(s,i=5)=>s.iy?spIntl(s,i)/spAll(s,i)*100:null;
const spD1Share=s=>s.iy?s.iy[5][0]/s.ay[5][0]*100:null;
const spDir=s=>s.dir.map(i=>ATH.find(a=>a.i===i)).filter(Boolean);
const SPGRP=[["男子","男子の種目"],["女子","女子の種目"],["男女","男女混合"]];
 
const SPORD=[...SP4].sort((a,b)=>(spIntl(b)||-1)-(spIntl(a)||-1));
const JPT=CT4.JAPAN;

 
function spCard(s,i){const sh=spShare(s),jp=s.jp?s.jp[5]:null,dir=s.dir.length,spark=s.jp?sparkSvg(s.jp):"";
 return `<button class="spc" data-go="sp-${s.k}" style="--i:${i%12}"><span class="spc-pg">${pict(s.k)}</span><span class="spc-x">${s.x}</span><span class="spc-n">${s.ja.replace(/^(男子|女子)/,"")}</span>
 <span class="spc-k">${sh!=null?`<span><b>${f1(sh)}<small>%</small></b>留学生の割合</span><span><b>${n0(spIntl(s))}</b>留学生</span>`:`<span class="spc-na">2021-22年度の国別データなし</span>`}</span>
 <span class="spc-j"><span class="spc-o"><i class="jd"></i>日本出身 ${jp!=null?`<b>${jp}</b>人`:"—"}${spark}<small>NCAA集計・21-22年度</small></span><em>名鑑・2026年12月 <b>${dir}</b>人</em></span></button>`}
 
function spRow(s){const sh=spShare(s),jp=s.jp?s.jp[5]:null;
 return `<tr><th scope="row"><button type="button" class="hs-n" data-go="sp-${s.k}"><span class="hs-pg" aria-hidden="true">${pict(s.k)}</span><span class="hs-nm"><small>${s.x}</small>${s.ja.replace(/^(男子|女子)/,"")}</span></button></th>
 <td class="hs-v" data-l="留学生の割合">${sh!=null?`${f1(sh)}<small>%</small>`:"—"}</td><td class="hs-v" data-l="留学生">${sh!=null?n0(spIntl(s)):"—"}</td>
 <td class="hs-v hs-jp" data-l="日本出身">${jp!=null?`${jp}<small>人</small>`:"—"}${s.jp?sparkSvg(s.jp):""}</td><td class="hs-v" data-l="名鑑">${s.dir.length}<small>人</small></td></tr>`}
function spTable(list){return `<div class="hs-tw"><table class="hs-tb"><thead><tr><th scope="col">種目</th><th scope="col">留学生の割合</th><th scope="col">留学生</th><th scope="col">日本出身<small>NCAA集計・21-22年度</small></th><th scope="col">名鑑<small>2026年12月</small></th></tr></thead><tbody>${list.map(spRow).join("")}</tbody></table></div><p class="hs-nt">日本出身はNCAAの集計（2021-22年度）、名鑑は2026年12月の人数です。</p>`}
function sparkSvg(d){const mx=Math.max(1,...d),W=64,H=18,xs=i=>i*W/(d.length-1),ys=v=>H-2-v/mx*(H-4);return `<svg class="spk" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${d.map((v,i)=>`${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(" ")}"/><circle cx="${W}" cy="${ys(d[d.length-1]).toFixed(1)}" r="2"/></svg>`}
VIEWS.sp=()=>{const tot=SP4.reduce((a,s)=>a+(spIntl(s)||0),0),jpt=SP4.reduce((a,s)=>a+(s.jp?s.jp[5]:0),0);
 return `<p class="chn">種目別</p><h1 class="ch1">種目ごとに、世界から集まる選手を見る</h1>
 <p class="lead">NCAAの${SP4.length}種目について、留学生がどの国から来て、日本出身の選手がアメリカのどこでプレーしているかを、地図で見られます。種目を選んでください。</p>
 <div class="kpis4"><div><b class="v">${SP4.filter(s=>s.iy).length}</b><span>国別のデータがある種目（D1・D2）</span></div><div><b class="v">${n0(tot)}</b><span>種目別に数えた留学生（2021-22年度）</span></div><div><b class="v">${jpt}</b><span>そのうち日本出身（種目別の延べ人数）</span></div><div><b class="v">${ATH.length}</b><span>名鑑の日本出身選手（2026年）</span></div></div>
 <p class="mut2">種目別の人数は、複数の種目に出ている選手をそれぞれの種目で数えるため、選手の人数（23,994人）より多くなります。</p>
 ${dataKey("カードの「日本出身」はNCAA集計（2021-22年度）、右下の「名鑑」は2026年12月の人数です。")}
 <div class="spsort seg" role="group" aria-label="並べ方"><button aria-pressed="true" data-spo="n">留学生の多い順</button><button aria-pressed="false" data-spo="s">留学生の割合順</button><button aria-pressed="false" data-spo="j">日本出身の多い順</button><span class="segi" data-h="1" aria-hidden="true"></span></div>
 ${SPGRP.map(([g,t])=>`<h2 class="sph">${t}</h2><div class="spgrid" data-g="${g}">${SPORD.filter(s=>s.x===g).map(spCard).join("")}</div>`).join("")}
 ${nextBtn()}`};
function spSort(k){const f={n:s=>spIntl(s)||-1,s:s=>spShare(s)||-1,j:s=>(s.jp?s.jp[5]:-1)*1000+s.dir.length}[k];
 document.querySelectorAll(".spgrid").forEach(g=>{const first=new Map([...g.children].map(c=>[c,c.getBoundingClientRect()]));
  const L=SP4.filter(s=>s.x===g.dataset.g).sort((a,b)=>f(b)-f(a));L.forEach(s=>g.appendChild(g.querySelector(`[data-go="sp-${s.k}"]`)));
  if(MOT())[...g.children].forEach(c=>{const a=first.get(c),b=c.getBoundingClientRect();if(!a)return;const dx=a.left-b.left,dy=a.top-b.top;if(dx||dy)c.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:560,easing:"cubic-bezier(.16,1,.3,1)"})})})}

 
let SPST={k:null,view:"w",yr:"2021",div:"all",udiv:""};


const SP15=[{"k":"w-beach","d1t":"e","d1o":6,"d1f":0.32,"d2":5,"d2n":23,"d2f":0.27,"na":5},{"k":"m-xc","d1t":"e","d1o":12.6,"d2":12.6,"na":5},{"k":"w-xc","d1t":"e","d1o":18,"d2":12.6,"na":5},{"k":"m-fencing","d1t":"e","d1o":4.5,"d1f":0.24,"d2":4.5,"d2n":1},{"k":"w-fencing","d1t":"e","d1o":5,"d1f":0.28,"d2":4.5,"d2n":1},{"k":"m-gymnastics","d1t":"e","d1o":6.3,"d1f":0.3,"d2":5.4,"d2n":0},{"k":"m-waterpolo","d1t":"e","d1o":4.5,"d1f":0.18,"d2":4.5,"d2n":6,"d2f":0.2},{"k":"w-waterpolo","d1t":"e","d1o":8,"d1f":0.35,"d2":8,"d2n":8,"d2f":0.39},{"k":"m-skiing","d1t":"e","d1o":6.3,"d1f":0.47,"d2":6.3,"d2n":6,"d2f":0.61},{"k":"w-skiing","d1t":"e","d1o":7,"d1f":0.48,"d2":6.3,"d2n":6,"d2f":0.58},{"k":"rifle","d1t":"e","d1o":3.6,"d1f":0.36,"d2":3.6,"d2n":1},{"k":"w-bowling","d1t":"e","d1o":5,"d1f":0.53,"d2":5,"d2n":36,"d2f":0.5,"na":5},{"k":"w-wrestling","d1t":"e","d1o":10,"d1f":0.35,"d2":10,"d2n":35,"d2f":0.44,"na":10},{"k":"w-flag","d1t":"e","d2":10,"d2n":14,"d2f":0.64},{"k":"equestrian","d1t":"e","d1o":15,"d1f":0.38,"d2":15,"d2n":2}];
const SP15F=()=>SP15.map(x=>({...x,ja:SPK[x.k].ja,d1r:ROSTER[x.k]}));
 
function spAid(s){const k=s.k,m=MSPK().find(x=>x.k===({"w-gymnastics":"w-gym"}[k]||k))||SP15.find(x=>x.k===k),xc=/-xc$/.test(k),all=xc?"陸上と合わせて、":/-track$/.test(k)?"クロスカントリーと合わせて、":"チーム全体で、",ro=ROSTER[k]||(m&&m.d1r),av=x=>x==null?(xc?"陸上と合わせた数なので、出していません":"数字なし"):x>=1?"ほぼ全額":"全額の"+mFr(x);
 const R=[];
 if(ro)R.push(["D1（和解に参加した大学）",`部員${ro}人まで、何人にでも出せる${k==="w-flag"?"（2027-28年度から）":""}`,"公表の数字なし"]);
 if(m&&m.d1o!=null)R.push(["D1（参加していない大学）",m.d1t==="h"?`${m.d1o}人まで（1人ずつ数える）`:`${all}全額${m.d1o}人分`,av(m.d1f)]);
 if(m&&m.d2!=null)R.push(["D2",`${all}全額${m.d2}人分`,m.d2n===0?"部がある大学はありません（2025-26年度）":m.d2n<5?`部がある大学は${m.d2n}校だけです（2025-26年度）`:av(m.d2f)]);
 if(m&&m.na!=null)R.push(["NAIA",`チーム全体で、全額${m.na}人分`,"数字なし"]);
 R.push(["D3","運動部の奨学金はない","成績や家計による奨学金はある"]);
 return `<h2 class="dh">${s.ja}の奨学金は、どのくらい出る？</h2>
 <p class="body">${"出せる量の上限は、区分ごとに決まっています。"+(m.d1t==="h"?(m.na!=null?"D2とNAIAでは、":"D2では、"):"")+"上限の分をチームの中で分けるので、多くの選手は、全額ではなく一部をもらいます。"}</p>
 <table class="stack st-t"><thead><tr><th>区分</th><th>出せる上限</th><th>1人あたりの平均の目安</th></tr></thead><tbody>${R.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>
 <p class="mut2">${m.d1f!=null||m.d2f!=null?`平均は、上限を平均の部員数で割った計算です。実際にもらっている額ではありません${conf("","d","m_sport")}。${k==="football"?"D1の数字は、上の区分のFBSのものです。":""}`:""}「和解」は、2025年に決まったNCAAの裁判の和解のことです。参加した大学では、奨学金の人数の上限がなくなり、部員数の上限に変わりました。${m.na==null?"NAIAの規則集の表には、この種目の上限はありません。":""}</p>
 ${fqR(["m-aid","奨学金のしくみと、税金の注意"],["m-calc","自分で払う額を計算する"])}
 ${mcite("roster","d2sch","naiah","sport")}`}
function spView(k){const s=SPK[k],sh=spShare(s),i=SPORD.indexOf(s),dir=spDir(s),cur=dir.filter(a=>a.st==="cur").length;
 const jp=s.jp?s.jp[5]:null,ch=s.iy?Math.round((spIntl(s)/spIntl(s,0)-1)*100):null;
 const prev=SPORD[i-1],next=SPORD[i+1];
 return `<p class="chn">種目別</p><h1 class="ch1 sp-t"><span class="sp-pg">${pict(s.k)}</span><span class="sp-x">${s.x}</span>${s.ja.replace(/^(男子|女子)/,"")}<small>${s.en||""}</small></h1>
 <div class="kpis4 sp-k">${s.iy?`<div><b class="v">${n0(spIntl(s))}</b><span>留学生（D1・D2、2021-22年度）</span></div>
  <div><b class="v">${f1(sh)}<small>%</small></b><span>選手全体に占める留学生<br><em>D1だけなら ${f1(spD1Share(s))}%</em></span></div>
  <div><b class="v">${ch>0?"+":""}${ch}<small>%</small></b><span>5年での増減（<span class="nw">2016-17年度</span>から）</span></div>
  <div class="jpk"><b class="v">${jp}<small>人</small></b><span>日本出身（D1・D2、<span class="nw">2021-22年度</span>${s.jr?`、<span class="nw">${s.nc}か国・地域中</span> <span class="nw">${s.jr}位</span>`:""}）</span></div>`
  :`<div class="wide"><b class="v">—</b><span>${s.ja}は、NCAAの国別データ（2016-17〜2021-22年度）に含まれていません。${s.k==="w-wrestling"?"女子レスリングは2025-26年度からNCAAの選手権種目になりました。":"NCAAが「新しく育てる種目（Emerging Sports）」として扱っている種目です。"}</span></div>`}</div>
 ${dataKey(`この種目の日本出身は、NCAA集計では${jp!=null?jp+"人（2021-22年度、D1・D2）":"数字なし"}、名鑑では${dir.length}人（2026年12月、D1〜D3）です。上の「留学生の割合」も「出身国」の集計なので、データの章（在籍するD1の全選手、${NCY}年度）の割合とは数字が合いません。`)}
 <div class="stage" id="stage">
  <div class="stg-ctl">
   <div class="seg" role="tablist" aria-label="地図の切り替え"><button role="tab" aria-selected="${SPST.view==="w"}" data-sv="w"${s.iy?"":" disabled"}>世界から</button><button role="tab" aria-selected="${SPST.view==="u"}" data-sv="u">アメリカの中で</button><span class="segi" data-h="1" aria-hidden="true"></span></div>
   <div class="stg-opt" id="stgopt"></div>
  </div>
  <div class="stg-body"><div class="mapw" id="mapw"><div class="mapbox" id="mapbox"></div><canvas id="fx" aria-hidden="true"></canvas><div class="mlab" id="mlab"></div></div>
   <aside class="stg-side"><p class="stg-h" id="stgh"></p><ol class="rk" id="rk"></ol><p class="stg-note" id="stgn"></p></aside></div>
 </div>
 ${s.iy?`<h2 class="dh">日本出身の選手は、どう変わってきたか${DBG.old}</h2>
 <div class="grid g2"><div class="card"><h3>日本出身の人数（D1・D2）</h3><div class="cv" data-c="spjp" data-k="${k}" role="img" aria-label="日本出身の${s.ja}の選手の人数：${s.jp.map((n,i)=>`${YRS4[i]}年度 ${n}人`).join("、")}"></div></div>
 <div class="card"><h3>選手全体に占める留学生の割合</h3><div class="cv" data-c="spsh" data-k="${k}" role="img" aria-label="${s.ja}の選手に占める留学生の割合：${s.iy.map((_,i)=>`${YRS4[i]}年度 ${f1(spShare(s,i))}%`).join("、")}"></div></div></div>
 <p class="cite nokp">出典：NCAA「Country of Origin Spreadsheet」（2016-17〜2021-22年度、D1・D2。<a href="${STORY_SRC.coo[1]}" target="_blank" rel="noopener">Internet Archive 保存版</a>）。出身国（home country）で数えた人数で、D3は含みません。</p>`:""}
 <div id="sprec"></div>
 ${spAid(s)}
 ${/tennis|golf/.test(k)?`<section class="amt7"><h2 class="dh">大会の賞金を受け取っても、大丈夫？</h2>
 <p class="ans7"><b>答え</b><span>D1では、<b class="nw nokp">2026年8月以降に入学する人</b>は入学前の大会の賞金を<b>金額の上限なく</b>受け取れます（以前は実費まで、テニスは年1万ドルまで）。入学前にプロの代理人と契約しても、出場資格に影響しなくなりました。プロのチームから実費を超える報酬を受け取る場合は、いまは認められません（この制限もなくす案が、2027年1月に採決される予定です）。D2の入学前の規則は、2022-23年版の資料しか確認できていません。</span></p>
 <p class="body">出場した大会と、受け取った賞金・旅費の記録（日付・金額・大会名）を残しておくと、Eligibility Centerのアマチュア資格の確認のときに役立ちます。<button type="button" class="lnk sm" data-go="g-elig">出場資格のページで詳しく</button><button type="button" class="lnk sm" data-go="u-rules">これから変わる規則</button></p></section>`:""}
  ${typeof spTeams==="function"?spTeams(k):""}
 <h2 class="dh">名鑑に載っている日本出身選手<span class="h2n">${dir.length}人</span>${DBG.now}</h2>
 ${dir.length?`<p class="body">名鑑（公式ロスターに日本の学校・クラブでの競技歴の記載があり、12月5日に最新ロスターで確認できた人）のうち、${s.ja}の選手です。名前を押すと所属チームの情報が、右の「公式」を押すと大学公式のプロフィールが開きます。</p><div class="pgrid sm">${[...dir].sort((a,b)=>(a.st!=="cur")-(b.st!=="cur")||a.d.localeCompare(b.d)).map(jCard).join("")}</div>`:`<p class="body">名鑑には、${s.ja}の日本出身選手は載っていません。</p>`}
 ${s.iy?`<div class="note">上の地図とグラフの人数（NCAA集計、2021-22年度、D1・D2）と、この名鑑の人数（2026年12月、D1〜D3）は、数え方も年度もちがいます。名鑑の人数を、NCAA集計からの「増減」として読まないでください。</div>`:""}
 <h2 class="dh">${s.ja}で留学する前に、確かめること</h2>
 <ul class="ab-u sp-next">
  <li><button type="button" class="lnk sm" data-go="g-start">アメリカのスポーツ留学とは</button><br>大学への入り方の全体</li>
  <li><button type="button" class="lnk sm" data-go="g-elig">試合に出るための条件</button><br>高校の成績と、必要な科目</li>
  <li><button type="button" class="lnk sm" data-go="g-road">高1から渡米まで</button><br>いつ何をするか</li>
  <li><button type="button" class="lnk sm" data-go="m-aid">スポーツ奨学金</button><br>どこまで出るか、区分ごとのちがい</li>
  <li><button type="button" class="lnk sm" data-go="m-calc">自分で払う費用</button><br>大学と奨学金の条件から計算</li>
  <li><button type="button" class="lnk sm" data-go="g-choose">大学の選び方</button><br>くらべること、コーチに聞く質問</li>
  <li><button type="button" class="lnk sm" data-go="g-video">コーチに送る動画</button><br>長さ、入れるもの、英語のプロフィール</li>
 </ul>
 <nav class="pn" aria-label="種目の移動">${prev?`<button class="pv" data-go="sp-${prev.k}"><small>前の種目</small>${prev.ja}</button>`:`<button class="pv" data-go="sp"><small>もどる</small>種目一覧</button>`}${next?`<button class="nx" data-go="sp-${next.k}"><small>次の種目</small>${next.ja}</button>`:`<button class="nx" data-go="j-people"><small>次へ</small>先輩たち：選手名鑑</button>`}</nav>`}
SP4.forEach(s=>VIEWS["sp-"+s.k]=()=>spView(s.k));

 
CH.spjp=el=>{const s=SPK[el.dataset.k],[W,H]=svgOf(el,210),P={l:30,r:8,t:24,b:26},d=s.jp,mx=Math.max(4,Math.ceil(Math.max(...d)*1.2)),bw=(W-P.l-P.r)/d.length,ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 const st=mx>40?20:mx>16?5:mx>8?2:1;for(let v=0;v<=mx;v+=st)if(v%st===0&&(mx/st)<=6||v===0)g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-6,ys(v)+4,v,"end",MUT,11);
 d.forEach((v,i)=>{const x=P.l+i*bw+bw*.2,w=bw*.6,last=i===d.length-1;g+=`<rect class="vb" x="${x}" y="${ys(v)}" width="${w}" height="${Math.max(0,ys(0)-ys(v))}" rx="1" fill="${last?R:B}" data-tip="${YRS4[i]}年度：${v}人（D1 ${s.jpd[0][i]}・D2 ${s.jpd[1][i]}）"/>`+ax(x+w/2,H-8,yl(YRS4[i]),"middle",MUT,W<380?9.5:11)+((i===0||last)&&v?ax(x+w/2,ys(v)-6,v+"人","middle",INK,12):"")});
 el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};
CH.spsh=el=>{const s=SPK[el.dataset.k],[W,H]=svgOf(el,210),P={l:36,r:14,t:24,b:26},d=s.iy.map((_,i)=>spShare(s,i)),mx=Math.max(10,Math.ceil(Math.max(...d)/10)*10),xs=i=>P.l+i*(W-P.l-P.r)/(d.length-1),ys=v=>H-P.b-v/mx*(H-P.t-P.b);let g="";
 for(let v=0;v<=mx;v+=mx>40?20:10)g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(v)}" y2="${ys(v)}" stroke="${GRID}"/>`+ax(P.l-6,ys(v)+4,v+"%","end",MUT,11);
 if(mx>=20)g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${ys(20)}" y2="${ys(20)}" stroke="${R}" stroke-dasharray="4 4"/>`+ax(W-P.r,ys(20)-6,"法案の上限 20%（未成立）","end",R,11);
 g+=`<polyline class="ln" points="${d.map((v,i)=>`${xs(i)},${ys(v)}`).join(" ")}" fill="none" stroke="${B}" stroke-width="2.5" stroke-linejoin="round"/>`;
 const st=W>=420?tickStep(xs(1)-xs(0),tw("00-00",11)):d.length-1;d.forEach((v,i)=>{g+=`<circle cx="${xs(i)}" cy="${ys(v)}" r="${i===d.length-1?5:3}" fill="${i===d.length-1?B:"#fff"}" stroke="${B}" stroke-width="2"/><rect x="${xs(i)-14}" y="${P.t}" width="28" height="${H-P.t-P.b}" fill="transparent" data-tip="${YRS4[i]}年度：${f1(v)}%（留学生 ${n0(spIntl(s,i))}人／${n0(spAll(s,i))}人）"/>`;if(tickOn(i,d.length-1,st)||i===0)g+=axIn(W,xs(i),H-8,yl(YRS4[i]),"middle",MUT,11)});
 {const yl0=ys(d[d.length-1]),near=mx>=20&&Math.abs(yl0-12-(ys(20)-6))<16;g+=ax(xs(d.length-1)-(near?8:0),near?Math.min(yl0+20,H-P.b-4):yl0-12,f1(d[d.length-1])+"%","end",INK,13)}el.innerHTML=`<svg width="${W}" height="${H}">${g}</svg>`};

 
const FX={raf:0,arcs:[],vis:true,io:null,cv:null,ctx:null,sx:1,ox:0,oy:0,t0:0,dpr:1,
 start(cv,arcs,vb){this.stop();if(!MOTION()||!cv)return;this.cv=cv;this.ctx=cv.getContext("2d");this.arcs=arcs;this.vb=vb;this.t0=performance.now();this.size();
  this.io=new IntersectionObserver(es=>{this.vis=es[0].isIntersecting;if(this.vis)this.loop()});this.io.observe(cv);this.loop()},
 size(){const cv=this.cv;if(!cv)return;const r=cv.getBoundingClientRect();this.dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*this.dpr);cv.height=Math.round(r.height*this.dpr);this.sx=r.width/this.vb[2];this.ox=-this.vb[0]*this.sx;this.oy=-this.vb[1]*this.sx},
 loop(){if(this.raf||!this.cv)return;const tick=now=>{this.raf=0;if(!this.vis||document.hidden||!this.cv||!this.cv.isConnected)return;this.draw(now);this.raf=requestAnimationFrame(tick)};this.raf=requestAnimationFrame(tick)},
 draw(now){const c=this.ctx,T=(now-this.t0)/1000,d=this.dpr,s=this.sx*d,ox=this.ox*d,oy=this.oy*d;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);c.globalCompositeOperation="lighter";c.lineCap="round";
  for(const a of this.arcs){const rise=Math.min(1,Math.max(0,(T-a.delay)/1.2));if(rise<=0)continue;
   for(let k=0;k<a.n;k++){const t=((T-a.delay)/a.dur+k/a.n)%1;if(t<0)continue;const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,al=(t<.08?t/.08:t>.9?(1-t)/.1:1)*rise;
    const p=qpt(a.A,a.C,a.B,e),q=qpt(a.A,a.C,a.B,Math.max(0,e-.06));
    const x=p[0]*s+ox,y=p[1]*s+oy,x2=q[0]*s+ox,y2=q[1]*s+oy,g=c.createLinearGradient(x2,y2,x,y);g.addColorStop(0,a.col+"0)");g.addColorStop(1,a.col+(.85*al).toFixed(3)+")");
    c.strokeStyle=g;c.lineWidth=a.w*d;c.beginPath();c.moveTo(x2,y2);c.lineTo(x,y);c.stroke();
    c.fillStyle=a.col+(al).toFixed(3)+")";c.beginPath();c.arc(x,y,a.w*.9*d,0,6.2832);c.fill()}}},
 stop(){cancelAnimationFrame(this.raf);this.raf=0;if(this.io)this.io.disconnect();this.io=null;if(this.ctx&&this.cv){this.ctx.setTransform(1,0,0,1,0,0);this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}this.cv=null;this.arcs=[]}};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&FX.cv)FX.loop()});

 
const SEQ=["#cfe3f1","#b0d3ea","#8dbfe0","#67a8d5","#438fc6","#2876b1","#185d96","#0e4577"];
const seqC=(v,mx)=>v<=0?null:SEQ[Math.min(SEQ.length-1,Math.floor(Math.sqrt(v/mx)*(SEQ.length-.01)))];
const WVB=[110,40,850,440];
function spDivC(s){const L=SPST.yr==="2016"?Object.entries(s.c17).map(([k,n])=>[k,n,0,0]):s.c;return L.map(r=>[r[0],SPST.yr==="2016"||SPST.div==="all"?r[1]:SPST.div==="I"?r[2]:r[3]]).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1])}
function spOpts(s){const o=$("#stgopt");if(!o)return;
 o.innerHTML=SPST.view==="w"?`<div class="seg sm" role="group" aria-label="年度"><button aria-pressed="${SPST.yr==="2016"}" data-yr="2016">2016-17</button><button aria-pressed="${SPST.yr==="2021"}" data-yr="2021">2021-22</button><span class="segi" data-h="1" aria-hidden="true"></span></div>
  <div class="seg sm" role="group" aria-label="ディビジョン"><button aria-pressed="${SPST.div==="all"}" data-dv="all">D1・D2</button><button aria-pressed="${SPST.div==="I"}" data-dv="I"${SPST.yr==="2016"?" disabled":""}>D1</button><button aria-pressed="${SPST.div==="II"}" data-dv="II"${SPST.yr==="2016"?" disabled":""}>D2</button><span class="segi" data-h="1" aria-hidden="true"></span></div>`
  :`<div class="seg sm" role="group" aria-label="ディビジョン"><button aria-pressed="${SPST.udiv===""}" data-ud="">すべて</button><button aria-pressed="${SPST.udiv==="I"}" data-ud="I">D1</button><button aria-pressed="${SPST.udiv==="II"}" data-ud="II">D2</button><button aria-pressed="${SPST.udiv==="III"}" data-ud="III">D3</button><span class="segi" data-h="1" aria-hidden="true"></span></div>`;
 o.querySelectorAll(".seg").forEach(x=>slideInd(x,true))}

 
function spWorld(s,anim){const box=$("#mapbox"),G=GW,hub=G.hub;if(!box)return;
 if(box.dataset.m!=="w"){box.dataset.m="w";box.innerHTML=`<svg viewBox="${WVB.join(" ")}" role="img" aria-label="${s.ja}の留学生の出身国の地図"><defs><radialGradient id="hubg"><stop offset="0" stop-color="#7fe3ff" stop-opacity=".9"/><stop offset="1" stop-color="#7fe3ff" stop-opacity="0"/></radialGradient><filter id="glw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs><path class="w-sph" d="${G.sphere}"/><path class="w-grat" d="${G.grat}"/><g class="w-c">${Object.entries(G.c).map(([a,d])=>`<path d="${d}" data-a="${a}"/>`).join("")}</g><g class="arcs"></g><g class="dots"></g><circle class="hubg" cx="${hub[0]}" cy="${hub[1]}" r="34" fill="url(#hubg)"/><circle class="hub" cx="${hub[0]}" cy="${hub[1]}" r="4.5"/></svg>`;
  FXresize()}
 const svg=box.querySelector("svg"),L=spDivC(s),mx=L.length?L[0][1]:1,tot=L.reduce((a,r)=>a+r[1],0),by=Object.fromEntries(L);
  
 const fill={};L.forEach(([k,n])=>{const a=CT4[k]&&CT4[k][3];if(a)fill[a]=(fill[a]||0)+n});const fmx=Math.max(1,...Object.values(fill));
 svg.querySelectorAll(".w-c path").forEach(p=>{const a=p.dataset.a,v=fill[a]||0,c=a==="JPN"&&v?"#ff4b3e":seqC(v,fmx);p.style.fill=c||"";p.classList.toggle("on",!!v);const nm=Object.keys(by).filter(k=>CT4[k]&&CT4[k][3]===a);if(v)p.dataset.tip=`${nm.map(k=>CT4[k][0]).join("・")}：${n0(v)}人`;else delete p.dataset.tip;if(v)p.dataset.k=nm[0];else delete p.dataset.k});
 const ga=svg.querySelector(".arcs"),gd=svg.querySelector(".dots");ga.innerHTML="";gd.innerHTML="";
 const top=L.slice(0,innerWidth<700?14:22);if(by.JAPAN&&!top.find(r=>r[0]==="JAPAN"))top.push(["JAPAN",by.JAPAN]);
 const arcs=[];
 top.slice().reverse().forEach(([k,v],j)=>{const i=top.length-1-j,c=CT4[k];if(!c)return;const A=[c[1],c[2]],C=ctrl(A,hub,.24),sc=Math.sqrt(v/mx),jp=k==="JAPAN";
  const p=mk("path",{d:`M${A[0]},${A[1]} Q${C[0]},${C[1]} ${hub[0]},${hub[1]}`},"warc"+(jp?" jp":""));p.style.strokeWidth=(.6+3.4*sc).toFixed(2);p.dataset.k=k;ga.appendChild(p);
  if(anim&&MOTION()){p.setAttribute("pathLength","1");p.style.strokeDasharray=1;p.style.strokeDashoffset=1;p.style.transition=`stroke-dashoffset 1.3s cubic-bezier(.2,.7,.2,1) ${(i*.05).toFixed(2)}s`;{const q=p;requestAnimationFrame(()=>requestAnimationFrame(()=>q.style.strokeDashoffset=0))}}
  const d=mk("circle",{cx:A[0],cy:A[1],r:(1.8+3.4*sc).toFixed(1)},"wdot"+(jp?" jp":""));d.dataset.k=k;d.dataset.tip=`${c[0]}：${n0(v)}人`;gd.appendChild(d);
  arcs.push({A,B:hub,C,n:Math.max(1,Math.round(1+4*sc)),w:(.9+1.6*sc),dur:2.6+(1-sc)*1.6,delay:anim?.4+i*.05:0,col:jp?"rgba(229,72,61,":"rgba(21,151,214,"})});
 svg.querySelector(".w-c").classList.toggle("fade",true);
  
 const show=L.slice(0,15);if(by.JAPAN&&!show.find(r=>r[0]==="JAPAN"))show.push(["JAPAN",by.JAPAN]);
 $("#stgh").innerHTML=`${DBG.old}${SPST.yr==="2016"?"2016-17":"2021-22"}年度・${SPST.div==="all"?"D1・D2":"D"+(SPST.div==="I"?1:2)}<b>${n0(tot)}<small>人</small></b><span class="nwr">${L.length}か国・地域から</span>`;
 $("#rk").innerHTML=show.map(([k,v])=>{const r=L.findIndex(x=>x[0]===k)+1,c=CT4[k];return `<li data-k="${k}" class="${k==="JAPAN"?"jp":""}"><span class="rn">${r}</span><span class="cn">${c?c[0]:k}</span><span class="rb"><i style="--w:${(v/mx*100).toFixed(1)}%"></i></span><b>${n0(v)}</b></li>`}).join("");
 const j22=by.JAPAN||0;$("#stgn").innerHTML=j22?`日本は<b>${L.findIndex(x=>x[0]==="JAPAN")+1}位</b>（${j22}人）。赤い線が日本からの流れです。`:`この年度・区分では、日本出身の選手はいません。`;
 FX.start($("#fx"),arcs,WVB);spLabels(L.slice(0,innerWidth<700?5:8))}
 
function spLabels(L){const lab=$("#mlab"),w=$("#mapw");if(!lab||!w)return;lab.innerHTML="";const W=w.clientWidth,H=W*WVB[3]/WVB[2],px=p=>[(p[0]-WVB[0])/WVB[2]*W,(p[1]-WVB[1])/WVB[3]*H],placed=[];
 L.forEach(([k,v])=>{const c=CT4[k];if(!c)return;const p=px([c[1],c[2]]),fs=W<560?10.5:13,w2=Math.max(c[0].length*fs*1.05,String(v).length*fs*.7)+8,h=fs*3.1,rt=p[0]+w2+8>W,b=rt?[p[0]-w2-8,p[1]-h/2,p[0]-2,p[1]+h/2]:[p[0]+2,p[1]-h/2,p[0]+w2+8,p[1]+h/2];
  if(b[1]<0||b[3]>H||placed.some(q=>!(b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3])))return;placed.push(b);
  const s=document.createElement("span");s.className="ml in"+(rt?" rt":"")+(k==="JAPAN"?" jp":"");s.style.left=(p[0]/W*100)+"%";s.style.top=(p[1]/H*100)+"%";s.innerHTML=`<b>${c[0]}</b>${n0(v)}人`;s.dataset.k=k;lab.appendChild(s)})}

 
const UVB=[-30,-10,1035,640];
function spUS(s,anim){const box=$("#mapbox"),G=GU;if(!box)return;
 if(box.dataset.m!=="u"){box.dataset.m="u";box.innerHTML=`<svg viewBox="${UVB.join(" ")}" role="img" aria-label="${s.ja}の日本出身選手がいる大学の地図"><defs><radialGradient id="sg"><stop offset="0" stop-color="#ff6a5a" stop-opacity=".85"/><stop offset="1" stop-color="#ff6a5a" stop-opacity="0"/></radialGradient></defs><path class="u-nat" d="${G.nation}"/><path class="u-mesh" d="${G.mesh}"/><g class="u-all">${Object.entries(SCH).map(([id,p])=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.6" class="d${p[2]}"/>`).join("")}</g><g class="arcs"></g><g class="dots"></g><text class="u-jp" x="-22" y="250">日本から</text></svg>`;FXresize()}
 const svg=box.querySelector("svg"),dir=spDir(s).filter(a=>!SPST.udiv||a.d===SPST.udiv),by={};
 dir.forEach(a=>{const k=ASCH[a.i];(by[k]=by[k]||[]).push(a)});
 const L=Object.entries(by).sort((a,b)=>b[1].length-a[1].length),mx=L.length?L[0][1].length:1,src=[-24,262];
 svg.querySelectorAll(".u-all circle").forEach(c=>c.classList.toggle("off",!!SPST.udiv&&!c.classList.contains("d"+SPST.udiv)));
 const ga=svg.querySelector(".arcs"),gd=svg.querySelector(".dots");ga.innerHTML="";gd.innerHTML="";const arcs=[];
 L.forEach(([k,as],i)=>{const p=SCH[k];if(!p)return;const B=[p[0],p[1]],C=ctrl(src,B,.18),sc=Math.sqrt(as.length/mx);
  const pa=mk("path",{d:`M${src[0]},${src[1]} Q${C[0]},${C[1]} ${B[0]},${B[1]}`},"uarc");pa.dataset.k=k;ga.appendChild(pa);
  if(anim&&MOTION()){pa.setAttribute("pathLength","1");pa.style.strokeDasharray=1;pa.style.strokeDashoffset=1;pa.style.transition=`stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1) ${Math.min(1.2,i*.02).toFixed(2)}s`;{const q=pa;requestAnimationFrame(()=>requestAnimationFrame(()=>q.style.strokeDashoffset=0))}}
  const nm=SCHN[k]||"";gd.insertAdjacentHTML("beforeend",`<circle class="ug" cx="${B[0]}" cy="${B[1]}" r="${(9+10*sc).toFixed(1)}" fill="url(#sg)"/><circle class="ud" cx="${B[0]}" cy="${B[1]}" r="${(2.6+3.4*sc).toFixed(1)}" data-k="${k}" data-tip="${nm.replace(/"/g,"&quot;")}：${as.length}人（${as.map(a=>a.n).join("、")}）"/>`);
  arcs.push({A:src,B,C,n:Math.max(1,Math.round(as.length/mx*3)),w:1.1+1.2*sc,dur:3.2,delay:anim?.3+Math.min(1.2,i*.02):0,col:"rgba(229,72,61,"})});
 const nsch=L.length;$("#stgh").innerHTML=`${DBG.now}名鑑の日本出身選手（2026年）${SPST.udiv?"・D"+{I:1,II:2,III:3}[SPST.udiv]:""}<b>${dir.length}<small>人</small></b><span class="nwr">${nsch}校に在籍</span>`;
 $("#rk").innerHTML=L.slice(0,15).map(([k,as],i)=>`<li data-k="${k}"><span class="rn">${i+1}</span><span class="cn">${SCHN[k]||""}</span><span class="rb"><i style="--w:${(as.length/mx*100).toFixed(1)}%"></i></span><b>${as.length}</b></li>`).join("")||`<li class="none">該当する選手はいません</li>`;
 $("#stgn").innerHTML=`淡い点はNCAAの全加盟校（${Object.keys(SCH).length}校、位置は米教育省IPEDS）。${nsch>15?`上位15校を表示しています。`:""}`;
 $("#mlab").innerHTML="";FX.start($("#fx"),arcs,UVB)}
function FXresize(){const w=$("#mapw");if(!w)return;const vb=SPST.view==="w"?WVB:UVB;w.style.aspectRatio=`${vb[2]} / ${vb[3]}`;FX.vb=vb;FX.size()}
let SPRO=null;
function spSetup(){const k=(document.body.dataset.route||"").replace(/^sp-/,"");const s=SPK[k];if(!s)return;
 if(SPST.k!==k){SPST.k=k;SPST.yr="2021";SPST.div="all";SPST.udiv="";SPST.view=s.iy?"w":"u"}
 const st=$("#stage");st.querySelectorAll("[data-sv]").forEach(b=>b.setAttribute("aria-selected",b.dataset.sv===SPST.view));slideInd(st.querySelector(".seg"),true);
 spOpts(s);spDraw(true);spRecruit(s);
 if(SPRO)SPRO.disconnect();let w0=0;SPRO=new ResizeObserver(()=>{const w=$("#mapw");if(!w||w.clientWidth===w0)return;w0=w.clientWidth;FXresize();if(SPST.view==="w")spLabels(spDivC(s).slice(0,innerWidth<700?5:8))});SPRO.observe($("#mapw"));
 linkHover($("#stage"))}
function spDraw(anim){const s=SPK[SPST.k];if(!s)return;FXresize();const mb=$("#mapbox");
 if(anim&&MOTION()&&mb.dataset.m&&mb.dataset.m!==SPST.view){mb.animate([{opacity:0,transform:"scale(.985)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16,1,.3,1)"})}
 SPST.view==="w"?spWorld(s,anim):spUS(s,anim);
 $("#rk").querySelectorAll("li").forEach((li,i)=>{if(MOTION())li.animate([{opacity:0,transform:"translateX(10px)"},{opacity:1,transform:"none"}],{duration:420,delay:i*24,easing:EASE,fill:"backwards"})})}
document.addEventListener("click",e=>{const sv=e.target.closest("[data-sv]"),yr=e.target.closest("[data-yr]"),dv=e.target.closest("[data-dv]"),ud=e.target.closest("[data-ud]"),so=e.target.closest("[data-spo]");
 const press=b=>{b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute(x.getAttribute("role")==="tab"?"aria-selected":"aria-pressed",x===b));slideInd(b.parentNode)};
 if(sv&&!sv.disabled){if(SPST.view===sv.dataset.sv)return;SPST.view=sv.dataset.sv;press(sv);spOpts(SPK[SPST.k]);spDraw(true)}
 else if(yr){SPST.yr=yr.dataset.yr;if(SPST.yr==="2016")SPST.div="all";spOpts(SPK[SPST.k]);spDraw(true)}
 else if(dv&&!dv.disabled){SPST.div=dv.dataset.dv;press(dv);spDraw(true)}
 else if(ud){SPST.udiv=ud.dataset.ud;press(ud);spDraw(true)}
 else if(so){press(so);spSort(so.dataset.spo)}});

 
const H_SCH=(()=>{const by={};ATH.forEach(a=>{const k=ASCH[a.i];(by[k]=by[k]||[]).push(a)});return Object.entries(by).sort((a,b)=>b[1].length-a[1].length)})();
const H_FACES=(()=>{const L=ATH.filter(a=>a.st==="cur");const out=[];const step=Math.max(1,Math.floor(L.length/36));for(let i=0;i<L.length&&out.length<36;i+=step)out.push(L[i]);return out})();
const PVB=[150,92,470,178];
 
const KV_PH=[["hero1","競う","全米の大学リーグで"],["campus2","学ぶ","アメリカの大学で"],["graduation","卒業する","学位を取る"]];
VIEWS.home=()=>{const S=JSUM,jp22=JPC[1][AY],jp17=JPC[1][0],tenis=jpGet(ASIA.jp22,"Women's Tennis");
 const tick=[[`${S.records}人`,"最新ロスターで確認できた日本出身の選手（2026年12月5日）"],[`${(jp22/jp17).toFixed(1)}倍`,`日本出身の選手は${jp17}人から${jp22}人に（NCAA集計、2016-17→2021-22年度、D1・D2）`],[`${H_SCH.length}校`,"日本出身の選手がいる大学"],[`${tenis}人`,"日本出身の女子テニス選手（NCAA集計、2021-22年度、種目別で最多）"],[`${n0(D1L[0])}人`,"D1の留学生（"+NCY+"年度）"],[`${S.nat}人`,"名鑑のうち日本国籍が確認できた選手"]];
 const kp=phOf("stadium1"),ratio=(jp22/jp17).toFixed(1);
 return `<section class="kv7 bleed" id="hhero" aria-labelledby="kvh">
 <picture class="kv7-ph"><source media="(max-width:760px)" srcset="img/kv/kv_m.webp"><img src="img/kv/kv_l.webp" alt="大学のフットボール場（写真をモノクロに加工）" width="2000" height="1250" fetchpriority="high" decoding="async"></picture>
 <div class="kv7-in">
  <p class="kv7-eb"><span>アメリカの大学へのスポーツ留学</span><span>日本の高校生と保護者様へ</span></p>
  <h1 class="kv7-h" id="kvh"><span><span>海を越えて、</span></span><span><span>プレーする。</span></span></h1>
  <p class="kv7-lead">アメリカの大学で、スポーツも、勉強も。<br class="pc">そのために必要なことを、日本語で、<span class="nw">裏付けを持って</span>まとめています。</p>
  <div class="kv7-cta"><button type="button" class="btn7 pri" data-kvs>条件を入れて調べる</button><button type="button" class="btn7 ghost" data-go="j-people">先輩${S.records}人を見る</button>${typeof PROS!=="undefined"?`<button type="button" class="btn7 ghost" data-go="j-pros">プロ・日本代表の先輩</button>`:""}</div>
 </div>
 <dl class="kv7-st">
  <div><dt>日本出身の<wbr>選手</dt><dd><b>${S.records}</b>人</dd><small>最新ロスターで確認、2026年12月5日</small></div>
  <div><dt>その<wbr>選手がいる<wbr>大学</dt><dd><b>${H_SCH.length}</b>校</dd><small>D1・D2・D3</small></div>
  <div><dt>日本出身の<wbr>選手の<wbr>増え方</dt><dd><b>${ratio}</b>倍</dd><small>NCAA集計、2016-17→2021-22年度</small></div>
 </dl>
 <p class="kv7-cred">${kp?phCred(kp).replace("（縮小・トリミング）","（縮小・トリミング・モノクロに加工）"):""}　※NCAA・各大学の公式サイトではありません。</p>
</section>
<section class="hq" aria-labelledby="hqh"><div class="hq-in"><h2 id="hqh">知りたいことから、探す</h2>
 <button type="button" class="hq-s" data-srch=""><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><span>サイト内を検索<small class="hq-sx">（奨学金、OPT、大学名、選手名…）</small></span></button>
 <div class="hq-g"><button type="button" data-go="g-start"><b>スポーツ留学って、なに？</b><span>はじめての方へ ›</span></button><button type="button" data-go="g-road"><b>いつ、何をする？</b><span>道のり ›</span></button><button type="button" data-go="g-elig"><b>成績（GPA）は足りる？</b><span>出場資格 ›</span></button><button type="button" data-go="m-calc"><b>いくらかかる？</b><span>費用の計算 ›</span></button><button type="button" data-go="m-aid"><b>奨学金はもらえる？</b><span>奨学金 ›</span></button><button type="button" data-go="g-work"><b>ビザで働ける？</b><span>学生ビザで働く ›</span></button><button type="button" data-go="me-years"><b>あと何年プレーできる？</b><span>残りの出場期間 ›</span></button><button type="button" data-go="g-cal"><b>コーチといつ話せる？</b><span>解禁日 ›</span></button></div><p class="hq-ix"><button type="button" class="lnk0" data-go="c-index">言葉の索引（五十音順）から探す ›</button></p></div></section>
<section class="hs7" id="hsearch" aria-labelledby="hs7h"><div class="hs7-in">
 <div class="hs7-t"><h2 id="hs7h">まず、あなたのことを教えてください。</h2><p>種目と卒業年から、コーチと連絡できるようになる日、いまやること、同じ種目の先輩が分かります。</p>
  <p class="hs7-what"><b>NCAA</b>　全米大学体育協会。大学はD1・D2・D3に分かれ、D1・D2には競技の奨学金があります。</p></div>
 <form class="hs7-f" data-hsearch aria-label="あなたの条件で探す">
  <label><span>種目</span><span class="sel"><select data-hs="sp">${pfSpOpts()}</select></span></label>
  <label><span>高校を卒業する年</span><span class="sel"><select data-hs="gy">${gyOpts()}</select></span></label>
  <label><span>いまの段階</span><span class="sel"><select data-hs="st">${STAGES.map(([k,t])=>`<option value="${k}"${k===PROF.st?" selected":""}>${t}</option>`).join("")}</select></span></label>
  <fieldset class="hs7-dv"><legend>目指す区分（いくつでも。最初はすべて）</legend>${DVS.map(([k,t])=>`<label><input type="checkbox" data-hsdv="${k}"${pfHas(k)?" checked":""}><span>${t}</span></label>`).join("")}</fieldset>
  <button type="submit" class="btn7 pri lg">あなたのプランを見る</button>
 </form>
 <nav class="hs7-q" aria-label="よく使うページ"><button type="button" data-go="g-road">進学までの道のり</button><button type="button" data-go="g-elig">成績の基準と計算</button><button type="button" data-go="me-years">残りの出場期間</button><button type="button" data-go="m-calc">費用の計算</button><button type="button" data-go="u-news">最新ニュース</button></nav>
</div></section>
`+`
<section class="h-news bleed-l" id="hnews"><div class="hn-in"><div class="hn-h"><h2 class="sec-h dk">いま、何が起きている？</h2><p>規則の改正や議会の動きを、定期的に確かめて載せています。</p><div class="hn-b"><button class="lnk" data-go="u-news">ニュースをすべて見る</button><button class="lnk" data-go="u-rules">来年度から変わる規則</button></div></div>
 <ul class="nl hn-l">${[...NEWS.items].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4).map(newsLi).join("")}</ul></div></section>
<section class="h-pac bleed" id="hpac">
 <div class="hp-in">
  <div class="hp-txt"><p class="sec-over">先輩｜行き先</p><h2 class="sec-h">先輩は、どこの大学にいる？</h2>
  <p class="ans"><b>答え</b><span>日本出身の${S.records}人が、全米${H_SCH.length}の大学に</span></p>
  <p>赤い光は、日本から名鑑の選手がいるアメリカの大学へ向かっています。最も多いのは${SCHN[H_SCH[0][0]]}の${H_SCH[0][1].length}人。カリフォルニアからニューヨーク、ハワイまで、全米に広がっています。</p>
  <div class="hp-k"><div><b class="v">${S.div.I}</b><span>D1</span></div><div><b class="v">${S.div.II}</b><span>D2</span></div><div><b class="v">${S.div.III}</b><span>D3</span></div></div>
  <button class="lnk" data-go="j-people">選手名鑑を開く</button></div>
  <div class="hp-map"><div class="mapw" id="pacw"><div class="mapbox" id="pacbox"></div><canvas id="fx" aria-hidden="true"></canvas><div class="mlab" id="paclab"></div></div><p class="hp-cap">位置＝各大学のキャンパス（米教育省 IPEDS）。人数＝2026年11月の名鑑（D1〜D3）。</p></div>
 </div>
</section>
<section class="h-road bleed-l">
 <p class="sec-over dk">進学ガイド</p><h2 class="sec-h dk">進学までに、何を知っておく？</h2>
 ${gMap()}
</section>
<section class="h-sports bleed">
 <div class="hs-in"><p class="sec-over dk">種目</p><h2 class="sec-h dk">種目ごとに、留学生はどれくらい？</h2>
 <p class="hs-l">${SP4.length}種目それぞれに、留学生の出身国と、日本出身の選手がいる大学の地図があります。</p>
 ${spTable(SPORD.filter(s=>s.iy).slice(0,12))}
 <button class="lnk lt" data-go="sp">${SP4.length}種目をすべて見る</button></div>
</section>
<section class="h-faces bleed">
 <div class="hf-h"><h2 class="sec-h dk">どんな先輩がいる？</h2><p>公式ロスターに載っている日本出身の選手です。名前を押すと、大学公式のプロフィールが開きます。</p></div>
 <div class="hf-strip"><div class="hf-t">${[0,1].map(r=>`<div class="hf-r"${r?' aria-hidden="true"':""}>${H_FACES.map(a=>`<a class="hf" href="${a.u}" target="_blank" rel="noopener"${r?' tabindex="-1"':""} aria-label="${a.n}（${a.s}）の大学公式プロフィール"><span><b>${a.n}</b>${a.s}</span></a>`).join("")}</div>`).join("")}</div></div>
 <button class="lnk lt" data-go="j-people">${S.records}人の名鑑を見る</button>
</section>
${typeof PROS!=="undefined"?`<section class="h-pros bleed">
 <div class="hpr-in"><h2 class="sec-h dk">NCAAから、<wbr>プロや<wbr><span class="nw">日本代表に</span><wbr><span class="nw">なれる？</span></h2>
 <p class="ans"><b>答え</b><span>日本で育った${PROS.p.length}人が、NCAAを経てプロや日本代表に</span></p>
 <p class="hpr-l">NBA、MLB、NFL、MLS、ヨーロッパのリーグ、日本のBリーグやWEリーグ、そしてオリンピックや世界選手権の日本代表へ。日本からアメリカの大学、そして世界への道のりを、地図で見られます。</p>
 <ul class="prl">${["rui-hachimura","rintaro-sasaki","kansei-matsuzawa","airi-miyabe"].map(i=>PROS.p.find(p=>p.i===i)).filter(Boolean).map(proCard).join("")}</ul>
 ${proHomeFind()}
 <button class="lnk" data-go="j-pros">${PROS.p.length}人の道のりを見る</button>
 <div class="hpr-more"><button type="button" data-go="j-careers"><small>コーチ・スポーツの仕事・会社・起業</small><b>アスリート以外の道に進んだ先輩${typeof CARS!=="undefined"?` ${CARS.p.length}人`:""}</b></button><button type="button" data-go="j-orgs"><small>出身の高校・クラブから</small><b>どの高校から、どの大学へ</b></button><button type="button" data-go="me-board"><small>目標・志望校・次にやること</small><b>わたしの進捗</b></button></div></div></section>`:""}
<section class="h-learn bleed-l">
<h2 class="sec-h dk">留学先で、何が壁になる？</h2>
 <p class="hl-l">言葉、孤独、文化の違い、コーチとの関係。留学生アスリートの適応について、査読付きの学術誌に載った研究から学べます。</p>
 <div class="hl-grid" id="hlgrid"></div>
 <button class="lnk" data-go="l-top">留学生活</button>
</section>
<section class="h-bill bleed">
 <div class="hb-in"><p class="sec-over dk">20%法案</p><h2 class="sec-h two dk"><span class="nw">20%法案は、</span><br><span class="nw">いまどうなっている？</span></h2><p class="ans"><b>答え</b><span>各チームの留学生を<em>20%</em>までにする案を加えた法案が、12月15日に米下院を、12月20日に米上院を通りました（<span class="nw">71対27</span>）。大統領が署名すると成立します。1月1日の時点ではまだ署名しておらず、1月4日（米国時間）に署名式の予定です</span></p>
 <p>成立しても、適用は2029-30年度からです。ただし、すでに在籍している選手を外す定めは見当たらず、いまの高1・高2・高3も対象になる可能性があります。進学を考える人に関係する点を、一次資料で確かめました。</p>
 <div class="h-cta"><button class="b1" data-go="b-now">20%法案の現状<small>1月1日時点</small></button><button class="b2" data-go="d-growth">データで読む（全7章）</button></div></div>
</section>${typeof teamHome==="function"?teamHome():""}`};

 
function homeSetup(){const h=$("#hhero");if(!h)return;
 const img=h.querySelector(".kv7-ph img"),on=()=>h.classList.add("on");if(!MOT()||PRE0)h.classList.add("on","still");else if(!img||img.complete)requestAnimationFrame(on);else{img.addEventListener("load",on,{once:true});setTimeout(on,900)}
 if(typeof hlCards==="function")hlCards();
  
 const w=$("#pacw");if(!w)return;w.style.aspectRatio=`${PVB[2]} / ${PVB[3]}`;const io=new IntersectionObserver(E=>{if(E.some(e=>e.isIntersecting)){io.disconnect();pacMap()}},{rootMargin:"800px 0px"});io.observe(w)}
function pacMap(){const box=$("#pacbox"),w=$("#pacw");if(!box)return;const G=GW,J=G.jpn;w.style.aspectRatio=`${PVB[2]} / ${PVB[3]}`;
 const mx=H_SCH[0][1].length;let dots="",arcs=[];
 H_SCH.forEach(([k,as],i)=>{const p=G.sw[k];if(!p)return;const sc=Math.sqrt(as.length/mx),C=ctrl(J,p,.32);dots+=`<circle class="pd" cx="${p[0]}" cy="${p[1]}" r="${(.7+1.9*sc).toFixed(2)}" data-tip="${(SCHN[k]||"").replace(/"/g,"&quot;")}：${as.length}人"/>`;
  arcs.push({A:J,B:p,C,n:as.length>3?2:1,w:.55+.9*sc,dur:3.6+((i*37)%17)/10,delay:.6+((i*53)%40)/20,col:"rgba(255,98,82,"})});
 box.innerHTML=`<svg viewBox="${PVB.join(" ")}" role="img" aria-label="日本から、日本出身の選手がいるアメリカの${H_SCH.length}の大学へ向かう線の地図"><defs><radialGradient id="jg"><stop offset="0" stop-color="#ff5a48" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a48" stop-opacity="0"/></radialGradient></defs><path class="w-grat" d="${G.grat}"/><g class="p-land">${Object.entries(G.c).map(([a,d])=>`<path d="${d}"${a==="JPN"?' class="jp"':a==="USA"?' class="us"':""}/>`).join("")}</g><g class="p-arc">${arcs.map(a=>`<path d="M${a.A[0]},${a.A[1]} Q${a.C[0].toFixed(1)},${a.C[1].toFixed(1)} ${a.B[0]},${a.B[1]}"/>`).join("")}</g><g>${dots}</g><circle cx="${J[0]}" cy="${J[1]}" r="14" fill="url(#jg)"/><circle class="pj" cx="${J[0]}" cy="${J[1]}" r="2.6"/></svg>`;
 const lab=$("#paclab"),pos=(p,t,c)=>`<span class="pl ${c}" style="left:${((p[0]-PVB[0])/PVB[2]*100).toFixed(2)}%;top:${((p[1]-PVB[1])/PVB[3]*100).toFixed(2)}%">${t}</span>`;
 lab.innerHTML=pos(J,"日本","jp")+pos(G.hub,"アメリカ","us")+pos([330,170],"太平洋","sea");
 FX.start($("#fx"),arcs,PVB);let w0=0;const ro=new ResizeObserver(()=>{if(w.clientWidth===w0)return;w0=w.clientWidth;FX.vb=PVB;FX.size()});ro.observe(w);ROs.push(ro);
 if(MOT()){box.querySelectorAll(".p-arc path").forEach((p,i)=>{p.setAttribute("pathLength","1");p.style.strokeDasharray=1;p.style.strokeDashoffset=1;p.style.transition=`stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1) ${(.2+(i%40)*.03).toFixed(2)}s`});
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();box.querySelectorAll(".p-arc path").forEach(p=>p.style.strokeDashoffset=0)}},{threshold:.25});io.observe(box)}}
document.addEventListener("click",e=>{const s=e.target.closest("[data-scroll]");if(s){const t=$(s.dataset.scroll);t&&t.scrollIntoView({behavior:MOT()?"smooth":"auto"})}});
 
document.addEventListener("click",e=>{if(!e.target.closest("[data-kvs]"))return;const s=$("#hsearch");if(!s)return;const hd=$("#hdr"),y=s.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:0);scrollTo({top:y,behavior:MOT()?"smooth":"auto"});setTimeout(()=>{const f=s.querySelector("select");if(f)f.focus({preventScroll:true})},MOT()?600:0)});



const GMAP=[
 ["しくみを知る",[["g-suisen","スポーツ推薦"],["g-offer","オファーと署名"],["g-compare","日本の大学とくらべる"],["g-div","D1・D2・D3"],["g-naia","NAIA"],["g-juco","短大から行く"],["g-transfer","編入・単位"],["g-late","卒業後・社会人から"],["g-hs","高校から行く"]]],
 ["準備を始める",[["g-road","高1からの道のり"],["g-elig","成績と出場資格"],["g-eng","英語の点数"],["g-engup","英語が足りないとき"],["g-choose","大学の選び方"],["g-area","地域と気候"],["g-major","スポーツを学ぶ"],["g-ivy","難関大学とスポーツ"]]],
 ["コーチに連絡する",[["g-cal","コーチと話せる日"],["g-mail","英語のメール"],["g-call","コーチとの面談"],["g-visit","大学の見学"],["g-video","動画の作り方"],["g-tryout","トライアウト"],["g-camp","短期留学・キャンプ"]]],
 ["手続きをする",[["g-reg","NCAAへの登録"],["g-apply","大学への出願"],["g-docs","英文の書類"],["g-visa","ビザ・お金"],["g-depart","渡米の準備"]]],
 ["お金を調べる",[["m-calc","費用の計算"],["m-cost","大学ごとの学費"],["m-save","費用をおさえる"],["m-aid","運動部の奨学金"],["m-jpaid","日本の奨学金"]]],
 ["入学後を知る",[["g-week","選手の1週間"],["g-care","けがと保険"],["g-drug","薬とサプリ"],["g-life","寮と生活"],["g-trouble","うまくいかないとき"],["g-work","学生ビザで働く"],["g-nil","留学生のNIL"],["g-after","卒業したあと"]]],
 ["立場から読む",[["g-parent","保護者の方へ"],["g-teach","先生・指導者へ"],["g-women","女子選手の方へ"],["g-junior","中学生の方へ"]]],
 ["疑問を調べる",[["g-agent","エージェントは必要？"],["g-faq","よくある質問"],["g-terms","用語集"]]]];
const gMap=()=>`<div class="gm">${GMAP.map(([t,L])=>`<div class="gm-r"><h3>${t}</h3><ul>${L.map(([r,n])=>`<li><button type="button" data-go="${r}">${n}</button></li>`).join("")}</ul></div>`).join("")}</div>`;



const GSRC={
 np:["Nixon Peabody「Federal court vacates DHS rule replacing duration of status」（2026年11月17日・二次情報）","https://www.nixonpeabody.com/insights/alerts/2026/11/17/federal-court-vacates-dhs-rule-replacing-duration-of-status-for-f-j-and-i-nonimmigrants"],
 cbsa:["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],
 intl:["NCAA「2026-27 Guide to International Academic Standards」","http://fs.ncaa.org/Docs/eligibility_center/International_Information/International_Guide.pdf"],
 japan:["NCAA 国際基準ガイド「Japan」（2026年9月版）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/Japan.pdf"],
 intlpage:["NCAA「International Student-Athletes」","https://www.ncaa.org/eligibility-center/initial-eligibility-requirements/international-student-athletes/"],
 reg:["NCAA Eligibility Center「Register」","https://www.ncaa.org/eligibility-center/register/"],
 pre:["NCAA「DI Preenrollment Athletics Eligibility FAQs」（2026年4月）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/ECMIP/Amateurism_Certification/DI_Eligibility_FAQs.pdf"],
 age:["NCAA「Division I and II Age-Based Eligibility Rules」","https://www.ncaa.org/eligibility-center/division-i-and-division-ii-age-based-eligibility-rules/"],
 age1:["NCAA「Division I adopts age-based eligibility model」（2026年6月23日）","https://www.ncaa.org/division-i-adopts-age-based-eligibility-model/"],
 age2:["NCAA「Division II adopts age-based eligibility model」（2026年8月5日）","https://www.ncaa.org/news/division-ii-adopts-age-based-eligibility-model/"],
 age3:["NCAA「Division III Presidents Council takes no position…」（2026年10月28日）","https://www.ncaa.org/news/division-iii-presidents-council-takes-no-position-on-the-age-based-eligibility-proposal/"],
 lsdbi:["NCAA 規則データベース LSDBi（D1 Bylaw 12・13・14・17。2026年12月5日閲覧）","https://web3.ncaa.org/lsdbi/"],
 cal:["NCAA 2026-27 リクルートカレンダー（競技別PDF）","https://ncaaorg.s3.amazonaws.com/?prefix=compliance/recruiting/calendar/2026-27/"],
 d2cal:["NCAA「DII Recruiting Guide 2026-27」","https://ncaaorg.s3.amazonaws.com/compliance/recruiting/calendar/2026-27/2026-27D2REC_RecGuide.pdf"],
 visit:["NCAA「Official and Unofficial Visits 101」（2026年2月）","https://ncaaorg.s3.amazonaws.com/compliance/d1/D1Comp_Visits101.pdf"],
 nli:["NCAA（2024年10月9日）：NLIを書面の奨学金オファーに置き換え","http://www.ncaa.org/media-center-di-council-approves-changes-to-notification-of-transfer-windows-in-basketball-football/"],
 saf:["NCAA「Scholarships and Financial Aid」","https://www.ncaa.org/student-athletes/scholarships-and-financial-aid/"],
 roster:["NCAA「DI Board formally adopts changes to roster limits」（2025年6月23日）","http://www.ncaa.org/media-center-di-board-of-directors-formally-adopts-changes-to-roster-limits/"],
 baker:["NCAA「A Letter from NCAA President Charlie Baker」（2025年6月6日）","https://www.ncaa.org/news/2025/6/6/media-center-a-letter-from-ncaa-president-charlie-baker.aspx"],
 four:["NCAA「Four-Year College Transfers」","https://www.ncaa.org/eligibility-center/transfer-rules-and-eligibility/four-year-college-transfers/"],
 setchi:["大学設置基準（e-Gov法令検索）","https://laws.e-gov.go.jp/law/331M50000080028"],
 cfr600:["34 CFR 600.2（米国の credit hour の定義）","https://www.law.cornell.edu/cfr/text/34/600.2"],
 cfr214:["8 CFR 214.2(f)（F-1学生の就労）","https://www.law.cornell.edu/cfr/text/8/214.2"],
 sits:["Study in the States（DHS、2026年7月）","https://studyinthestates.dhs.gov/2026/07/dhs-publishes-final-rule-establishing-a-fixed-time-period-of-admission-and-an-extension-of"],
 jl:["Jackson Lewis（2026年9月16日、法律事務所の解説）","https://www.globalimmigrationblog.com/2026/09/federal-court-blocks-dhs-f-1-j-1-fixed-period-admission-rule-curricular-practical-training-restrictions-remain/"],
 tcu:["TCU 留学生センター「Name, Image, and Likeness」","https://internationalservices.tcu.edu/name-image-and-likeness-nil/"],
 naiapr:["NAIA「Prospective Student-Athletes」","https://www.naia.org/student-athletes/prospective/"],
 naia:["NAIA「Guide for the International Student-Athlete」","https://www.naia.org/wp-content/uploads/2026/05/naia_ec_guide_international_students.pdf"],
 tr24:["NCAA「Division I Board of Directors ratifies transfer, NIL rule changes」（2024年4月22日）","https://www.ncaa.org/news/media-center-division-i-board-of-directors-ratifies-transfer-nil-rule-changes/"],
 pcsab:["NCAA「DI Board of Directors takes first steps toward implementing PCSA」（2026年12月28日）","https://www.ncaa.org/news/di-board-of-directors-takes-first-steps-toward-implementing-pcsa/"],
 espn28:["ESPN「How the Protect College Sports Act affects the transfer portal」（2026年12月28日）","https://www.espn.com/college-football/story/_/id/50896663/transfer-portal-protect-college-sports-act-affects"],
 pcsa:["Collegiate Water Polo Association「NCAA Releases Additional Clarification Information…」（NCAA提供の文章を掲載、2026年12月23日）","https://collegiatewaterpolo.org/national-collegiate-athletic-association-releases-additional-clarification-information-for-protect-college-sports-act/"],
 nic:["NIC-Japan（大学改革支援・学位授与機構）「日本の高等教育機関」","https://www.nicjp.niad.ac.jp/en/japanese-system/hei.html"]};
Object.assign(STORY_SRC,Object.fromEntries(Object.entries(GSRC).map(([k,v])=>["g_"+k,v])));
const gcite=(...ks)=>cite(...ks.map(k=>"g_"+k));
 
const CF_T={p:"NCAAなどの一次資料で確認",d:"一次資料をもとにした、このサイト独自の推定。Eligibility Centerなどに自身で確認が必要",s:"報道・法律事務所などの二次情報のみ",u:"一次資料に明記がない"},CF_L={p:"一次資料",d:"独自推定・自身で要確認",s:"二次情報",u:"明記なし"};
const CF_IC=`<svg class="cf-ic" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5H2.5v7h7v-2M7 2.5h2.5V5M9.5 2.5 5.5 6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const conf=(t,c,k)=>{const lab=t||CF_L[c],src=[].concat(k||[]).map(x=>typeof STORY_SRC!=="undefined"&&STORY_SRC[x]).filter(Boolean)[0];
 return src?`<a class="cf cf-${c} cf-a" href="${src[1]}" target="_blank" rel="noopener" title="${CF_T[c]}。出典：${src[0].replace(/"/g,"&quot;")}（新しいタブで開きます）">${lab}${CF_IC}</a>`:`<button type="button" class="cf cf-${c} cf-b" data-cfjump title="${CF_T[c]}。押すと、このページの出典の一覧へ移ります">${lab}</button>`};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-cfjump]");if(!b)return;const root=b.closest("dialog")||document.getElementById("main")||document;const L=[...root.querySelectorAll(".cite")];if(!L.length)return;
 const t=L.find(x=>b.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING)||L[L.length-1];t.scrollIntoView({block:"center",behavior:typeof MOT==="function"&&MOT()?"smooth":"auto"});t.classList.remove("cite-hi");void t.offsetWidth;t.classList.add("cite-hi");t.setAttribute("tabindex","-1");t.focus({preventScroll:true})});

 
 
const TODAY=(d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()))(new Date());
let GY=(()=>{try{const v=+localStorage.getItem("beyond_gy");if(v>=2016&&v<=2032)return v}catch(e){}return 2029})();
const GRADE_OF=g=>({2027:"高3",2028:"高2",2029:"高1",2030:"中3",2031:"中2",2032:"中1"})[g]||(g<2027?"卒業ずみ":"");
function setGY(v){GY=+v;try{localStorage.setItem("beyond_gy",GY)}catch(e){}document.querySelectorAll("[data-gyr]").forEach(el=>{const f=GYR[el.dataset.gyr];if(f){f(el);if(typeof phrases==="function")phrases(el)}});document.querySelectorAll(".gysel button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.gy===GY))}
const GYR={};
const gySel=past=>`<div class="gysel${past?" past":""}" role="group" aria-label="高校を卒業する年（した年）">${(past?[2021,2022,2023,2024,2025,2026,2027,2028]:[2027,2028,2029,2030,2031]).map(y=>`<button data-gy="${y}" aria-pressed="${y===GY}"><b>${y}年3月</b><small>${y<=2026?"卒業ずみ":"いま"+GRADE_OF(y)}</small></button>`).join("")}</div>`;

 
const nthWd=(y,m,wd,n)=>{const d=new Date(y,m-1,1);const off=(wd-d.getDay()+7)%7;return new Date(y,m-1,1+off+7*(n-1))};
const laborDay=y=>nthWd(y,9,1,1);
const R_={
 mail:"メール・電話・資料（コーチから）",contact:"対面での接触（学校の外で）",ov:"公式訪問（大学の費用で）",offer:"書面の奨学金オファー"};
const GEN={mail:[6,15,-2],contact:[8,1,-2],ov:[8,1,-2],offer:[8,1,-1]};
const REC={
 baseball:{mail:[8,1,-2],contact:[9,1,-2],ov:[9,1,-2],offer:[8,1,-1],n:"2026年6月に改正。"},
 "m-basketball":{mail:[6,15,-2],contact:["米国の高校の新学年の始業日",null,-2,"t"],ov:[8,1,-2],offer:[8,1,-1],n:"コーチは選手からの電話をいつでも受けられます。7月は、入学を約束した選手を除き非公式訪問ができません。"},
 "w-basketball":{mail:[6,1,-2],contact:[9,1,-1],ov:[1,1,-1],offer:[8,1,-1],n:"対面での接触は高3の9月から、学校か自宅に限られます。7月の評価期間はすべての連絡が禁止です。"},
 football:{mail:[6,15,-2,"u"],contact:[1,1,-1],ov:[4,1,-1],offer:[11,15,-1],n:"メール・電話は、規則に例外がないため一般の日付（6月15日）と読めますが、NCSAは9月1日としており食い違っています。公式訪問は高3の4月1日〜6月の最終水曜日前の日曜日、その後は高3の9月1日から。"},
 "m-icehockey":{mail:[1,1,-2],contact:[8,1,-2],ov:[8,1,-2],offer:[8,1,-1],n:"口頭でのオファーも、高2の8月1日より前は禁止です。"},
 "w-icehockey":{mail:[y=>{const d=laborDay(y);d.setDate(d.getDate()+1);return d},null,-2],contact:[y=>nthWd(y,9,1,3),null,-2],ov:[y=>nthWd(y,9,1,3),null,-2],offer:[8,1,-1],n:"2026年10月7日に採択された新しい日付です（レイバーデー翌日の火曜日、9月第3月曜日）。"},
 "w-lacrosse":{mail:[9,1,-2],contact:[9,1,-2],ov:[9,1,-2],offer:[8,1,-1],n:"解禁は米東部時間の正午。高2の間の対面接触は学校か自宅に限られます。2026年8月から。"},
 "m-lacrosse":{mail:[y=>{const d=laborDay(y);d.setDate(d.getDate()+2);return d},null,-2],contact:[y=>{const d=laborDay(y);d.setDate(d.getDate()+2);return d},null,-2],ov:[y=>{const d=laborDay(y);d.setDate(d.getDate()+2);return d},null,-2],offer:[8,1,-1],n:"レイバーデー翌々日の水曜日、午前7時に解禁。高2の間の対面接触は学校か自宅に限られます。2026年8月から。"},
 softball:{mail:[9,1,-2],contact:[9,1,-2],ov:[9,1,-2],offer:[8,1,-1],n:"解禁は米中部時間の午後1時。キャンプの規則では中1から対象になります。2026年6月に改正。"},
 track:{mail:[6,15,-2],contact:[6,15,-2],ov:[8,1,-2],offer:[8,1,-1],n:"対面での接触を6月15日に早める改正が2026年10月7日に採択されました。室内・屋外の陸上競技とクロスカントリーで共通です。"},
 "w-bowling":{mail:[6,15,-2],contact:[7,5,-2],ov:[8,1,-2],offer:[8,1,-1],n:"2026年6月に改正。"},
 "m-wrestling":g=>g>=2028?{mail:[4,1,-1],contact:[6,15,-1],ov:[8,15,-1],offer:[8,1,-1],n:"2028年8月以降に入学する選手から、解禁が大きく遅くなりました（2026年4月採択）。"}:{...GEN,n:"2028年8月より前に入学する選手には、一般の日付が当てはまります。"}};
const RECK=k=>({"m-track":"track","w-track":"track","m-xc":"track","w-xc":"track"})[k]||k;
const recOf=(k,g=GY)=>{const r=REC[RECK(k)];return typeof r==="function"?r(g):r||{...GEN}};
const pad=n=>String(n).padStart(2,"0");
function recDate(spec,g){if(!spec)return null;const[m,d,off]=spec;const y=g+off;if(typeof m==="function")return m(y);if(typeof m==="string")return null;return new Date(y,m-1,d)}
const fmtD=d=>`${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`;
const jpGrade=(d,g)=>{const ay=d.getMonth()>=3?d.getFullYear():d.getFullYear()-1,yrs=g-1-ay;return yrs===0?"高3":yrs===1?"高2":yrs===2?"高1":yrs===3?"中3":yrs===4?"中2":yrs===5?"中1":yrs<0?"卒業後":"小学生"};
function recCell(spec,g){if(!spec)return"—";if(typeof spec[0]==="string")return`<b>${spec[0]}</b><small>${g+spec[2]}年の夏〜秋（高2）</small>`;const d=recDate(spec,g),past=d<=TODAY;return`<b>${fmtD(d)}</b><small>${jpGrade(d,g)}${past?"・解禁ずみ":""}${spec[3]==="u"?"・要確認":""}</small>`}
 
const signDate=(k,g)=>k==="football"?{e:(()=>{const d=nthWd(g-1,12,6,1);d.setDate(d.getDate()-3);return d})(),r:nthWd(g,2,3,1)}:{e:nthWd(g-1,11,3,2)};
 
const ROSTER={"m-soccer":28,"w-soccer":28,"w-tennis":10,"m-tennis":10,"m-golf":9,"w-golf":9,baseball:34,softball:25,"m-basketball":15,"w-basketball":15,"w-volleyball":18,"m-volleyball":18,"w-beach":19,"m-track":45,"w-track":45,"m-xc":17,"w-xc":17,"m-swim":30,"w-swim":30,football:105,"m-wrestling":30,"w-wrestling":30,"m-icehockey":26,"w-icehockey":26,"m-lacrosse":48,"w-lacrosse":38,"w-fieldhockey":27,"w-rowing":68,"m-fencing":24,"w-fencing":24,"m-gymnastics":20,"w-gymnastics":20,"m-waterpolo":24,"w-waterpolo":24,"m-skiing":16,"w-skiing":16,rifle:12,"w-bowling":11,"w-flag":25,equestrian:50};



const CALD={
 football:["アメフト（FBS）","d0801-0831 e0901-1129 d1130-1231 q0101-0113 c0114-0131 d0201-0228 q0301-0328 c0329-0523 d0524-0602 q0603-0627 d0628-0731"],
 "m-basketball":["男子バスケットボール","d0801-0819 q0820-0908 c0909-0430 d1109-1112 d1224-1226 d0401-0408 q0501-0630 d0509-0509 e0514-0516 d0526-0606 e0611-0613 d0619-0620 e0625-0627 d0701-0731 e0708-0711 e0715-0718 q0719-0725"],
 "w-basketball":["女子バスケットボール","q0801-0831 s0810-0816 c0901-0930 e1001-0228 d1224-1226 c0301-0331 d0401-0405 q0406-0731 d0422-0422 e0423-0425 d0426-0426 s0503-0509 d0513-0513 e0514-0516 d0517-0517 d0616-0616 e0617-0619 d0620-0620 d0708-0708 e0709-0712 d0713-0713 d0722-0722 e0723-0726 d0727-0727"],
 baseball:["野球","c0801-0816 q0817-0910 c0911-1011 q1012-0228 d1109-1112 s1124-1129 s1222-1227 d0107-0110 c0301-0731 d0531-0607 d0619-0621 d0703-0705"],
 softball:["ソフトボール","c0801-0809 e0810-1122 d0828-0903 d1109-1112 q1123-0102 s1125-1129 d1209-1212 s1222-1226 s1231-0102 e0103-0531 d0601-0611 c0612-0731"],
 "w-volleyball":["女子バレーボール","q0801-0831 c0901-1130 d1109-1112 q1201-0131 d1217-0101 c0201-0531 q0601-0731 c0625-0628 c0702-0705"],
 "w-beach":["女子ビーチバレー","c0801-1206 d1109-1112 e1207-1215 d1216-1231 e0101-0115 c0116-0430 e0501-0504 d0505-0509 e0510-0528 c0529-0731"],
 "m-golf":["男子ゴルフ","c0801-1125 d1109-1112 d1126-1129 q1130-1222 d1208-1210 d1223-0101 c0102-0731"],
 "m-lacrosse":["男子ラクロス","c0801-0803 q0804-0810 d0811-0831 c0901-1122 d1109-1112 d1123-1129 q1130-1223 d1209-1213 d1224-0103 c0104-0118 q0119-0228 c0301-0527 d0528-0531 c0601-0731 d0701-0710"],
 "w-lacrosse":["女子ラクロス","s0801-0814 q0815-0827 d0828-0903 c0904-1130 d1109-1112 d1118-1120 s1124-1129 c1201-1230 s1222-1226 s1231-0102 c0103-0527 d0528-0530 c0531-0610 e0611-0731 d0702-0706"],
 track:["陸上競技・クロスカントリー","c0801-1213 d1109-1112 d1121-1121 d1214-1226 c1227-0731 d0312-0313 d0609-0612"],
 "w-fieldhockey":["フィールドホッケー","u0801-0731 q1220-1223 s1224-0101"],
 "w-golf":["女子ゴルフ","u0801-0731 d1109-1112 d1126-1129 d1208-1210 d1224-1227"],
 "w-gymnastics":["女子体操","u0801-0731 d1109-1112 s1126-1129 d1201-1230 d0414-0418 d0511-0513 q0517-0523 d0601-0615"],
 "w-rowing":["女子ボート","u0801-0731 d1109-1112 s1222-0102"],
 "m-icehockey":["男子アイスホッケー","u0801-0731 d1109-1112 d0407-0411"],
 "w-icehockey":["女子アイスホッケー","u0801-0731 d1109-1112 d0318-0322 q0426-0531"],
 "m-soccer":["男子サッカー","u0801-0731 d1109-1112 d1211-1214 q1223-1225"],
 "w-soccer":["女子サッカー","u0801-0731 d0801-0811 d1109-1112 d1216-0106 d0728-0731"],
 swim:["競泳・飛込","u0801-0731 s0817-0823 d1109-1112 s1218-0107 s0207-0220"],
 "m-wrestling":["男子レスリング","u0801-0731 d1109-1112 s1224-1226 s0316-0321 d0726-0731"],
 "w-wrestling":["女子レスリング","u0801-0731 d1109-1112 d0726-0731"],
 other:["そのほかの種目（共通）","u0801-0731 d1109-1112"]};
const CALK=k=>({"m-track":"track","w-track":"track","m-xc":"track","w-xc":"track","m-swim":"swim","w-swim":"swim"})[k]||(CALD[k]?k:"other");
const CTY={c:["接触可","コーチが学校の外で会って話せる"],e:["評価のみ","試合や練習を見られるが、学校の外で話してはいけない"],q:["静穏","大学のキャンパス内でだけ会える"],d:["禁止","対面で会うことも、見に行くことも、訪問もできない（電話・メッセージは可）"],s:["全面停止","連絡・訪問・SNSの反応を含め、リクルート活動がすべて止まる"],u:["指定なし","カレンダーに期間の指定がない日"]};
const C0=new Date(2026,7,1),C1=new Date(2027,7,1),CSPAN=(C1-C0)/864e5;
function calSegs(str){const day=new Array(Math.round(CSPAN)).fill("u");str.split(" ").forEach(t=>{const ty=t[0],a=t.slice(1,5),b=t.slice(6,10);const toD=s=>{const m=+s.slice(0,2),d=+s.slice(2);return new Date(m>=8?2026:2027,m-1,d)};const i0=Math.round((toD(a)-C0)/864e5),i1=Math.round((toD(b)-C0)/864e5);for(let i=i0;i<=i1&&i<day.length;i++)day[i]=ty});
 const segs=[];day.forEach((t,i)=>{const l=segs[segs.length-1];if(l&&l.t===t)l.n++;else segs.push({t,i,n:1})});return segs}
const dOf=i=>{const d=new Date(C0);d.setDate(d.getDate()+i);return d};
const md=d=>`${d.getMonth()+1}/${d.getDate()}`;
function calStrip(k,lab){const[nm,str]=CALD[k],segs=calSegs(str);return`<div class="cal-r"><span class="cal-n">${lab||nm}</span><div class="cal-b" role="img" aria-label="${nm}の2026-27年度リクルートカレンダー">${segs.map(s=>`<i class="ct-${s.t}" style="left:${(s.i/CSPAN*100).toFixed(3)}%;width:${(s.n/CSPAN*100).toFixed(3)}%" data-tip="${md(dOf(s.i))}${s.n>1?"〜"+md(dOf(s.i+s.n-1)):""}：${CTY[s.t][0]}（${CTY[s.t][1]}）"></i>`).join("")}<b class="cal-now" style="left:${((TODAY-C0)/864e5/CSPAN*100).toFixed(2)}%" aria-hidden="true"></b></div></div>`}
const calAxis=()=>`<div class="cal-r cal-ax" aria-hidden="true"><span class="cal-n"></span><div class="cal-b">${[8,9,10,11,12,1,2,3,4,5,6,7].map((m,i)=>`<span class="cal-m" style="left:${(((new Date(m>=8?2026:2027,m-1,15))-C0)/864e5/CSPAN*100).toFixed(2)}%">${m}<small>月</small></span>`).join("")}<span class="cal-nl" style="left:${((TODAY-C0)/864e5/CSPAN*100).toFixed(2)}%">今日</span></div></div>`;
const calLegend=()=>`<div class="cal-lg">${Object.entries(CTY).map(([t,v])=>`<span><i class="ct-${t}"></i>${v[0]}</span>`).join("")}</div>`;

 
function spRecruit(s){const el=$("#sprec");if(!el)return;el.dataset.gyr="sp";el.dataset.k=s.k;GYR.sp(el);if(typeof phrases==="function")phrases(el)}
GYR.sp=el=>{const k=el.dataset.k,s=SPK[k],r=recOf(k),sg=signDate(k,GY),ck=CALK(k);
 el.innerHTML=`<h2>${s.ja}：コーチと話せるのはいつから</h2>
 <p class="body">D1の規則（2026年12月5日時点）を、高校を卒業する年に当てはめました。日本の学年は、同じ年に卒業する米国の学年に合わせた目安です。</p>
 ${gySel()}
 <div class="rq4">${["mail","contact","ov","offer"].map((f,i)=>`<div class="rq" style="--i:${i}"><span class="rq-k">${R_[f]}</span>${recCell(r[f],GY)}</div>`).join("")}</div>
 <div class="rqn">${r.n?`<p>${r.n}</p>`:""}<p>署名できる最初の日：<b>${fmtD(sg.e)}</b>${sg.r?`（早期）、<b>${fmtD(sg.r)}</b>（通常）`:""}。D1では2024年に「National Letter of Intent」が廃止され、書面の奨学金オファーと、和解にもとづく報酬の契約に署名する形になりました。D1のロスター（登録人数）の上限：<b>${ROSTER[k]||"—"}人</b>${k.endsWith("track")?"（室内・屋外それぞれ）":k==="w-flag"?"（2027-28年度から）":""}（和解に参加した学校）。</p>
 <p>D2はメール・電話がいつでも可能で、対面での接触と公式訪問は高2の6月15日から。D3は高1の修了後から対面で接触でき、運動部の奨学金はありません。</p></div>
 <div class="calw"><h3>2026-27年度のD1カレンダー</h3>${calAxis()}${calStrip(ck,ck==="other"?s.ja:null)}${calLegend()}${ck==="other"||CALD[ck][1].startsWith("u")?`<p class="cal-x">この種目は「そのほかのD1種目」の共通カレンダーに入っています。カレンダーに指定のない日は、色を付けていません。</p>`:""}</div>
 <button class="lnk" data-go="g-cal">全種目のカレンダーと規則を見る</button>
 <button class="lnk" data-go="g-mail">コーチへの英語のメールの例文</button>
 ${gcite("lsdbi","cal")}`};

 
const CLK={bm:6,plan:"a",n:1};
function clockCalc(){const G=GY,bm=CLK.bm; 
 const AYo=d=>d.getMonth()>=7?d.getFullYear():d.getFullYear()-1;
 const turn19=new Date(bm>=4?G:G+1,bm-1,15),ageAY=turn19<new Date(turn19.getFullYear(),8,1)?turn19.getFullYear():turn19.getFullYear()+1;
 let enr,us;if(CLK.plan==="a"){enr=new Date(G,7,15);us=enr}else if(CLK.plan==="b"){enr=new Date(G+1,7,15);us=enr}else{enr=new Date(G,3,1);us=new Date(G+CLK.n,7,15)}
 const startAY=Math.min(ageAY,AYo(enr)),usAY=AYo(us),left=Math.max(0,startAY+5-usAY);
 return{turn19,ageStart:new Date(ageAY,7,1),enr,us,start:new Date(startAY,7,1),end:new Date(startAY+5,7,1),left,trig:AYo(enr)<=ageAY?"入学":"19歳"}}
GYR.clock=el=>{const c=clockCalc(),Y0=GY-1,Y1=GY+7,X=d=>((d-new Date(Y0,0,1))/(new Date(Y1,0,1)-new Date(Y0,0,1))*100).toFixed(2);
 const lost=5-c.left;
 el.innerHTML=`<div class="clk-tl" role="img" aria-label="5年の出場期間の図">
  ${[...Array(Y1-Y0)].map((_,i)=>`<span class="clk-y" style="left:${X(new Date(Y0+i,0,1))}%">${Y0+i}</span>`).join("")}
  <i class="clk-hs" style="left:0;width:${X(new Date(GY,2,31))}%"><em>高校</em></i>
  ${CLK.plan==="c"?`<i class="clk-jp" style="left:${X(c.enr)}%;width:${(X(c.us)-X(c.enr)).toFixed(2)}%"><em>日本の大学</em></i>`:""}
  ${CLK.plan==="b"?`<i class="clk-gap" style="left:${X(new Date(GY,3,1))}%;width:${(X(c.us)-X(new Date(GY,3,1))).toFixed(2)}%"><em>1年空ける</em></i>`:""}
  <i class="clk-win" style="left:${X(c.start)}%;width:${(X(c.end)-X(c.start)).toFixed(2)}%"></i>
  <i class="clk-us${c.left>0?"":" zero"}" style="left:${X(c.us)}%;width:${Math.max(0,X(c.end)-X(c.us)).toFixed(2)}%"><em data-s="${c.left>0?"米国でプレー":"米国：なし"}">${c.left>0?"米国でプレーできる期間":"米国でプレーできる期間：なし"}</em></i>
  <b class="clk-pin" style="left:${X(c.turn19)}%"><span>19歳</span></b>
 </div>

 <div class="clk-out"><div><span>5年の数え始め</span><b>${c.start.getFullYear()}-${String(c.start.getFullYear()+1).slice(2)}年度から</b><small>${c.trig==="入学"?(CLK.plan==="c"?`日本の大学への入学（${c.enr.getFullYear()}年4月）。4月の入学を、その年の7月に終わる年度の1年目と数えた場合`:"大学へのフルタイム入学"):"19歳の誕生日のあとの年度の始まり"}</small></div>
 <div class="${lost>0?"warn":"ok"}"><span>米国で使える期間</span><b>${c.left}年</b><small>${lost>0?`5年のうち${lost}年を米国の外で使う`:"5年をすべて米国で使える"}</small></div></div>`;requestAnimationFrame(()=>clkFit(el))};
 
function clkFit(el){const tl=el.querySelector(".clk-tl");if(!tl)return;const W=tl.clientWidth;
 tl.querySelectorAll(":scope>i").forEach(bar=>{const em=bar.querySelector("em");if(!em)return;bar.classList.remove("lo","lol","lor");
  if(!em.dataset.f)em.dataset.f=em.textContent;const T=[em.dataset.f].concat(em.dataset.s?[em.dataset.s]:[]);
  const L=parseFloat(bar.style.left)/100*W,B=parseFloat(bar.style.width)/100*W;
  const fits=t=>{em.textContent=t;return em.scrollWidth};
   
  for(const t of T){if(fits(t)+12<=B)return}
  for(const t of T){if(L+B+6+fits(t)<=W){bar.classList.add("lo","lor");return}}
  for(const t of T){if(L-6-fits(t)>=0){bar.classList.add("lo","lol");return}}
  em.textContent=T[T.length-1];bar.classList.add("lo",L>W-L-B?"lol":"lor")})}
window.addEventListener("resize",()=>document.querySelectorAll('[data-gyr="clock"]').forEach(clkFit));

 
const GPA={v:3.6};
GYR.gpa=el=>{const v=GPA.v,g=v-1,ok1=g>=2.3-1e-9,ok2=g>=2.2-1e-9;
 el.innerHTML=`<div class="gp-g"><div class="gp-bar"><i style="width:${(g/4*100).toFixed(1)}%"></i><b style="left:${2.3/4*100}%" class="t1">D1 2.3</b><b style="left:${2.2/4*100}%" class="t2">D2 2.2</b></div>
 <div class="gp-o"><div><span>コア科目のGPA（目安）</span><b class="v">${g.toFixed(2)}</b></div><div class="${ok1?"ok":"ng"}"><span>D1（2.3以上）</span><b>${ok1?"クリア":`あと${(2.3-g).toFixed(1)}`}</b></div><div class="${ok2?"ok":"ng"}"><span>D2（2.2以上）</span><b>${ok2?"クリア":`あと${(2.2-g).toFixed(1)}`}</b></div></div></div>`};

 
const gHead=(n,t,lead)=>`<p class="chn">${n}</p><h1 class="ch1">${t}</h1><p class="body">${lead}</p>`;
const gNext=()=>nextBtn();

 
const ROAD=[
 ["中2まで","最初の準備","g-elig",[["NCAAの無料アカウントを作る","NCAAは「9年生（日本の中3）が始まる前」の登録をすすめています。まずは無料の Profile Page で十分です。","p"],["中3からの成績が審査される","NCAAは中3と高1〜3の4年分の成績を見ます。主要科目の評定は、中3から積み上がっていきます。","p"]]],
 ["中3〜高1","成績と英語の土台","g-elig",[["主要5教科の評定を落とさない","D1はコア科目16単位でGPA 2.3以上。日本の評定に直すと、コア科目の評定平均（NCAAの単位で重みをつけたもの）で3.3以上です（NCAAの点数＝評定−1）。","d"],["英語の試験は大学ごとの入学要件","NCAAの出場資格に英語の試験はありません。TOEFLなどは、各大学の入学に必要です。","p"],["競技の記録と映像をためる","コーチが最初に見るのは映像と記録です。試合の全編と、短く編集したものの両方を用意します。",""]]],
 ["高2","コーチと話せるようになる","g-cal",[["6月15日：D1の多くの種目でメール・電話が解禁","野球・ソフトボール・ラクロスなど、種目によって日付が違います。D2は対面での接触と公式訪問も、この日から。","p"],["8月1日：D1の対面接触・公式訪問が解禁（多くの種目）","公式訪問の前に、成績の提出、Eligibility Centerへの登録、大学の照会リストへの登載が必要です。","p"],["スカウトされたら、有料の認定アカウントに切り替える","登録料は留学生170ドル（2026年7月時点。2026-27年版ガイドには金額の記載なし）。","p"]]],
 ["高3","オファーと出願","g-cal",[["8月1日：書面の奨学金オファーが出せるようになる","アメリカンフットボールは11月15日から。","p"],["11月第2水曜日：署名できる最初の日","2026-27年度は11月11日。D1は2024年にNational Letter of Intentを廃止し、書面のオファーへの署名に変わりました。","p"],["大学への出願、英語の試験のスコア","入学の許可は、NCAAの資格認定とは別に、大学が出します。","p"]]],
 ["3月 卒業","書類を整える","g-elig",[["卒業証書と成績を、学校から直接NCAAへ","生徒本人がメールで送った成績や翻訳は受け付けられません。英訳は一語ずつの逐語訳が必要です。","p"],["4月1日から：最終のアマチュア資格の認定を申請","秋に入学する人は4月1日以降に申請できます。","p"],["I-20を受け取り、F-1ビザを申請","大学が発行するI-20をもとに、学生ビザを申請します。","g-visa"]]],
 ["8月 入学","5年の時計が動き出す","g-elig",[["フルタイムで入学した学期から、5年の出場期間が始まる","2027年秋以降の入学者は、D1・D2で年齢ベースの新しいルールだけが使われます。","p"],["1年空けると、生まれ月によっては出場できる期間が短くなることがある","4〜8月生まれは、卒業した年の秋に19歳の時計が動き出します。","d"]]]];
VIEWS["g-road"]=()=>`${gHead("01｜進学までの道のり","高1から渡米まで、<br>いつ何をするか","日本の3月卒業から、アメリカの8月入学まで。NCAAの規則が決めている日付を、日本の学年に置き換えました。いま何年生かを選ぶと、次にやることが光ります。")}
 ${gySel()}
 <ol class="road" id="road" data-gyr="road">${ROAD.map((r,i)=>`<li class="rd-st" data-i="${i}" style="--i:${i}"><div class="rd-dot" aria-hidden="true"><i></i></div><div class="rd-c"><p class="rd-g">${r[0]}<span>${r[1]}</span></p><ul>${r[3].map(x=>`<li><b>${x[0]}</b><span>${x[1]}${x[2]&&x[2].length===1?" "+conf("",x[2]):""}</span></li>`).join("")}</ul><button class="lnk sm" data-go="${r[2]}">${RT[r[2]].jp}をくわしく</button></div></li>`).join("")}<i class="road-ln" aria-hidden="true"><i></i></i></ol>
 <div class="note">日本の学年は、同じ年に卒業する米国の学年（9〜12年生）と並べた目安です。NCAAの一部の規則には、南半球などの学年暦向けの例外がありますが、日本の4月始まりが当てはまるかは書かれていません。志望校のコンプライアンス担当に確認してください。</div>
 ${APP_ON()?`<div class="app-in"><h3>自分の予定表は、無料の会員登録をすると見られます</h3><p>卒業する年・種目・目指す区分に合わせて、入学までの予定を日付の順に出します。</p>
 <p><a class="ab-btn" href="${SITE_CFG.app}signup?from=timeline">登録して自分の予定表を見る</a></p><p class="mut2">登録できるのは高校1年生からです。もう登録した人は<a href="${SITE_CFG.app}login?next=/me/timeline">ログイン</a>へ。</p></div>`:""}
 ${gcite("cbsa","japan","lsdbi","age")}${gNext()}`;
GYR.road=el=>{const now=({2027:3,2028:2,2029:1,2030:1,2031:0,2032:0})[GY];el.querySelectorAll(".rd-st").forEach((li,i)=>{li.classList.toggle("past",i<now);li.classList.toggle("now",i===now)});const ln=el.querySelector(".road-ln i");if(ln){const st=el.querySelectorAll(".rd-st")[now];ln.style.height=st?`${st.offsetTop+28}px`:"0"}};

 
const CORE=[["英語・国語",4,3],["数学",3,2],["理科",2,2],["英語・国語・数学・理科の追加",1,3],["社会",2,2],["そのほか（外国語・宗教・哲学など）",4,4]];
VIEWS["g-elig"]=()=>`${gHead("02｜出場資格","NCAAで試合に出るための、<br>3つの条件","成績（コア科目とGPA）、高校の卒業、アマチュア資格。日本の高校の成績がどう換算されるかは、NCAAの「日本」のページに書かれています。")}
 <p class="ans7"><b>答え</b><span>D1は、<b>中3から高3まで</b>のコア科目16単位で、GPA 2.3以上（コア科目の評定だけの平均で<b class="nw nokp">3.3以上</b>。調査書の「評定平均値」とは別の数字です）。D2はGPA 2.2以上（同じく3.2以上）。ここでの「単位」は日本の単位数ではなく、<b>1年間の<span class="nw nokp">授業を1</span></b>（理科・社会は0.5）と数えます。<button type="button" class="lnk sm" data-gcjump>あなたの評定で計算する</button></span></p>
 <div class="kpis4 g-k"><div><b class="v">16<small>単位</small></b><span>コア科目（D1・D2）</span></div><div><b class="v">2.3</b><span>D1のコアGPA（D2は2.2）</span></div><div><b class="v">4<small>年分</small></b><span>審査される成績（中3〜高3）</span></div><div><b class="v">0</b><span>SAT・ACTの要件（2023年に撤廃）</span></div></div>
 <h2>コア科目16単位の内訳</h2>
 <div class="core2">${[["D1",1],["D2",2]].map(([d,c])=>`<div class="core"><h3>${d}<small>GPA ${c===1?"2.3":"2.2"}以上</small></h3><div class="core-t" aria-hidden="true">${CORE.flatMap((x,j)=>Array(x[c]).fill(j)).map((j,i)=>`<i class="cc${j}" style="--i:${i}"></i>`).join("")}</div><ul>${CORE.map((x,j)=>`<li><i class="cc${j}"></i>${x[0]}<b>${x[c]}</b></li>`).join("")}</ul></div>`).join("")}</div>
 <p class="body">D1には「7学期目までに10科目」という規則（10/7ルール）がありますが、<b>海外の成績だけの生徒には適用されません</b>${conf("","p","g_intl")}。その代わり、16科目は高校の卒業予定日までに終える必要があります。D3には共通の学業基準がなく、各大学が決めます。</p>
 <h2>日本の評定は、どう換算されるか</h2>
 <div class="grid"><div class="card"><h3>5段階の評定 → アメリカのGPA</h3><div class="cv5">${[[5,"A",4],[4,"B",3],[3,"C",2],[2,"D",1],[1,"F",0]].map(r=>`<div><b>${r[0]}</b><i>→</i><span>${r[1]}</span><small>${r[2]}点</small></div>`).join("")}</div><p class="mut2">NCAA「日本」のページ（2026年9月版）${conf("","p","g_japan")}。プラス・マイナスの評価は数えません。</p></div>
</div>
 <h2 id="gc-h">科目ごとの評定から、コアGPAを計算する</h2>
 <p class="body">通知表や調査書の評定を、学年と科目ごとに入れてください。NCAAの数え方で、D1・D2の基準に届いているかと、区分ごとの単位が自動で出ます。入れた評定は、この端末の中にだけ保存されます。</p>
 ${gcView("gc-elig")}
 <h2>卒業の証明として認められるもの</h2>
 <div class="dip">${[["高等学校の卒業証書","ok"],["専修学校高等課程の卒業証書","ok"],["高専の最初の3年の修了証明","ok"],["高卒認定試験（卒業の証明のみ。成績やGPAには使えない）","ok"],["中学校の卒業証明","ng"],["専修学校一般課程の修了証","ng"]].map(d=>`<span class="${d[1]}">${d[1]==="ok"?"✓":"<span aria-hidden=\"true\">×</span><span class=\"vh\">使えない：</span>"} ${d[1]==="ng"?`<span class="dip-x">${d[0]}</span>`:d[0]}</span>`).join("")}</div>
 <div class="grid g3">${[["「古典」は国語の科目","古典A・Bは、英語・母語のコア科目として認められます。"],["「基礎」は無視される","科目名の「基礎（Basic）」は、コア科目かどうかの判断で無視されます。"],["英訳は一語ずつ","学校の言語の原本と、同じ形式の逐語訳。翻訳者は本人や運動部と無関係の人。WESなどの評価機関の報告書は受け付けられません。"]].map(c=>`<div class="card"><h3>${c[0]}</h3><p class="mut2">${c[1]}</p></div>`).join("")}</div>
 <div class="note">成績と卒業証明は、学校・翻訳会社などから <b>ec-processing@ncaa.org</b> にPDFで送られたものだけが受け付けられます。<b>生徒本人がメールで送ったものは受け付けられません</b>。調査書・成績証明書のどちらを出すか、通信制・定時制の扱いは、NCAAの資料に書かれていません${conf("","u")}。</div>
 <h2>アマチュア資格：2026年に何が変わったか</h2>
 ${uxCmp(["D1の入学前の活動","以前","2026年8月以降の入学者"],[
  [`賞金${conf("","p","g_pre")}`,"実費まで（テニスは1万ドルまで）","<b>金額の上限なく</b>受け取れる"],
  [`代理人（エージェント）${conf("","p","g_pre")}`,"契約すると出場資格に影響","<b>影響しない</b>"],
  [`プロのチームからの報酬${conf("","p","g_pre")}`,"実費を超えると「認定されない」","<b>変わらず</b>、実費を超えると「認定されない」"]],
  {cap:"アマチュア資格の変化（D1）",col:["#8a96a8","#257de0"],note:"Jリーグの2種登録などの扱いは、資料に書かれていません。入学前の経費・賞金・プロチームとの関わりの制限をなくす案が、2027年1月に採決される予定です<span class='nw'>（<button type='button' class='lnk0' data-go='u-rules'>規則の改正</button>）。</span>"})}
 <h3>法案が成立すると、変わること（D1・D2）</h3>
 <p class="body">大統領の署名を待っている大学スポーツ法案（S.4668）にも、アマチュア資格の定めがあります（第113条。まだ成立していません）。</p>
 <ul class="mut2" style="padding-left:1.3em;margin:8px 0 18px"><li><b>バスケットボール</b>：19歳の誕生日か大学へのフルタイム入学の、早いほうより前に出た試合を理由に、プロとは扱われなくなります。ほかの種目には、この定めはありません。</li><li><b>バスケットボールとアメリカンフットボール以外の種目</b>：大会の主催者から順位や成績に応じて受け取った賞金は、入学の前でもあとでも、その額だけを理由に、プロとは扱われなくなります（大学や、大学とつながりのある団体が主催する大会は除きます）。上の表のとおり、D1の入学前の賞金には、いまも金額の上限がありません。法案では、入学したあとの賞金も対象になります。</li></ul>
 <p class="body">D3でも、留学生は2023年8月以降の入学者から、Eligibility Centerのアマチュア資格の認定が必要です。D2の入学前の規則は、2022-23年版の資料しか確認できていません${conf("","u")}。</p>
 <h2 id="clock">5年の時計：生まれ月で変わる</h2>
 <p class="body">D1は2026年6月、D2は8月に、出場できる期間を「5年」とする年齢ベースのルールを採りました。時計が動き出すのは、<b>大学（日本を含む）への<span class="nwr">フルタイム入学</span></b>か、<b>19歳の誕生日のあとの年度の始まり</b>の、早いほうです。9月1日から12月31日に19歳になる人は、翌年の秋から数えます（2026年9月9日にD1が明確化）。「4シーズン」の上限、レッドシャツ、入学を遅らせたときの規則はなくなりました。2027年秋以降の入学者にはこのルールだけが使われ、2026-27年度の入学者は旧ルールと有利なほうを選べます。D3は2027年1月の総会で審議される予定です。</p>
 <p class="body">2027年秋以降に入学する人は、上の5年のルールだけです。いま米国のD1の大学に在籍していて、これまでの規則（5年のうち4シーズン）で出場してきた選手は、大学スポーツ法案（S.4668。まだ成立していません）が成立しても、その資格を使い切るまで出られます（2026年12月28日、NCAAのD1理事会）${conf("","p","g_pcsab")}。</p>
 <figure class="ux-fig clkf" aria-label="5年の時計が動き出す条件"><div class="clkf-in"><div class="clkf-a"><span class="clkf-k">条件 A</span><b>大学（日本を含む）への<span class="nwr">フルタイム入学</span></b></div><div class="clkf-or">または</div><div class="clkf-a"><span class="clkf-k">条件 B</span><b>19歳の誕生日のあとの<span class="nwr">年度の始まり</span></b><small>9月1日〜12月31日に19歳になる人は、翌年の秋から</small></div></div>
 <div class="clkf-to" aria-hidden="true">↓ <span>A・Bの、早いほうから</span></div><div class="clkf-r"><b>5年</b>のあいだ、出場できる</div></figure>
 ${uxCmp(["","これまで","年齢ベースのルール（D1・D2）"],[["「4シーズン」の上限","あり","<b>なくなった</b>"],["レッドシャツ","あり","<b>なくなった</b>"],["入学を<wbr>遅らせた<wbr>ときの規則","あり","<b>なくなった</b>"]],{cap:"変わったこと"})}
 <ol class="mtl" aria-label="採用と移行の時期"><li><b>2026年6月</b><span>D1が採用</span></li><li><b>2026年8月</b><span>D2が採用</span></li><li><b>2026年9月9日</b><span>D1が誕生月の扱いを明確化</span></li><li><b>2026-27年度の入学者</b><span>旧ルールと、有利なほうを選べる</span></li><li><b>2027年1月</b><span>D3が総会で審議の予定</span></li><li><b>2027年秋以降の入学者</b><span>このルールだけ</span></li></ol>
 <div class="clk calc"><div class="clk-in">${gySel()}
  <div class="clk-ctl"><label class="rg"><span>誕生月 <b id="bmv">${CLK.bm}月</b></span><input type="range" id="bmr" min="1" max="12" step="1" value="${CLK.bm}" aria-label="誕生月"></label>
  <div class="seg sm" role="radiogroup" aria-label="卒業後の進み方">${[["a","すぐに渡米"],["b","1年空けて渡米"],["c","日本の大学を経て"]].map(p=>`<button role="radio" aria-checked="${CLK.plan===p[0]}" data-pl="${p[0]}">${p[1]}</button>`).join("")}</div>
  <label class="rg" id="clkn"${CLK.plan==="c"?"":" hidden"}><span>日本の大学で過ごす年数 <b id="cnv">${CLK.n}年</b></span><input type="range" id="cnr" min="1" max="4" step="1" value="${CLK.n}" aria-label="日本の大学で過ごす年数"></label></div>
  <div data-gyr="clock"></div></div>
  <p class="mut2">NCAAの説明をもとにした計算です${conf("","d")}。誕生月で近似し、4月1日生まれは早生まれとして扱っていません。年度はアメリカの学校の年度（8月始まり）で数えています。生年月日から細かく計算するには、<button class="lnk0" data-go="me-years">残りの出場期間のページ</button>を使ってください。NCAA自身、「5 for 5（5年で5シーズン）」は正確ではないと説明しています。必ずEligibility Centerに確認してください。</p></div>
 <h2>登録と費用</h2>
 <p class="body">登録の手順と、学校に頼む書類は、<button type="button" class="lnk0" data-go="g-reg">NCAAへの登録のしかた</button>にまとめました。</p>
 <div class="tbl"><table class="stack"><thead><tr><th>アカウント</th><th>使う人</th><th>費用</th></tr></thead><tbody>
 <tr><td>Profile Page</td><td>まだスカウトされていない、情報を集めたい人</td><td>無料</td></tr>
 <tr><td>Academic and Athletics Certification</td><td>D1・D2で公式訪問・奨学金の署名・出場をする人</td><td>留学生170ドル<span class="nw">（2026年7月時点）</span></td></tr>
 <tr><td>Athletics Certification</td><td>D3に入学する留学生など</td><td>75ドル（2025-26年版）</td></tr></tbody></table></div>
 <p class="mut2">2026-27年版のガイドから金額の記載が消え、120ドル・180ドルとするサイトもあります。最新の額は登録画面で確認してください${conf("","u")}。</p>
 ${cite("enr")}${gcite("cbsa","intl","japan","intlpage","reg","pre","age","age1","age2","age3","pcsab")}${gNext()}`;

 
const RTB=[["サッカー（男女）","m-soccer"],["テニス（男女）","m-tennis"],["ゴルフ（男女）","m-golf"],["バレーボール（男女）","w-volleyball"],["競泳・飛込（男女）","m-swim"],["野球","baseball"],["ソフトボール","softball"],["バスケットボール（男子）","m-basketball"],["バスケットボール（女子）","w-basketball"],["陸上・クロスカントリー","m-track"],["アメリカンフットボール","football"],["アイスホッケー（男子）","m-icehockey"],["アイスホッケー（女子）","w-icehockey"],["ラクロス（男子）","m-lacrosse"],["ラクロス（女子）","w-lacrosse"],["レスリング（男子）","m-wrestling"],["ボウリング（女子）","w-bowling"]];
VIEWS["g-cal"]=()=>`${gHead("03｜リクルートの時期","コーチと話せるのは、<br>いつから","NCAAは、大学のコーチが高校生に連絡してよい日を、種目ごとに決めています。卒業する年を選ぶと、解禁日が実際の日付で出ます。")}
 ${gySel()}
 <div class="tbl"><table class="stack rtab" data-gyr="rtab">${rtabHTML()}</table></div>
 <p class="mut2">日付は2026年12月5日時点のD1規則（Bylaw 13）。種目の下の日本の学年は、同じ年に卒業する米国の学年と並べた目安です。表にない種目（体操・水球・フェンシング・ボート・スキー・ライフル・フィールドホッケー・女子レスリングなど）は、サッカーと同じ一般の日付です。</p>
 <h2>D2・D3はどう違うか</h2>
 <p class="body">D1・D2・D3では、コーチと話せるようになる時期も、奨学金の有無も違います。同じ項目を横にならべました。</p>
 ${uxCmp(["","D1","D2","D3"],[
  ["メール・電話","種目ごとに日付が決まっている。<b>多くは高2の6月15日</b>から","<b>いつでも</b>（SNSも）","資料の送付に<b>時期の制限なし</b>"],
  ["対面での接触","多くは<b>高2の8月1日</b>から","<b>高2の6月15日</b>から","<b>高1の修了後</b>から"],
  ["公式訪問","多くは<b>高2の8月1日</b>から","<b>高2の6月15日</b>から・1校1回","<b>高2の1月1日</b>から・1校1回・48時間まで"],
  ["書面のオファー・入学意向書","多くは<b>高3の8月1日</b>から","—","入学意向書（LOI）は<b>禁止</b>"],
  ["運動部の奨学金","あり","あり（チームで分け合う部分的な奨学金が多い）","<b>なし</b>（学業成績や家計による大学の奨学金はある）"]],
  {cap:"D1・D2・D3のちがい",col:["#257de0","#00b894","#f47230"],note:"「—」は、このページでは扱っていない項目です。種目ごとの正確な日付は、各種目のページで確かめてください。"})}
 <h2>2026-27年度のカレンダー</h2>
 <p class="body">リクルートには、会ってよい期間（接触可）、見に行くだけの期間（評価のみ）、キャンパス内だけの期間（静穏）、会えない期間（禁止）があります。11月9〜12日は、署名日の週としてほとんどの種目で禁止です。帯にカーソルを合わせると日付が出ます。</p>
 <div class="calw big">${calAxis()}${Object.keys(CALD).filter(k=>k!=="other").map(k=>calStrip(k)).join("")}${calStrip("other")}${calLegend()}<p class="cal-x">野球からラクロスまでの上の11種目は種目別のカレンダー、下の種目は「そのほかのD1種目」の共通カレンダーです。共通カレンダーで指定のない日は、色を付けていません。</p></div>
 <h2>訪問とオファーと署名</h2>
 ${uxCmp(["","公式訪問","非公式訪問"],[
  ["費用","<b>大学が出す</b>（食事・宿泊・娯楽）","<b>自分で出す</b>。日本からの旅費もすべて自分"],
  ["回数","1校につき原則1回。ヘッドコーチが代わると、もう1回","<b>制限なし</b>"],
  ["泊まり・同行","宿泊は2泊まで。本人と家族4人まで","ホームの試合のチケットは、同行者3人分まで"],
  ["前もって必要なこと","成績の提出、Eligibility Centerへの登録、大学の照会リストへの登載","—"]],
  {cap:"公式訪問と非公式訪問",col:["#257de0","#8a96a8"]})}
 <div class="grid g2"><div class="card"><h3>オファー</h3><p class="mut2">書面の奨学金オファーは高3の8月1日から（アメリカンフットボールは11月15日）。前もって、Eligibility Centerへの登録、照会リストへの登載、アマチュア資格の質問票の提出が必要です。</p></div>
 <div class="card"><h3>署名（2026-27年度）</h3><p class="mut2">D1は2024年10月にNational Letter of Intentを廃止し、書面のオファーへの署名に置き換えました。最初の署名日は11月11日（アメリカンフットボールは早期12月2日、通常2027年2月3日）${conf("規則の式から計算","d")}。署名すると、ほかのD1校は連絡できなくなります。</p></div></div>
 <div class="note">リクルートの規則は国籍に関係なく同じです。一部の種目には、南半球など学年暦が違う国の例外がありますが、日本が当てはまるかは書かれていません${conf("","u")}。日本の大学から移る選手（NCAAの転校手続きの対象外）は、接触が許される時期ならいつでも署名できます。</div>
 <h2>D1のロスター（登録人数）の上限</h2>
 <p class="body">2025年7月から、和解に参加したD1校では、奨学金の人数の上限がなくなり、代わりにロスターの上限が決まりました。</p>
 <div class="rost">${SP4.filter(s=>ROSTER[s.k]).sort((a,b)=>ROSTER[b.k]-ROSTER[a.k]).map(s=>`<button class="ro" data-go="sp-${s.k}"><span>${s.ja}</span><b>${ROSTER[s.k]}</b></button>`).join("")}</div>
 <p class="mut2">陸上競技は室内・屋外それぞれ45人。女子フラッグフットボールは2027-28年度から。D1 Bylaw 17.2（2026年8月改正まで）。</p>
 ${gcite("lsdbi","cal","d2cal","visit","nli","saf","roster")}${gNext()}`;
const rtabHTML=()=>`<thead><tr><th>種目</th>${["mail","contact","ov","offer"].map(f=>`<th>${R_[f]}</th>`).join("")}</tr></thead><tbody>${RTB.map(([nm,k])=>{const r=recOf(k);return`<tr><td><button class="lnk0" data-go="sp-${k}">${nm}</button></td>${["mail","contact","ov","offer"].map(f=>`<td>${recCell(r[f],GY)}</td>`).join("")}</tr>`}).join("")}</tbody>`;
GYR.rtab=el=>{el.innerHTML=rtabHTML();const t=el;[...t.tBodies[0].rows].forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=t.rows[0].cells[i].textContent))};

 
VIEWS["g-div"]=()=>{const S=JSUM,t=k=>TOT[k][TOT[k].length-1];
 const C=[["","D1","D2","D3","NAIA"],["学業の基準","コア16単位・GPA 2.3","コア16単位・GPA 2.2","各大学が決める","GPA 2.3など"],["運動部の奨学金","あり（和解参加校は人数の上限なし）","あり","なし","あり"],["出場できる期間","5年<span class=\"nw\">（年齢ベース）</span>","5年<span class=\"nw\">（年齢ベース）</span>","4シーズン","10学期で5シーズン<span class=\"nw\">（2027年秋から）</span>"],["資格の認定","NCAA Eligibility Center","NCAA Eligibility Center","留学生はアマチュア資格のみ","PlayNAIA＋InCred（留学生）"],["コーチの連絡","種目ごとに日付が決まる","いつでも可。対面は高2の6月15日から","資料はいつで⁠も⁠。対面は高1の修了後","時期の決まりなし"],["留学生（"+NCY+"年度）",`${n0(t("d1")[0])}人`,`${n0(t("d2")[0])}人`,`${n0(t("d3")[0])}人`,"—"],["名鑑の日本出身選手",`${S.div.I}人`,`${S.div.II}人`,`${S.div.III}人`,"（対象外）"]];
 return`${gHead("04｜D1・D2・D3の違い","強さだけで、<br>選ばない","NCAAは3つのディビジョンに分かれています。違いは競技のレベルだけではありません。奨学金、学業の基準、出場できる期間、コーチと話せる時期まで変わります。")}
 <div class="dv3">${[["I",t("d1"),"留学生の数も割合も、3つのうちで最も大きい。運動部の奨学金がある"],["II",t("d2"),"運動部の奨学金がある。学業の基準はD1より少し低いGPA 2.2"],["III",t("d3"),"運動部の奨学金がない。学業と競技の両立を重んじる"]].map(([d,x,txt],i)=>`<div class="dvc" style="--i:${i}"><p class="dvn">DIVISION <b>${d}</b></p><b class="v">${f1(x[0]/x[1]*100)}<small>%</small></b><span>選手全体に占める留学生（${NCY}年度）</span><p>${txt}</p><small>留学生 ${n0(x[0])}人／選手 ${n0(x[1])}人</small></div>`).join("")}</div>
 <div class="tbl"><table class="stack dvt"><thead><tr>${C[0].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${C.slice(1).map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
 <p class="mut2">留学生の数はNCAA Demographics Database（${NCY}年度）。名鑑は2026年11月の調べで、D3を含みます。NAIAは「International Student-Athleteガイド」。D3の出場期間は、2027年1月のNCAA総会で年齢ベースのルールが審議される予定です。</p>
 <h2>アメリカの短大（JUCO）を経る道</h2>
 <p class="body">名鑑の日本出身選手${S.records}人のうち、<b>${S.route[1][1]}人</b>がアメリカの短大を経てNCAAの大学に来ていました。高校から直接は${S.route[0][1]}人、ほかのNCAA校から移った人が${S.route[2][1]}人、日本の大学から移った人は${S.route[3][1]}人でした。D1では2026年6月に、米国の短大から移るときの基準が緩和され、GPA 2.0以上になりました（2026-27年度から）。ただし、<b>日本の短大はこの道に乗りません</b>。日本の短大・大学は、4年制大学からの転校として扱われます。</p>
 <div class="route" style="--cols:${S.route.map(r=>Math.max(r[1],80)+"fr").join(" ")}">${S.route.map((r,i)=>`<div style="--w:${(r[1]/S.records*100).toFixed(1)}%;--i:${i}" class="rt${i}"><b>${r[1]}人</b><span>${r[0]}</span></div>`).join("")}</div>
 <button class="lnk" data-go="g-juco">アメリカの短大から行く場合</button>
 <button class="lnk" data-go="g-naia">NAIAの大学に行く場合</button>
 <button class="lnk" data-go="g-transfer">日本の大学・短大から行く場合</button>
 <h2>大学を選ぶときに</h2>
 <p class="body">D1の留学生は、大学を選ぶ理由として「奨学金の額」と「ヘッドコーチの人柄」を最も重く見ていました。米国の選手は「就職につながる学位」と「大学の評判」を上位に挙げていました（Popp ほか、2011年、D1の15校・355人の調査）。学業や卒業後の進路も、同じくらい比べてください。</p>
 <button class="lnk" data-go="l-top">留学生活</button>
 ${cite("demo")}${gcite("cbsa","age","age3","naia","naiapr","saf","lsdbi")}${gNext()}`};

 
VIEWS["g-transfer"]=()=>`${gHead("05｜日本の大学から・単位","日本の大学に入った日から、<br>時計は進んでいる","日本の大学や短大で学んでからNCAAに移る道もあります。ただし2026年の新しいルールでは、日本の大学へのフルタイム入学で、5年の出場期間が始まります。")}
 <div class="kpis4 g-k"><div><b class="v">4-4</b><span>日本の大学・短大の扱い（4年制からの転校）</span></div><div><b class="v">45<small>時間</small></b><span>日本の1単位＝米国の1単位の学修時間</span></div><div><b class="v">5<small>年</small></b><span>日本の大学に入学した月から</span></div><div><b class="v">${JSUM.route[3][1]}<small>人</small></b><span>名鑑で日本の大学から移った選手</span></div></div>
 <h2>日本の学校は、NCAAでどう扱われるか</h2>
 <div class="tbl"><table class="stack"><thead><tr><th>日本の学校</th><th>NCAAでの扱い</th><th>確かさ</th></tr></thead><tbody>
 ${[["大学（4年制）","海外の大学からの転校（4-4）。入学で5年の時計が始まる","p"],["短期大学","海外の2年制も4年制として扱われる（4-4）。米国の短大（JUCO）向けの規定は使えない","p"],["専門学校","明記なし。海外の高等教育機関に当たれば4-4扱い・時計が始まる可能性","u"],["高専（1〜3年）","高校の卒業と同じ扱い（3年修了の証明が卒業証明になる）","p"],["高専（4年目以降・専攻科）","明記なし","u"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${conf("",r[2])}</td></tr>`).join("")}</tbody></table></div>
 <h2>日本の大学から移ると、何年残るか</h2>
 <div class="clk calc"><div class="clk-in" data-pl="c">${gySel(1)}<div class="clk-ctl"><label class="rg"><span>誕生月 <b id="bmv">${CLK.bm}月</b></span><input type="range" id="bmr" min="1" max="12" step="1" value="${CLK.bm}" aria-label="誕生月"></label><label class="rg" id="clkn"><span>日本の大学で過ごす年数 <b id="cnv">${CLK.n}年</b></span><input type="range" id="cnr" min="1" max="4" step="1" value="${CLK.n}" aria-label="日本の大学で過ごす年数"></label></div><div data-gyr="clock"></div></div>
 <p class="mut2">4月に日本の大学へ入学し、選んだ年数のあとの8月に米国の大学へ移る場合の計算です${conf("","d")}。5年は、アメリカの学校の年度（8月〜翌7月）で5つ分と明確化されました。ここではアメリカの学校の年度（8月〜翌7月）で数え、4月の入学をその年の7月に終わる年度の1年目としています。日本の年度（4月始まり）で数えられれば、1年多く残ります。この扱いはNCAAに確かめる必要があります${conf("","u")}。日本の大学に入学した人は、2026-27年度に限り旧ルールと有利なほうを選べます。</p></div>
 <h2>移ってすぐ試合に出るための条件（D1）</h2>
 <ol class="steps">${[["前の学校で「残っていれば出られた」状態","日本の大学の成績で、学業上出場できる状態だったことを示します。前の学校で学位の何％を終えたかは問われません。"],["移籍先で進級の基準（PTD）を満たす","2年目の前に24単位、直近2学期で18単位。3年目の開始時に学位の40％、4年目に60％、5年目に80％。GPAは卒業に必要な値の90・95・100％。"],["海外からの転校は「直前学期に6単位」が不要","日本の大学の学期を途中で辞めても、この要件では資格を失いません。"],["1月入学に注意","野球・バスケットボール・ソフトボールは、年度の途中（1月）に入学すると、その年度は出られません。"]].map((s,i)=>`<li style="--i:${i}"><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>
 <p class="body">D2では、直前のフルタイム学期に学位の単位を9単位以上取っていることなどが条件です。D2の条文の最新の数値は確認できていません${conf("","u")}。</p>
 <h2>法案が成立すると、転校の回数に決まりができる</h2>
 <p class="body">大学に入ったあとで、別の大学に移るときの話です。D1では2024年4月から、学業などの条件を満たせば、前に転校したことがあっても、移った大学ですぐ試合に出られます。大統領の署名を待っている大学スポーツ法案（S.4668）が成立すると、いまのD1より厳しくなります。</p>
 <p class="body">法案は、4年制大学から4年制大学への転校を、1回目は出場資格を失わずに認め、2回目は、転校した次の1年、試合に出られないと定めています（第112条。まだ成立していません）。ヘッドコーチの退任、競技の廃止、大学院への進学などは例外です。NCAAは、署名のあとの最初の転校を「1回目」に数え、D1・D2・D3とも、規則をこの定めに合わせる見込みだと説明しています。ESPNの報道では、これまでに転校した回数は数えません。ただし、この冬など2026-27年度の途中に転校する人は、ヘッドコーチの交代がきっかけでも、1回使ったと数えられます（2026年12月28日）${conf("","s","g_espn28")}。</p>
 <p class="body">短大（JUCO）から4年制大学への編入は、この定めに書かれていません。日本の大学からの編入が1回に数えられるかも、書かれていません${conf("","u")}。</p>
 <h2>単位は、どう移るか</h2>
 <div class="xch" aria-hidden="true"><div><b>日本の1単位</b><span>45時間の学修（大学設置基準 第21条）</span></div><i>≒</i><div><b>米国の1 semester hour</b><span>週3時間（授業1＋授業外2）× 約15週＝45時間</span></div></div>
 <ol class="stp" aria-label="単位が移るまでの流れ"><li><i>1</i><b>日本の成績</b><span>成績証明書と英訳。必要に応じてシラバス</span></li><li><i>2</i><b>評価機関が評価</b><span>NACES加盟の機関（WES、ECEなど）による科目ごとの評価</span></li><li><i>3</i><b>大学が単位を認める</b><span>どの単位を認めるかは、受け入れる大学が決める</span></li><li><i>4</i><b>扱いが決まる</b><span>何年目として扱われ、学位の何％が必要か</span></li></ol>
 <div class="grid g2"><div class="card"><h3>どの単位を認めるかは、受け入れる大学が決める</h3><p class="mut2">NCAAの用語集にも「各大学が決める」とあります。多くの大学は、NACES加盟の評価機関（WES、ECEなど）による科目ごとの評価（course-by-course）、英訳、必要に応じてシラバスを求めます。</p></div>
 <div class="card"><h3>1対1で換算されることが多いが、統一ルールはない</h3><p class="mut2">時間数の上では同じでも、国ごとに換算率を決めている大学もあります${conf("","u")}。<b>認められた単位の数が、そのまま「何年目として扱われ、学位の何％が必要か」に直結します</b>。出願前に、単位の見込みを大学に聞いてください。</p></div></div>
 <div class="note">卒業してから大学院生として出場する道もあります（D1、出場期間が残っている場合）。ただし新しいルールでは、日本の大学に4年通うと、5年のうち4〜5年が過ぎ、米国で使えるのは多くて1年になる計算です${conf("","d")}。</div>
 ${cite("enr")}${gcite("lsdbi","four","tr24","pcsa","espn28","age","age1","age2","setchi","cfr600","nic","japan")}${gNext()}`;

 
VIEWS["g-visa"]=()=>`${gHead("06｜ビザ・NIL・お金","学生ビザで、<br>できること・できないこと","アメリカの大学スポーツは、2025年の和解で「大学が選手にお金を払える」時代に入りました。ただ、留学生はF-1という学生ビザで滞在します。できることには、ビザの制約があります。")}
 <div class="vz">${[["一般的にできるとされていること（条件があります）","ok",["奨学金（授業料・寮・食事など）を受け取る","学内で働く（授業期間は週20時間まで）","学位の一部として認められた実習（CPT、大学の許可）","卒業後の実習（OPT、移民局の許可）"]],["要注意","wa",["米国内でのNIL（名前・肖像の商用利用）の活動","大学からの収益分配の受け取り（ビザ上の扱いは未解決）","SNSでの企業案件","米国外にいる間のNIL活動（可能な場合がある）"]]].map(([t,c,L])=>`<div class="vzc ${c}"><h3>${t}</h3><ul>${L.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
 <h2>NILとF-1ビザ</h2>
 <p class="body">NCAAは3つのディビジョンとも、選手が第三者からNILの報酬を受け取ることを認めています。しかし、<b>F-1ビザの学生がNILで収入を得てよいかについて、国土安全保障省（DHS）と学生交流プログラム（SEVP）は、2026年12月時点でも具体的な指針を出していません</b>${conf("","u","g_bcm")}。「米国内での活動は控える」よう案内している大学があります（例：TCUの留学生センター）。始める前に、必ず大学の留学生担当（DSO）に相談してください。</p>
 <p class="body">くわしくは、<button class="lnk0" data-go="g-work">学生ビザで働ける形（学内就労・CPT・OPTなど）</button>と、<button class="lnk0" data-go="g-nil">留学生アスリートのNIL：事例と確認リスト</button>のページにまとめています。</p>
 <h2>2026年に動いた、ビザの規則</h2>
 <ol class="pipe vzp">${[["DHSが在留期間の固定化を決定","2026年7月17日（最長4年＋前後30日）","done"],["連邦地裁が全国で差し止め","9月14日（二次情報）","done"],["マサチューセッツ州の連邦地裁が規則を無効に","11月16日（二次情報）。いまも従来の「在学期間中」の扱い","done"],["SEVPがCPTの基準を厳しく","8月の通知","done"],["連邦地裁が通知を一時停止","11月17日（AAU v. DHS）","now"],["NILの指針","まだ出ていない",""]].map(s=>`<li class="${s[2]}"><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>
 <h2>お金：2025年の和解で変わったこと</h2>
 <div class="grid g3">${[["大学が選手に直接払える","House和解（2025年6月に裁判所が承認）。1年目の上限は1校あたり約2,050万ドル。","p","g_baker"],["奨学金の人数の上限がなくなった","和解に参加したD1校では、ロスターの上限の範囲で全員に奨学金を出せます（2025年7月から）。","p","g_roster"],["D3には運動部の奨学金がない","D3は、学業や経済状況にもとづく奨学金だけです。","p","g_saf"]].map(c=>`<div class="card"><h3>${c[0]} ${conf("",c[2],c[3])}</h3><p class="mut2">${c[1]}</p></div>`).join("")}</div>
 <div class="note">このサイトは、個々の選手の奨学金の有無や金額を扱いません。費用は大学・奨学金・為替で大きく変わるため、志望校の「Cost of Attendance（年間の費用の目安）」と、オファーの書面で確認してください。</div>
 <p class="body">奨学金・収益分配・NIL・費用の計算は、<button class="lnk0" data-go="m-aid">お金のページ</button>にくわしくまとめています。</p>
 ${gcite("cfr214","sits","jl","tcu","cbsa","baker","roster","saf","np")}${gNext()}`;

 
document.addEventListener("click",e=>{const b=e.target.closest("[data-gy]");if(b){setGY(b.dataset.gy);return}
 const p=e.target.closest("[data-pl]");if(p&&p.tagName==="BUTTON"){CLK.plan=p.dataset.pl;p.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-checked",x===p));const n=$("#clkn");if(n)n.hidden=CLK.plan!=="c";document.querySelectorAll("[data-gyr=clock]").forEach(GYR.clock)}});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="gpr"){GPA.v=+t.value;$("#gpv").textContent=GPA.v.toFixed(1);document.querySelectorAll("[data-gyr=gpa]").forEach(GYR.gpa)}
 if(t.id==="bmr"){CLK.bm=+t.value;$("#bmv").textContent=CLK.bm+"月";document.querySelectorAll("[data-gyr=clock]").forEach(GYR.clock)}
 if(t.id==="cnr"){CLK.n=+t.value;$("#cnv").textContent=CLK.n+"年";document.querySelectorAll("[data-gyr=clock]").forEach(GYR.clock)}});
function pageSetup(id){if(id==="g-transfer")CLK.plan="c";
 document.querySelectorAll("[data-gyr]").forEach(el=>{const f=GYR[el.dataset.gyr];if(f){f(el);if(typeof phrases==="function")phrases(el)}});
 if(id==="g-road"&&MOT()){const sts=document.querySelectorAll(".rd-st");const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.2});sts.forEach(s=>io.observe(s))}else document.querySelectorAll(".rd-st").forEach(s=>s.classList.add("in"));
 if(typeof learnSetup==="function")learnSetup(id);if(typeof meSetup==="function")meSetup(id);if(typeof newsSetup==="function")newsSetup(id);if(typeof acRoute==="function")acRoute(id);if(typeof srSetup==="function")srSetup(id);if(typeof uxSetup==="function")uxSetup(id)}



Object.assign(GSRC,{
 cfr2142:["8 CFR 214.2(f)(9)〜(12)（F-1の就労。eCFR）","https://www.ecfr.gov/current/title-8/section-214.2"],
 cfr2142o:["8 CFR 214.2（2026年9月1日版。無効になった規則より前の文言）","https://www.ecfr.gov/on/2026-09-01/title-8/section-214.2"],
 cfr2141:["8 CFR 214.1(e)（許可のない就労は在留資格の違反）","https://www.ecfr.gov/current/title-8/section-214.1"],
 cfr274:["8 CFR 274a.1（「就労」の定義）","https://www.ecfr.gov/current/title-8/section-274a.1"],
 sitswork:["Study in the States（DHS）「Working in the United States」","https://studyinthestates.dhs.gov/students/work/working-in-the-united-states"],
 sitstrain:["Study in the States（DHS）「Training Opportunities in the United States」","https://studyinthestates.dhs.gov/students/training-opportunities-in-the-united-states"],
 uscisopt:["USCIS「Optional Practical Training (OPT) for F-1 Students」","https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students"],
 uscisstem:["USCIS「Optional Practical Training Extension for STEM Students」","https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-extension-for-stem-students-stem-opt"],
 ds:["連邦地裁 Presidents' Alliance v. DHS（2026年11月16日の判決。NAFSA掲載）","https://www.nafsa.org/sites/default/files/media/document/2026-11-16-District-Judge-Summary-Judgement.pdf"],
 aau:["連邦地裁 AAU v. DHS（2026年11月17日の命令。AAU掲載）","https://www.aau.edu/uploads/files/general/District-Judge-Julia-E-Kobick-Memorandum-and-Order-on-Plaintiffs-Motion-for-a-Preliminary-Injuntion-11-17.pdf"],
 optfee:["連邦官報「Optional Practical Training Fees」（2026年10月8日、規則の案）","https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees"],
 fred:["Fredrikson（2026年12月1日、法律事務所の解説）","https://www.fredlaw.com/alert-federal-court-blocks-sevp-limits-on-curricular-practical-training"],
 bcm:["SEVP Broadcast Message 2107-02（2021年7月19日）","https://www.ice.gov/doclib/sevis/pdf/bcm2107-02.pdf"],
 ncaanil:["NCAA 暫定NIL方針 Q&A（2021年）","https://ncaaorg.s3.amazonaws.com/ncaa/NIL/NIL_QandA.pdf"],
 ufl:["University of Florida 国際センター「NCAA - Frequently Asked Questions」","https://internationalcenter.ufl.edu/iss/maintaining-f-1-status/employment-or-training/ncaa---frequently-asked-questions/"],
 ohio:["Ohio University ISSS「F-1 Employment：Athletes」","https://www.ohio.edu/international-student-scholar-services/current-students/f1-employment/athletes"],
 oregon:["University of Oregon ISSS（NIL）","https://isss.uoregon.edu/node/371"],
 ksu:["Kennesaw State「NIL for F-1 Student-Athletes」","https://campus.kennesaw.edu/current-students/academics/global-education/international-student-scholar-services/f-1/nil-for-f1-student-athletes.php"],
 parker:["Parker Poe（2026年9月2日、法律事務所の解説）","https://www.parkerpoe.com/news/2026/09/how-colleges-and-universities-can-navigate-the-compliance"],
 munck:["Munck Wilson（2026年1月29日、法律事務所の解説）","https://www.munckwilson.com/news-insights/international-student-athletes-in-the-post-house-nil-era/"],
 fisher:["Fisher Phillips（2026年4月20日、法律事務所の解説）","https://www.fisherphillips.com/en/insights/insights/international-student-athletes-nil-deals"],
 score:["Congress.gov「H.R.4312 SCORE Act」","https://www.congress.gov/bill/119th-congress/house-bill/4312"],
 trahan:["下院規則委員会：Trahan議員の修正案（2026年5月13日）","https://amendments-rules.house.gov/amendments/TRAHAN_052_xml260513122953407.pdf"],
 s3054:["Congress.gov「S.3054（第118議会）」","https://www.congress.gov/bill/118th-congress/senate-bill/3054"],
 tshi:["Yahoo Finance／AfroTech（2022年8月13日、報道）","https://finance.yahoo.com/news/kentuckys-oscar-tshiebwe-couldnt-nil-193839904.html"],
 csc:["College Sports Commission「FAQ」（NIL Go への報告）","https://www.collegesportscommission.org/resources/faq/"],
 w8:["IRS「About Form W-8 BEN」","https://www.irs.gov/forms-pubs/about-form-w-8-ben"],
 f8233:["IRS「About Form 8233」","https://www.irs.gov/forms-pubs/about-form-8233"],
 f1042:["IRS「About Form 1042-S」","https://www.irs.gov/forms-pubs/about-form-1042-s"],
 treaty:["日米租税条約（財務省・英文の統合版）","https://www.mof.go.jp/tax_policy/summary/international/tax_convention/USA_ST_en.pdf"]});
Object.assign(STORY_SRC,Object.fromEntries(Object.entries(GSRC).map(([k,v])=>["g_"+k,v])));

const wkCheck="2026年12月6日";
const wkWarn=`<div class="note wk-warn"><b>先に知っておくこと</b>：アメリカの移民の規則は、裁判や改正で変わります。この内容は${wkCheck}に条文・政府・裁判所の資料で確かめたものです（CPTの通知とOPTの手数料の案は2027年1月1日）。実際に働く・契約する前に、<b>必ず大学の国際学生オフィス（DSO：留学生の在留資格を担当する職員）</b>に、いまの扱いを確認してください。このページは法律の助言ではありません。</div>`;

 
VIEWS["g-work"]=()=>{const W=[
 ["学内で働く","on-campus employment","いつでも（入学の30日前から）","大学の許可は不要（大学の規則に従う）",
  ["大学の中の仕事：大学そのもの、または大学の中で学生向けのサービスをする会社（書店・食堂など）。","大学と教育的なつながりがある学外の場所（大学の授業や、大学院の受託研究に関係する場所）。そのときも、仕事が学業の一部であることが条件です。","授業期間は<b>週20時間まで</b>。長期休暇中は、フルタイムで働けます。"],
  ["大学の中で働いても、学生に直接サービスしない会社（例：校舎を建てる建設会社）の仕事は、学内就労になりません。","米国の住民の仕事を奪うものでないこと。","卒業（修了）したあとは、OPTなどがないと働けません。"],"p"],
 ["CPT（カリキュラムの一部としての実習）","Curricular Practical Training","1学年（フルタイム）を終えてから。すぐに実習が必要な大学院課程は例外","大学のDSOが承認し、I-20に書き込む",
  ["学位のカリキュラムの一部として決まっている実習（インターンシップ・コープ教育など）。","DSOがSEVIS（留学生の記録のシステム）に、勤め先・場所・期間・フルタイムかパートタイムかを登録します。移民局（USCIS）への申請はいりません。"],
  ["<b>DSOの承認が書かれたI-20を受け取る前に、働き始めてはいけません。</b>","フルタイムのCPTを<b>通算1年以上</b><span class='nw'>使うと、</span>卒業後のOPTが使えなくなります（パートタイムは数えません）。"],"p"],
 ["OPT（専攻に関係する実習）","Optional Practical Training","在学中にも、卒業後にも使える","DSOの推薦のあと、移民局（USCIS）にForm I-765を出し、就労許可証（EAD）を受け取る",
  ["専攻に直接関係する仕事。合計<b>12か月</b>（学位が上がるごとに、新たに12か月）。","在学中のOPTは、授業期間は週20時間まで、休暇中はフルタイム。使った分は卒業後のOPTから差し引かれます。","卒業後のOPTの申請は、<b>修了の90日前から、修了後60日以内</b>。"],
  ["<b>就労許可証（EAD）に書かれた開始日より前に、働いてはいけません。</b>","卒業後のOPTで、仕事をしていない期間は<b>通算90日まで</b>。","<button class='lnk0' data-go='g-work' data-sec='OPTの手数料'>手数料を設ける案</button>が出ています（まだ決まっていません）。"],"p"],
 ["STEM OPT（理系の延長）","STEM OPT extension","卒業後のOPT中に申請","DSOの推薦のあと、USCISにForm I-765",
  ["STEMに指定された分野の学位なら、OPTを<b>24か月</b>延長できます。","勤め先が E-Verify（雇用資格の確認システム）に登録していること。勤め先と研修計画書（Form I-983）を作ります。週20時間以上。"],
  ["仕事をしていない期間は、OPT全体で<b>通算150日まで</b>。","<button class='lnk0' data-go='g-work' data-sec='OPTの手数料'>手数料を設ける案</button>が出ています（まだ決まっていません）。"],"p"],
 ["経済的な困窮による学外の仕事","economic hardship","1学年を終えてから。成績が良好なこと","DSOの推薦のあと、USCISにForm I-765",
  ["本人のせいではない、予期しない事情があるとき。条文の例：奨学金や学内の仕事を失った、<b>為替の大きな変動</b>、授業料や生活費の大きな値上がり、仕送りの事情の急変、医療費など。","授業期間は週20時間まで、休暇中はフルタイム。"],
  ["<b>申請中は働けません。</b>許可が出てからです。"],"p"],
 ["国際機関でのインターン","international organization","国際機関から仕事を得たとき","国際機関の証明書と、DSOが記入したI-20をそえて、USCISにForm I-765",
  ["国際機関免除特権法で認められた国際機関（国連など）での仕事。"],[],"p"]];
 return`${gHead("06｜ビザ・NIL・お金","学生ビザで、<br>働ける形は6つだけ","留学生はF-1という学生ビザで滞在します。F-1で働けるのは、条文で決まった形だけです。どれも、働く前に大学（DSO）や移民局の手続きが必要です。")}
 ${wkWarn}
 <h2>まず、大前提</h2>
 <p class="body">F-1の学生が、許可なく働くと、<b class="nw">在留資格の違反</b>になります${conf("","p","g_cfr2141")}。大学のDSOは、許可のない就労を知るとSEVISの記録を終了させます。そうなると、在留資格を失い、出国が必要になることがあります。将来のビザにも影響することがあります${conf("","p","g_sitswork")}。ここでいう「働く（就労）」は、条文では「<b>米国内で</b>、雇い主のために行う役務や労働」と決められています${conf("","p","g_cfr274")}。</p>
 <h2>6つの形を、ならべて比べる</h2>
 ${uxCmp(["","いつから","手続き","時間の上限","期間・注意"],[
  ["1 学内で働く","いつでも。入学の30日前から","大学の許可は不要","授業期間は<b>週20時間まで</b>。休暇中はフルタイム","卒業（修了）後は、OPTなどがないと働けない"],
  ["2 CPT","1学年（フルタイム）を終えてから","DSOが承認し、I-20に書き込む。USCISへの申請はいらない","—","フルタイムを<b>通算1年以上</b><span class='nw'>使うと、</span>卒業後のOPTが使えない"],
  ["3 OPT","在学中にも、卒業後にも","DSOの推薦のあと、USCISにForm I-765。就労許可証（EAD）","在学中は授業期間は週20時間まで、休暇中はフルタイム","合計<b>12か月</b>。仕事のない期間は通算90日まで。卒業後の申請は修了の90日前〜修了後60日以内"],
  ["4 STEM OPT","卒業後のOPT中に申請","DSOの推薦のあと、USCISにForm I-765。研修計画書（I-983）。勤め先がE-Verifyに登録","週20時間以上","<b>24か月</b>の延長。仕事のない期間はOPT全体で通算150日まで"],
  ["5 経済的な困窮","1学年を終えてから。成績が良好なこと","DSOの推薦のあと、USCISにForm I-765","授業期間は週20時間まで、休暇中はフルタイム","<b>申請中は働けない</b>。許可が出てから"],
  ["6 国際機関","国際機関から仕事を得たとき","国際機関の証明書と、DSOが記入したI-20をそえてForm I-765","—","国連など、国際機関免除特権法で<span class='nw'>認められた機関</span>"]],
  {cap:"F-1で働ける6つの形",cls:"cmp-wide",note:"「—」は、条文で決まった上限がない、またはこの表では扱っていない項目です。くわしい条件は、下のカードで確かめてください。"})}
 <h2>1つずつの、くわしい条件</h2>
 <div class="wk-list">${W.map(([t,en,when,how,ok,ng,c],i)=>`<section class="wk-c"><h3><i aria-hidden="true">${i+1}</i>${t}<small class="nokp">${en}</small></h3>
  <dl class="wk-dl"><div><dt>いつから</dt><dd>${when}</dd></div><div><dt>手続き</dt><dd>${how}</dd></div></dl>
  <ul class="wk-ok">${ok.map(x=>`<li>${x}</li>`).join("")}</ul>${ng.length?`<ul class="wk-ng">${ng.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</section>`).join("")}</div>
 <h2>NCAAの選手にとっての意味</h2>
 <p class="body">学内の仕事は、時間の上限さえ守れば選手でもできます（練習との両立は、チームの規則の問題です）。一方、<b>SNSの企業案件、サイン会、キャンプ、<span class="nw">広告への出演</span></b>は、大学が雇い主の学内就労にも、専攻に関係するCPT・OPTにも、ふつうは当てはまりません。フロリダ大学の国際センターも「NILの活動が、CPT・OPTの許可の対象になることはまれ」と書いています${conf("","p","g_ufl")}。くわしくは<button class="lnk0" data-go="g-nil">留学生アスリートのNIL</button>のページへ。</p>
 <h2>2026年に動いたこと（裁判所が止めています）</h2>
 <ol class="pipe vzp">${[["在留期間を「最長4年」に固定する規則","2026年7月17日に公布。修了後の猶予やOPTの申請期限（修了後60日→30日）も短くする内容","done"],["連邦地裁が、規則を無効に","11月16日（Presidents' Alliance v. DHS）。いまは従来の「在学期間中」の扱いと、従来の期限（修了後60日以内）が続いています","done"],["CPTを狭めるSEVPの通知（8月12日・24日）","単位になる実習でも、課程の学生全員に必須でなければ、CPTと認めない内容","done"],["連邦地裁が、通知を一時停止","11月17日（AAU v. DHS）。裁判が続くあいだは適用されません","now"]].map(s=>`<li class="${s[2]}"><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>
 <div class="note">政府が控訴する可能性があり、扱いがまた変わることがあります。なお、連邦規則の電子版（eCFR）の「現在の条文」には、${wkCheck}時点でも、無効になった規則の文言（申請期限「30日」）が残っています。数字は、大学のDSOに確認してください${conf("","p","g_cfr2142")}。</div>
 <h2>まだ案の段階：OPTの手数料</h2>
 <p class="body">国土安全保障省は2026年10月8日、OPTに新しい手数料を設ける規則の案を出しました。留学生1人につき、<b>最初のOPTで<span class="nw">7万ドル</span>、2回目からは<span class="nw">3万ドル</span></b>です。在学中のOPTも対象で、2回目からの分にはSTEM OPT（理系の延長）も入ります${conf("","p","g_optfee")}。</p>
 <p class="body"><b>払うのは大学です。</b>大学は、OPTの推薦を出す前に払います。ただし案には、大学がその負担を留学生や勤め先に回すこともありうる、と書かれています。案のとおりに決まると、大学が払わないかぎり、OPTは使えません。</p>
 <p class="body"><b>まだ決まっていません。</b>意見の募集は11月9日に終わり、2027年1月1日の時点で、連邦官報に最終の規則は見当たりません。案では、最終の規則が出てから60日後に始まり、そのあとに大学の推薦を受ける人が対象です。</p>
 ${gcite("cfr2142","cfr2142o","cfr2141","cfr274","sitswork","sitstrain","uscisopt","uscisstem","ufl","ds","aau","fred","optfee")}${gNext()}`};

 
VIEWS["g-nil"]=()=>`${gHead("06｜ビザ・NIL・お金","留学生アスリートのNIL：<br>事例と、確認すること","NIL（名前・肖像・プロフィールを使った収入）は、NCAAの規則では留学生も認められています。でも、移民法で「してよい」かは別の問題です。2026年12月時点で、政府の指針はありません。")}
 ${wkWarn}
 <h2>いまの状況：3つの「ない」</h2>
 <div class="grid g3">${[["政府の指針がない","SEVP（留学生の制度の担当）は2021年7月に「検討を続ける」と通知しました。それ以降、NILについての指針は出ていません。","p","g_bcm"],["認める法律がない","留学生のNILを認める修正案（2026年5月、Trahan議員など）や過去の法案（S.3054）はありますが、成立していません。SCORE Act（H.R.4312）の本文にも、留学生の条項はありません。","p","g_trahan"],["大学からの支払いの扱いが決まっていない","2025年の和解で始まった、大学から選手への直接の支払い（収益分配）を、F-1の学生が受け取ってよいかは未確定です。","u"]].map(c=>`<div class="card"><h3>${c[0]} ${conf("",c[2],c[3])}</h3><p class="mut2">${c[1]}</p></div>`).join("")}</div>
 <h2>どこまでなら、という考え方</h2>
 <p class="body">政府の公式な線引きはありません。大学や法律事務所の解説では、次のように整理されることが多いです${conf("","s","g_parker")}。<b>同じ活動でも、大学によって判断がちがいます。</b></p>
 <p class="body">米国外での活動や、名前・肖像の使用料のような収入をどう扱うかは、大学や法律事務所の解説によって考え方が分かれています。このサイトでは、どの活動なら安全かという線引きは示しません。</p>
 <p class="body">大学による考え方は、はっきり分かれています（いずれも各大学の公開ページ）。</p>
 ${uxCmp(["大学","米国の外（母国など）での有償のNIL","米国内での有償のNIL"],[
  [`フロリダ大学${conf("","p","g_ufl")}`,`<span class="tg tg-y">場合により可</span>母国にいる間は、米国の会社から役務の報酬を受け取れる場合がある`,`—`],
  [`オハイオ大学${conf("","p","g_ohio")}`,`<span class="tg tg-y">場合により可</span>母国でなら可能な場合がある`,`—`],
  [`TCU${conf("","p","g_tcu")}`,`<span class="tg tg-y">場合により可</span>国外なら可能な場合がある`,`—`],
  [`オレゴン大学${conf("","p","g_oregon")}`,`<span class="tg tg-n">助言・許可しない</span>政府の明確化がない限り、助言も許可もしない`,`<span class="tg tg-n">助言・許可しない</span>同じく、助言も許可もしない`],
  [`ケネソー州立大学${conf("","p","g_ksu")}`,`<span class="tg tg-q">助言できない</span>政府の指針がないので助言できない。移民弁護士に相談を`,`<span class="tg tg-q">助言できない</span>同じ`]],
  {cap:"大学による考え方のちがい",note:"「—」は、その大学のページに書かれていない項目です。自分の大学の国際学生オフィス（DSO）の考えを、必ず確かめてください。"})}
 <p class="body">また、使用料（ロイヤリティ）の形でも、<b>成績や出場に連動したボーナス</b>があると、役務の対価とみなされる危険が高まる、という指摘があります${conf("","s","g_munck")}。「受け身の収入と呼んでも、何の対価かは変わらない」という移民弁護士の反対意見もあります${conf("","s")}。</p>
 <h2>NILの活動の前に、大学に確認すること</h2>
 <p class="body">「これを守れば大丈夫」という保証ではありません。契約や活動の前に、<b>最低限、確認しておくこと</b>です。</p>
 <ol class="wk-ck" data-chk="nil">${[
  ["大学の国際学生オフィス（DSO）に、事前に相談する","答えは、メールなどの書面で残します。「助言できない」とする大学もあります。"],
  ["体育局のコンプライアンス担当に報告・確認する","米国外の活動もふくめて、すべて報告を求める大学があります。D1では、合計600ドル以上の学外のNILは「NIL Go」への報告が必要です。"],
  ["契約の前に、移民法の専門家（弁護士）に見てもらう","何が許されるかを最終的に判断できるのは弁護士だけ、と書いている大学もあります。"],
  ["税のことは、税の専門家に確認する","米国と日本の両方で、申告が必要になることがあります。大学の留学生担当と、税理士などの専門家に確認してください。"],
  ["CPT・OPTを使うなら、許可の日より前に働かない","CPTはDSOの承認が書かれたI-20、OPTは就労許可証（EAD）の開始日から。"],
 ].map(([t,d])=>`<li><b>${t}</b><span>${d}</span></li>`).join("")}</ol>
 <div class="note">許可のない就労は、SEVISの記録の終了や出国につながり、将来のビザ（就労ビザなど）にも影響することがあります${conf("","p","g_sitswork")}。NCAAの規則で「できる」ことと、移民法で「してよい」ことは別です。NCAAのNIL方針のQ&Aも、留学生は在留資格と税について大学のDSOに相談するよう書いています${conf("","p","g_ncaanil")}。</div>
 <p class="body">F-1で働ける形（学内就労・CPT・OPTなど）は<button class="lnk0" data-go="g-work">学生ビザで働ける形</button>に、お金の全体は<button class="lnk0" data-go="m-aid">お金のページ</button>にまとめています。</p>
 ${gcite("bcm","ncaanil","cfr274","cfr2141","ufl","ohio","oregon","ksu","parker","munck","fisher","csc","score","trahan","s3054")}${gNext()}`;



const GC_KEY="beyond_grades";
const GC_AREA={E:["英語・国語",1,"English"],M:["数学",1,"Mathematics"],S:["理科",.5,"Natural/Physical Science"],SS:["社会（地理歴史・公民）",.5,"Social Science"],A:["英語以外の外国語",.5,"Additional（Foreign Language）"]};
const GC_YEARS=[["c3","中3"],["h1","高1"],["h2","高2"],["h3","高3"]];


const GC_PRESET={
 c3:[["国語","E"],["社会","SS"],["数学","M"],["理科","S"],["外国語（英語）","E"]],
 h1:[["現代の国語","E"],["言語文化","E"],["数学Ⅰ","M"],["数学Ａ","M"],["英語コミュニケーションⅠ","E"],["論理・表現Ⅰ","E"],["物理基礎","S"],["化学基礎","S"],["生物基礎","S"],["地理総合","SS"],["歴史総合","SS"],["公共","SS"]],
 h2:[["論理国語","E"],["文学国語","E"],["古典探究","E"],["数学Ⅱ","M"],["数学Ｂ","M"],["英語コミュニケーションⅡ","E"],["論理・表現Ⅱ","E"],["物理","S"],["化学","S"],["生物","S"],["日本史探究","SS"],["世界史探究","SS"],["地理探究","SS"],["倫理","SS"],["政治・経済","SS"]],
 h3:[["論理国語","E"],["文学国語","E"],["古典探究","E"],["数学Ⅲ","M"],["数学Ｃ","M"],["英語コミュニケーションⅢ","E"],["論理・表現Ⅲ","E"],["物理","S"],["化学","S"],["生物","S"],["日本史探究","SS"],["世界史探究","SS"],["地理探究","SS"],["倫理","SS"],["政治・経済","SS"]]};
const GC_MORE=[["国語表現","E"],["国語（学校設定科目）","E"],["英語（学校設定科目）","E"],["数学（学校設定科目）","M"],["科学と人間生活","S"],["地学基礎","S"],["地学","S"],["理科（学校設定科目）","S"],["地理歴史・公民（学校設定科目）","SS"],["中国語（その他の外国語）","A"],["韓国語（その他の外国語）","A"],["フランス語（その他の外国語）","A"],["ドイツ語（その他の外国語）","A"],["スペイン語（その他の外国語）","A"]];
 
const GC_REN={"英語":"外国語（英語）","数学A":"数学Ａ","数学B":"数学Ｂ","数学C":"数学Ｃ","古典（学校独自の科目名）":"国語（学校設定科目）","英語（学校独自の科目名）":"英語（学校設定科目）","数学（学校独自の科目名）":"数学（学校設定科目）","理科（学校独自の科目名）":"理科（学校設定科目）","地理・歴史・公民（学校独自の科目名）":"地理歴史・公民（学校設定科目）","中国語":"中国語（その他の外国語）","韓国語":"韓国語（その他の外国語）","フランス語":"フランス語（その他の外国語）","ドイツ語":"ドイツ語（その他の外国語）","スペイン語":"スペイン語（その他の外国語）"};
const GC_REQ={I:{gpa:2.3,E:4,M:3,S:2,X:1,SS:2,A:4},II:{gpa:2.2,E:3,M:2,S:2,X:3,SS:2,A:4}};
const GC=(()=>{let d=null;try{d=JSON.parse(localStorage.getItem(GC_KEY)||"null")}catch(e){}
 if(!d||!d.y){d={y:{}};GC_YEARS.forEach(([k])=>{d.y[k]=GC_PRESET[k].map(([t,a])=>({t,a,g:0}))})}
 Object.values(d.y).forEach(L=>(L||[]).forEach(r=>{if(GC_REN[r.t])r.t=GC_REN[r.t]}));d.tab=d.tab||"c3";return d})();
const gcSave=()=>{try{localStorage.setItem(GC_KEY,JSON.stringify(GC))}catch(e){}};
const gcRows=()=>GC_YEARS.flatMap(([y])=>(GC.y[y]||[]).filter(r=>r.g>=1).map(r=>({...r,y,cr:GC_AREA[r.a][1],qp:r.g-1})));
const gcN=()=>gcRows().length;
 
function gcPick(dv){const R=GC_REQ[dv],pool=gcRows().sort((a,b)=>b.g-a.g||b.cr-a.cr),used=new Set(),got={E:0,M:0,S:0,SS:0,X:0,A:0},pick=[];
 const take=(slot,ok,need)=>{for(const r of pool){if(got[slot]>=need-1e-9)break;if(used.has(r)||!ok(r))continue;used.add(r);got[slot]+=r.cr;pick.push(r)}};
 ["E","M","S","SS"].forEach(a=>take(a,r=>r.a===a,R[a]));take("X",r=>["E","M","S"].includes(r.a),R.X);take("A",()=>true,R.A);
 const cr=pick.reduce((s,r)=>s+r.cr,0),gpa=cr?pick.reduce((s,r)=>s+r.qp*r.cr,0)/cr:null;
 const lack=["E","M","S","X","SS","A"].map(k=>[k,Math.max(0,R[k]-got[k])]).filter(x=>x[1]>1e-9);
 return{gpa,cr,got,lack,ok:gpa!=null&&gpa>=R.gpa-1e-9}}
function gcAll(){const r=gcRows(),cr=r.reduce((s,x)=>s+x.cr,0);return cr?{gpa:r.reduce((s,x)=>s+x.qp*x.cr,0)/cr,cr,avg:r.reduce((s,x)=>s+x.g*x.cr,0)/cr}:null}
const GC_SL={E:"英語・国語",M:"数学",S:"理科",X:"英数理の追加",SS:"社会",A:"そのほか"};
const gf1=x=>(Math.round(x*10)/10).toString(),gf2=x=>x.toFixed(2);

 
const gcRow=(y,i,r)=>`<li class="gc-r${r.g?" on":""}"><span class="gc-t">${r.t}<small>NCAAの区分：${GC_AREA[r.a][2]}・${GC_AREA[r.a][1]}単位</small></span><span class="gc-gs" role="radiogroup" aria-label="${r.t}の評定">${[1,2,3,4,5].map(g=>`<button type="button" role="radio" aria-checked="${r.g===g}" data-gcg="${y}|${i}|${g}">${g}</button>`).join("")}</span><button type="button" class="gc-x" data-gcx="${y}|${i}" aria-label="${r.t}を消す">×</button></li>`;
function gcYear(y){const L=GC.y[y]||[];return `<ul class="gc-l">${L.map((r,i)=>gcRow(y,i,r)).join("")}</ul>
 <div class="gc-add"><label class="sel"><select data-gcadd="${y}" aria-label="科目を追加"><option value="">＋ 科目を追加</option>${[...GC_PRESET[y==="c3"?"c3":"h2"],...(y==="c3"?[]:GC_PRESET.h1),...GC_MORE].filter((x,i,a)=>a.findIndex(z=>z[0]===x[0])===i&&!L.some(r=>r.t===x[0])).map(([t,a])=>`<option value="${t}|${a}">${t}（${GC_AREA[a][0]}）</option>`).join("")}</select></label>
 <button type="button" class="gc-clr" data-gcclr="${y}">この学年の評定を消す</button></div>`}
 
const gcApp=()=>APP_ON()?`<div class="app-in"><h3>詳しい結果は、無料の会員登録をすると見られます</h3><ul><li>区分ごとの、足りない単位</li><li>教科ごとの内訳</li><li>基準に届くための、残りの評定の目安</li></ul>
 <p><a class="ab-btn" href="${SITE_CFG.app}signup?from=gpa">登録して詳しい結果を見る</a></p><p class="mut2">登録できるのは高校1年生からです。ここで入れた評定は送られないので、登録したあとの画面でもう一度入れてください。もう登録した人は<a href="${SITE_CFG.app}login?next=/me/gpa">ログイン</a>へ。</p></div>`:"";
function gcResult(){const a=gcAll();if(!a)return `<div class="gc-res empty"><p>評定を1つ入れると、ここにNCAAのコアGPAが出ます。</p></div>`;
 const P=[["I","D1"],["II","D2"]].map(([k,l])=>{const p=gcPick(k),R=GC_REQ[k];const tot=["E","M","S","X","SS","A"].reduce((s,k)=>s+R[k],0);return `<div class="gc-dv ${p.ok&&!p.lack.length?"ok":"ng"}"><div class="gc-dh"><b>${l}</b><span>GPA ${R.gpa}以上<br>（評定平均 ${gf1(R.gpa+1)}以上）</span><em>${p.gpa==null?"—":gf2(p.gpa)}</em><i>${p.ok?(p.lack.length?`GPAは基準以上。ただし単位は ${gf1(p.cr)}/${tot}`:"基準をこえています"):`あと${gf2(Math.max(0,R.gpa-p.gpa))}`}</i></div>
  ${APP_ON()?p.ok&&p.lack.length?"":`<p class="gc-lk${p.lack.length?"":" ok"}">${p.lack.length?`単位は、${tot}のうち${gf1(tot-p.lack.reduce((s,x)=>s+x[1],0))}まで入っています。`:"16単位がそろいました。"}</p>`:`<ol class="gc-bars">${["E","M","S","X","SS","A"].map(s=>{const need=R[s],have=Math.min(need,p.got[s]);return `<li><span>${GC_SL[s]}</span><i style="--w:${(have/need*100).toFixed(0)}%"></i><b>${gf1(have)}<small>/${need}</small></b></li>`}).join("")}</ol>
  ${p.lack.length?`<p class="gc-lk">まだ足りない単位：${p.lack.map(([s,n])=>`${GC_SL[s]} ${gf1(n)}`).join("、")}。高3の卒業までにそろえる必要があります。</p>`:`<p class="gc-lk ok">16単位がそろいました。</p>`}`}</div>`}).join("");
 const pk=gcPick("I"),g=pk.gpa==null?a.gpa:pk.gpa;
 return `<div class="gc-res"><div class="gc-big"><span>D1・D2の判定に使うコアGPA（目安）</span><b class="v">${gf2(g)}</b><small>コア科目の評定の平均にすると ${gf2(g+1)}（調査書の評定平均値とは別）。よい評定の科目から、必要な16単位を選んで計算しています（NCAAの数え方）。</small><small class="gc-ref">参考：入力したすべてのコア科目の平均は ${gf2(a.gpa)}（評定平均 ${gf2(a.avg)}、${gf1(a.cr)}単位ぶん）。判定には使いません。</small></div>${P}</div>${gcApp()}`}
function gcView(id){return `<div class="gc" id="${id}">
 <details class="gc-how"${gcN()?"":" open"}><summary>どの数字を入れればいい？</summary>
  <ol><li><b>通知表（または調査書）の「評定」</b>を入れます。5段階の数字です。観点別の「A・B・C」ではありません。</li>
  <li>各学年の<b>学年末の評定</b>を入れます。3学期制なら3学期（学年末）、2学期制なら後期の欄です。<b class="nw nokp">いまの学年は、いちばん新しい学期の評定</b>を仮に入れてください。</li>
  <li><b>中3は5教科</b>（国語・社会・数学・理科・外国語（英語））だけ。<b>高校は科目ごと</b>（国語なら「現代の国語」「言語文化」など）に入れます。時間割にない科目は × で消し、ない科目は「＋ 科目を追加」から足します。</li>
  <li>保健体育・芸術・家庭・情報・総合的な探究の時間は、<b>NCAAのコア科目に数えない</b>ので入れません。</li><li>科目名は、学習指導要領の表記にそろえています。学校が独自に置いている科目（学校設定科目）は「＋ 科目を追加」の「学校設定科目」から足します。</li></ol>
  <p class="gc-src">NCAAは日本の単位数を使わず、1年間の1科目を、国語・英語・数学は1単位、理科・社会・英語以外の外国語は0.5単位として数えます。日本では英語も「英語・国語」の区分に入ります。どの科目を使うかはNCAA（Eligibility Center）が決めるので、ここの数字は目安です。<a href="https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/Japan.pdf" target="_blank" rel="noopener">NCAA「Japan」</a>・<a href="https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/ECMIP/Academic_Certification_International/Intl_AwardCreditPolicy.pdf" target="_blank" rel="noopener"><span class="nw">単位の数え方</span></a>・<a href="https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/ECMIP/Academic_Certification_International/Intl_CourseTitleUsage.pdf" target="_blank" rel="noopener">使える科目名</a></p></details>
 <details class="gc-how gc-map"><summary><span>学習指導要領の教科と、NCAAのコア科目の対応</span></summary>
  <div class="tw"><table class="gc-mt gc-mt4"><thead><tr><th>学習指導要領の教科（中学／高校）</th><th>おもな科目</th><th>NCAAのコア科目の区分</th><th>1年間の1科目の単位</th></tr></thead><tbody>
  <tr><td data-l="学習指導要領の教科（中学／高校）">国語／国語</td><td data-l="おもな科目">現代の国語・言語文化・論理国語・文学国語・国語表現・古典探究</td><td data-l="NCAAのコア科目の区分">English（英語・母語）</td><td data-l="1年間の1科目の単位">1</td></tr>
  <tr><td data-l="学習指導要領の教科（中学／高校）">外国語（英語）／外国語</td><td data-l="おもな科目">英語コミュニケーションⅠ〜Ⅲ・論理・表現Ⅰ〜Ⅲ</td><td data-l="NCAAのコア科目の区分">English（英語・母語）</td><td data-l="1年間の1科目の単位">1</td></tr>
  <tr><td data-l="学習指導要領の教科（中学／高校）">数学／数学</td><td data-l="おもな科目">数学Ⅰ〜Ⅲ・数学Ａ〜Ｃ</td><td data-l="NCAAのコア科目の区分">Mathematics（数学）</td><td data-l="1年間の1科目の単位">1</td></tr>
  <tr><td data-l="学習指導要領の教科（中学／高校）">理科／理科</td><td data-l="おもな科目">科学と人間生活・物理基礎・物理・化学基礎・化学・生物基礎・生物・地学基礎・地学</td><td data-l="NCAAのコア科目の区分">Natural/Physical Science（理科）</td><td data-l="1年間の1科目の単位">0.5</td></tr>
  <tr><td data-l="学習指導要領の教科（中学／高校）">社会／地理歴史・公民</td><td data-l="おもな科目">地理総合・地理探究・歴史総合・日本史探究・世界史探究・公共・倫理・政治・経済</td><td data-l="NCAAのコア科目の区分">Social Science（社会）</td><td data-l="1年間の1科目の単位">0.5</td></tr>
  <tr><td data-l="学習指導要領の教科（中学／高校）">—／外国語</td><td data-l="おもな科目">英語以外の外国語（その他の外国語に関する科目）</td><td data-l="NCAAのコア科目の区分">Additional Core<span class="nw">（そのほかのコア科目）</span></td><td data-l="1年間の1科目の単位">0.5</td></tr>
  <tr><td data-l="学習指導要領の教科（中学／高校）">保健体育・芸術・家庭・情報など</td><td data-l="おもな科目">体育・保健・音楽Ⅰ・家庭基礎・情報Ⅰ・総合的な探究の時間など</td><td data-l="NCAAのコア科目の区分">コア科目に数えない</td><td data-l="1年間の1科目の単位">—</td></tr>
  </tbody></table></div>
  <p class="gc-src">NCAAの区分は、D1・D2とも「English」「Mathematics」「Natural/Physical Science」「Social Science」と、英数理の追加（Additional English, Math or Natural/Physical Science）、そのほか（Additional Core：外国語・哲学など）です。英語が母語でない国では、英語の授業も「English（英語・母語）」に入ります。科目名は<a href="https://www.mext.go.jp/a_menu/shotou/new-cs/1384661.htm" target="_blank" rel="noopener">文部科学省「学習指導要領」</a>（中学校：平成29年告示、高等学校：平成30年告示）の表記です。</p></details>
 <details class="gc-how gc-cv"><summary><span>日本の評定を、NCAAの基準に直すしくみ</span></summary>
  <p>入力するのは、通知表の<b>評定（1〜5）そのまま</b>です。直す計算は、このページが自動で行います。</p>
  <div class="tw"><table class="gc-mt"><thead><tr><th>日本の評定</th><th>NCAAの成績</th><th>NCAAの点数</th></tr></thead><tbody><tr><td>5</td><td>A</td><td>4</td></tr><tr><td>4</td><td>B</td><td>3</td></tr><tr><td>3</td><td>C</td><td>2</td></tr><tr><td>2</td><td>D</td><td>1</td></tr><tr><td>1</td><td>F</td><td>0</td></tr></tbody></table></div>
  <ol><li>各科目の点数は「評定 − 1」です（NCAA「Japan」の国別ページの表）。</li>
  <li>コアGPA ＝（点数 × 単位）の合計 ÷ 単位の合計。単位は、国語・英語・数学が1、理科・社会・英語以外の外国語が0.5です。</li>
  <li>点数はどれも「評定 − 1」なので、<b>コアGPA ＝ NCAAの単位で重みをつけた<span class="nw nokp">評定平均 − 1</span></b> になります。</li></ol>
  <div class="tw"><table class="gc-mt"><thead><tr><th>区分</th><th>NCAAの基準（コアGPA）</th><th>日本の評定平均に直すと</th><th>必要なコア科目</th></tr></thead><tbody><tr><td>D1</td><td>2.3以上</td><td>3.3以上</td><td>16単位</td></tr><tr><td>D2</td><td>2.2以上</td><td>3.2以上</td><td>16単位</td></tr></tbody></table></div>
  <p class="gc-src">ここでの「評定平均」は、NCAAのコア科目だけを、NCAAの単位で重みをつけて平均したものです。調査書の「評定平均値」（全教科を日本の単位数で平均することが多い）とは一致しないことがあります。D3・NAIA・NJCAAは、この基準を使いません（NAIAには独自の学業の基準があり、D3とNJCAAは各大学の入学基準によります）。</p></details>
 <div class="gc-body"><div class="gc-in"><div class="gc-tabs" role="tablist">${GC_YEARS.map(([k,l])=>{const n=(GC.y[k]||[]).filter(r=>r.g).length;return `<button type="button" role="tab" data-gctab="${k}" aria-selected="${GC.tab===k}">${l}${n?`<small>${n}</small>`:""}</button>`}).join("")}</div>
 <div class="gc-yr" role="tabpanel">${gcYear(GC.tab)}</div></div>
 <div class="gc-out" aria-live="polite">${gcResult()}</div></div></div>`}
 
function gcRe(){document.querySelectorAll(".gc").forEach(el=>{const o=[...el.querySelectorAll("details")].map(d=>d.open);el.outerHTML=gcView(el.id);const n=document.getElementById(el.id);if(n){n.querySelectorAll("details").forEach((d,i)=>{if(i<o.length)d.open=o[i]});if(typeof phrases==="function")phrases(n)}})}
 
function gcSync(){const a=gcAll();if(a&&typeof PROF!=="undefined"){PROF.hy=Math.round(a.avg*100)/100;PROF.gcpa=a.gpa;try{pfSave()}catch(e){}}if(a&&typeof GPA!=="undefined")GPA.v=a.avg;
 gcRe();if(typeof meAfterGc==="function")meAfterGc()}
document.addEventListener("click",e=>{const g=e.target.closest("[data-gcg]"),t=e.target.closest("[data-gctab]"),x=e.target.closest("[data-gcx]"),c=e.target.closest("[data-gcclr]");
 if(g){const[y,i,v]=g.dataset.gcg.split("|");const r=GC.y[y][+i];r.g=r.g===+v?0:+v;gcSave();const sx=scrollY;gcSync();scrollTo(0,sx);return}
 if(t){GC.tab=t.dataset.gctab;gcSave();gcRe();return}
 if(x){const[y,i]=x.dataset.gcx.split("|");GC.y[y].splice(+i,1);gcSave();gcSync();return}
 if(c){GC.y[c.dataset.gcclr].forEach(r=>r.g=0);gcSave();gcSync()}});
document.addEventListener("change",e=>{const s=e.target.closest("[data-gcadd]");if(!s||!s.value)return;const[t,a]=s.value.split("|");GC.y[s.dataset.gcadd].push({t,a,g:0});gcSave();gcSync()});
 
document.addEventListener("click",e=>{if(!e.target.closest("[data-gcopen]"))return;const d=$("#pdlg");if(!d)return;
 d.innerHTML=`<button class="pdx" aria-label="閉じる" data-close>×</button><div class="gc-dlg"><p class="pds">マイプラン</p><h2 id="pdn">科目ごとの評定から、コアGPAを計算する</h2>${gcView("gc-me")}<button type="button" class="pf-gcb done" data-close>入力をおわる</button></div>`;
 d.setAttribute("aria-labelledby","pdn");if(!d.open)d.showModal();d.scrollTop=0;if(typeof phrases==="function")phrases(d)});
 
document.addEventListener("close",e=>{if(e.target&&e.target.id==="pdlg"&&e.target.querySelector(".gc-dlg")&&typeof meRender==="function"&&cur==="me"){meRender(true);const f=$("#mef");if(f){const fm=f.querySelector("form.pf");if(fm)fm.outerHTML=pfForm(false)}}},true);



const $$=s=>[...document.querySelectorAll(s)];
const PAP=[
 {id:"popp11",a:"Popp, Pierce & Hums",y:2011,t:"A comparison of the college selection process for international and domestic student-athletes at NCAA Division I universities",j:"Sport Management Review",x:"SSCI",f:"3.9",fy:"2025",oa:77,d:"10.1016/j.smr.2010.08.003",k:"調査",n:"D1の15校、355人（留学生192人）",tp:1,
  r:"留学生は大学選びで「奨学金の額」と「ヘッドコーチの人柄」を最も重く見ていた。米国の選手は「就職につながる学位」と「大学の評判」が上位。留学生は、大学そのものの特徴を米国の選手より低く評価した。"},
 {id:"lee11",a:"Lee & Opio",y:2011,t:"Coming to America: Challenges and difficulties faced by African student athletes",j:"Sport, Education and Society",x:"SCIE・SSCI",f:"2.7",fy:"2025",oa:128,d:"10.1080/13573322.2011.601144",k:"面接",n:"アフリカ7か国の留学生選手16人",tp:1,
  r:"深刻な問題の多くは受け入れ側から生じていた。学ぶ意欲を低く見られ、文化や宗教を誤解され、多くが人種や出身地域への偏見と差別を経験していた。"},
 {id:"swim23",a:"Swim, Lee & Hums",y:2023,t:"“Sorry, I'm not from here!”: Female international student-athletes' transitions into college athletics in the United States",j:"Frontiers in Psychology",x:"SSCI",f:"3.8",fy:"",oa:15,d:"10.3389/fpsyg.2023.1103194",k:"面接",n:"D1の女子テニスの留学生選手10人（現役4人・元6人、7か国・6校）",tp:1,
  r:"適応を左右する4つの要因（個人・対人・認知・文化の距離）は今も有効。教員やほかの学生との関係と、食事・栄養が、あらためて重要な要因として現れた。"},
 {id:"ryba16",a:"Ryba, Stambulova & Ronkainen",y:2016,t:"The work of cultural transition: An emerging model",j:"Frontiers in Psychology",x:"SSCI",f:"3.8",fy:"",oa:177,d:"10.3389/fpsyg.2016.00427",k:"ライフストーリー面接",n:"国境を越えて競技する選手15人",tp:2,
  r:"適応を進めた3つの仕組みは、社会的な立ち位置の作り直し、文化的なやり方のすり合わせ、意味の作り直し。文化の移行を、時間とともに進む「作業」として示すモデルを提案した。"},
 {id:"ryba12",a:"Ryba, Haapanen, Mosek & Ng",y:2012,t:"Towards a conceptual understanding of acute cultural adaptation: A preliminary examination of ACA in female swimming",j:"Qualitative Research in Sport, Exercise and Health",x:"SCIE・SSCI",f:"3.4",fy:"2025",oa:121,d:"10.1080/2159676X.2011.653498",k:"概念＋事例",n:"豪州で3週間合宿したフィンランドの女子競泳選手6人",tp:2,
  r:"短い滞在での新しい文化への適応は、身の回りの文化的な資源を使って、基本的な心理的欲求を満たすことで進む。合宿の事例では、チームの「つながり（relatedness）」が適応を支えていた。"},
 {id:"ryba18",a:"Ryba, Schinke, Stambulova & Elbe",y:2018,t:"ISSP position stand: Transnationalism, mobility, and acculturation in and through sport",j:"International Journal of Sport and Exercise Psychology",x:"SSCI",f:"2.7",fy:"2025",oa:109,d:"10.1080/1612197X.2017.1280836",k:"学会の公式見解",n:"国際スポーツ心理学会（ISSP）",tp:2,
  r:"スポーツの専門職や現場の組織は、文化に対応する力を育てることに、時間や資源をあまり割いていないように見える。国境を越える選手を支えるための、研究と実践への提言をまとめた。"},
 {id:"ronk19",a:"Ronkainen, Khomutova & Ryba",y:2019,t:"“If my family is okay, I'm okay”: Exploring relational processes of cultural transition",j:"International Journal of Sport and Exercise Psychology",x:"SSCI",f:"2.7",fy:"2025",oa:44,d:"10.1080/1612197X.2017.1390485",k:"ライフストーリー面接",n:"国境を越えた選手2人（各3回）",tp:2,
  r:"家族やパートナーを含む人間関係が、移行を乗り切るうえで決定的だった。適応に終わりはなく、複数の場所に属しながら進んでいった。"},
 {id:"ryba15",a:"Ryba, Stambulova, Ronkainen, Bundgaard & Selänne",y:2015,t:"Dual career pathways of transnational athletes",j:"Psychology of Sport and Exercise",x:"SCIE・SSCI",f:"3.9",fy:"",oa:237,d:"10.1016/j.psychsport.2014.06.002",k:"ナラティブ面接",n:"選手6人（男女3人ずつ）",tp:4,
  r:"国境を越える選手の「競技と学業の両立」の道筋を、中等教育から高等教育へ移る時期に注目して分けた。道筋は3つで、移動の向きと、移動のいちばんの動機によって分かれていた。"},
 {id:"berry97",a:"Berry",y:1997,t:"Immigration, acculturation, and adaptation",j:"Applied Psychology: An International Review",x:"SSCI",f:null,fy:"",oa:13661,d:"10.1111/j.1464-0597.1997.tb01087.x",k:"理論・レビュー",n:"—",tp:3,
  r:"文化変容と適応を調べるための枠組みを示した。長い目で見た心理的な結果は、出身社会・移住先の社会・個人の要因によって大きく変わる。多様な文化を認め、統合を目指す方針の利点と代償を、政策の面から論じた。"},
 {id:"ward98",a:"Ward, Okura, Kennedy & Kojima",y:1998,t:"The U-curve on trial: A longitudinal study of psychological and sociocultural adjustment during cross-cultural transition",j:"International Journal of Intercultural Relations",x:"SSCI",f:"2.7",fy:"",oa:693,d:"10.1016/S0147-1767(98)00008-X",k:"縦断調査",n:"ニュージーランドに来た日本からの留学生35人",tp:3,
  r:"「最初は楽しく、その後に落ち込む」というU字カーブは支持されなかった。適応の問題は到着した直後が最も大きく、時間とともに小さくなった。"},
 {id:"zhang11",a:"Zhang & Goodson",y:2011,t:"Predictors of international students' psychosocial adjustment to life in the United States: A systematic review",j:"International Journal of Intercultural Relations",x:"SSCI",f:"2.7",fy:"",oa:798,d:"10.1016/j.ijintrel.2010.11.011",k:"系統的レビュー",n:"米国の留学生研究",tp:3,
  r:"米国の留学生の心理的・社会文化的な適応を予測する要因を、結果の種類ごとに整理した系統的レビュー。留学生の健康を支えるための示唆で結ばれている。"},
 {id:"smith11",a:"Smith & Khawaja",y:2011,t:"A review of the acculturation experiences of international students",j:"International Journal of Intercultural Relations",x:"SSCI",f:"2.7",fy:"",oa:1741,d:"10.1016/j.ijintrel.2011.08.004",k:"レビュー",n:"—",tp:3,
  r:"留学生のストレス源として、言語、学業、社会文化的な適応、差別、生活上の問題を整理した。対処の仕方もストレスに影響し、ソーシャルサポートはストレスを和らげる大切なものとされた。"},
 {id:"sawir08",a:"Sawir, Marginson, Deumert, Nyland & Ramia",y:2008,t:"Loneliness and international students: An Australian study",j:"Journal of Studies in International Education",x:"SSCI",f:"2.9",fy:"",oa:1206,d:"10.1177/1028315307299699",k:"面接",n:"豪州の留学生200人",tp:3,
  r:"3分の2が、とくに最初の数か月に孤独や孤立を経験していた。家族との距離による孤独、人間関係を失う孤独に加えて、慣れた文化や言語がないことによる「文化的な孤独」があり、周りの支えが十分な学生にも起こる。"},
 {id:"park13",a:"Park, Lavallee & Tod",y:2013,t:"Athletes' career transition out of sport: A systematic review",j:"International Review of Sport and Exercise Psychology",x:"SSCI",f:"7.4",fy:"2025",oa:846,d:"10.1080/1750984X.2012.687053",k:"系統的レビュー",n:"126本の研究（1968〜2010年）",tp:4,
  r:"競技を離れたあとの適応は、自己像（アイデンティティ）などの移行の要因や、ソーシャルサポートなどの資源と関係していた。移行の前から始める支援をすすめている。"},
 {id:"stam21",a:"Stambulova, Ryba & Henriksen",y:2021,t:"Career development and transitions of athletes: The International Society of Sport Psychology position stand revisited",j:"International Journal of Sport and Exercise Psychology",x:"SSCI",f:"2.7",fy:"2025",oa:682,d:"10.1080/1612197X.2020.1737836",k:"学会の公式見解",n:"ISSP（2009年版の改訂）",tp:4,
  r:"選手のキャリアと移行の研究を整理し直した。文化の移行や、競技と学業の両立など新しい流れと、キャリア支援の新しい動きをまとめている。"},
 {id:"gull12",a:"Gulliver, Griffiths & Christensen",y:2012,t:"Barriers and facilitators to mental health help-seeking for young elite athletes: A qualitative study",j:"BMC Psychiatry",x:"SCIE",f:"4.6",fy:"2025",oa:884,d:"10.1186/1471-244X-12-157",k:"フォーカスグループ",n:"16〜23歳のトップ選手15人（豪州）",tp:5,
  r:"相談をためらう最大の理由は偏見（スティグマ）。ほかに、心の健康についての知識の不足と、過去の嫌な経験。後押しになるのは、周りの励まし、相談先との顔なじみの関係、とくにコーチの前向きな態度。"},
 {id:"more18",a:"Moreland, Coxe & Yang",y:2018,t:"Collegiate athletes' mental health services utilization: A systematic review of conceptualizations, operationalizations, facilitators, and barriers",j:"Journal of Sport and Health Science",x:"SCIE・SSCI",f:null,fy:"",oa:297,d:"10.1016/j.jshs.2017.04.009",k:"系統的レビュー",n:"米国の研究21本（2005〜2016年）",tp:5,
  r:"米国の大学の選手は、心の健康のサービスを使う意思を持っている。実際に使うかどうかは、性別、偏見の感じ方、仲間やコーチの雰囲気、サービスの利用しやすさで変わる。"},
 {id:"naoi11",a:"Naoi, Watson, Deaner & Sato",y:2011,t:"Multicultural issues in sport psychology and consultation",j:"International Journal of Sport and Exercise Psychology",x:"SSCI",f:"2.7",fy:"2025",oa:39,d:"10.1080/1612197X.2011.567101",k:"質問紙調査",n:"大学の選手573人（日本302人・米国271人）",tp:5,
  r:"日本の選手は米国の選手より、同じ性別・同じ競技経験・自分の文化を知っている・年の近い相談相手を重視した。日本の選手は、心の技術ならチームメイト、心の健康なら友人に、まず頼る傾向が強かった。米国の選手は、どちらもまず家族に頼る傾向が強かった。"},
 {id:"schi12",a:"Schinke, McGannon, Parham & Lane",y:2012,t:"Toward cultural praxis and cultural sensitivity: Strategies for self-reflexive sport psychology practice",j:"Quest",x:"SCIE・SSCI",f:"2.2",fy:"2025",oa:156,d:"10.1080/00336297.2012.653264",k:"概念＋実践の振り返り",n:"—",tp:6,
  r:"スポーツ心理の支援者が自分を振り返ることは、文化の違いを理解する助けになる。先住民の選手を支援した経験を例に、振り返りのない支援は文化への感受性を狭め、振り返る支援は広げることを示した。"},
 {id:"jow03",a:"Jowett & Cockerill",y:2003,t:"Olympic medallists' perspective of the athlete–coach relationship",j:"Psychology of Sport and Exercise",x:"SCIE・SSCI",f:"3.9",fy:"",oa:1007,d:"10.1016/S1469-0292(02)00011-0",k:"面接",n:"オリンピックのメダリスト12人",tp:6,
  r:"選手とコーチの関係は、親密さ（信頼・尊敬）、共通の理解（目標の共有）、補い合い（協力し応え合うやり取り）の3つで表された。"},
  
 {"id":"newell23","a":"Newell & Sethi","y":2023,"t":"Exploring the Perception of Division I Coaches and Administrators About International Collegiate Athlete Exclusion From Name, Image, and Likeness Opportunities","j":"Journal of Sport Management","x":"SCIE・SSCI","f":"4.6","fy":"2025","oa":20,"d":"10.1123/jsm.2022-0141","k":"探索的研究","n":"D1の競技部門の職員とコーチ（人数は要旨に記載なし）","tp":1,"r":"留学生選手は学生ビザ（F-1）の制約で、NIL（名前・肖像などの権利）による収入の機会から事実上締め出されている。その影響は、教育、財政、公平性などの領域に及ぶと受け止められていた。"},
 {"id":"peri24","a":"Pericak, Felli & Sethi","y":2024,"t":"Our dorm, our home, our friends, family: experiences of belonging among international college athletes","j":"Sport, Education and Society","x":"SCIE・SSCI","f":"2.7","fy":"2025","oa":11,"d":"10.1080/13573322.2023.2264853","k":"フォーカスグループ","n":"米国南部のD3の小規模私立大学の留学生選手18人","tp":1,"r":"留学生選手はさまざまな困難を、帰属感を見つけることで乗り越えていた（題名は「寮が家、友だちが家族」という意味）。一方で、なじむために同化を強いられていると感じてもいた。"},
 {"id":"frank23","a":"Franklin, Brown, Vickers & Harrison","y":2023,"t":"Across the Pond: An Exploration of the American Collegiate System as a Pathway for Elite British Female Gymnasts","j":"The Sport Psychologist","x":"SCIE・SSCI","f":"1.3","fy":"2025","oa":3,"d":"10.1123/tsp.2022-0127","k":"面接","n":"米国の大学に渡りNCAAで競技した英国の元トップ女子体操選手7人","tp":1,"r":"米国の大学は、英国の体操界を支配していた厳しく上意下達の文化から離れ、良い環境で競技を続けられる道になっていた。競技と人としての成長が続き、引退もうまく迎えられていた。"},
 {"id":"cart24","a":"Cartigny, Harrison, Vickers & Potrac","y":2024,"t":"“What am I doing here?” Experiences of unsuccessful and delayed successful crisis transitions during athlete migration","j":"International Journal of Sport and Exercise Psychology","x":"SSCI","f":"2.7","fy":"2025","oa":15,"d":"10.1080/1612197x.2023.2190335","k":"面接（振り返り）","n":"スポーツ奨学金で英国から米国の大学に渡った女子バスケットボール選手8人","tp":1,"r":"移行が「危機」となった経験を分析した。渡る前の計画、行き先の環境を前もって知ること、受け入れ側の配慮が対処を支え、競技団体による渡航前の準備と、大学側が危機に気づくことが重要だとした。"},
 {"id":"jara23","a":"Jara-Pazmino & Pack","y":2023,"t":"A Post-Pandemic Exploration of International Student-Athlete Personal Branding and Fan Interaction via Social Media","j":"American Behavioral Scientist","x":"SSCI","f":"1.7","fy":"","oa":22,"d":"10.1177/00027642221118289","k":"面接","n":"NCAAのD1・D2の留学生選手10人","tp":1,"r":"4つのテーマ（SNSを見る側と発信する側、NIL規則の影響、SNSでの自分のブランドづくり、ファンとの交流）が見つかった。留学生選手の発信がファンとの交流に持つ価値と、NILの制限によるその影響を、大学スポーツの関係者に伝えることを目的とした。"},
 {"id":"parr20","a":"Parrish, Otto & Dodson","y":2020,"t":"Talent migration in NCAA division I tennis: an exploratory study","j":"Sport in Society","x":"SSCI","f":"2.1","fy":"2025","oa":10,"d":"10.1080/17430437.2020.1804107","k":"選手・コーチのデータの記述分析","n":"NCAA D1テニスの選手とコーチ","tp":1,"r":"テニスはNCAAで留学生の割合が最も高い競技で、D1では男女とも選手の過半数が留学生だった。最大の送り出し国はスペインで、D1のテニスのコーチも約30%が外国出身だった。"},
 {"id":"schi13","a":"Schinke, McGannon, Battochio & Wells","y":2013,"t":"Acculturation in elite sport: a thematic analysis of immigrant athletes and coaches","j":"Journal of Sports Sciences","x":"SCIE","f":"3.1","fy":"2025","oa":163,"d":"10.1080/02640414.2013.794949","k":"フォーカスグループ","n":"カナダに移った移民のトップ選手13人と、そのコーチ10人","tp":2,"r":"文化変容は、出身地と受け入れ先の文化の決まりごとのあいだを行き来する流動的な過程だった。もう1つのテーマは適応の負担（acculturation load）で、受け入れ側と分け合うか、支えのある・なしで一方的に背負うかを指していた。"},
 {"id":"schi14","a":"Schinke & McGannon","y":2014,"t":"The acculturation experiences of (and with) immigrant athletes","j":"International Journal of Sport and Exercise Psychology","x":"SSCI","f":"2.7","fy":"2025","oa":58,"d":"10.1080/1612197x.2013.785093","k":"概念論文","n":"—","tp":2,"r":"文化変容を選手一人の課題とせず、チームメイト、コーチ、専門家と分かち合う流動的な過程として捉え直した。「選手の責任」「限られた相互性」「深い相互性」の3つの形を示した。"},
 {"id":"schi17","a":"Schinke, Blodgett, McGannon, Ge, Oghene & Seanor","y":2017,"t":"Adjusting to the Receiving Country Outside the Sport Environment: A Composite Vignette of Canadian Immigrant Amateur Elite Athlete Acculturation","j":"Journal of Applied Sport Psychology","x":"SCIE・SSCI","f":"3.6","fy":"2025","oa":33,"d":"10.1080/10413200.2016.1243593","k":"会話的面接（合成ビネット）","n":"カナダの移民のアマチュアのトップ選手24人","tp":2,"r":"競技の外の日常生活で受け入れ先の文化と出会った最初の時期には、希望（機会があふれている）、不確かさと恐れ、そして怒り・屈辱・心がかたくなること（人前での非難）の3つのテーマがあった。"},
 {"id":"schi16","a":"Schinke, Blodgett, McGannon, Ge, Oghene & Seanor","y":2016,"t":"A Composite Vignette on Striving to Become “Someone” in My New Sport System: The Critical Acculturation of Immigrant Athletes","j":"The Sport Psychologist","x":"SCIE・SSCI","f":"1.3","fy":"2025","oa":33,"d":"10.1123/tsp.2015-0126","k":"合成ビネット（創作的ノンフィクション）","n":"受け入れ国の競技システムに入った移民のトップ選手（人数は要旨に記載なし）","tp":2,"r":"選手の語りは、国への愛着へのあこがれ、その幻滅、「結果と引き換えのお金」という、互いに矛盾する物語のあいだを行き来していた。"},
 {"id":"ely21","a":"Ely & Ronkainen","y":2021,"t":"“It’s not just about football all the time either”: transnational athletes’ stories about the choice to migrate","j":"International Journal of Sport and Exercise Psychology","x":"SSCI","f":"2.7","fy":"2025","oa":24,"d":"10.1080/1612197x.2019.1637364","k":"ナラティブ面接（2回ずつ）","n":"国境を越えて欧州に移り、アメリカンフットボールを1シーズン以上した男子選手9人","tp":2,"r":"国外に移ることを選んだ物語は「米国から逃れる」「自分を証明する」「旅の手段」の3つの型に分かれた。どの物語を持つかで、適応と心の健康、現地との関わり方が違っていた。"},
 {"id":"prato21","a":"Prato, Torregrossa, Ramis, Alcaraz & Smith","y":2021,"t":"Assembling the sense of home in emigrant elite athletes: Cultural transitions, narrative and materiality","j":"Psychology of Sport and Exercise","x":"SCIE・SSCI","f":"3.9","fy":"","oa":23,"d":"10.1016/j.psychsport.2021.101959","k":"ライフストーリー面接","n":"五輪を目指して国外に移ったコロンビアの選手7人（女4・男3）","tp":2,"r":"選手は住まいと練習施設の2か所に新しい「家」をつくっていた。建物の空間、物、食べ物、電子機器、競技用具との関わりが、その手助けにも妨げにもなった。"},
 {"id":"sam20","a":"Samuel, Stambulova & Ashkenazi","y":2020,"t":"Cultural transition of the Israeli men’s U18 national handball team migrated to Germany: a case study","j":"Sport in Society","x":"SSCI","f":"2.1","fy":"2025","oa":53,"d":"10.1080/17430437.2019.1565706","k":"縦断的な事例研究（質的・量的）","n":"ドイツで1シーズン活動したイスラエルのU18男子ハンドボール代表","tp":2,"r":"移行の要求と壁は、コートの上（練習量の増加、けが）とコートの外（ホテル暮らし、文化の違い）の両方にあった。選手は移行を大きく前向きなものと受け止めたが、対処の仕方とたどる経過は人によって違った。"},
 {"id":"hiro22","a":"Hirose & Meijen","y":2022,"t":"An exploration of elite Japanese female footballers’ acute cultural transition experiences in Europe","j":"Science and Medicine in Football","x":"SCIE","f":"3.5","fy":"2025","oa":6,"d":"10.1080/24733938.2022.2133161","k":"面接","n":"スペイン・ポルトガルのプロリーグに移った日本のトップ女子サッカー選手9人","tp":2,"r":"移った直後の前向きな適応として「人の優しさに心を開く」「家族の捉え直し」「新しい考え方を学ぶ」の3つのテーマが見つかった。集団主義と個人主義の違いが、生活の満足と競技力の関係に影響すると論じた。"},
 {"id":"ungr20","a":"Ungruhe & Agergaard","y":2020,"t":"Cultural transitions? Transcultural and border-crossing activities among sport labor migrants","j":"Sport in Society","x":"SSCI","f":"2.1","fy":"2025","oa":24,"d":"10.1080/17430437.2020.1702780","k":"複数地点のフィールドワーク・面接","n":"北欧のクラブに移った西アフリカ出身の男子サッカー選手20人（現役・元）","tp":2,"r":"選手はキャリアを通じて、出身地と移籍先をまたぐ活動を続けて課題を乗り越えていた。「出身の文化」と「新しい文化」を分けて考える文化の移行モデルの前提に疑問を投げかけた。"},
 {"id":"gent24","a":"Gentile & Arth","y":2024,"t":"“A Beautiful Experience”: The Cultural Transitions of Latin American Minor League Baseball (MiLB) Players","j":"Communication & Sport","x":"SSCI","f":"2.5","fy":"","oa":7,"d":"10.1177/21674795221125444","k":"面接","n":"中南米出身のマイナーリーグ（MiLB）選手24人とコーチ1人","tp":2,"r":"米国での生活への移行には困難もあったが、多くは前向きな経験だった。選手は自分を、主に性格の特徴と国籍で捉えていた。"},
 {"id":"weed12","a":"Weedon","y":2012,"t":"‘Glocal boys’: Exploring experiences of acculturation amongst migrant youth footballers in Premier League academies","j":"International Review for the Sociology of Sport","x":"SSCI","f":"3.0","fy":"","oa":98,"d":"10.1177/1012690211399221","k":"面接","n":"プレミアリーグのアカデミーに移った移民の若手選手と、アカデミーのスタッフ","tp":2,"r":"移民であり、思春期であり、トップ選手でもある若手は、厳しい練習と慣れない社会・文化への適応を同時に求められる。個人の文化変容と、若手が移る背景にある政治経済の関係を論じた。"},
 {"id":"chiba01","a":"Chiba, Ebihara & Morino","y":2001,"t":"GLOBALIZATION, NATURALIZATION AND IDENTITY: The Case of Borderless Elite Athletes in Japan","j":"International Review for the Sociology of Sport","x":"SSCI","f":"3.0","fy":"","oa":93,"d":"10.1177/101269001036002005","k":"事例分析","n":"日本のアイスホッケーのカナダ出身選手、サッカーの呂比須ワグナー選手など、日本に帰化した選手","tp":2,"r":"国籍や民族を越える「ボーダーレス」な選手が、日本でどう受け入れられ、どう位置づけられるかを分析した。外国出身の選手が日本の文化に同化し変わっていく過程と、競技団体やメディアの役割を論じた。"},
 {"id":"yim23","a":"Yim, Kim, Du & James","y":2023,"t":"Sport participation, acculturative stress, and depressive symptoms among international college students in the United States","j":"Frontiers in Psychiatry","x":"SCIE・SSCI","f":"3.8","fy":"","oa":18,"d":"10.3389/fpsyt.2023.1104325","k":"調査","n":"米国の留学生203人","tp":3,"r":"スポーツへの参加が多いほどうつ症状は少なく、文化適応のストレスが強いほど多かった。ストレスを介した効果は見られず、欧州出身者はアジアなど欧州以外の出身者よりストレスもうつ症状も低かった。"},
 {"id":"jack26","a":"Jackman, Hawkins, Bird, Williamson, Vella & Lazuras","y":2026,"t":"Loneliness in sport: A systematic mixed studies review","j":"International Review of Sport and Exercise Psychology","x":"SSCI","f":"7.4","fy":"2025","oa":18,"d":"10.1080/1750984x.2024.2405507","k":"系統的レビュー","n":"194本の研究（88,516人）","tp":3,"r":"スポーツでの孤独には、社会文化、組織、対人、個人の4つの水準の危険因子があった。孤独は、心の健康や人間関係、意欲、行動の悪化と結びついていた。"},
 {"id":"smith15","a":"Smith, Hanrahan, Anderson & Abbott","y":2015,"t":"Predicting Homesickness in Residential Athletes","j":"Journal of Clinical Sport Psychology","x":"SSCI","f":"1.5","fy":"2025","oa":14,"d":"10.1123/jcsp.2014-0025","k":"調査","n":"豪州国立スポーツ研究所（AIS）で寮生活をする選手（人数は要旨に記載なし）","tp":3,"r":"ホームシックは、AISでの不調と競技離脱の大きな原因とされている。ホームシックを予測したのは神経症傾向、自尊感情、気をそらして逃げる対処で、奨学金での生活を始める前にリスクの高い選手を見つけ、支えられるとした。"},
 {"id":"ager14","a":"Agergaard & Ryba","y":2014,"t":"Migration and Career Transitions in Professional Sports: Transnational Athletic Careers in a Psychological and Sociological Perspective","j":"Sociology of Sport Journal","x":"SCIE・SSCI","f":"2.4","fy":"2025","oa":146,"d":"10.1123/ssj.2013-0031","k":"面接","n":"国境を越えて競技する女子プロ選手（人数は要旨に記載なし）","tp":4,"r":"国境を越える選手のキャリアには3つの移行がある。人のつながりと本人の動きによる国外からの採用、文化的・心理的な適応と帰属感を伴う定着、つながりと帰属感の作り直しを伴う引退。"},
 {"id":"luo25","a":"Luo, Tang, Li, Sun, Guo & Xu","y":2025,"t":"East Asian expatriate football players and national team success: Chinese, Japanese, and South Korean players in Europe (2000–2024)","j":"Scientific Reports","x":"SCIE","f":"4.9","fy":"2025","oa":7,"d":"10.1038/s41598-024-80953-7","k":"試合データの分析","n":"欧州でプレーした中国・日本・韓国の選手392人（2000〜2024年、22,972試合）","tp":4,"r":"欧州でプレーする選手、とくに上位リーグの選手が多いほど、代表のFIFAランキングが高かった。日本と韓国の選手は中国の選手より欧州での在籍が長く、上位リーグに上がる割合も高かった。"},
 {"id":"stam19","a":"Stambulova & Wylleman","y":2019,"t":"Psychology of athletes' dual careers: A state-of-the-art critical review of the European discourse","j":"Psychology of Sport and Exercise","x":"SCIE・SSCI","f":"3.9","fy":"","oa":492,"d":"10.1016/j.psychsport.2018.11.013","k":"批判的レビュー","n":"欧州の研究42本（2015〜2018年）","tp":4,"r":"欧州の「競技と学業・仕事の両立（デュアルキャリア）」の研究を整理した。競技と仕事の両立、両立の負担、環境、心の健康、支援と支援者の育成が、残された課題だった。"},
 {"id":"stam14","a":"Stambulova & Ryba","y":2014,"t":"A critical review of career research and assistance through the cultural lens: towards cultural praxis of athletes' careers","j":"International Review of Sport and Exercise Psychology","x":"SSCI","f":"7.4","fy":"2025","oa":211,"d":"10.1080/1750984x.2013.851727","k":"レビュー","n":"—","tp":4,"r":"選手のキャリアの研究と支援には、北米・豪州・欧州の3つの主流と、アジア・南米の2つの新しい流れがあった。それぞれの文化の文脈に合った研究と支援が必要だとした。"},
 {"id":"hong24","a":"Hong & Hong","y":2024,"t":"Dual career (DC) experiences of Korean elite judokas before and at university","j":"Psychology of Sport and Exercise","x":"SCIE・SSCI","f":"3.9","fy":"","oa":14,"d":"10.1016/j.psychsport.2023.102564","k":"面接（事例研究）","n":"韓国の同じ大学の4年生で、国際レベルの柔道選手12人（男7・女5）","tp":4,"r":"はじめから競技を優先し、学業は出席の最低条件を満たす程度にとどめる道を歩んでいた。高校では練習の負担から、授業を休んだり、授業中に眠ったり、勉強に集中できなかったりした。著者らは、選手たちは両立に悩んではいなかったと述べている。韓国の柔道選手に特有のキャリアの壁と、対処の資源、必要な支援が示された。"},
 {"id":"lue25","a":"Lue, Petrie & Moore","y":2025,"t":"NCAA international student-athletes’ psychological wellbeing during COVID-19: Gender and academic year","j":"Journal of American College Health","x":"SSCI","f":"1.5","fy":"2025","oa":3,"d":"10.1080/07448481.2025.2459739","k":"調査","n":"NCAAの80校以上の留学生選手509人（2020年4〜5月）","tp":5,"r":"コロナ禍の始まり（2020年4〜5月）に、27.9%がうつ症状の質問紙で注意が必要な水準を、9.2%が強いストレスを示した（診断ではない）。飲酒の問題を除き、女子の留学生選手のほうが高く、文化に配慮した心のケアが必要だとした。"},
 {"id":"haya26","a":"Hayashi, Hoffmann, Brice & Wilson","y":2026,"t":"Mental Health and Help-Seeking: Experiences of International Student-Athletes Competing in National Collegiate Athletic Association Division I","j":"Journal of Clinical Sport Psychology","x":"SSCI","f":"1.5","fy":"2025","oa":3,"d":"10.1123/jcsp.2024-0053","k":"面接","n":"D1の留学生選手15人（13か国、男7・女8）","tp":5,"r":"渡る前に心の不調はなかったが、適応の初期に心の状態と支えが揺らいだ。相談をためらう壁と、相談を後押しするものの両方があった。その後は心の状態も相談への考え方も全体に良くなり、コーチとの関係の変化が転校の判断に影響していた。"},
 {"id":"cast19","a":"Castaldelli-Maia, Gallinaro, Falcão, Gouttebarge, Hitchcock et al.","y":2019,"t":"Mental health symptoms and disorders in elite athletes: a systematic review on cultural influencers and barriers to athletes seeking treatment","j":"British Journal of Sports Medicine","x":"SCIE","f":"","fy":"","oa":348,"d":"10.1136/bjsports-2019-100710","k":"系統的レビュー","n":"トップ選手（プロ・五輪・大学）の研究","tp":5,"r":"治療を受けることの壁は、偏見、心の健康の知識不足、治療を求めたときの過去の嫌な経験、忙しさ、男らしさの規範。白人以外の選手では心の不調が受け入れられにくいなど、文化の影響も報告されている。コーチが受診を後押しする役割が大きい。"},
 {"id":"lee26","a":"Lee, Kim, Robinson & Huh","y":2026,"t":"Mental Health and Cultural Barriers in Collegiate Sport: A Cross-National Mixed Methods Study of U.S. and South Korean Collegiate Athletes","j":"Journal of Sport and Social Issues","x":"SSCI","f":"3.3","fy":"","oa":3,"d":"10.1177/01937235251408815","k":"混合研究法（調査＋面接）","n":"米国と韓国の大学の選手400人（うち面接33人）","tp":5,"r":"米国の選手のほうが心理的な苦痛を多く報告した。著者らは、不調を口にしやすい文化の違いが表れた可能性を指摘している。両国とも周りと組織の支えが心の健康と強く結びついており、相談したくても行動に移せない壁があった。"},
 {"id":"gorc21","a":"Gorczynski, Currie, Gibson, Gouttebarge, Hainline et al.","y":2021,"t":"Developing mental health literacy and cultural competence in elite sport","j":"Journal of Applied Sport Psychology","x":"SCIE・SSCI","f":"3.6","fy":"2025","oa":171,"d":"10.1080/10413200.2020.1720045","k":"論考","n":"—","tp":5,"r":"トップスポーツの心の健康に関する専門家の声明7つは、いずれも心の健康リテラシーを高める教育を勧めている。その教育は、選手個人だけでなく、文化と環境を考えて設計すべきだとした。"},
 {"id":"nogu22","a":"Noguchi, Kuribayashi & Kinugasa","y":2022,"t":"Current state and the support system of athlete wellbeing in Japan: The perspectives of the university student-athletes","j":"Frontiers in Psychology","x":"SSCI","f":"3.8","fy":"","oa":17,"d":"10.3389/fpsyg.2022.821893","k":"調査","n":"五輪・パラリンピック競技の日本の大学生選手100人（男43・女57）","tp":5,"r":"ウェルビーイングの状態は良いと自己評価されていたが、「アスリート・ウェルビーイング」という言葉はあまり知られておらず、支援についての知識も乏しかった。専門家に相談することはまれで、45%が相談相手は「いない」と答えた。"},
 {"id":"batt13","a":"Battochio, Schinke, McGannon, Tenenbaum, Yukelson & Crowder","y":2013,"t":"Understanding immigrated professional athletes' support networks during post-relocation adaptation through media data","j":"International Journal of Sport and Exercise Psychology","x":"SSCI","f":"2.7","fy":"2025","oa":47,"d":"10.1080/1612197x.2013.748996","k":"報道資料の内容分析","n":"北米に移ったMLB選手56人とNHL選手56人","tp":6,"r":"移籍後の適応を助けたのは、言葉の助言やお手本、なじむための助言とその後押し、同じ文化背景を持つこと、チームによる文化の尊重、チームと先に移ったベテラン選手が受け入れに前向きだという評判だった。"},
 {"id":"jow17","a":"Jowett, Adie, Bartholomew, Yang, Gustafsson & López-Jiménez","y":2017,"t":"Motivational processes in the coach-athlete relationship: A multi-cultural self-determination approach","j":"Psychology of Sport and Exercise","x":"SCIE・SSCI","f":"3.9","fy":"","oa":196,"d":"10.1016/j.psychsport.2017.06.004","k":"調査","n":"5か国（英国・中国・ギリシャ・スペイン・スウェーデン）の選手756人","tp":6,"r":"コーチとの関係の質が高いと感じる選手ほど基本的な心理的欲求が満たされ、自ら進んで取り組む意欲を通じて心の健康が高かった。このつながりは文化を越えてほぼ同じだった。"},
 {"id":"ryba13","a":"Ryba, Stambulova, Si & Schinke","y":2013,"t":"ISSP Position Stand: Culturally competent research and practice in sport and exercise psychology","j":"International Journal of Sport and Exercise Psychology","x":"SSCI","f":"2.7","fy":"2025","oa":232,"d":"10.1080/1612197x.2013.779812","k":"学会の公式見解","n":"国際スポーツ心理学会（ISSP）","tp":6,"r":"スポーツ心理学に潜む自文化中心の前提を見直し、文化の違いを固定したものでなく関係の中で変わるものと捉えるよう求めた。文化に対応する力を高めるための9つの原則と提言をまとめた。"},
 {"id":"elue23","a":"Éluère, Martin & Heuzé","y":2023,"t":"Cultural diversity and group dynamics in a professional women’s volleyball team","j":"Journal of Applied Sport Psychology","x":"SCIE・SSCI","f":"3.6","fy":"2025","oa":14,"d":"10.1080/10413200.2022.2134504","k":"質的事例研究（面接）","n":"6つの国籍の選手がいる女子プロバレーボールチームの11人","tp":6,"r":"選手は文化の違いを、主に国籍による小グループと、自分とチームの違いとして感じていた。言葉や、練習・生活でのふるまいの違いが、チーム内の交流に影響していた。"},
 {"id":"chel03","a":"Chelladurai & Ogasawara","y":2003,"t":"Satisfaction and Commitment of American and Japanese Collegiate Coaches","j":"Journal of Sport Management","x":"SCIE・SSCI","f":"4.6","fy":"2025","oa":95,"d":"10.1123/jsm.17.1.62","k":"調査","n":"米国のD1（297人）・D3（294人）と日本の大学（254人）の男性コーチ","tp":6,"r":"日本のコーチは米国のコーチより、上司、仕事内容、自律性、チーム成績など7つの面で満足度が低かった。米国のコーチは職業に、日本のコーチは所属組織に、より強い思い入れ（コミットメント）を持っていた。"}];
const PK=Object.fromEntries(PAP.map(p=>[p.id,p]));
const TOPIC={1:"米国の留学生選手",2:"文化の移行",3:"文化適応・孤独",4:"キャリアと両立",5:"心の健康と相談",6:"コーチ・支援"};
const pa=p=>{const s=p.a.split(/, | & /);return s.length>2?`${s[0]}ほか`:s.length===2?`${s[0]}・${s[1]}`:s[0]};
const pc=(...ids)=>ids.map(id=>{const p=PK[id];return`<button class="pcite" data-pp="${id}" data-tip="${pa(p)}（${p.y}）${p.j}。${p.n}。">${pa(p)}<small>${p.y}</small></button>`}).join("");
const lHead=(n,t,lead)=>`<p class="chn">${n}</p><h1 class="ch1">${t}</h1><p class="body">${lead}</p>`;
const lRule=()=>`<div class="lrule"><b>このページの研究の選び方</b><span>Web of Science（SCIE・SSCI）に収録された学術誌</span><span>被引用3件以上（OpenAlex、2026年12月5日）</span><span>書誌はDOIで照合し、要旨を確認</span><button class="lnk0" data-go="l-papers">${PAP.length}本の一覧</button></div>`;

 
VIEWS["l-top"]=()=>`${lHead("SCIENCE｜適応の壁","海の向こうで、<br>何が壁になるのか","言葉、孤独、文化の違い、コーチとの関係。留学生の適応について、査読付きの学術誌に載り、ほかの研究に引用されている論文から、わかっていることを図にしました。")}
 ${lRule()}
 <section class="lx">
  <div class="lx-t"><p class="lx-n">01</p><h2>最初の数か月に、支えを厚く</h2>
  <p class="body">「最初は楽しく、しばらくして落ち込み、また回復する」というU字カーブの説は有名です。しかし、ニュージーランドに来た日本からの留学生35人を1年追った研究では、<b>適応の問題は到着した直後が最も大きく、そこから小さくなっていきました</b>。</p>
  <p class="take">→ このサイトの提案：支えは「慣れたころ」ではなく、<b class="nw nokp">渡った直後の数週間〜数か月</b>に厚くする。</p>${pc("ward98")}</div>
  <figure class="lx-f"><div class="ucv" data-lv="ucurve"></div><figcaption>模式図（数値ではありません）。上ほど適応の問題が大きい。</figcaption></figure>
 </section>
 <section class="lx rev">
  <div class="lx-t"><p class="lx-n">02</p><h2>オーストラリアの研究では、留学生の3人に2人が孤独を経験</h2>
  <p class="body">オーストラリアの留学生200人への聞き取りでは、<b>3分の2</b>が、とくに最初の数か月に孤独や孤立を経験していました。研究は孤独を3つに分けています。</p>
  <div class="lone">${[["個人的な孤独","家族と離れたことによる"],["社会的な孤独","これまでの人間関係を失ったことによる"],["文化的な孤独","慣れた文化や言語がない<span class=\"nw\">ことによる。</span>周りの支えが十分でも起こる"]].map((x,i)=>`<div style="--i:${i}"${i===2?' class="hot"':""}><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
  <p class="take">→ このサイトの提案：日本語で話せる相手と、現地の友人。<b>両方</b>を持つ。</p>${pc("sawir08")}</div>
  <figure class="lx-f"><div class="three" aria-label="3人のうち2人">${[1,1,0].map((v,i)=>`<i class="${v?"on":""}" style="--i:${i}"><svg viewBox="0 0 40 60" aria-hidden="true"><circle cx="20" cy="13" r="10"/><path d="M3 58c0-14 7-26 17-26s17 12 17 26z"/></svg></i>`).join("")}</div><p class="big3"><b>2</b>/3</p><figcaption>Sawir ほか（2008）、豪州の留学生200人</figcaption></figure>
 </section>
 <section class="lx">
  <div class="lx-t"><p class="lx-n">03</p><h2>ストレスの地図</h2>
  <p class="body">留学生の文化適応の研究をまとめたレビューは、ストレスの源を5つに整理しています。そして、<b>周りからの支え（ソーシャルサポート）</b>がストレスを和らげ、<b class="nwr">対処の仕方</b>もストレスに影響するとしています。</p>
  <p class="take">→ このサイトの提案：5つを家族で共有し、渡る前に一つずつ備える。</p>${pc("smith11","zhang11")}</div>
  <figure class="lx-f"><div class="smap">${[["言語","授業、ミーティング、冗談"],["学業","課題の量、授業のやり方の違い"],["人間関係・文化","習慣、距離の取り方、上下関係"],["差別","偏見、ステレオタイプ"],["生活","住まい、お金、手続き、食事"]].map((x,i)=>`<div class="sm-i" style="--i:${i}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}<div class="sm-c"><b>ストレスに関わるもの</b><span>人からの支え<br>対処の仕方</span></div></div><figcaption>Smith・Khawaja（2011）の整理をもとに作図。各項目の例は、このサイトが補ったもの</figcaption></figure>
 </section>
 <section class="lx rev">
  <div class="lx-t"><p class="lx-n">04</p><h2>壁は、本人の中だけにあるのではない</h2>
  <p class="body">アフリカ出身の留学生選手16人の研究では、深刻な問題の多くが<b>受け入れる側</b>から生じていました。学ぶ意欲を低く見られる、文化や宗教を誤解される、人種や出身地域への偏見と差別。女子テニスの留学生選手10人の研究では、チームの外にいる<b>教員や同級生との関係</b>と、<b>食事</b>が適応を左右していました。</p>
  <p class="take">→ このサイトの提案：うまくいかないのは、努力が足りないからとは限らない。困ったことは記録し、大学の窓口を使う。食生活は渡る前から準備する。</p>${pc("lee11","swim23")}</div>
  <figure class="lx-f"><div class="ante">${[["個人","自信（自己効力感）、競技の技術"],["対人","チームメイト、コーチ、教員、ほかの学生","new"],["認知","現実的な期待、周りの支え"],["文化の距離","人付き合いの違い、食事・栄養","new"]].map((x,i)=>`<div style="--i:${i}" class="${x[2]||""}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div><figcaption>留学生選手の適応を左右する4つの要因（Swim ほか、2023）。赤は新しく重要とされた点</figcaption></figure>
 </section>
 <section class="lx">
  <div class="lx-t"><p class="lx-n">05</p><h2>何で、大学を選んでいるか</h2>
  <p class="body">D1の15校・355人の調査で、留学生が大学選びで最も重く見ていたのは「奨学金の額」と「ヘッドコーチの人柄」でした。米国の選手は「就職につながる学位」と「大学の評判」を上位に挙げました。留学生は、大学そのものの特徴を、米国の選手より低く評価していました。</p>
  <p class="take">→ このサイトの提案：競技の条件と同じだけ、<b>学業・卒業後の進路・大学の支援体制</b>を比べる。</p>${pc("popp11")}</div>
  <figure class="lx-f"><div class="sel2">${[["留学生","奨学金の額","ヘッドコーチの人柄","r"],["米国の選手","就職につながる学位","大学の評判","b"]].map(x=>`<div class="${x[3]}"><p>${x[0]}</p><ol><li>${x[1]}</li><li>${x[2]}</li></ol></div>`).join("")}</div><figcaption>大学選びで重く見た項目の上位2つ（Popp ほか、2011）</figcaption></figure>
 </section>
 <nav class="pn" aria-label="ページの移動"><button class="pv" data-go="j-asia"><small>前へ</small>アジアから</button><button class="nx" data-go="l-model"><small>次へ</small>移行のモデル</button></nav>`;

 
const BERRY={hi:{hi:["統合","日本の自分も保ち、現地ともつながる","最も望ましい向き合い方とされることが多い"],lo:["分離","日本の自分は保つが、現地とはつながらない",""]},lo:{hi:["同化","日本の自分を手放し、現地に合わせる",""],lo:["周辺化","どちらともつながれない",""]}};
const BS={keep:"hi",join:"hi"};
VIEWS["l-model"]=()=>`${lHead("SCIENCE｜移行のモデル","慣れるのを待つのではなく、<br>「作業」として進める","国境を越えて競技する選手の研究は、文化の移行を、本人が人間関係とやり方と意味を作り直していく「作業」として描いています。")}
 ${lRule()}
 <h2>文化の移行は、3つの作業でできている</h2>
 <p class="body">プロ・セミプロの選手15人の人生の語りから、適応を進めた3つの仕組みが見つかりました。研究者たちはこれをもとに、時間とともに進む「文化の移行モデル」を提案しています。下の説明の例は、このサイトが補ったものです。</p>
 <div class="mech">${[["01","社会的な立ち位置を作り直す","チームや大学の中で、自分の居場所と役割をもう一度つくる"],["02","文化的なやり方をすり合わせる","練習の進め方、話し方、時間の感覚。日本のやり方と現地のやり方を調整する"],["03","意味を作り直す","なぜここにいるのか、何のために競技をするのかを、新しい環境の中で言葉にし直す"]].map((m,i)=>`<div class="mc" style="--i:${i}"><span class="mc-n">${m[0]}</span><b>${m[1]}</b><p>${m[2]}</p></div>`).join("")}</div>
 ${pc("ryba16")}
 <h2>渡った直後の適応と「つながり」</h2>
 <div class="grid g2"><div class="card"><p class="body" style="margin-top:0">豪州で3週間合宿したフィンランドの女子競泳選手6人の研究は、人が持つ基本的な心理的欲求に注目しました。新しい場所での適応は、身の回りの文化的な資源を使ってこの欲求を満たすことで進み、チームの<b>「つながり（relatedness）」</b>がそれを支えていました。</p>${pc("ryba12")}</div>
 <div class="card need"><div class="nd on"><b>つながり</b><span>毎日話せる相手、居場所</span></div><div class="nd"><b>有能さ</b><span>できる、と感じられること</span></div><div class="nd"><b>自律</b><span>自分で選んでいる感覚</span></div></div></div>
 <h2>日本の自分と、現地の自分</h2>
 <p class="body">文化適応の研究でよく使われる枠組みは、2つの問いの組み合わせで、新しい文化への向き合い方を4つに分けます。2つのスイッチを切り替えてみてください。</p>
 <div class="bry"><div class="bry-c"><div class="bq"><span>日本の文化や自分らしさを保つ？</span><div class="seg sm" role="radiogroup"><button role="radio" data-bk="keep" data-bv="hi" aria-checked="true">保つ</button><button role="radio" data-bk="keep" data-bv="lo" aria-checked="false">手放す</button></div></div><div class="bq"><span>現地の人や文化とつながる？</span><div class="seg sm" role="radiogroup"><button role="radio" data-bk="join" data-bv="hi" aria-checked="true">つながる</button><button role="radio" data-bk="join" data-bv="lo" aria-checked="false">つながらない</button></div></div></div>
  <div class="bry-g" id="bryg">${["hi","lo"].map(k=>["hi","lo"].map(j=>`<div class="bg" data-k="${k}" data-j="${j}"><b>${BERRY[k][j][0]}</b><span>${BERRY[k][j][1]}</span></div>`).join("")).join("")}</div>
  <div class="bry-o" id="bryo" aria-live="polite"></div></div>
 ${pc("berry97","ryba18")}
 <h2>家族も、移行の一部</h2>
 <div class="grid g2"><div class="card"><h3>「家族が大丈夫なら、自分も大丈夫」</h3><p class="mut2">国境を越えた選手2人の語りを深く分析した研究では、家族やパートナーを含む人間関係が、移行を乗り切る支えになったと語られていました。</p>${pc("ronk19")}</div>
 <div class="card"><h3>なぜ渡るのか、を言葉にしておく</h3><p class="mut2">国境を越える選手の「競技と学業の両立」には3つの道筋があり、移動の向きと、移動のいちばんの動機で分かれていました。研究は、高校から大学へ移る時期に注目して分類しています。</p>${pc("ryba15")}</div></div>
 <h2>渡米は、いくつもの移行が同時に起こる</h2>
 <div class="lay4">${[["競技","高校の部活から、大学スポーツへ"],["学業","日本語の授業から、英語の授業へ"],["文化・言語","日本から、アメリカへ"],["生活","家族と暮らす生活から、寮での一人の生活へ"]].map((x,i)=>`<div style="--i:${i}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
 <p class="body">国際スポーツ心理学会の公式見解は、選手のキャリアを、競技だけでなく学業や文化の移行も含めて捉えるよう整理しています。126本の研究をまとめたレビューは、競技者としての自己像の強さと、引退後の適応の難しさとの関連を報告しています。支援は、<b class="nw">移行の前から始めるもの</b>と、移行のあとのものの両方が必要だとしています。</p>
 ${pc("stam21","park13","ryba18")}
 <nav class="pn" aria-label="ページの移動"><button class="pv" data-go="l-top"><small>前へ</small>適応の壁</button><button class="nx" data-go="l-cope"><small>次へ</small>備えと対処</button></nav>`;

 
const COPE=[
 ["渡る前","準備",[["渡る目的を家族で言葉にする","移動のいちばんの動機によって、両立の道筋が分かれていた。","ryba15"],["大学の支援体制を確かめる","適応は本人の準備だけでなく、受け入れ側の関わり方にも左右されるとされる。","ryba18"],["学業と進路も比べる","留学生は、奨学金の額とヘッドコーチの人柄を最も重く見ていた。","popp11"],["食生活の準備をする","食事は適応を左右する要因の一つ。","swim23"]]],
 ["到着〜3か月","いちばん大事な時期",[["支えをこの時期に集中させる","日本からの留学生35人を1年追った研究では、適応の問題は到着直後が最も大きかった。","ward98"],["毎日話せる相手と居場所をつくる","3週間の合宿の研究では、チームの「つながり」が適応を支えていた。","ryba12"],["日本語の相手と、現地の友人の両方","文化的な孤独は、周りの支えが十分でも起こる。","sawir08"],["カウンセラーや医療スタッフに一度会っておく","顔なじみの関係が、相談の後押しになる。","gull12"]]],
 ["シーズン中","続けるために",[["コーチと目標や期待を言葉ですり合わせる","目標を共有する「共通の理解」は、選手とコーチの関係の柱の一つ。","jow03"],["自分の文化的な背景を説明してよい","敬語、上下関係、遠慮。支援者が自分を振り返ると、文化への感受性が高まるとされる。","schi12"],["相談は弱さではない","相談をためらう最大の理由は偏見。","gull12","more18"],["困ったことは記録して、窓口へ","アフリカ出身の選手の研究では、深刻な問題の多くが受け入れ側から生じていた。","lee11"]]],
 ["卒業・引退に向けて","競技のあと",[["競技以外の自分も育てる","自己像が競技だけに偏ると、離れるときに苦しみやすい。","park13"],["移行の前から準備する","キャリアの支援は、移行の前に始めるものと、移行のあとのものの両方が必要とされる。","park13","stam21"]]]];
VIEWS["l-cope"]=()=>`${lHead("SCIENCE｜備えと対処","研究からわかった、<br>今日からできること","4つの時期ごとに、研究の知見をもとに、このサイトが考えた行動をまとめました。もとにした論文を添えていますが、行動そのものの効果を確かめた研究ではありません。")}
 ${lRule()}
 <div class="cope" role="tablist" aria-label="時期">${COPE.map((c,i)=>`<button role="tab" aria-selected="${i===0}" data-cp="${i}"><small>${String(i+1).padStart(2,"0")}</small><b>${c[0]}</b><span>${c[1]}</span></button>`).join("")}</div>
 <div class="cope-p" id="copep"></div>
 <h2>相談するということ</h2>
 <div class="grid g2"><div class="card"><h3>最初に頼るのは誰か</h3><p class="mut2">日本と米国の大学の選手573人の調査。日本の選手は、文化を知っていて、年が近く、同じ性別・同じ競技経験のある相談相手を、米国の選手より重視していました。</p>
 <div class="who">${[["日本の選手","心の技術","チームメイト"],["日本の選手","心の健康","友人"],["米国の選手","心の技術","家族"],["米国の選手","心の健康","家族"]].map((x,i)=>`<div class="${i<2?"jp":"us"}"><span>${x[0]}・${x[1]}</span><b>${x[2]}</b></div>`).join("")}</div>${pc("naoi11")}</div>
 <div class="card"><h3>相談の壁と、後押し</h3><div class="bf"><div><p>壁</p><ul><li><b>偏見（最大の壁）</b></li><li>心の健康についての知識の不足</li><li>過去の嫌な経験</li></ul></div><div class="pos"><p>後押し</p><ul><li>周りの励まし</li><li>相談先との顔なじみの関係</li><li><b>コーチの前向きな態度</b></li></ul></div></div>${pc("gull12","more18")}</div></div>
 <h2>保護者にできること</h2>
 <div class="grid g3">${[["家族の安定を保つ","「家族が大丈夫なら、自分も大丈夫」。選手2人の研究では、家族やパートナーとの関係が、移行を乗り切るうえで大切だった。","ronk19"],["日本語で話せる場所であり続ける","日本の大学の選手は米国の選手より、自分の文化を知っている相談相手を重視した。心の健康の悩みでは、まず友人に頼る傾向が強かった（留学中にも当てはまるかは、まだ分かっていない）。","naoi11"],["最初の数か月に連絡を厚く","日本からの留学生35人を1年追った研究では、適応の問題は到着直後が最も大きかった。","ward98"]].map(c=>`<div class="card"><h3>${c[0]}</h3><p class="mut2">${c[1]}</p>${pc(c[2])}</div>`).join("")}</div>
 <div class="note">このページは、研究の知見をわかりやすく紹介するものです。心や体の不調は、大学のカウンセリングセンターや医療スタッフ、日本の医療機関に相談してください。</div>
 <nav class="pn" aria-label="ページの移動"><button class="pv" data-go="l-model"><small>前へ</small>移行のモデル</button><button class="nx" data-go="l-papers"><small>次へ</small>論文の一覧</button></nav>`;
const copeHTML=i=>`<ol class="cp-l">${COPE[i][2].map((x,j)=>`<li style="--i:${j}"><b>${x[0]}</b><span>${x[1]}</span>${pc(...x.slice(2))}</li>`).join("")}</ol>`;

 
let LTP=0,LQ="",LSO="tp",LAS=0;
 
const PAS=new Set(["ward98","naoi11","hiro22","chiba01","luo25","hong24","lee26","nogu22","chel03","yim23"]);
const pIF=p=>p.f?`<b>${p.f}</b>${p.fy?`（${p.fy}）`:""}`:"値は未確認（収録は確認ずみ）";
const pRow=p=>`<li id="pp-${p.id}" data-tp="${p.tp}" data-as="${PAS.has(p.id)?1:0}" data-s="${(p.a+" "+p.t+" "+p.j+" "+p.r+" "+p.n+" "+p.y).toLowerCase().replace(/"/g,"")}"><div class="pl-h"><span class="pl-tp">${TOPIC[p.tp]}</span>${PAS.has(p.id)?`<span class="pl-as">日本・アジア</span>`:""}<span class="pl-k">${p.k}・${p.n}</span></div>
 <p class="pl-c"><b>${p.a}（${p.y}）</b> ${p.t}. <i>${p.j}</i>.</p><p class="pl-r">${p.r}</p>
 <div class="pl-m"><span>${p.x}</span><span>IF ${pIF(p)}</span><span>被引用 <b>${n0(p.oa)}</b></span><a href="https://doi.org/${p.d}" target="_blank" rel="noopener">doi:${p.d}</a></div></li>`;
const pSort=()=>PAP.slice().sort(LSO==="oa"?(a,b)=>b.oa-a.oa:LSO==="y"?(a,b)=>b.y-a.y||b.oa-a.oa:(a,b)=>a.tp-b.tp||b.oa-a.oa);
VIEWS["l-papers"]=()=>{const nIF=PAP.filter(p=>!p.f).map(p=>p.j),nAs=PAP.filter(p=>PAS.has(p.id)).length;
 return`${lHead("SCIENCE｜論文の一覧",`留学生アスリートの研究、${PAP.length}本`,`国境を越えて競技する選手（留学生アスリート）について、査読つきの学術誌に載った研究を集めました。「留学生活」のページで引用した論文もここにあります。すべて、DOIで書誌を照合し、学術誌の収録と被引用数を確かめ、要旨を読んで内容をまとめました（2026年12月5日）。`)}
 <div class="crit">${[["SCIE・SSCI","Web of Science の自然科学・社会科学の索引に収録された学術誌だけ（Clarivate Master Journal Listで確認）"],["IF","インパクトファクターは出版社の公式ページの値。「2025」は2026年6月公表の値"],["被引用3件以上","OpenAlexの被引用数（2026年12月5日）。引用の多い研究を優先して選びました"]].map(c=>`<div><b>${c[0]}</b><span>${c[1]}</span></div>`).join("")}</div>
 <div class="pctl lpc"><label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input id="lq" type="search" placeholder="言葉で探す（例：孤独、コーチ、Japan）" aria-label="論文を言葉で探す" autocomplete="off" value="${LQ}"></label>
 <div class="chips tp" role="group" aria-label="テーマで絞り込む"><button data-tp="0" aria-pressed="${LTP===0}">すべて</button>${Object.entries(TOPIC).map(([k,v])=>`<button data-tp="${k}" aria-pressed="${LTP===+k}">${v}</button>`).join("")}<button data-las="1" aria-pressed="${!!LAS}">日本・アジアを扱う研究（${nAs}）</button></div>
 <div class="prow"><div class="seg" role="group" aria-label="並べ方">${[["tp","テーマ順"],["oa","被引用の多い順"],["y","新しい順"]].map(([k,t])=>`<button data-lso="${k}" aria-pressed="${k===LSO}">${t}</button>`).join("")}<span class="segi" data-h="1" aria-hidden="true"></span></div><span class="pcount" id="lcount" aria-live="polite"></span></div></div>
 <ol class="plist" id="plist">${pSort().map(pRow).join("")}</ol>
 <p class="mut2" id="lnone" hidden>見つかりませんでした。別の言葉で探してください。</p>
 <div class="note">日本出身の選手が米国の大学で過ごした経験を直接扱い、この条件（SCIE・SSCIの学術誌、被引用3件以上）を満たす研究は、まだ見つかりませんでした。日本からの留学生（Ward ほか、1998）、日本の大学の選手（Naoi ほか、2011）、欧州でプレーする日本・中国・韓国の選手（Luo ほか、2025）、日本の女子サッカー選手（Hirose・Meijen、2022）など、近い研究を「日本・アジアを扱う研究」にまとめています。${nIF.length?`IFの値が未確認の${nIF.length}誌（${[...new Set(nIF)].join("、")}）は、出版社のページでIFを確認できなかったためで、どれもWeb of Scienceへの収録は確認しています。`:""}</div>
 ${nextBtn()}`};
function lFilter(){let n=0;document.querySelectorAll("#plist>li").forEach(li=>{const ok=(!LTP||+li.dataset.tp===LTP)&&(!LAS||li.dataset.as==="1")&&(!LQ||li.dataset.s.includes(LQ));li.hidden=!ok;n+=ok});const c=$("#lcount");if(c)c.innerHTML=`<span class="pc-l">該当</span><b>${n}</b>本`;const z=$("#lnone");if(z)z.hidden=!!n}
function lSetup(){if(!$("#plist"))return;lFilter();let t=0;$("#lq").addEventListener("input",e=>{clearTimeout(t);t=setTimeout(()=>{LQ=e.target.value.trim().toLowerCase();lFilter()},140)})}
document.addEventListener("click",e=>{const a=e.target.closest("[data-las]"),o=e.target.closest("[data-lso]");
 if(a){LAS=LAS?0:1;a.setAttribute("aria-pressed",!!LAS);lFilter()}
 if(o){LSO=o.dataset.lso;o.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===o));slideInd(o.parentNode);const L=$("#plist");if(L){L.innerHTML=pSort().map(pRow).join("");lFilter()}}});

 
function hlCards(){const g=$("#hlgrid");if(!g)return;
 g.innerHTML=[["l-top","2/3","豪州の留学生200人のうち、孤独や孤立を経験した割合（とくに最初の数か月）","Sawir ほか（2008）"],["l-top","到着直後","日本からの留学生35人の調査で、適応の問題が最も大きかった時期","Ward ほか（1998）"],["l-cope","偏見","若いトップ選手15人の研究で、相談をためらう最大の理由とされた","Gulliver ほか（2012）"],["l-model","統合","日本の自分を保ちながら、現地ともつながる","Berry（1997）"]].map((c,i)=>`<button class="hl" data-go="${c[0]}" style="--i:${i}"><b class="v">${c[1]}</b><span>${c[2]}</span><small>${c[3]}</small></button>`).join("")}

 
function ucurve(el){const W=Math.max(280,el.clientWidth),H=Math.round(Math.min(300,W*.62)),P={l:34,r:12,t:16,b:30},x=t=>P.l+t*(W-P.l-P.r),y=v=>P.t+(1-v)*(H-P.t-P.b);
 const U=[[0,.25],[.15,.18],[.4,.78],[.7,.4],[1,.22]],O=[[0,.9],[.12,.78],[.35,.52],[.65,.33],[1,.22]];
 const path=pts=>{let d=`M${x(pts[0][0])},${y(pts[0][1])}`;for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],cx=(x(a[0])+x(b[0]))/2;d+=` C${cx},${y(a[1])} ${cx},${y(b[1])} ${x(b[0])},${y(b[1])}`}return d};
 el.innerHTML=`<p class="uc-lg"><span class="o"><i></i>日本からの留学生の調査</span><span class="u"><i></i>U字カーブの説</span></p><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="U字カーブの説と、日本からの留学生の調査結果を比べた模式図"><line x1="${P.l}" x2="${W-P.r}" y1="${H-P.b}" y2="${H-P.b}" stroke="rgba(255,255,255,.2)"/><line x1="${P.l}" x2="${P.l}" y1="${P.t}" y2="${H-P.b}" stroke="rgba(255,255,255,.2)"/>
 <text x="${P.l-8}" y="${P.t+10}" text-anchor="end" class="ax">大</text><text x="${P.l-8}" y="${H-P.b}" text-anchor="end" class="ax">小</text>
 <text x="${x(0)}" y="${H-10}" class="ax">到着した直後</text><text x="${x(1)}" y="${H-10}" text-anchor="end" class="ax">1年後</text><text x="${(x(0)+x(1))/2}" y="${H-10}" text-anchor="middle" class="ax">時間 →</text>
 <path class="u-u" d="${path(U)}"/><path class="u-o" d="${path(O)}"/></svg>`;
 if(MOT())el.querySelectorAll("path").forEach((p,i)=>{p.setAttribute("pathLength","1");p.style.strokeDasharray=1;p.style.strokeDashoffset=1;p.style.transition=`stroke-dashoffset 1.8s cubic-bezier(.2,.7,.2,1) ${.2+i*.5}s`;const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){p.style.strokeDashoffset=0;io.disconnect()}},{threshold:.4});io.observe(el)})}
function berry(){const r=BERRY[BS.keep][BS.join],g=$("#bryg"),o=$("#bryo");if(!g)return;g.querySelectorAll(".bg").forEach(b=>b.classList.toggle("on",b.dataset.k===BS.keep&&b.dataset.j===BS.join));o.innerHTML=`<b>${r[0]}</b><span>${r[1]}。${r[2]?r[2]+"。":""}</span>`;document.querySelectorAll("[data-bk]").forEach(b=>b.setAttribute("aria-checked",BS[b.dataset.bk]===b.dataset.bv))}
function learnSetup(id){if(id==="l-top"){$$("[data-lv=ucurve]").forEach(ucurve);let w0=0;const el=$("[data-lv=ucurve]"),ro=new ResizeObserver(()=>{if(Math.abs(el.clientWidth-w0)<8)return;w0=el.clientWidth;ucurve(el)});ro.observe(el);ROs.push(ro)}
 if(id==="l-model")berry();
 if(id==="l-cope")$("#copep").innerHTML=copeHTML(0);
 if(id==="l-papers"){lSetup();if(PPEND){const t=$("#pp-"+PPEND);PPEND=null;if(t){t.classList.add("hit");setTimeout(()=>t.scrollIntoView({behavior:MOT()?"smooth":"auto",block:"center"}),300)}}}}
function filterP(){lFilter()}
let PPEND=null;
document.addEventListener("click",e=>{const t=e.target.closest("[data-cp]");if(t){const i=+t.dataset.cp;t.parentElement.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b===t));const p=$("#copep");p.innerHTML=copeHTML(i);return}
 const b=e.target.closest("[data-bk]");if(b){BS[b.dataset.bk]=b.dataset.bv;berry();return}
 const tp=e.target.closest("[data-tp]");if(tp&&tp.tagName==="BUTTON"){LTP=+tp.dataset.tp;tp.parentElement.querySelectorAll("button[data-tp]").forEach(x=>x.setAttribute("aria-pressed",x===tp));filterP();return}
 const pp=e.target.closest("[data-pp]");if(pp){if(cur==="l-papers"){LTP=0;LAS=0;LQ="";const q=$("#lq");if(q)q.value="";$$("[data-las]").forEach(x=>x.setAttribute("aria-pressed",false));$$(".chips.tp button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.tp==="0"));filterP();const t=$("#pp-"+pp.dataset.pp);t&&(t.classList.add("hit"),t.scrollIntoView({behavior:MOT()?"smooth":"auto",block:"center"}))}else{PPEND=pp.dataset.pp;LTP=0;go("l-papers")}}});




const PF_KEY="beyond_prof";
const STAGES=[["ms","中学生"],["hs","高校生"],["gap","高校を卒業して準備中"],["jpu","日本の大学・短大・専門学校"],["juco","アメリカの短大（JUCO）"],["ncaa","NCAAの大学に在籍"]];
const DVS=[["I","D1"],["II","D2"],["III","D3"],["N","NAIA"]];
const PROF=(()=>{let p={};try{p=JSON.parse(localStorage.getItem(PF_KEY)||"{}")||{}}catch(e){}
 const d={sp:"",st:GY>=2030?"ms":GY>=2027?"hs":"gap",gy:GY,dv:["I","II","III","N"],hy:3.6,bd:"",jpu:"",ent:"",ex:0,d3:0,mode:"12"};return Object.assign(d,p)})();
GY=PROF.gy;GPA.v=PROF.hy;
function pfSave(){try{localStorage.setItem(PF_KEY,JSON.stringify(PROF))}catch(e){}}
const pfHas=d=>PROF.dv.includes(d);
const pfSport=()=>PROF.sp&&SPK[PROF.sp]?SPK[PROF.sp]:null;
const ym=s=>{if(!s)return null;const[y,m]=s.split("-").map(Number);return y&&m?new Date(y,m-1,15):null};
const ymd=s=>{if(!s)return null;const[y,m,d]=s.split("-").map(Number);return y&&m&&d?new Date(y,m-1,d):null};
const fmtYM=d=>`${d.getFullYear()}年${d.getMonth()+1}月`;
const ago=d=>Math.round((d-TODAY)/864e5);
 
const hsGrad=()=>new Date(PROF.gy,2,1);
const usEnt=()=>ym(PROF.ent)||new Date(PROF.gy+(PROF.st==="juco"?0:0),7,15);



const AYof=d=>d.getMonth()>=7?d.getFullYear():d.getFullYear()-1;


function semCount(from,to,st){let n=1;const d=new Date(from.getFullYear(),from.getMonth()+2,1),e=new Date(to.getFullYear(),to.getMonth(),1);for(;d<e;d.setMonth(d.getMonth()+1))if(st.includes(d.getMonth()))n++;return n}
function eligCalc(){const bd=ymd(PROF.bd);if(!bd)return null;
 const t19=new Date(bd.getFullYear()+19,bd.getMonth(),bd.getDate());
 const ageAY=t19<new Date(t19.getFullYear(),8,1)?t19.getFullYear():t19.getFullYear()+1;
 const jpu=ym(PROF.jpu),us=usEnt(),firstCol=jpu&&jpu<us?jpu:us,firstAY=AYof(firstCol);
 const startAY=Math.min(ageAY,firstAY),trig=firstAY<ageAY?(jpu&&jpu<us?"jpu":"us"):"age";
 const terms=Math.round(Math.max(0,Math.min(36,+PROF.ex||0))/6),endAY=startAY+5+Math.floor(terms/2),half=terms%2===1;
 const usAY=AYof(us),usYrs=Math.max(0,endAY-usAY)+(half&&usAY<=endAY?.5:0);
 const ays=[];for(let y=usAY;y<endAY+(half?1:0);y++)ays.push({y,cut:half&&y===endAY});
  
 const altStart=trig==="jpu"&&jpu.getMonth()>=3&&jpu.getMonth()<7?Math.min(ageAY,jpu.getFullYear()):null,altYrs=altStart!=null?Math.max(0,altStart+5+Math.floor(terms/2)-usAY):null;
 const trans=firstAY<=2026;
  
 const semUsed=jpu&&jpu<us?semCount(jpu,us,PROF.st==="juco"?[0,7]:[3,9]):0,sem=Math.max(0,10-semUsed),used=+PROF.d3||0;
 const d3left=Math.min(Math.max(0,4-used),Math.floor(sem/2)),naCap=5,naleft=Math.min(Math.max(0,naCap-used),Math.floor(sem/2));
 return{bd,t19,ageAY,jpu,us,usAY,firstCol,startAY,endAY,trig,terms,half,usYrs,ays,altYrs,trans,semUsed,sem,d3left,naleft,naCap,
  start:new Date(startAY,7,1),end:new Date(endAY+(half?0:0),half?12:7,1)}}
const ayL=y=>`${y}-${String(y+1).slice(2)}`;
const yMo=mo=>`${Math.floor(mo/12)}年${mo%12?mo%12+"か月":""}`;

 
const pfSpOpts=()=>`<option value="">まだ決めていない</option>${SPGRP.map(([g,t])=>`<optgroup label="${t}">${SP4.filter(s=>s.x===g).map(s=>`<option value="${s.k}"${s.k===PROF.sp?" selected":""}>${s.ja}</option>`).join("")}</optgroup>`).join("")}`;
const gyOpts=()=>{const o=[];for(let y=2032;y>=2016;y--)o.push(`<option value="${y}"${y===PROF.gy?" selected":""}>${y}年3月${y>=2027?`（いま${GRADE_OF(y)}）`:"（卒業ずみ）"}</option>`);return o.join("")};
 
const pfJpuLab=()=>PROF.st==="juco"?`アメリカの短大に<b class="pf-em">フルタイムで初めて入学</b>した年月<small>（その前に日本などの大学に入っていれば、その年月）</small>`:`日本などの大学・短大・専門学校に<b class="pf-em">フルタイムで初めて入学</b>した年月<small>（していなければ空のまま）</small>`,pfEntLab=()=>`${PROF.st==="juco"?"NCAAの大学":"アメリカの大学"}に入る（入った）年月`;
function pfForm(full){return `<form class="pf" onsubmit="return false" aria-label="あなたの条件">
 <div class="pf-g"><label class="pf-l" for="pf-sp">種目</label><div class="sel"><select id="pf-sp" data-pf="sp">${pfSpOpts()}</select></div></div>
 <div class="pf-g"><span class="pf-l" id="pf-stl">いまの段階</span><div class="pf-ch" role="radiogroup" aria-labelledby="pf-stl">${STAGES.map(([k,t])=>`<button type="button" role="radio" data-pfst="${k}" aria-checked="${PROF.st===k}">${t}</button>`).join("")}</div></div>
 <div class="pf-g"><label class="pf-l" for="pf-gy">高校を卒業する年（した年）</label><div class="sel"><select id="pf-gy" data-pf="gy">${gyOpts()}</select></div></div>
 <div class="pf-g"><span class="pf-l" id="pf-dvl">目指すところ（いくつでも。最初はすべて）</span><div class="pf-ch dv" role="group" aria-labelledby="pf-dvl">${DVS.map(([k,t])=>`<button type="button" data-pfdv="${k}" aria-pressed="${pfHas(k)}">${t}</button>`).join("")}</div></div>
 <div class="pf-g">${gcN()?`<span class="pf-l">コア科目の成績</span><div class="pf-gc"><b>GPA ${gf2(gcAll().gpa)}</b><span>評定${gcN()}科目から計算</span><button type="button" class="lnk sm" data-gcopen>評定を直す</button></div>`:`<label class="pf-l" for="pf-hy">コア科目の評定平均（だいたい）<b id="pf-hyv">${(+PROF.hy).toFixed(1)}</b></label><input type="range" class="rg" id="pf-hy" data-pf="hy" min="2" max="5" step="0.1" value="${PROF.hy}"><button type="button" class="pf-gcb" data-gcopen>科目ごとの評定を入れて、正確に計算する&nbsp;›</button>`}</div>
 <div class="pf-g"><label class="pf-l" for="pf-bd">生年月日<small>（出場期間の計算に使います。端末の中にだけ保存）</small></label><input type="date" id="pf-bd" data-pf="bd" value="${PROF.bd}" min="1996-01-01" max="2016-12-31"></div>
 ${full?`<div class="pf-g"><label class="pf-l" for="pf-jpu">${pfJpuLab()}</label><input type="month" id="pf-jpu" data-pf="jpu" value="${PROF.jpu}" min="2014-01" max="2032-12"></div>
 <div class="pf-g"><label class="pf-l" for="pf-ent">${pfEntLab()}<small>（空なら、高校を卒業した年の8月）</small></label><input type="month" id="pf-ent" data-pf="ent" value="${PROF.ent}" min="2014-01" max="2034-12"></div>
 <div class="pf-g"><label class="pf-l" for="pf-ex">除かれる期間（妊娠・兵役・宗教活動）<b id="pf-exv">${PROF.ex}か月</b></label><input type="range" class="rg" id="pf-ex" data-pf="ex" min="0" max="36" step="1" value="${PROF.ex}"></div>
 <div class="pf-g"><label class="pf-l" for="pf-d3">D3・NAIAで、もう使ったシーズン（アメリカの短大の分もふくむ）<b id="pf-d3v">${PROF.d3}</b></label><input type="range" class="rg" id="pf-d3" data-pf="d3" min="0" max="4" step="1" value="${PROF.d3}"></div>`:""}
 <button type="button" class="pf-rs" data-pfreset>条件をリセット</button></form>`}
 
const pfChips=()=>{const s=pfSport();return [s?s.ja:"種目：未選択",STAGES.find(x=>x[0]===PROF.st)[1],`${PROF.gy}年3月卒業${PROF.gy>=2027?`（${GRADE_OF(PROF.gy)}）`:""}`,PROF.dv.map(d=>DVS.find(x=>x[0]===d)[1]).join("・")||"区分：未選択"].map(t=>`<span>${t}</span>`).join("")};

 
const stHS=()=>["ms","hs"].includes(PROF.st);
function cNext(){const s=pfSport(),g=PROF.gy;if(!stHS()&&PROF.st!=="gap")return null;
 const out=[];
 if(pfHas("I")&&s){const r=recOf(s.k,g);[["メール・電話・資料（コーチから）",r.mail],["学校の外で会う",r.contact],["公式訪問",r.ov],["書面の奨学金オファー",r.offer]].forEach(([t,sp])=>{if(!sp)return;if(typeof sp[0]==="string"){out.push({t,d:null,txt:sp[0],dv:"D1"});return}out.push({t,d:recDate(sp,g),dv:"D1"})})}
 if(pfHas("II"))out.push({t:"学校の外で会う",d:new Date(g-2,5,15),dv:"D2",n:"連絡はいつでも可"});
 if(pfHas("III"))out.push({t:"学校の外で会う",d:new Date(g-2,2,31),dv:"D3",n:"資料はいつでも可。高1の修了後",approx:1});
 if(!out.length)return null;
 const fut=out.filter(o=>o.d&&o.d>TODAY).sort((a,b)=>a.d-b.d),nx=fut[0];
 return{k:"next",t:"コーチと話せるのはいつから",w:2,h:`${nx?`<div class="cd"><span class="cd-l">次の解禁まで</span><b class="cd-n"><span class="v">${ago(nx.d)}</span>日</b><span class="cd-w">${nx.dv}・${nx.t}<br>${fmtD(nx.d)}（${jpGrade(nx.d,g)}）</span></div>`:`<div class="cd done"><b>選んだ区分の解禁日は、すべて過ぎています</b><span>コーチと連絡を取り合える時期です。</span></div>`}
 <ul class="rl">${out.map(o=>`<li class="${o.d&&o.d<=TODAY?"past":""}"><span class="rl-d">${o.dv}</span><span class="rl-t">${o.t}${o.n?`<small>${o.n}</small>`:""}</span><b>${o.d?fmtD(o.d):o.txt}</b><em>${o.d?(o.d<=TODAY?"解禁ずみ":jpGrade(o.d,g)):""}</em></li>`).join("")}</ul>
 ${!s&&pfHas("I")?`<p class="me-hint">種目を選ぶと、D1の日付がその種目のものになります。</p>`:""}
 <p class="me-src">D1は種目ごとの規則（2026年12月5日時点）、D2は全種目共通の規則です。D3の日付は米国の高1の修了を3月末とした目安です。${conf("","d")}</p>`,go:[s?"sp-"+s.k:"g-cal",s?`${s.ja}の日程`:"全種目の日程"]}}
 
function cTodoList(){const g=PROF.gy,s=pfSport(),L=[];const add=(d,t,n,go)=>L.push({d,t,n,go});
 if(stHS()||PROF.st==="gap"){
  add(new Date(g-4,2,1),"NCAA Eligibility Center に無料のプロフィールを作る","NCAAは、中3（Year 9）になる前の作成を勧めています。あとで有料の登録に切り替えます。","g-reg");
  add(new Date(g-4,3,1),"コア科目の評定を保つ（中3から）","NCAAは中3から高3までの成績を見ます。D1はコア16単位でGPA 2.3（コア科目の評定の平均で約3.3）、D2は2.2（約3.2）。","g-elig");
  add(new Date(g-2,3,1),"英語の試験の準備を始める","NCAAの資格には英語の点数はいりませんが、大学の入学で求められます。必要な点数は大学ごとにちがいます。","g-eng");
  add(new Date(g-2,3,1),"志望校の候補を集めて、くらべる","英語の点数、費用、専攻、チームの人数を、同じメモでくらべます。","g-choose");
  add(new Date(g-2,3,1),"プレー動画と英語のプロフィールを作り、コーチにメールを送る","選手からの連絡はいつでもできます。コーチが返事をできるのは解禁日からです。","g-video");
  if(pfHas("I")&&s){const r=recOf(s.k,g);const d=r.mail&&typeof r.mail[0]!=="string"?recDate(r.mail,g):null;if(d)add(d,`${s.ja}：D1のコーチから連絡が来はじめる`,"メール・電話・資料の解禁日です。","sp-"+s.k)}
  add(new Date(g-1,7,1),"書面の奨学金オファーを受け取れる（D1・アメフト以外）","米国の高校最終学年の8月1日から。署名は決められた期間だけです。","g-cal");
  add(new Date(g-1,3,1),"Eligibility Center の有料登録（留学生は170ドル）と書類の提出","成績証明・卒業証明（日本語の原本と、一語ずつの英訳）を学校などから送ります。","g-reg");
  add(new Date(g-1,6,1),"日本の奨学金に応募する","返さなくてよい奨学金は、高3の夏から秋、大学に合格する前に締め切られるものが多くあります。","m-jpaid");
  add(new Date(g-1,8,1),"推薦状と成績の証明を、学校に頼む","大学への出願に使います。先生に見てもらうページに、送り方と英語の推薦状の見本があります。","g-teach");
  add(new Date(g-1,9,1),"大学に出願する","コーチに誘われていても、出願して合格することが必要です。締め切りは大学ごとにちがい、このサイトで調べた4校では11月から翌年5月まででした。","g-apply");
  add(new Date(g,1,1),"入学先を決め、I-20を受け取ってF-1ビザを申請する","ビザの面接は国務省の予約状況しだいです。早めに。","g-visa");
  add(new Date(g,1,15),"予防接種の記録を確かめ、足りない分を受けはじめる","大学は、予防接種の証明を入学の条件にしています。3回目まで6か月かかるものもあります。","g-depart");
  if(pfHas("I")||pfHas("II")||pfHas("III"))add(new Date(g,3,1),"NCAAに、競技の資格の最後の審査を申しこむ",`8月に入学する人は、4月1日から申しこめます。出る種目ごとに必要です。${pfHas("I")||pfHas("II")?"D1・D2に入る人は、卒業の証明と最後の成績も、学校から送ってもらいます。":""}`,"g-reg");
  add(new Date(g,5,1),"けがをしたときの保険を、大学に確かめる","大学が払う範囲と、自分で入る保険は、大学ごとにちがいます。英語で聞くメールの例文があります。","g-care");
  add(new Date(g,7,15),"アメリカの大学に入学（このとき5年の時計が動き出す）","入学を遅らせると、19歳の誕生日のあとの年度から時計が動きます。","me-years")}
 if(PROF.st==="jpu"){add(TODAY,"日本の大学の入学で、5年の時計はもう動いています","米国でプレーできる期間を、残りの出場期間のページで確かめてください。","me-years");
  add(TODAY,"4年制大学からの転校（4-4）として扱われます","日本の短大も同じ扱いです。米国の短大の特例は使えません。","g-transfer");
  add(TODAY,"単位の扱いを志望校に確かめる","日本の1単位は45時間の学修。認めるかどうか、何単位にするかは各大学が決めます。","g-transfer");
  add(TODAY,"Eligibility Center への登録と、高校・大学の成績の英訳","高校の成績で初めの資格を、大学の成績で転校後の資格を見ます。","g-elig")}
 if(PROF.st==="juco"){add(TODAY,"短大から4年制へ移る基準を確かめる","D1では2026年6月の改正で、短大からの移籍の学業基準が緩くなりました（2026-27年度から）。","g-div");
  add(TODAY,"時計は短大の入学で動いています","短大もどこかの大学への入学として数えられます。","me-years")}
 if(PROF.st==="ncaa"){add(TODAY,"残りの出場期間を確かめる","2026-27年度に初めて入学した人までは、旧ルールと有利なほうが使えます。","me-years");
  add(TODAY,"F-1ビザでのNILの注意点を確かめる","米国内での活動による収入は、原則として認められていません。","g-visa");
  add(TODAY,"卒業したあとの進み方を調べておく","日本での就職は卒業の時期がずれ、アメリカで働くには申請の期限があります。","g-after")}
 L.sort((a,b)=>a.d-b.d);return L}
function cTodo(){const g=PROF.gy,L=cTodoList();if(!L.length)return null;
 const nowI=L.findIndex(x=>x.d>TODAY),fx=stHS()||PROF.st==="gap";
 const stOf=i=>{const k=nowI<0?L.length:nowI;return i<k-1?"done":i===k-1?"now":"next"};
 return{k:"todo",t:"いまやること・これからやること",w:2,h:`<ol class="td">${L.map((x,i)=>{const st=fx?stOf(i):"now";return `<li class="td-${st}"><span class="td-w">${fx?`${fmtYM(x.d)}<small>${x.d.getFullYear()<=g?jpGrade(x.d,g):""}</small>`:"いま"}</span><div><b>${x.t}</b><span>${x.n}</span><button class="lnk sm" data-go="${x.go}">詳しく</button></div></li>`}).join("")}</ol>`}}
function cYears(){const c=eligCalc();if(!c)return{k:"years",t:"出場できる残りの年数",w:1,h:`<p class="me-p">生年月日を入れると、D1・D2の「5年の時計」がいつ動き出し、アメリカで何年プレーできるかを計算します。</p><label class="pf-l" for="pf-bd2">生年月日</label><input type="date" id="pf-bd2" data-pf="bd" value="" min="1996-01-01" max="2016-12-31">`,go:["me-years","くわしく計算する"]};
 const D12=pfHas("I")||pfHas("II"),yv=c.usYrs;
 return{k:"years",t:"出場できる残りの年数",w:1,h:`${D12?`<div class="yr-big"><span>D1・D2：アメリカでプレーできる年度</span><b><span class="v">${Math.floor(yv)}</span>${yv%1?".5":""}${(c.altYrs!=null&&c.altYrs>Math.floor(yv)&&!(yv%1))?`〜${c.altYrs}`:""}年</b><small>${(c.altYrs!=null&&c.altYrs>Math.floor(yv)&&!(yv%1))?`厳しい読み方で${Math.floor(yv)}、日本の年度（4月始まり）で数えると${c.altYrs}。<br>`:""}${c.ays.length?`${ayL(c.ays[0].y)}〜${ayL(c.ays[c.ays.length-1].y)}年度`:"残っていません"}</small></div>
 <p class="me-p">5年の数え始めは<b>${ayL(c.startAY)}年度</b>（${{age:"19歳の誕生日のあとの年度",jpu:PROF.st==="juco"?"短大などへの最初の入学":"日本などの大学への入学",us:"アメリカの大学への入学"}[c.trig]}）です。</p>`:""}
 ${APP_ON()?"":`${pfHas("III")?`<p class="me-p">D3：残り<b>${c.d3left}シーズン</b>（フルタイムの学期は残り${c.sem}回）。</p>`:""}${pfHas("N")?`<p class="me-p">NAIA：残り<b>${c.naleft}シーズン</b>${c.naCap===5?"（2027年秋から5シーズン制）":""}。</p>`:""}`}`,go:["me-years","くわしく計算する"]}}
function cGpa(){if(!pfHas("I")&&!pfHas("II"))return{k:"gpa",t:"学業の基準",w:1,h:`<p class="me-p">D3は各大学が、NAIAはGPA 2.3など（試験の点も選べる）の基準で見ます。</p>`,go:["g-div","区分の違い"]};
 const gA=gcN()?gcAll():null,r=[["I","D1",2.3],["II","D2",2.2]].filter(x=>pfHas(x[0]));
 if(!gA&&!PROF.hyset)return{k:"gpa",t:"学業の基準（コア科目のGPA）",w:1,h:`<p class="me-p">D1はコア科目のGPA 2.3以上（コア科目の評定の平均でおよそ3.3以上。調査書の評定平均値とは別。このサイトの換算による目安）、D2は2.2以上です。あなたの評定を入れると、基準に届いているかを計算します。</p><button type="button" class="pf-gcb" data-gcopen>科目ごとの評定を入れる&nbsp;›</button>`,go:["g-elig","出場資格を見る"]};
 const gv=d=>gA?(gcPick(d).gpa??gA.gpa):PROF.hy-1,g=gA?gA.gpa:PROF.hy-1;
 return{k:"gpa",t:"学業の基準（コア科目のGPA）",w:1,h:`<div class="gpm"><b class="v">${g.toFixed(2)}</b><span>${gA?`入力した評定（${gcN()}科目）の全体のGPA`:`評定平均${(+PROF.hy).toFixed(1)}から計算した目安`}</span></div><ul class="gpl">${r.map(x=>{const v=gv(x[0]),ok=v>=x[2]-1e-9;return `<li class="${ok?"ok":"ng"}"><span>${x[1]}（${x[2]}以上）${gA?`<small>よい科目から16単位：${v.toFixed(2)}</small>`:""}</span><b>${ok?"届いている":`あと${(x[2]-v).toFixed(2)}`}</b></li>`}).join("")}</ul><p class="me-src">${gA?"NCAAの数え方（評定5＝A＝4.0、国語・英語・数学は1年1単位、理科・社会は0.5単位）で計算した目安です。":"評定から1を引いた値が目安です。科目ごとに入れると、NCAAの数え方で計算します。"}${conf("","d")}</p>${gA?`<button type="button" class="lnk sm" data-gcopen>評定を直す</button>`:`<button type="button" class="pf-gcb" data-gcopen>科目ごとの評定を入れる&nbsp;›</button>`}`,go:["g-elig","出場資格を見る"]}}
function cSport(){const s=pfSport();if(!s)return{k:"sport",t:"種目を選ぶと、ここに種目のデータが出ます",w:1,h:`<div class="me-sp0">${SPORD.slice(0,8).map(x=>`<button data-pfsp="${x.k}">${x.ja}</button>`).join("")}</div>`,go:["sp","すべての種目"]};
 const sh=spShare(s),lim=ROSTER[s.k],dir=spDir(s);
 return{k:"sport",t:`${s.ja}のデータ`,w:1,ph:s.k,h:`<div class="me-k">${sh!=null?`<div><b class="v">${f1(sh)}<small>%</small></b><span>選手のうち留学生（D1・D2、2021-22年度）</span></div>`:""}<div><b class="v">${dir.length}<small>人</small></b><span>日本出身の選手（名鑑、2026年12月）</span></div>${lim?`<div><b class="v">${lim}<small>人</small></b><span>D1のロスター上限（和解参加校）</span></div>`:""}${s.jp?`<div><b class="v">${s.jp[5]}<small>人</small></b><span>日本出身（NCAA集計、2021-22年度）</span></div>`:""}</div>`,go:["sp-"+s.k,"地図と日程を見る"]}}
function cSenpai(){const s=pfSport();let L=s?spDir(s):ATH;const dv=PROF.dv.filter(d=>d!=="N");if(dv.length)L=L.filter(a=>dv.includes(a.d));
 if(!L.length)return s?{k:"senpai",t:"同じ種目の先輩",w:2,h:`<p class="me-p">選んだ区分では、${s.ja}の日本出身選手は見つかりませんでした。</p>`,go:["j-people","選手名鑑"]}:null;
 const pick=[...L].sort((a,b)=>b.ph-a.ph||a.d.localeCompare(b.d)).slice(0,8);
 return{k:"senpai",t:s?`${s.ja}の先輩たち（${L.length}人）`:`日本出身の先輩たち（${L.length}人）`,w:2,h:`<div class="pgrid sm me-pg">${pick.map(jCard).join("")}</div>`,go:["j-people","選手名鑑で探す"]}}
function cRoute(){const m={ms:["中学生のうちに","NCAAの資格は、中3から高3までの成績で判断されます。高校の科目選びが、そのまま資格につながります。","g-junior","中学生のうちにできること"],
 hs:["高校から直接アメリカへ","日本出身の先輩の多くは、高校から直接NCAAの大学に進んでいます。","g-road","道のり"],
 gap:["卒業後に準備する場合","19歳の誕生日のあとの年度から、入学していなくても5年の時計が動き出します。誕生日によっては、1年空けても失わない場合があります。","me-years","時計を計算する"],
 jpu:["日本の大学から移る場合","日本の大学に入った時点で時計は動いています。米国で使える年数は、そのぶん減ります。","g-transfer","編入・単位"],
 juco:["アメリカの短大から移る場合","名鑑の日本出身選手のうち"+JSUM.route[1][1]+"人が、短大を経てNCAAに来ています。","g-juco","短大（JUCO）を経る道"],
 ncaa:["NCAAの大学で","転校や出場期間、NILのルールが毎年のように変わっています。ニュースのページで最新の変更を確かめてください。","u-news","ニュース"]}[PROF.st];
 return{k:"route",t:m[0],w:1,h:`<p class="me-p">${m[1]}</p>`,go:[m[2],m[3]]}}
function cNews(){if(typeof NEWS==="undefined")return null;const s=pfSport();
 const sc=n=>(n.div&&PROF.dv.some(d=>n.div.includes(d==="N"?"NAIA":"D"+({I:1,II:2,III:3}[d])))?2:0)+(s&&n.sp&&n.sp.includes(s.k)?3:0)+((stHS()||PROF.st==="gap")&&/recruit|elig/.test(n.cat)?1:0)+(PROF.st==="ncaa"&&/nil|visa|roster/.test(n.cat)?1:0)+((stHS()||PROF.st==="gap"||PROF.st==="ms")&&n.cat==="legislation"?3:0)-(s&&n.sp&&n.sp.length&&!n.sp.includes(s.k)?3:0);
 const L=[...NEWS.items].map(n=>({n,s:sc(n)})).sort((a,b)=>b.s-a.s||b.n.date.localeCompare(a.n.date)).slice(0,4).map(x=>x.n);if(!L.length)return null;
 return{k:"news",t:"あなたに関係する新しい情報",w:2,h:`<ul class="nl sm">${L.map(newsLi).join("")}</ul>`,go:["u-news","ニュースをすべて見る"]}}
function cLearn(){const t={ms:["l-cope","備え・対処","渡る前にできる準備を、研究から整理しました。"],hs:["l-cope","備え・対処","渡る前の準備で、着いてからの苦労は小さくできます。"],gap:["l-cope","備え・対処","渡る前の準備で、着いてからの苦労は小さくできます。"],jpu:["l-model","慣れる過程","大学から大学への移行は、競技・学業・文化・生活の4つが同時に変わります。"],juco:["l-top","適応の壁","孤独や言葉の壁は、多くの留学生アスリートが通る道です。"],ncaa:["l-top","適応の壁","孤独や言葉の壁は、多くの留学生アスリートが通る道です。"]}[PROF.st];
 return{k:"learn",t:"留学生活",w:1,h:`<p class="me-p">${t[2]}</p>`,go:[t[0],t[1]]}}
function cMoney(){return{k:"money",t:"お金とビザ",w:1,h:`<p class="me-p">${pfHas("III")&&PROF.dv.length===1?"D3には運動部の奨学金がありません。学業や経済状況にもとづく奨学金を調べてください。":"運動部の奨学金があるか、いくらかは、大学・種目・選手によって大きく違います。全額は一部の選手です。費用の目安は計算ツールで確かめられます。F-1ビザでは、米国内でのNIL活動に制限があります。"}</p>`,go:["m-calc","費用を計算する"]}}
const ME_CARDS=[cNext,cTodo,cYears,cGpa,cSport,cSenpai,cRoute,cNews,cLearn,cMoney];

VIEWS.me=()=>`${gHead("あなた向け","あなたに必要な情報だけを","種目・学年・いまの段階・目指す区分を選ぶと、関係する日付・やること・規則・先輩・ニュースだけを並べます。条件はこの端末にだけ保存されます。")}
 <div class="me" id="me"><aside class="me-f" id="mef"><div class="me-fh"><b>条件</b><button class="me-x" data-mesheet="0" aria-label="条件を閉じる" title="閉じる"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>${pfForm(false)}<button class="me-ok" data-mesheet="0">この条件で見る</button></aside>
 <div class="me-r"><div class="me-bar"><div class="me-chips" id="mechips">${pfChips()}</div><span class="me-n" id="men" aria-live="polite"></span><button class="me-open" data-mesheet="1">条件を変える</button></div><div class="me-grid" id="megrid"></div></div></div>
 <div class="me-scrim" data-mesheet="0"></div>
 ${nextBtn()}`;
function meRender(anim){const g=$("#megrid");if(!g)return;const first=new Map([...g.children].map(c=>[c.dataset.k,c.getBoundingClientRect()]));
 const L=ME_CARDS.map(f=>f()).filter(Boolean);
 g.innerHTML=L.map((c,i)=>`<article class="mc w${c.w}" data-k="${c.k}" style="--i:${i}"><h2 class="mc-t">${c.ph&&typeof pict==="function"?`<span class="mc-pg">${pict(c.ph)}</span>`:""}${c.t}</h2>${c.h}${c.go?`<button class="lnk" data-go="${c.go[0]}">${c.go[1]}</button>`:""}</article>`).join("");
 $("#men").textContent=`あなたに合う情報 ${L.length}件`;$("#mechips").innerHTML=pfChips();
 if(typeof phrases==="function")phrases(g);
 if(MOT()&&anim)[...g.children].forEach(c=>{const a=first.get(c.dataset.k),b=c.getBoundingClientRect();if(a){const dx=a.left-b.left,dy=a.top-b.top;if(dx||dy)c.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:520,easing:"cubic-bezier(.16,1,.3,1)"})}else c.animate([{opacity:0,transform:"translateY(12px) scale(.98)"},{opacity:1,transform:"none"}],{duration:480,delay:40*(+c.style.getPropertyValue("--i")%6),easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})});
 g.querySelectorAll(".cd-n .v,.yr-big .v").forEach(v=>MOT()&&countUp(v))}

 
VIEWS["me-years"]=()=>`${gHead("あなた向け","あと何年、プレーできるか","生年月日と、これまでの進学の流れを入れると、D1・D2の「5年」と、D3・NAIAのシーズンの残りを計算します。2026年12月5日時点の規則です。")}
 <div class="me yrs"><aside class="me-f static">${pfForm(true)}</aside><div class="me-r"><div id="yrout" class="yrout" aria-live="polite"></div>
 <h2>計算のしかた</h2>
 <ol class="steps">
  <li><b>D1・D2（年齢ベースの5年）</b><span>次のうち早いほうの年度から、5年です。①大学（日本の大学・短大・専門学校、米国の短大を含む）へのフルタイム入学　②19歳の誕生日のあとの年度（9月1日より前に19歳になればその年の秋、9月1日〜12月31日なら翌年の秋）。休学やケガでも止まりません。${conf("","p")}</span></li>
  <li><b>除かれる期間</b><span>妊娠、兵役、宗教上の公式の活動の期間は、学期単位で5年に数えません（その間に組織的な試合に出ていないことが条件）。ここでは6か月を1学期として計算します。${conf("","p")}</span></li>
  <li><b>2026-27年度までに入学した人</b><span>旧ルール（4シーズン、D1は5年のうちに。D2は10学期のうちに）と比べて、有利なほうが使えます。2027年秋以降に初めて入学する人は、年齢ベースだけです。${conf("","p")}</span></li>
  <li><b>D3・NAIA</b><span>フルタイムで在籍した学期10回（クォーター制は15回）のうちに、D3は4シーズン、NAIAは5シーズン（2026年11月に採択、2027年秋の試合から）。日本の大学の学期も数え、アメリカの大学（NCAA・NAIA）に入る直前まで在籍したものとして計算しています。途中でやめた学期も1回に数えます。D3では年齢ベースの案が2027年1月15日のNCAA総会で審議されます。${conf("","d")}</span></li>
  <li><b>日本の4月入学の数え方</b><span>年度はアメリカの学校の年度（8月〜翌7月）で数え、日本の4月入学は、その年の7月に終わる年度に入るとしています（厳しいほうの読み方）。日本の年度で数えられる場合の結果も併記します。${conf("","u")}</span></li>
 </ol>
 <div class="note">この計算は目安です。実際の判定は NCAA Eligibility Center と各大学のコンプライアンス担当が行います。入学の前に、必ず志望校に確かめてください。</div>
 ${gcite("age","age1","age2","age3","naia","cbsa")}${cite("n_m2026","n_naia5")}</div></div>
 ${nextBtn()}`;
function yrRender(){const el=$("#yrout");if(!el)return;const c=eligCalc();
 if(!c){el.innerHTML=`<div class="yr-empty"><b>生年月日を入れてください</b><span>左の条件（スマホでは上）に入れると、ここに結果が出ます。</span></div>`;return}
 const Y0=Math.min(c.start.getFullYear(),c.firstCol.getFullYear(),PROF.gy)-1,Y1=Math.max(c.end.getFullYear()+1,c.us.getFullYear()+2),X=d=>((d-new Date(Y0,0,1))/(new Date(Y1,0,1)-new Date(Y0,0,1))*100).toFixed(2);
  
 if(APP_ON()){const n=c.usYrs;el.innerHTML=`<h2 class="yr-h">入力した条件にNCAAの規則を当てはめた目安</h2><div class="yr-k"><div class="yk main"><span>D1・D2：アメリカでプレーできる期間</span><b><span class="v">${Math.floor(n)}</span>${n%1?".5":""}年</b><small>厳しいほうの読み方で数えた年数です。</small></div></div>
 <div class="app-in"><h3>詳しい結果は、無料の会員登録をすると見られます</h3><ul><li>この年数になる理由と、数え始めの年度</li><li>D3とNAIAで出られるシーズンの数</li><li>入学の年を変えたときの、年数の比べ方</li></ul>
 <p><a class="ab-btn" href="${SITE_CFG.app}signup?from=years">登録して詳しい結果を見る</a></p><p class="mut2">登録できるのは高校1年生からです。ここで入れた内容は送られないので、登録したあとの画面でもう一度入れてください。もう登録した人は<a href="${SITE_CFG.app}login?next=/me/years">ログイン</a>へ。</p></div>`;if(typeof phrases==="function")phrases(el);return}
 const gapS=c.jpu&&c.jpu<c.us?c.jpu:hsGrad(),D3=pfHas("III")||pfHas("N"),D12=pfHas("I")||pfHas("II")||!D3;
 const yv=c.usYrs,lost=5-yv+c.terms/2;
 el.innerHTML=`<h2 class="yr-h">入力した条件にNCAAの規則を当てはめた目安</h2><div class="yr-k">${D12?`<div class="yk main"><span>D1・D2：アメリカでプレーできる期間</span><b><span class="v">${Math.floor(yv)}</span>${yv%1?".5":""}${(c.altYrs!=null&&c.altYrs>Math.floor(yv)&&!(yv%1))?`〜${c.altYrs}`:""}年</b><small>${(c.altYrs!=null&&c.altYrs>Math.floor(yv)&&!(yv%1))?`厳しい読み方で${Math.floor(yv)}、日本の年度（4月始まり）で数えると${c.altYrs}。<br>`:""}${c.ays.length?`${ayL(c.ays[0].y)}〜${ayL(c.ays[c.ays.length-1].y)}年度${c.half?"（最後は秋学期まで）":""}`:"アメリカでプレーできる年度は残っていません"}</small></div>
 <div class="yk"><span>5年の数え始め</span><b><span class="nw">${ayL(c.startAY)}年度</span></b><small>${{age:"19歳の誕生日のあとの年度",jpu:PROF.st==="juco"?"短大などへの最初の入学":"日本などの大学への入学",us:"アメリカの大学への入学"}[c.trig]}</small></div>
 <div class="yk"><span>19歳の誕生日</span><b><span class="nw">${c.t19.getFullYear()}年</span><span class="nw">${c.t19.getMonth()+1}月${c.t19.getDate()}日</span></b><small>${c.t19.getMonth()>=8?"9〜12月なので、翌年の秋から":"9月1日より前なので、その年の秋から"}</small></div>`:""}
 ${pfHas("III")?`<div class="yk"><span>D3：残りのシーズン</span><b><span class="v">${c.d3left}</span>シーズン</b><small>フルタイムの学期は残り${c.sem}回${c.semUsed?`（${PROF.st==="juco"?"NCAAの前の学校":"日本などの大学"}で${c.semUsed}学期）`:""}</small></div>`:""}
 ${pfHas("N")?`<div class="yk"><span>NAIA：残りのシーズン</span><b><span class="v">${c.naleft}</span>シーズン</b><small>${c.naCap===5?"2027年秋から5シーズン制。":""}10学期のうち残り${c.sem}回</small></div>`:""}</div>
 ${D12?`<div class="clk-tl yr-tl" role="img" aria-label="5年の時計の図">
  ${[...Array(Y1-Y0)].map((_,i)=>`<span class="clk-y" style="left:${X(new Date(Y0+i,0,1))}%">${Y0+i}</span>`).join("")}
  <i class="clk-hs" style="left:0;width:${X(hsGrad())}%"><em>高校</em></i>
  ${c.jpu&&c.jpu<c.us?`<i class="clk-jp" style="left:${X(c.jpu)}%;width:${(X(c.us)-X(c.jpu)).toFixed(2)}%"><em>${PROF.st==="juco"?"短大など":"日本などの大学"}</em></i>`:c.us-hsGrad()>300*864e5?`<i class="clk-gap" style="left:${X(hsGrad())}%;width:${(X(c.us)-X(hsGrad())).toFixed(2)}%"><em>入学まで</em></i>`:""}
  <i class="clk-win" style="left:${X(c.start)}%;width:${(X(c.end)-X(c.start)).toFixed(2)}%"></i>
  <i class="clk-us" style="left:${X(new Date(c.usAY,7,1))}%;width:${Math.max(0,X(c.end)-X(new Date(c.usAY,7,1))).toFixed(2)}%"><em>アメリカでプレー</em></i>
  <b class="clk-pin" style="left:${X(c.t19)}%"><span>19歳</span></b>${c.start<=TODAY&&TODAY<=c.end?`<b class="clk-pin now" style="left:${X(TODAY)}%"><span>今日</span></b>`:""}
 </div>`:""}
 <ul class="yr-n">${[c.trans?`<li class="yr-now">初めての入学が2026-27年度までなので、旧ルール（4シーズン）と比べて有利なほうを使えます。</li>`:"",
  D12&&lost>0?`<li>5年のうち${lost%1?lost.toFixed(1):lost}年を、${PROF.st==="juco"?"NCAAの大学に入る前の短大などで":"アメリカの外で"}使います。</li>`:"",
  D12&&c.trig==="age"&&c.usAY>c.ageAY?`<li>入学より前に、19歳の誕生日のあとの年度で数え始めます。入学を早めると、使える年度が増えます。</li>`:"",
  D12&&c.altYrs!=null&&c.altYrs!==Math.floor(yv)?`<li>日本の年度（4月始まり）で数えられた場合は、${c.altYrs}年になります。どちらで数えるかはNCAAに確かめてください。</li>`:"",
  c.terms?`<li>除かれる期間として${c.terms}学期分（${PROF.ex}か月）を足しています。</li>`:""].join("")}</ul>`;
 if(typeof phrases==="function")phrases(el);el.querySelectorAll(".v").forEach(v=>MOT()&&countUp(v))}

 
function pfSet(k,v,re){PROF[k]=v;pfSave();if(k==="gy")setGY(v);if(k==="hy"){GPA.v=+v;PROF.hyset=1;pfSave()}
 if(cur==="me")meRender(true);if(cur==="me-years")yrRender();if(re)meSyncForm()}
function meSyncForm(){const lj=document.querySelector("label[for=pf-jpu]"),le=document.querySelector("label[for=pf-ent]");if(lj)lj.innerHTML=pfJpuLab();if(le){const sm=le.querySelector("small");le.innerHTML=pfEntLab()+(sm?sm.outerHTML:"")}document.querySelectorAll("[data-pf]").forEach(el=>{const v=PROF[el.dataset.pf];if(el.value!=String(v))el.value=v});document.querySelectorAll("[data-pfst]").forEach(b=>b.setAttribute("aria-checked",b.dataset.pfst===PROF.st));document.querySelectorAll("[data-pfdv]").forEach(b=>b.setAttribute("aria-pressed",pfHas(b.dataset.pfdv)))}
document.addEventListener("change",e=>{const t=e.target.closest("[data-pf]");if(!t)return;const k=t.dataset.pf;if(["hy","ex","d3"].includes(k))return;pfSet(k,k==="gy"?+t.value:t.value,true)});
document.addEventListener("input",e=>{const t=e.target.closest("[data-pf]");if(!t)return;const k=t.dataset.pf;if(!["hy","ex","d3"].includes(k))return;const v=+t.value;const o=$("#pf-"+k+"v");if(o)o.textContent=k==="hy"?v.toFixed(1):k==="ex"?v+"か月":v;pfSet(k,v)});
document.addEventListener("click",e=>{const st=e.target.closest("[data-pfst]"),dv=e.target.closest("[data-pfdv]"),sp=e.target.closest("[data-pfsp]"),rs=e.target.closest("[data-pfreset]"),sh=e.target.closest("[data-mesheet]");
 if(st){PROF.st=st.dataset.pfst;pfSet("st",PROF.st,true)}
 else if(dv){const k=dv.dataset.pfdv,all=PROF.dv.length>=DVS.length;let L=all?[k]:PROF.dv.includes(k)?PROF.dv.filter(x=>x!==k):[...PROF.dv,k];if(!L.length)L=DVS.map(x=>x[0]);pfSet("dv",DVS.map(x=>x[0]).filter(x=>L.includes(x)),true)}
 else if(sp){pfSet("sp",sp.dataset.pfsp,true)}
 else if(rs){Object.assign(PROF,{sp:"",st:"hs",gy:2029,dv:["I","II","III","N"],hy:3.6,bd:"",jpu:"",ent:"",ex:0,d3:0});pfSave();setGY(2029);GPA.v=3.6;if(cur==="me")meRender(true);if(cur==="me-years")yrRender();meSyncForm();["hy","ex","d3"].forEach(k=>{const o=$("#pf-"+k+"v");if(o)o.textContent=k==="hy"?"3.6":k==="ex"?"0か月":"0"})}
 else if(sh){const on=sh.dataset.mesheet==="1";document.body.classList.toggle("me-sheet",on);if(on){const f=$("#mef");f&&f.querySelector("select,button[role=radio]")?.focus({preventScroll:true})}}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("me-sheet"))document.body.classList.remove("me-sheet")});
function meSetup(id){document.body.classList.remove("me-sheet");if(id==="me")meRender(false);if(id==="me-years")yrRender();
  
 const s=pfSport();if(!s)return;
 document.querySelectorAll(`.spc[data-go="sp-${s.k}"]`).forEach(c=>c.classList.add("mine"));
 const base=k=>k.replace(/^[mw]-/,"").replace(/^xc$/,"track");
 if(id==="g-cal")document.querySelectorAll(".rtab tbody tr").forEach(r=>{const b=r.querySelector("[data-go]");if(b&&base(b.dataset.go.slice(3))===base(s.k))r.classList.add("mine")});
 if(id==="sp-"+s.k){const h=document.querySelector(".phero");if(h&&!h.querySelector(".mine-b"))h.insertAdjacentHTML("beforeend",`<span class="mine-b">あなたの種目</span>`)}}
 
document.addEventListener("submit",e=>{const f=e.target.closest("[data-hsearch]");if(!f)return;e.preventDefault();
 f.querySelectorAll("[data-hs]").forEach(x=>{const k=x.dataset.hs;PROF[k]=k==="gy"?+x.value:x.value});const dv=[...f.querySelectorAll("[data-hsdv]")].filter(x=>x.checked).map(x=>x.dataset.hsdv);if(f.querySelector("[data-hsdv]"))PROF.dv=dv.length?dv:["I","II","III","N"];pfSave();setGY(PROF.gy);go("me",true)});

 
{const _yr=yrRender;yrRender=function(){_yr();const el=$("#yrout");if(el&&el.querySelector(".yr-k")&&!el.querySelector(".yr-off"))el.insertAdjacentHTML("beforeend",`<p class="yr-off">正式な判断は、NCAA Eligibility Center と、大学のコンプライアンス担当が行います。</p>`)}}
 
document.addEventListener("change",e=>{const x=e.target.closest&&e.target.closest("[data-hsdv]");if(!x||x.checked)return;const B=[...x.closest("fieldset").querySelectorAll("[data-hsdv]")];if(B.filter(b=>b!==x).every(b=>b.checked)){B.forEach(b=>b.checked=b===x)}});



const MB_KEY="beyond_board";
const MB=(()=>{let b={};try{b=JSON.parse(localStorage.getItem(MB_KEY)||"{}")||{}}catch(e){}return Object.assign({pr:[],rg:[],memo:"",tk:{},sc:{}},b)})();
const mbSave=()=>{try{localStorage.setItem(MB_KEY,JSON.stringify(MB))}catch(e){}};
const mbEsc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const mbNow=()=>new Date();
const mbDays=iso=>iso?Math.floor((mbNow()-new Date(iso))/864e5):null;
 
const MB_ST=[
 ["気になる","大学・チームの情報と、日本出身の先輩がいるかを見る"],
 ["調べた","コーチに、英語のプロフィールとプレー動画をメールで送る"],
 ["連絡した","返事を待つ。2週間たって返事がなければ、成績や試合の予定を添えてもう一度送る"],
 ["返事あり","オンライン面談の日程を決め、聞きたいこと（出場の見込み・奨学金・学業）をまとめる"],
 ["面談・訪問","面談のお礼を送り、出願の条件（英語の点数・締め切り）を確かめる"],
 ["オファー","条件（奨学金・費用・出場の見込み）を、ほかの大学と比べる"],
 ["出願","合否と、I-20 の書類が届くのを待つ"],
 ["決定","I-20 を受け取り、F-1 ビザの面接を予約する"]];
const MB_PR=["競技のレベル","出場の機会","学業・専攻","奨学金・費用","気候・地域","日本出身の先輩がいる","大学の規模"];
const MB_RG=["東海岸","南部","中西部","山岳部","西海岸","どこでも"];
 
const MB_FK=[["athlete","現役の先輩","data-ath","j-people"],["pro","プロ・日本代表になった先輩","data-pro","j-pros"],["car","アスリート以外の道に進んだ先輩","data-car","j-careers"],["stf","NCAAの大学で働くスタッフ","data-stf","j-staff"],["org","高校・クラブ","data-org","j-orgs"]];
const mbFav=()=>typeof favLocal==="function"?favLocal():[];
const mbSchools=()=>mbFav().filter(f=>f.kind==="school");
 
function mbTasks(){const T=[],sc=mbSchools().length,grades=(()=>{try{return!!localStorage.getItem("beyond_grades")}catch(e){return false}})();
 T.push({k:"a-goal",t:"種目と、目指す区分を決める",n:"下の「目標」で選ぶと、あなたに合うやることと時期が出ます。",go:"",auto:!!(PROF.sp&&PROF.dv.length)});
 T.push({k:"a-gpa",t:"コアGPAを計算して、基準に届くか確かめる",n:"通知表の評定から、NCAAのコアGPAを計算できます。",go:"g-elig",auto:grades});
 T.push({k:"a-list",t:"気になる大学を3校以上えらぶ",n:`大学の画面の「☆お気に入りに入れる」で、下の志望校ボードに入ります（いま${sc}校）。`,go:"j-schools",auto:sc>=3});
 (typeof cTodoList==="function"?cTodoList():[]).forEach(x=>T.push({k:"t-"+x.t.slice(0,24),t:x.t,n:x.n,go:x.go,d:x.d}));
 return T.map(x=>Object.assign(x,{s:x.auto?"done":MB.tk[x.k]||"todo"}))}
 
function mbNext(T){const N=[],now=typeof TODAY!=="undefined"?TODAY:mbNow(),soon=new Date(now.getTime()+90*864e5);
 T.filter(x=>x.s!=="done"&&!x.d).forEach(x=>N.push({w:"準備",t:x.t,n:x.n,go:x.go,tk:x.auto==null?x.k:x.auto?"":x.k,u:0}));
 T.filter(x=>x.s!=="done"&&x.d&&x.d<=soon).forEach(x=>N.push({w:x.d<now?"時期が来ています":`${x.d.getFullYear()}年${x.d.getMonth()+1}月まで`,t:x.t,n:x.n,go:x.go,tk:x.k,u:x.d<now?1:2}));
 mbSchools().forEach(f=>{const s=MB.sc[f.ref]||{s:0},st=MB_ST[s.s]||MB_ST[0],dd=mbDays(s.at);if(s.s>=7)return;
  const late=s.s===2&&dd!=null&&dd>=14;N.push({w:late?`連絡から${dd}日`:`志望校・${st[0]}`,t:`${f.label||f.ref}：${late?"もう一度連絡する":st[1].split("。")[0]}`,n:late?"返事がないときは、成績や試合の予定を添えて、もう一度送りましょう。":st[1],uni:f.ref,u:late?1:3})});
  
 const P=N.filter(x=>x.u===0),LS=N.filter(x=>x.uni&&x.u===1),TK=N.filter(x=>!x.uni&&x.u>0).sort((a,b)=>a.u-b.u).slice(0,3),SC=N.filter(x=>x.uni&&x.u!==1);
 return[...P.slice(0,2),...LS.slice(0,2),...TK,...SC].slice(0,5)}
function mbHead(T){const done=T.filter(x=>x.s==="done").length,p=T.length?Math.round(done/T.length*100):0,sp=PROF.sp&&typeof SPK!=="undefined"&&SPK[PROF.sp]?SPK[PROF.sp].ja:"未設定",S=mbSchools(),F=mbFav().filter(f=>f.kind!=="school");
 const cnt={};S.forEach(f=>{const s=(MB.sc[f.ref]||{s:0}).s;cnt[s]=(cnt[s]||0)+1});
 return`<dl class="mb-sum"><div><dt>目標</dt><dd><b>${sp}</b><small>${PROF.dv.map(d=>(DVS.find(x=>x[0]===d)||[])[1]).filter(Boolean).join("・")||"区分は未設定"}・${PROF.gy}年3月卒業</small></dd></div>
 <div><dt>準備の進み具合</dt><dd><b>${p}<small>%</small></b><span class="mb-bar" role="img" aria-label="${T.length}のうち${done}が完了"><i style="width:${p}%"></i></span><small>${T.length}のうち${done}が完了</small></dd></div>
 <div><dt>志望校</dt><dd><b>${S.length}<small>校</small></b><small>${S.length?MB_ST.map((s,i)=>cnt[i]?`${s[0]} ${cnt[i]}`:"").filter(Boolean).join("・"):"まだありません"}</small></dd></div>
 <div><dt>お気に入り</dt><dd><b>${F.length}<small>件</small></b><small>先輩・学校・クラブ</small></dd></div></dl>`}
function mbNextHTML(N){if(!N.length)return`<p class="body">いまやることは、すべて済んでいます。新しい大学をお気に入りに入れると、次の一歩がここに出ます。</p>`;
 return`<ol class="mb-next">${N.map((x,i)=>`<li class="${x.u===1?"hot":""}"><span class="mb-n" aria-hidden="true" data-n="${i+1}"></span><div><small>${x.w}</small><b>${mbEsc(x.t)}</b><span>${mbEsc(x.n)}</span><p class="mb-act">${x.go?`<button type="button" class="lnk sm" data-go="${x.go}">詳しく見る</button>`:""}${x.uni?`<button type="button" class="lnk sm" data-uni="${mbEsc(x.uni)}">大学の画面</button><button type="button" class="mb-btn" data-mbup="${mbEsc(x.uni)}">次の段階へ進める</button>`:""}${x.tk?`<button type="button" class="mb-btn" data-mbtk="${mbEsc(x.tk)}" data-mbs="done">済んだ</button>`:""}</p></div></li>`).join("")}</ol>`}
function mbGoal(){const opt=typeof SP4!=="undefined"?SP4.map(s=>`<option value="${s.k}"${PROF.sp===s.k?" selected":""}>${s.ja}</option>`).join(""):"";
 const chip=(name,L,on)=>L.map(v=>`<button type="button" data-mbc="${name}" data-v="${mbEsc(v)}" aria-pressed="${on.includes(v)}">${v}</button>`).join("");
 return`<div class="mb-g"><label class="mb-f"><span>種目</span><select data-mbp="sp"><option value="">えらぶ</option>${opt}</select></label>
 <label class="mb-f"><span>高校を卒業する（した）年</span><select data-mbp="gy">${Array.from({length:12},(_,i)=>2024+i).map(y=>`<option${PROF.gy===y?" selected":""}>${y}</option>`).join("")}</select></label></div>
 <p class="mb-l">目指す区分（いくつでも）</p><div class="chips mb-ch">${DVS.map(([k,t])=>`<button type="button" data-mbdv="${k}" aria-pressed="${PROF.dv.includes(k)}">${t}</button>`).join("")}</div>
 <p class="mb-l">大学えらびで大事にしたいこと（いくつでも）</p><div class="chips mb-ch">${chip("pr",MB_PR,MB.pr)}</div>
 <p class="mb-l">行きたい地域（いくつでも）</p><div class="chips mb-ch">${chip("rg",MB_RG,MB.rg)}</div>
 <label class="mb-f"><span>メモ（目標のタイム・記録、家族と決めたことなど）</span><textarea data-mbm="memo" rows="3" maxlength="1000">${mbEsc(MB.memo)}</textarea></label>`}
function mbTasksHTML(T){const S=[["todo","まだ"],["doing","進めている"],["done","済んだ"]];
 return`<ol class="mb-tl">${T.map(x=>`<li class="s-${x.s}"><div><b>${mbEsc(x.t)}</b>${x.d?`<small>${x.d.getFullYear()}年${x.d.getMonth()+1}月ごろ</small>`:""}<span>${mbEsc(x.n)}</span>${x.go?`<button type="button" class="lnk sm" data-go="${x.go}">詳しく見る</button>`:""}</div>
 ${x.auto!=null&&x.auto?`<p class="mb-auto">入力から、済んだと判定しました</p>`:`<div class="mb-seg" role="group" aria-label="${mbEsc(x.t)}の状況">${S.map(([k,t])=>`<button type="button" data-mbtk="${mbEsc(x.k)}" data-mbs="${k}" aria-pressed="${x.s===k}">${t}</button>`).join("")}</div>`}</li>`).join("")}</ol>`}
function mbSchoolsHTML(){const S=mbSchools();if(!S.length)return`<p class="body">まだありません。<button type="button" class="lnk0" data-go="j-schools">受け入れ大学</button>や、先輩の画面から大学を開き、「☆お気に入りに入れる」を押すと、ここに入ります。</p>`;
 const G=MB_ST.map(()=>[]);S.forEach(f=>{const s=MB.sc[f.ref]||{s:0};G[Math.min(7,s.s|0)].push(f)});
 return`<div class="mb-kb">${MB_ST.map((st,i)=>G[i].length?`<section><h3>${st[0]}<span>${G[i].length}校</span></h3><p class="mb-kn">次に：${st[1]}</p><ul>${G[i].map(f=>{const s=MB.sc[f.ref]||{s:0},dd=mbDays(s.at);return`<li><button type="button" class="mb-u" data-uni="${mbEsc(f.ref)}">${mbEsc(f.label||f.ref)}</button>
 <label class="mb-sel"><span class="vh">段階</span><select data-mbst="${mbEsc(f.ref)}">${MB_ST.map((x,k)=>`<option value="${k}"${k===(s.s|0)?" selected":""}>${k+1}. ${x[0]}</option>`).join("")}</select></label>
 <input class="mb-memo" data-mbsm="${mbEsc(f.ref)}" value="${mbEsc(s.m||"")}" maxlength="200" placeholder="メモ（コーチの名前、聞いたことなど）" aria-label="${mbEsc(f.label||f.ref)}のメモ">${dd!=null?`<small>${dd===0?"今日":dd+"日前"}に更新</small>`:""}</li>`}).join("")}</ul></section>`:"").join("")}</div>`}
function mbFavHTML(){const F=mbFav();
 return`<div class="mb-fv">${MB_FK.map(([k,t,attr,go])=>{const L=F.filter(f=>f.kind===k);return`<section><h3>${t}<span>${L.length}</span></h3>${L.length?`<ul>${L.map(f=>`<li><button type="button" class="lnk0" ${attr}="${mbEsc(f.ref)}">${mbEsc(f.label||f.ref)}</button>${typeof favBtn==="function"?favBtn(f.kind,f.ref,f.label):""}</li>`).join("")}</ul>`:`<p class="mb-e">まだありません。<button type="button" class="lnk0" data-go="${go}">さがす</button></p>`}</section>`}).join("")}</div>`}
function mbBody(){const T=mbTasks(),N=mbNext(T);
 return`${mbHead(T)}
 <section class="mb-c mb-c1"><h2>次にやること</h2>${mbNextHTML(N)}</section>
 <section class="mb-c"><h2>目標</h2>${mbGoal()}</section>
 <section class="mb-c"><h2>志望校ボード</h2><p class="body">大学ごとに、いまの段階を選んでください。段階に合わせて「次にやること」が変わります。</p>${mbSchoolsHTML()}</section>
 <section class="mb-c"><h2>準備のステップ</h2><p class="body">種目・区分・卒業年から、やることと時期を並べています。済んだものは「済んだ」にしてください。</p>${mbTasksHTML(T)}</section>
 <section class="mb-c"><h2>お気に入り</h2>${mbFavHTML()}</section>`}
VIEWS["me-board"]=()=>`${gHead("マイプラン｜わたしの進捗","進学の準備を、ひとつずつ",`目標・志望校・お気に入りを1か所にまとめ、次にやることを出します。入力はこの端末の中だけに保存され、${typeof ACC_ON==="function"&&ACC_ON()?"ログインしていれば、アカウントにも保存されます":"このサイトの運営者には送られません"}。`)}
 <div id="mb">${mbBody()}</div>${typeof gNext==="function"?gNext():""}`;
function mbRe(){const b=document.getElementById("mb");if(!b)return;const y=scrollY;b.innerHTML=mbBody();if(typeof phrases==="function")phrases(b);scrollTo(0,y)}
function mbSetup(){const b=document.getElementById("mb");if(!b||b.dataset.on)return;b.dataset.on=1;
 b.addEventListener("click",e=>{const t=e.target.closest("[data-mbtk]"),d=e.target.closest("[data-mbdv]"),c=e.target.closest("[data-mbc]"),u=e.target.closest("[data-mbup]");
  if(t){MB.tk[t.dataset.mbtk]=t.dataset.mbs;mbSave();mbRe();return}
  if(u){const r=u.dataset.mbup,s=MB.sc[r]||{s:0};MB.sc[r]=Object.assign(s,{s:Math.min(7,(s.s|0)+1),at:new Date().toISOString()});mbSave();mbRe();return}
  if(d){const k=d.dataset.mbdv,i=PROF.dv.indexOf(k);if(i<0)PROF.dv.push(k);else if(PROF.dv.length>1)PROF.dv.splice(i,1);pfSave();mbRe();return}
  if(c){const L=MB[c.dataset.mbc],v=c.dataset.v,i=L.indexOf(v);if(i<0)L.push(v);else L.splice(i,1);mbSave();mbRe()}});
 b.addEventListener("change",e=>{const p=e.target.closest("[data-mbp]"),s=e.target.closest("[data-mbst]");
  if(p){const k=p.dataset.mbp;if(k==="gy"){PROF.gy=+p.value;pfSave();if(typeof setGY==="function")setGY(PROF.gy)}else{PROF[k]=p.value;pfSave()}mbRe();return}
  if(s){const r=s.dataset.mbst;MB.sc[r]=Object.assign(MB.sc[r]||{},{s:+s.value,at:new Date().toISOString()});mbSave();mbRe()}});
 let t=0;b.addEventListener("input",e=>{const m=e.target.closest("[data-mbm]"),sm=e.target.closest("[data-mbsm]");clearTimeout(t);
  t=setTimeout(()=>{if(m)MB.memo=m.value;if(sm){const r=sm.dataset.mbsm;MB.sc[r]=Object.assign(MB.sc[r]||{s:0},{m:sm.value})}mbSave()},300)})}

Object.assign(STORY_SRC,{n_m2026:["NCAA D1 Cabinet 報告（2026年9月9日）","https://ncaaorg.s3.amazonaws.com/committees/d1/cabinet/Sep2026D1Cabinet_Report.pdf"],n_naia5:["NAIA「5 Seasons of Competition FAQs」（2026年11月）","https://www.naia.org/wp-content/uploads/2026/11/5-Seasons-of-Competition-FAQs.pdf"]});


 
const EFFH=t=>String(t).replace(/（([^（）]{1,16})）/g,"<span class='nw'>（$1）</span>");
const NCAT={"rule-adopted":"決まった規則","rule-proposed":"審議中の案",eligibility:"出場資格",recruiting:"リクルート","visa-nil":"ビザ・NIL",legislation:"法案・議会","roster-money":"ロスター・お金",other:"そのほか"};
const NST={"verified-primary":["一次資料で確認","p"],"verified-news":["報道で確認","s"],unverified:["未確認","u"]};
const jd=s=>{const[y,m,d]=s.split("-").map(Number);return d?`${y}年${m}月${d}日`:m?`${y}年${m}月`:`${y}年`};
const NASOF=new Date(...NEWS.asof.split("-").map((x,i)=>i===1?x-1:+x));
const isNew=s=>{const[y,m,d]=s.split("-").map(Number);return (NASOF-new Date(y,(m||1)-1,d||1))/864e5<=14};
function newsLi(n){return `<li class="nli${isNew(n.date)?" new":""}"><div class="nl-m"><time datetime="${n.date}">${jd(n.date)}</time>${isNew(n.date)?`<span class="nnew">NEW</span>`:""}<span class="ncat c-${n.cat}">${NCAT[n.cat]||n.cat}</span>${(n.div||[]).map(d=>`<span class="ndiv">${d}</span>`).join("")}</div>
 <a class="nl-t" href="${n.url}" target="_blank" rel="noopener">${n.title}</a><p>${n.sum}</p>
 <div class="nl-f"><span class="nsrc">${n.src}</span>${conf(NST[n.status]?.[0],NST[n.status]?.[1]||"u")}${n.eff?`<span class="neff">適用：${EFFH(n.eff)}</span>`:""}${(n.pages||[]).filter(p=>RT[p]).map(p=>`<button class="lnk0 sm" data-go="${p}"${n.at&&n.at[p]?` data-sec="${n.at[p]}"`:""}>${RT[p].jp}</button>`).join("")}</div></li>`}
let NF={c:"",d:""};
VIEWS["u-news"]=()=>`${gHead("ニュース","留学生アスリートに関わる、新しい情報","NCAA・議会・ビザなどの動きのうち、日本からNCAAを目指す人に関わるものを集めています。一次資料（NCAAの発表や規則データベース）を優先し、報道は出典を明記しています。")}
 <div class="nwhead"><span class="nw-as">最終確認：${jd(NEWS.asof)}</span><span class="nw-n" id="nwn"></span></div>
 <div class="chips nf" role="group" aria-label="分野で絞る"><button data-nfc="" aria-pressed="${!NF.c}">すべて</button>${Object.entries(NCAT).filter(([k])=>NEWS.items.some(n=>n.cat===k)).map(([k,v])=>`<button data-nfc="${k}" aria-pressed="${NF.c===k}">${v}</button>`).join("")}</div>
 <div class="chips nf" role="group" aria-label="区分で絞る"><button data-nfd="" aria-pressed="${!NF.d}">全区分</button>${["D1","D2","D3","NAIA"].map(d=>`<button data-nfd="${d}" aria-pressed="${NF.d===d}">${d}</button>`).join("")}</div>
 <ul class="nl" id="nlist"></ul>
 <div class="note">このページは定期的に見直しています。新しく分かったことには「NEW」をつけています。直近に本文を書き換えたページは「更新履歴」にまとめ、上のメニューの「ニュース」にも「NEW」の印を出します。</div>
 ${nextBtn()}`;
function nRender(){const L=NEWS.items.filter(n=>(!NF.c||n.cat===NF.c)&&(!NF.d||(n.div||[]).includes(NF.d))).sort((a,b)=>b.date.localeCompare(a.date));
 const el=$("#nlist");if(!el)return;el.innerHTML=L.map(newsLi).join("")||`<li class="nli0">条件に合うニュースはありません。</li>`;$("#nwn").textContent=`${L.length}件`;
 if(typeof phrases==="function")phrases(el);if(MOT())[...el.children].slice(0,10).forEach((c,i)=>c.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:420,delay:i*35,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))}
 
const RSEC=[["now","2026-27年度（いま適用中）"],["y27","2027-28年度から"],["y28","2028-29年度から"],["tbd","審議中・これからの会議"]];
const RSRC_S={0:"NCAA 解説ページ",1:"NCAA FAQ（PDF）",2:"NCAA D2 公式通知（PDF）",3:"NAIA FAQ（PDF）",4:"NCAA 発表（2026年6月）",5:"NCAA D1 Cabinet 報告 2026年10月（PDF）",6:"NCAA D1 Cabinet 報告 2026年9月（PDF）",7:"NCAA D1 Cabinet 報告 2026年10月（PDF）",8:"NCAA D1 Cabinet 報告 2026年10月（PDF）",9:"NCAA D3 公式通知（PDF）",10:"NCAA D2 公式通知（PDF）",11:"法案の確定版の本文",12:"法案の確定版の本文"};
const rSrc=ix=>ix.filter(i=>NEWS.rules[i]).filter((i,k,A)=>A.findIndex(j=>NEWS.rules[j].url===NEWS.rules[i].url)===k).map(i=>{const r=NEWS.rules[i];return`<a class="rsrc" href="${r.url}" target="_blank" rel="noopener" title="${r.src}">${RSRC_S[i]||r.src}</a>`}).join("");
VIEWS["u-rules"]=()=>`${gHead("ニュース","来年度・再来年度に、何が変わるか","すでに決まった規則の改正と、これから会議で審議される案を、適用される年度ごとに並べました。高校の学年によって、当てはまる規則が変わります。")}
 <p class="nw-as">最終確認：${jd(NEWS.asof)}</p>
 <h2>ひと目でわかる一覧</h2>
 ${uxCmp(["規則","区分","状態","いつから・だれに","出典（一次資料）"],[["年齢ベースの5年の出場期間", "D1・D2", "<span class='tg tg-g'>決定</span>", "2027年秋以降の入学者は、新ルールだけ（2026-27年度の入学者は、旧ルールと有利なほう）", rSrc([0,4])], ["入学前のエージェント契約・賞金", "D1", "<span class='tg tg-g'>決定</span>", "2026年8月1日以降の入学者", rSrc([1])], ["コア科目から「実験の授業」の条件を削除", "D2", "<span class='tg tg-g'>決定</span>", "2026年8月1日から", rSrc([2])], ["出場が5シーズンに", "NAIA", "<span class='tg tg-g'>決定</span>", "2027年秋の試合から", rSrc([3])], ["アメフトの専任リクルーターを17人に", "D1", "<span class='tg tg-g'>決定</span>", "2027年1月1日から", rSrc([5])], ["年度の途中で入学した人は、翌年度まで出場できない（案2026-68）", "D1", "<span class='tg tg-y'>審議中</span>", "採択されれば2027年8月1日から", rSrc([6])], ["入学前の経費・賞金・プロチームとの関わりの制限をなくす", "D1", "<span class='tg tg-y'>審議中</span>", "2027年8月1日以降の入学者（2027年1月12〜13日に採決予定）", rSrc([7])], ["公式訪問の費用を本人と4人まで・コーチの人数の見直し", "D1", "<span class='tg tg-y'>審議中</span>", "採択されれば2027年7月1日から", rSrc([8])], ["年齢ベースの出場期間（案2027-3）・入学前のエージェント（案2027-4）", "D3", "<span class='tg tg-y'>審議中</span>", "採択されれば2027-28年度の新入生から（2027年1月15日に採決）", rSrc([9])], ["大学によるNILの仲介（案2027-4）・男子の奨学金総数の上限撤廃（案2027-2）", "D2", "<span class='tg tg-y'>審議中</span>", "採択されれば2027年8月1日から（2027年1月15日に採決）", rSrc([10])], ["留学生を各チーム20%までとする法案", "<span class='nw'>D1・D2・</span><span class='nw'>D3・NAIA・</span><span class='nw'>短大</span>", "<span class='tg tg-n'>法案</span>", "成立すれば2029-30年度から（12月20日に議会を通過。大統領の署名待ち）", rSrc([11])], ["転校は、4年制大学どうしで1回目だけ出場資格を失わない", "<span class='nw'>D1・D2・</span><span class='nw'>D3</span>", "<span class='tg tg-n'>法案</span>", "法案が成立したとき（大統領の署名待ち）", rSrc([12])]],{cap:"規則の改正の一覧",cls:"cmp-rules cmp-wide",note:"出典は、NCAA・NAIA・米議会の公式文書（一次資料）です。押すと新しいタブで開きます。「審議中」「法案」は、採決で変わったり見送られたりします。くわしくは、下の年度ごとのカードを見てください。"})}
 <div class="rtl">${RSEC.map(([k,t])=>{const L=NEWS.rules.filter(r=>r.sec===k);return L.length?`<section class="rt-s rt-${k}"><h2><span class="rt-dot"></span>${t}</h2><ul>${L.map(r=>`<li${isNew(r.date||"2000-01-01")?' class="new"':""}><div class="rt-h"><b>${r.what.replace(/（([^（）]{1,10})）$/,'<span class="nw">（$1）</span>')}</b>${(r.div||[]).map(d=>`<span class="ndiv">${d}</span>`).join("")}${conf(NST[r.status]?.[0],NST[r.status]?.[1]||"u")}</div><p>${r.note}</p><div class="nl-f">${r.eff?`<span class="neff">${EFFH(r.eff)}</span>`:""}<a href="${r.url}" target="_blank" rel="noopener">${r.src}</a>${(r.pages||[]).filter(p=>RT[p]).map(p=>`<button class="lnk0 sm" data-go="${p}">${RT[p].jp}</button>`).join("")}</div></li>`).join("")}</ul></section>`:""}).join("")}</div>
 <div class="note">「審議中」の案は、採決で変わったり見送られたりします。決まり次第、このページと関係するページを書き換えます。</div>
 ${nextBtn()}`;
VIEWS["u-log"]=()=>`${gHead("ニュース","このサイトの更新履歴","いつ、どのページの、何を書き換えたかの記録です。")}
 <table class="ulog stack"><thead><tr><th>日付</th><th>ページ</th><th>変わったこと</th></tr></thead><tbody>${[...NEWS.log].sort((a,b)=>b.date.localeCompare(a.date)).map(l=>`<tr><td>${jd(l.date)}</td><td>${RT[l.route]?`<button class="lnk0" data-go="${l.route}">${RT[l.route].jp}</button>`:"サイト全体"}</td><td>${l.what}</td></tr>`).join("")}</tbody></table>
 ${nextBtn()}`;
 
const recentLog=()=>NEWS.log.filter(l=>{const[y,m,d]=l.date.split("-").map(Number);return (NASOF-new Date(y,m-1,d))/864e5<=30});
function newsSetup(id){if(id==="u-news")nRender();
 const R=recentLog();
 const nN=NEWS.items.some(n=>isNew(n.date)),nR=NEWS.rules.some(r=>isNew(r.date||"2000-01-01")),nL=R.length>0,tag='<span class="tnew" aria-label="新着あり">NEW</span>';
  
 const ST=NEWS.asof+"|"+NEWS.items.length+"|"+NEWS.rules.length+"|"+NEWS.log.length;let SEEN={};try{SEEN=JSON.parse(localStorage.getItem("beyond_nseen")||"{}")||{}}catch(e){}
 if(id in {"u-news":1,"u-rules":1,"u-log":1}&&SEEN[id]!==ST){SEEN[id]=ST;try{localStorage.setItem("beyond_nseen",JSON.stringify(SEEN))}catch(e){}}
 const S={"u-news":nN&&SEEN["u-news"]!==ST,"u-rules":nR&&SEEN["u-rules"]!==ST,"u-log":nL&&SEEN["u-log"]!==ST},any=S["u-news"]||S["u-rules"]||S["u-log"];
 document.querySelectorAll('#tabs [data-t="news"],#bnav [data-bn="news"]').forEach(b=>{const t=b.querySelector(".tnew");if(any&&!t)b.insertAdjacentHTML("beforeend",tag);else if(!any&&t)t.remove()});
 document.querySelectorAll("#sub [data-go],#mega [data-go]").forEach(b=>{if(!(b.dataset.go in S))return;const t=b.querySelector(".tnew");if(S[b.dataset.go]&&!t)b.insertAdjacentHTML("beforeend",tag);else if(!S[b.dataset.go]&&t)t.remove()})}
document.addEventListener("click",e=>{const c=e.target.closest("[data-nfc]"),d=e.target.closest("[data-nfd]");if(!c&&!d)return;const b=c||d;b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));if(c)NF.c=c.dataset.nfc;else NF.d=d.dataset.nfd;nRender()});
{const a=document.getElementById("asof");if(a)a.textContent=jd(NEWS.asof)+"更新"}



const PG={
 soccer:'<circle cx="12" cy="12" r="9"/><path d="m12 8 3.3 2.4-1.3 3.9h-4l-1.3-3.9Z"/><path d="M12 3v5M15.3 10.4l4.9-1.7M14 14.3l2.9 4.2M10 14.3l-2.9 4.2M8.7 10.4 3.8 8.7"/>',
 tennis:'<ellipse cx="9.5" cy="8.5" rx="5.5" ry="6" transform="rotate(-40 9.5 8.5)"/><path d="m13 13 7.5 7.5"/><path d="M6.5 5.5l6 6M5 9l5.5 5.5M8.6 3.6l5.3 5.3"/><circle cx="19" cy="5" r="2"/>',
 golf:'<path d="M8 21V3l9 3.5L8 10"/><ellipse cx="11" cy="21" rx="7" ry="1.2"/><circle cx="16" cy="18" r="1.6"/>',
 baseball:'<path d="M3.2 20.8 2.4 20 12.6 7.6c1.3-1.6 3.6-3.9 5.4-4.1 1.1-.1 1.9.7 1.8 1.8-.2 1.8-2.5 4.1-4.1 5.4Z"/><path d="M5.2 16.4l2.4 2.4"/><circle cx="18" cy="18" r="3.2"/><path d="M16 15.7c.9 1.2.9 3.4 0 4.6M20 15.7c-.9 1.2-.9 3.4 0 4.6"/>',
 softball:'<circle cx="12" cy="12" r="9"/><path d="M6 5.5c3 3 3 10 0 13M18 5.5c-3 3-3 10 0 13"/><path d="M7.2 8.5h1.6M7.6 12h1.6M7.2 15.5h1.6M15.2 8.5h1.6M14.8 12h1.6M15.2 15.5h1.6"/>',
 basketball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18"/><path d="M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>',
 volleyball:'<circle cx="12" cy="12" r="9"/><path d="M12 12c1.8-3 1.8-6 0-9M12 12c-3.4.2-6 1.6-7.7 4.4M12 12c1.7 3 4.2 4.6 7.6 4.6"/><path d="M15.4 3.7c1 3.2.2 6.3-1.8 8.9M3.3 14.2c2.2-2.6 5.5-3.7 8.9-3.2M17.2 19.4c-3.3-.5-5.8-2.6-6.9-5.8"/>',
 beach:'<circle cx="12" cy="9.5" r="7"/><path d="M12 9.5c1.4-2.3 1.4-4.7 0-7M12 9.5c-2.6.2-4.7 1.3-6 3.4M12 9.5c1.3 2.3 3.3 3.6 5.9 3.6"/><path d="M2 21c2.5-1.6 4.5-1.6 7 0s4.5 1.6 7 0 4.5-1.6 6 0"/>',
 run:'<circle cx="14.5" cy="4" r="2"/><path d="M13.5 7.5 10 13l4 3-1.5 5.5"/><path d="M10 13l-4.5 1.5"/><path d="M12.5 8.5l4 3.5 3.5-1"/><path d="M11.5 8 7.5 9.5 6 13"/>',
 xc:'<circle cx="14.5" cy="3.6" r="1.9"/><path d="M13.6 6.8 10.6 11.6l3.4 2.5-1.3 3.6"/><path d="M10.6 11.6l-3.8 1.3"/><path d="M12.5 7.6l3.4 3 3-.9"/><path d="M11.7 7.2 8.3 8.5 7 11.8"/><path d="M2 21.5c3-3 6.5-4.5 10-4s6.5 2 10 4"/>',
 swim:'<circle cx="17" cy="7" r="2"/><path d="M4 12.5 9.5 9l3 3.5L15 11"/><path d="M2 16.5c2.2-1.4 3.8-1.4 6 0s3.8 1.4 6 0 3.8-1.4 6 0 1.2.8 2 .8"/><path d="M2 20.5c2.2-1.4 3.8-1.4 6 0s3.8 1.4 6 0 3.8-1.4 6 0 1.2.8 2 .8"/>',
 football:'<path d="M4.2 19.8C2.5 13.6 4.6 7.4 10 4.6c3.3-1.7 6.6-1.9 9.8-.4 1.5 3.2 1.3 6.5-.4 9.8-2.8 5.4-9 7.5-15.2 5.8Z"/><path d="M4.6 15.4l4 4M15.4 4.6l4 4"/><path d="m9 15 6-6M10.6 11.4l2 2M12.2 9.8l2 2M9.4 12.9l1.7 1.7"/>',
 flag:'<path d="M3.5 18.5c-1-4 .4-8 3.9-9.8 2.1-1.1 4.3-1.2 6.4-.3 1 2.1.8 4.3-.3 6.4-1.8 3.5-5.8 4.9-9.9 3.7Z"/><path d="m7.5 14.5 3.6-3.6"/><path d="M15.5 2.5v9"/><path d="M15.5 3h5.5l-1.6 2.3L21 7.5h-5.5"/>',
 wrestling:'<circle cx="5.5" cy="5.5" r="2"/><circle cx="18.5" cy="5.5" r="2"/><path d="M6.5 8.5 10.5 12 8 21M17.5 8.5 13.5 12 16 21"/><path d="M8.5 10.3h7"/><path d="M10.5 12h3"/><path d="M2 21h20"/>',
 icehockey:'<path d="M14 2.5 8.5 17.5c-.4 1.1-1.4 1.8-2.6 1.8H3"/><path d="M3 19.3v2h3.5"/><ellipse cx="17" cy="19" rx="4" ry="1.6"/><path d="M13 19v1.2c0 .9 1.8 1.6 4 1.6s4-.7 4-1.6V19"/>',
 lacrosse:'<path d="M5 21 14 9"/><path d="M14 9c-1.6-2.2-1.3-5 .8-6.3 2.3-1.4 5.6-.6 6.6 1.8.9 2.2-.6 4.6-3.2 5.3-1.6.4-3 .2-4.2-.8Z"/><path d="M15.3 4.7l4 3M16.6 3.4l2.3 6"/><circle cx="6" cy="9" r="2"/>',
 fieldhockey:'<path d="M15 2.5 9.2 17c-.6 1.6.1 3.4 1.7 4 1.4.5 2.9 0 3.5-1.3"/><circle cx="18" cy="18.5" r="2"/>',
 rowing:'<path d="M2 15h20l-2.5 3.5h-15Z"/><path d="M5 21.5 19 4.5"/><path d="M17.2 6.7 19.6 8.6"/><circle cx="9" cy="8" r="1.8"/><path d="M9 10v5M9 11.5l3.2 1.2"/>',
 fencing:'<path d="M3 21 18.5 5.5M21 21 5.5 5.5"/><path d="M15.5 3.5l5 5M3.5 8.5l5-5"/><path d="M3 21l1.5-3M3 21l3-1.5M21 21l-1.5-3M21 21l-3-1.5"/>',
 gymnastics:'<path d="M3 2.5h18"/><path d="M7.5 2.5V12M16.5 2.5V12"/><circle cx="7.5" cy="14" r="2"/><circle cx="16.5" cy="14" r="2"/><circle cx="12" cy="11.5" r="1.8"/><path d="M9.3 14.3 12 15l2.7-.7M12 15v4l-2 2.5M12 19l2 2.5"/>',
 waterpolo:'<circle cx="12" cy="8.5" r="5.5"/><path d="M7.3 6c3 1.6 6.4 1.6 9.4 0M7.3 11c3-1.6 6.4-1.6 9.4 0"/><path d="M2 17.5c2.2-1.4 3.8-1.4 6 0s3.8 1.4 6 0 3.8-1.4 6 0 1.2.8 2 .8"/><path d="M2 21.3c2.2-1.4 3.8-1.4 6 0s3.8 1.4 6 0 3.8-1.4 6 0 1.2.8 2 .8"/>',
 skiing:'<circle cx="15.5" cy="3.5" r="1.9"/><path d="M14.5 6.5 10 10.5l3.5 2.5-2.5 4"/><path d="M10 10.5 6.5 9.5"/><path d="M14.5 6.5l3 3.5"/><path d="M2.5 15.5l18.5 6"/><path d="M17.5 10 20 17.5"/>',
 rifle:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
 bowling:'<path d="M7 2.5c-1.3 0-2 1.3-1.6 3 .3 1.3.3 2-.6 3.4-1.3 2.1-1.8 4.7-1.2 7.4.5 2.4 1.3 4.2 1.9 5.2h3c.6-1 1.4-2.8 1.9-5.2.6-2.7.1-5.3-1.2-7.4-.9-1.4-.9-2.1-.6-3.4.4-1.7-.3-3-1.6-3Z"/><path d="M5.3 7.5h3.4"/><circle cx="16.5" cy="16" r="5"/><circle cx="15.3" cy="14.3" r=".7"/><circle cx="17.6" cy="14" r=".7"/><circle cx="16.8" cy="16.2" r=".7"/>',
 equestrian:'<path d="M6.5 21c-2-3.3-3-6.8-2.6-10.3C4.4 6 7.8 3 12 3s7.6 3 8.1 7.7c.4 3.5-.6 7-2.6 10.3"/><path d="M9.5 21c-1.5-2.8-2.1-5.6-1.8-8.6.3-2.9 2-4.8 4.3-4.8s4 1.9 4.3 4.8c.3 3-.3 5.8-1.8 8.6"/><path d="M5 9h1.6M17.4 9H19M4.4 13h1.7M17.9 13h1.7M5 17h1.6M17.4 17H19"/>'};
 
const PGK={"m-soccer":"soccer","w-soccer":"soccer","w-tennis":"tennis","m-tennis":"tennis","m-golf":"golf","w-golf":"golf",baseball:"baseball",softball:"softball","m-basketball":"basketball","w-basketball":"basketball","w-volleyball":"volleyball","m-volleyball":"volleyball","w-beach":"beach","m-track":"run","w-track":"run","m-xc":"xc","w-xc":"xc","m-swim":"swim","w-swim":"swim",football:"football","m-wrestling":"wrestling","w-wrestling":"wrestling","m-icehockey":"icehockey","w-icehockey":"icehockey","m-lacrosse":"lacrosse","w-lacrosse":"lacrosse","w-fieldhockey":"fieldhockey","w-rowing":"rowing","m-fencing":"fencing","w-fencing":"fencing","m-gymnastics":"gymnastics","w-gymnastics":"gymnastics","m-waterpolo":"waterpolo","w-waterpolo":"waterpolo","m-skiing":"skiing","w-skiing":"skiing",rifle:"rifle","w-bowling":"bowling","w-flag":"flag",equestrian:"equestrian"};
const pict=(k,cls="pg")=>{const p=PG[PGK[k]];return p?`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`:""};



const DBG={old:'<span class="dbg o">NCAA集計・2021-22年度まで</span>',now:'<span class="dbg n">名鑑・2026年12月現在</span>'};
const dataKey=(more="")=>`<div class="dkey" role="note"><p class="dkey-h">このページの人数は、2種類のデータから来ています</p><div class="dkey-g"><div>${DBG.old}<p>NCAAが公表した「出身国」の人数。<b>2016-17〜2021-22年度</b>の推移で、D1・D2だけを数えています。世界地図・推移のグラフ・留学生の割合はこちらです。<b>いまの人数ではありません。</b></p></div><div>${DBG.now}<p>このサイトが<b>2026年12月</b>に各大学の最新ロスターで確かめた、日本出身の選手（D1〜D3）。アメリカ地図・出身の都道府県・名鑑はこちらです。</p></div></div><p class="dkey-f">年度も数え方もちがうので、2つの人数を足したり、差を「増えた・減った」と読んだりはできません。${more}</p></div>`;

 
const PHK=Object.fromEntries(PH.map(p=>[p.key,p]));
 
const PH_GRP={me:["library"],guide:["stadium1"],sports:["hero1"],people:["hero1","campus2"],learn:["graduation","library"],news:["stadium2"],data:["stadium2"],bill:["stadium1"],check:["campus2"]};
 
const PH_RT={"me-years":["campus2"],"u-rules":["stadium2"],"u-log":["library"],"g-road":["hero1"],"g-start":["graduation"],"g-eng":["library"],"g-parent":["campus2"],"g-suisen":["stadium2"],"g-juco":["campus2"],"g-naia":["library"],"g-mail":["campus2"],"g-reg":["library"],"g-week":["campus2"],"g-video":["stadium2"],"g-care":["campus2"],"g-apply":["library"],"g-teach":["campus2"],"g-choose":["campus2"],"g-hs":["travel"],"g-after":["graduation"],"g-agent":["library"],"g-depart":["travel"],"g-women":["campus2"],"g-junior":["library"],"g-ivy":["library"],"g-visit":["campus2"],"g-area":["travel"],"g-engup":["library"],"g-docs":["library"],"g-call":["library"],"m-save":["campus2"],"g-drug":["travel"],"g-offer":["library"],"g-compare":["campus2"],"g-late":["travel"],"g-major":["travel"],"g-camp":["travel"],"g-life":["library"],"g-trouble":["travel"],"g-tryout":["stadium2"],"g-visa":["travel"],"g-transfer":["campus2"],"l-papers":["library"]};
 
const PH_ALIAS={"m-xc":["m-track","m-xc2"],"w-xc":["w-track"],"m-track":["m-xc"],"w-track":["w-xc"]};
 
function phSport(k){for(const c of [k,...(PH_ALIAS[k]||[])]){const p=PH.find(x=>x.sport===c);if(p)return p}return null}
function phPack(p){return p?{s:`img/ph/${p.key}_s.jpg`,l:`img/ph/${p.key}.jpg`,f:p.focus||"50% 50%",a:p.author,lic:p.license,lu:p.licenseUrl,src:p.source,d:p.ja,t:String(p.title||"").replace(/^File:/,"").replace(/\.(jpe?g|png|tiff?|webp)$/i,"").replace(/_/g," ")}:null}
 
function phOf(k){return phPack(PHK[k]||phSport(k))}
const phNarrow=()=>matchMedia("(max-width:700px)").matches;
const phEsc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
function phCred(p){return `写真：${p.t?`「${phEsc(p.t)}」`:""}${phEsc(p.a)}／${p.lu?`<a href="${p.lu}" target="_blank" rel="noopener">${p.lic}</a>`:p.lic}／<a href="${p.src}" target="_blank" rel="noopener">Wikimedia Commons</a>（縮小・トリミング）`}
 
function phForRoute(id){if(id.startsWith("sp-"))return null;
 const g=RT[id]?.g;for(const k of [...(PH_RT[id]||[]),...(PH_GRP[g]||[])]){if(PHK[k])return phOf(k)}return null}
function phApply(h){const p=phForRoute(cur);if(!p)return;h.classList.add("has-ph");
  h.style.setProperty("--phimg",`url("${new URL(phNarrow()?p.s:p.l,document.baseURI).href}")`);h.style.setProperty("--phpos",p.f);
 h.insertAdjacentHTML("beforeend",`<small class="phc">${phCred(p)}</small>`)}
 
const PH_USED=new Set([...KV_PH.map(k=>k[0]),...Object.values(PH_GRP).flat(),...Object.values(PH_RT).flat()].filter(k=>PHK[k]));
 
{const _sl=VIEWS["s-list"];VIEWS["s-list"]=()=>_sl()+`<section class="phlist"><h2 class="sh">写真のクレジット</h2><p class="body">写真はすべて Wikimedia Commons の自由ライセンス（CC BY・CC BY-SA・CC0・パブリックドメイン）の画像です。大学やNCAAのロゴ・公式写真は使っていません。写っているのは、このサイトで紹介している選手ではありません。写真は、縮小とトリミングをしています。CC BY-SA の写真を加工したものは、元の写真と同じ CC BY-SA の条件で提供します。</p><ul class="phl">${PH.filter(x=>PH_USED.has(x.key)).map(x=>{const p=phPack(x);return `<li><img src="${p.s}" alt="" loading="lazy" style="object-position:${p.f}"><span>${phEsc(p.d||"")}<br>${phCred(p)}</span></li>`}).join("")}</ul></section>`}



const TJ={s:.96,x:2,y:10},TU={s:.55,x:560,y:100};
const tjp=(x,y)=>[x*TJ.s+TJ.x,y*TJ.s+TJ.y],tus=(x,y)=>[x*TU.s+TU.x,y*TU.s+TU.y];
const TRTYPE={高校:"高校",中学:"中学校",クラブ:"クラブ",大学:"大学",インター:"インター校",出身地:"出身地"};
 
const TOI={};
function trOrig(i){const t=TRK[i];if(!t)return[];if(t.o.length)return t.o.map(k=>{const K="o"+k;if(!TOI[K]){const o=JO[k];TOI[K]={k:K,nm:o[0],full:o[1],type:o[2],pref:o[3],city:o[4],x:o[5],y:o[6],conf:o[7],src:o[8]}}return K});
 if(t.h){const K="h"+t.h[0]+t.h[4];if(!TOI[K])TOI[K]={k:K,nm:(t.h[4]||t.h[0]),full:`${t.h[0]}${t.h[4]}（出身地）`,type:"出身地",pref:t.h[0],city:t.h[4],x:t.h[1],y:t.h[2],conf:t.h[3],home:1};return[K]}return[]}
 
function trDest(i){const k=ASCH[ATH[i].i],s=k!=null&&SCH[k];return s?{k:"u"+k,nm:SCHN[k]||ATH[i].s,x:s[0],y:s[1],st:s[3],dv:ATH[i].d}:null}
const TUI={};
function trAgg(idx){const O=new Map(),U=new Map(),P=new Map();
 idx.forEach(i=>{const os=trOrig(i),d=trDest(i);os.forEach(k=>{O.has(k)||O.set(k,[]);O.get(k).push(i)});if(d){TUI[d.k]=d;U.has(d.k)||U.set(d.k,[]);U.get(d.k).push(i);os.forEach(k=>{const pk=k+">"+d.k;P.set(pk,(P.get(pk)||0)+1)})}});
 return{O,U,P}}
 
function trArc(a,b,big){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);let cx,cy;
 if(big){cx=(a[0]+b[0])/2;cy=(a[1]+b[1])/2+d*.2}else{cx=(a[0]+b[0])/2+dy*.25;cy=(a[1]+b[1])/2-dx*.25-6}
 return`M${a[0].toFixed(1)},${a[1].toFixed(1)}Q${cx.toFixed(1)},${cy.toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`}
 
function trPath(i){const pts=[];const os=trOrig(i);if(os[0]){const o=TOI[os[0]];pts.push({p:tjp(o.x,o.y),jp:1,nm:o.full})}
 (TRK[i]?TRK[i].p:[]).forEach(k=>{const s=PSI[k];if(s[4]==null)return;pts.push({p:s[7]?tjp(s[4],s[5]):tus(s[4],s[5]),jp:s[7],nm:s[1]||s[0]})});
 const d=trDest(i);if(d)pts.push({p:tus(d.x,d.y),jp:0,nm:d.nm});return pts}
function trLegs(i){const p=trPath(i);let s="";for(let k=1;k<p.length;k++)s+=trArc(p[k-1].p,p[k].p,p[k-1].jp!==p[k].jp);return s}
const trR=n=>(2.3+2.1*Math.sqrt(n)).toFixed(1),trRu=n=>(2+1.5*Math.sqrt(n)).toFixed(1);
function trBase(){return`<g class="tj">${Object.values(JGEO.p).map(d=>`<path d="${d}" transform="translate(${TJ.x},${TJ.y}) scale(${TJ.s})"/>`).join("")}<rect class="tbox" x="${JGEO.box[0][0]*TJ.s+TJ.x}" y="${JGEO.box[0][1]*TJ.s+TJ.y}" width="${(JGEO.box[1][0]-JGEO.box[0][0])*TJ.s}" height="${(JGEO.box[1][1]-JGEO.box[0][1])*TJ.s}" rx="1"/><text class="tnm" x="${JGEO.box[0][0]*TJ.s+TJ.x+6}" y="${JGEO.box[0][1]*TJ.s+TJ.y+13}">沖縄・奄美</text></g>
 <g class="tu" transform="translate(${TU.x},${TU.y}) scale(${TU.s})"><path class="tun" d="${GU.nation}"/><path class="tum" d="${GU.mesh}"/></g>
 <text class="tcn" x="230" y="34">日本</text><text class="tcn" x="820" y="84">アメリカ</text><text class="tpo" x="470" y="505">太平洋</text>`}
 
function trFlowSvg(idx,sel){const A=trAgg(idx);let arcs="",od="",ud="";
 [...A.P.entries()].sort((a,b)=>a[1]-b[1]).forEach(([k,n])=>{const[o,u]=k.split(">"),a=TOI[o],b=TUI[u];arcs+=`<path class="ta" data-o="${o}" data-u="${u}" d="${trArc(tjp(a.x,a.y),tus(b.x,b.y),1)}" style="stroke-width:${(.7+Math.log2(1+n)*.9).toFixed(2)}"/>`});
 [...A.U.entries()].sort((a,b)=>b[1].length-a[1].length).forEach(([k,l])=>{const u=TUI[k],p=tus(u.x,u.y);ud+=`<g class="tdu" data-u="${k}" tabindex="-1"><circle class="hit" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(+trRu(l.length)+5).toFixed(1)}"/><circle class="d" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${trRu(l.length)}"/><title>${u.nm}（${l.length}人）</title></g>`});
 [...A.O.entries()].sort((a,b)=>b[1].length-a[1].length).forEach(([k,l])=>{const o=TOI[k],p=tjp(o.x,o.y);od+=`<g class="tdo${o.home?" hm":o.type==="クラブ"?" cl":""}" data-o="${k}"><circle class="hit" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(+trR(l.length)+5).toFixed(1)}"/><circle class="d" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${trR(l.length)}"/><title>${o.full}（${l.length}人）</title></g>`});
 return{A,svg:`<svg class="tsvg" viewBox="0 0 1100 520" role="img" aria-label="日本の学校・クラブから、アメリカの大学への移動を示す地図">${trBase()}<g class="tas">${arcs}</g><g class="tsel"></g><g class="tus">${ud}</g><g class="tos">${od}</g></svg>`}}
 
const TSEQ=["#eef2f6","#dbe9f5","#b3d2ec","#7fb0db","#4a88c2","#1f5f99"],TBIN=[1,3,6,11,21];
const tBin=n=>n?TBIN.filter(b=>n>=b).length:0;
function trPrefOf(i){const os=trOrig(i);return os.length?TOI[os[0]].pref:null}
function trJpSvg(idx){const A=trAgg(idx),PC={};idx.forEach(i=>{const p=trPrefOf(i);if(p)PC[p]=(PC[p]||0)+1});
 const top=[...A.O.entries()].filter(([k])=>!TOI[k].home).sort((a,b)=>b[1].length-a[1].length).slice(0,9).map(x=>x[0]);let lab="";
 const box=[];top.forEach(k=>{const o=TOI[k],w=o.nm.length*9.6+2,r=[o.x+5,o.y-7,o.x+5+w,o.y+5];if(box.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1])||r[2]>JGEO.w)return;box.push(r);lab+=`<text class="tlb" x="${(o.x+6).toFixed(1)}" y="${(o.y+3).toFixed(1)}">${o.nm}</text>`});
 return{A,PC,svg:`<svg class="tsvg tjv" viewBox="0 0 460 520" role="img" aria-label="日本出身の選手の、都道府県ごとの人数と学校・クラブの位置"><g class="tpf">${Object.entries(JGEO.p).map(([n,d])=>`<path d="${d}" data-pf="${n}" style="fill:${TSEQ[tBin(PC[n]||0)]}"><title>${n}：${PC[n]||0}人</title></path>`).join("")}</g><rect class="tbox" x="${JGEO.box[0][0]}" y="${JGEO.box[0][1]}" width="${JGEO.box[1][0]-JGEO.box[0][0]}" height="${JGEO.box[1][1]-JGEO.box[0][1]}" rx="1"/><text class="tnm" x="${JGEO.box[0][0]+6}" y="${JGEO.box[0][1]+13}">沖縄・奄美</text>
 <g class="tos">${[...A.O.entries()].sort((a,b)=>b[1].length-a[1].length).map(([k,l])=>{const o=TOI[k];return`<g class="tdo${o.home?" hm":o.type==="クラブ"?" cl":""}" data-o="${k}"><circle class="hit" cx="${o.x}" cy="${o.y}" r="${(+trR(l.length)*.8+4).toFixed(1)}"/><circle class="d" cx="${o.x}" cy="${o.y}" r="${(+trR(l.length)*.8).toFixed(1)}"/><title>${o.full}（${l.length}人）</title></g>`}).join("")}</g><g class="tlbs">${lab}</g></svg>`}}
 
const trRow=i=>{const a=ATH[i];return`<li><button data-ath="${a.i}"><b>${a.n}</b><span>${a.sp}・${DIVJ[a.d]}　${a.s}</span></button></li>`};
 
const TRS={};
function trMount(box){const id=box.dataset.tr,st=TRS[id]||(TRS[id]={view:"f",sp:"",sel:null});const all=JSON.parse(box.dataset.idx||"null")||ATH.map((_,i)=>i);
 const idx=st.sp?all.filter(i=>st.sp==="他"?!JTOP.includes(ATH[i].sp):ATH[i].sp===st.sp):all;
 const R=st.view==="j"?trJpSvg(idx):trFlowSvg(idx);
 box.querySelector(".tmap").innerHTML=R.svg;box.querySelector(".tleg").innerHTML=st.view==="j"?`<span class="tlk"><i class="s"></i>学校</span><span class="tlk"><i class="c"></i>クラブ</span><span class="tlk"><i class="h"></i>出身地（学校の記載なし）</span><span class="tsq">${TBIN.map((b,k)=>`<i style="background:${TSEQ[k+1]}"></i>`).join("")}<em>都道府県の人数 1・3・6・11・21人〜</em></span>`:`<span class="tlk"><i class="s"></i>日本の学校</span><span class="tlk"><i class="c"></i>日本のクラブ</span><span class="tlk"><i class="h"></i>出身地（学校の記載なし）</span><span class="tlk"><i class="u"></i>いまの大学</span><span class="tlk"><i class="l"></i>線の太さ＝人数</span>`;
 box.querySelectorAll("[data-tv]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tv===st.view));slideInd(box.querySelector(".tvw"),true);
 box.querySelectorAll("[data-tsp]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tsp===st.sp));
 trSide(box,st,R,idx)}
function trSide(box,st,R,idx){const side=box.querySelector(".tside"),svg=box.querySelector(".tsvg"),A=R.A;
 svg.classList.toggle("has-sel",!!st.sel);svg.querySelectorAll(".on").forEach(e=>e.classList.remove("on"));const sg=svg.querySelector(".tsel");if(sg)sg.innerHTML="";
 const sel=st.sel,nO=[...A.O.keys()].filter(k=>!TOI[k].home).length,nH=[...A.O.keys()].filter(k=>TOI[k].home).length;
 if(sel&&sel[0]==="o"&&A.O.has(sel)||sel&&sel[0]==="h"&&A.O.has(sel)){const o=TOI[sel],l=A.O.get(sel);svg.querySelectorAll(`[data-o="${sel}"]`).forEach(e=>e.classList.add("on"));
  if(sg)sg.innerHTML=l.map(i=>`<path d="${trLegs(i)}"/>`).join("");
  l.forEach(i=>{const d=trDest(i);if(d)svg.querySelectorAll(`.tdu[data-u="${d.k}"]`).forEach(e=>e.classList.add("on"))});
  const dest={};l.forEach(i=>{const d=trDest(i);if(d)dest[d.nm]=(dest[d.nm]||0)+1});
  side.innerHTML=`<button class="tbk" data-tsel="">← 一覧にもどる</button><p class="tkd">${TRTYPE[o.type]||o.type}${o.pref?`・${o.pref}${o.city&&!o.home?o.city:""}`:""}</p><h3 class="tnm2">${o.full}</h3>${!o.home&&typeof orgBtn==="function"?orgBtn("o",sel.slice(1),"この学校・クラブの詳しい情報","lnk sm tsch"):""}${o.conf===2?`<p class="tcf">所在地は、学校名と出身地などからの推定です。</p>`:""}${o.home?`<p class="tcf">公式ロスターに日本の学校の記載がない選手を、出身地に置いています。</p>`:""}
  <p class="th">この${o.home?"出身地":"学校・クラブ"}から${l.length}人</p><ul class="trl">${l.map(trRow).join("")}</ul>
  <p class="th">進学先</p><ul class="tdl">${Object.entries(dest).sort((a,b)=>b[1]-a[1]).map(([n,c])=>`<li>${n}<b>${c}</b></li>`).join("")}</ul>${o.src?`<p class="tsrc"><a href="${o.src}" target="_blank" rel="noopener">所在地の確認に使ったページ</a></p>`:""}`;return}
 if(sel&&sel[0]==="u"&&A.U.has(sel)){const u=TUI[sel],l=A.U.get(sel);svg.querySelectorAll(`[data-u="${sel}"]`).forEach(e=>e.classList.add("on"));
  if(sg)sg.innerHTML=l.map(i=>`<path d="${trLegs(i)}"/>`).join("");l.forEach(i=>trOrig(i).forEach(k=>svg.querySelectorAll(`.tdo[data-o="${k}"]`).forEach(e=>e.classList.add("on"))));
  side.innerHTML=`<button class="tbk" data-tsel="">← 一覧にもどる</button><p class="tkd">アメリカの大学・${DIVJ[u.dv]?DIVJ[u.dv]+"・":""}${u.st}</p><h3 class="tnm2">${u.nm}</h3>${typeof SCHX!=="undefined"&&SCHX[u.k.slice(1)]?`<button class="lnk sm tsch" data-sch="${u.k.slice(1)}">大学・チーム・ヘッドコーチの情報 ›</button>`:""}<p class="th">日本出身の${l.length}人と、日本での所属</p><ul class="trl">${l.map(i=>{const a=ATH[i],os=trOrig(i);return`<li><button data-ath="${a.i}"><b>${a.n}</b><span>${a.sp}</span><span class="tor">${os.length?os.map(k=>TOI[k].full).join("／"):"日本での所属の記載なし"}</span></button></li>`}).join("")}</ul>`;return}
 if(sel&&sel[0]==="p"&&R.PC){const pf=sel.slice(1),l=idx.filter(i=>trPrefOf(i)===pf);svg.querySelectorAll(`[data-pf="${pf}"]`).forEach(e=>e.classList.add("on"));
  side.innerHTML=`<button class="tbk" data-tsel="">← 一覧にもどる</button><p class="tkd">都道府県</p><h3 class="tnm2">${pf}</h3><p class="th">${l.length}人</p><ul class="trl">${l.map(trRow).join("")}</ul>`;return}
 st.sel=null;
 const top=[...A.O.entries()].filter(([k])=>!TOI[k].home).sort((a,b)=>b[1].length-a[1].length||TOI[a[0]].full.localeCompare(TOI[b[0]].full,"ja"));
 const pc={};idx.forEach(i=>{const p=trPrefOf(i);if(p)pc[p]=(pc[p]||0)+1});const pref=Object.entries(pc).sort((a,b)=>b[1]-a[1]);
 const us=[...A.U.entries()].sort((a,b)=>b[1].length-a[1].length);
 side.innerHTML=`<p class="tsum"><b>${idx.length}<small>人</small></b><span>日本の学校・クラブ ${nO}　出身地のみ ${nH}　大学 ${A.U.size}</span></p>
 <p class="th">出身校・クラブ（人数順）</p><ol class="tol">${top.slice(0,st.more?999:12).map(([k,l])=>`<li><button data-tsel="${k}"><b>${TOI[k].nm}</b><span>${TOI[k].pref}${TOI[k].conf===2?"・推定":""}</span><em>${l.length}</em></button></li>`).join("")}</ol>${top.length>12&&!st.more?`<button class="tmore" data-tmore="1">すべて表示（${top.length}）</button>`:""}
 ${st.view==="j"?`<p class="th">都道府県（人数順）</p><ol class="tol">${pref.slice(0,10).map(([p,n])=>`<li><button data-tsel="p${p}"><b>${p}</b><em>${n}</em></button></li>`).join("")}</ol>`:`<p class="th">進学先の大学（人数順）</p><ol class="tol">${us.slice(0,8).map(([k,l])=>`<li><button data-tsel="${k}"><b>${TUI[k].nm}</b><span>${DIVJ[TUI[k].dv]?DIVJ[TUI[k].dv]+"・":""}${TUI[k].st}</span><em>${l.length}</em></button></li>`).join("")}</ol>`}
 <p class="tnote">点や線、一覧を押すと、その学校・大学の選手が分かります。</p>`}
 
function trBox(id,idx,chips){const all=idx||ATH.map((_,i)=>i),cnt={};all.forEach(i=>cnt[ATH[i].sp]=(cnt[ATH[i].sp]||0)+1);
 return`<div class="tbx" data-tr="${id}"${idx?` data-idx="${JSON.stringify(idx)}"`:""}>
 <div class="tctl"><div class="seg tvw" role="tablist" aria-label="地図の切り替え"><button role="tab" data-tv="f">日本からアメリカへ</button><button role="tab" data-tv="j">日本の中で</button><span class="segi" data-h="1" aria-hidden="true"></span></div>
 ${chips?`<div class="chips tchips" role="group" aria-label="種目で絞り込む">${[["","すべての種目"],...JTOP.map(s=>[s,s]),["他","その他の種目"]].map(([k,t])=>`<button aria-pressed="false" data-tsp="${k}">${t}</button>`).join("")}</div>`:""}</div>
 <div class="tbody"><div class="tmw"><div class="tmap"></div><p class="tleg"></p></div><aside class="tside" aria-live="polite"></aside></div></div>`}
function trSetup(){document.querySelectorAll(".tbx").forEach(trMount)}
document.addEventListener("click",e=>{const box=e.target.closest(".tbx");if(!box)return;const st=TRS[box.dataset.tr];if(!st)return;
 const v=e.target.closest("[data-tv]"),c=e.target.closest("[data-tsp]"),s=e.target.closest("[data-tsel]"),m=e.target.closest("[data-tmore]"),o=e.target.closest(".tdo,.tdu,[data-pf]");
 if(v){st.view=v.dataset.tv;st.sel=null;trMount(box)}else if(c){st.sp=c.dataset.tsp;st.sel=null;trMount(box)}else if(m){st.more=1;trMount(box)}
 else if(s){st.sel=s.dataset.tsel||null;trMount(box);if(st.sel&&innerWidth<900)box.querySelector(".tside").scrollIntoView({behavior:MOT()?"smooth":"auto",block:"start"})}
 else if(o){const k=o.dataset.o||o.dataset.u||(o.dataset.pf?"p"+o.dataset.pf:null);st.sel=st.sel===k?null:k;trMount(box)}});

 
function trBySport(){const m={};ATH.forEach((a,i)=>{(m[a.sp]=m[a.sp]||[]).push(i)});return Object.entries(m).sort((a,b)=>b[1].length-a[1].length)}
VIEWS["j-map"]=()=>{const L=typeof JPREF!=="undefined"?JPREF:[],T=L.reduce((t,x)=>t+x[1],0),mx=L.length?L[0][1]:1;
 return`<p class="chn">先輩</p><h1 class="ch1">日本出身の選手は、${L.length}の都道府県から</h1>
 <p class="body">日本の高校・クラブから、アメリカのどの大学へ進んだかの地図です。点や線、右の一覧を押すと、その学校・大学の先輩が分かります。「日本の中で」に切りかえると、都道府県ごとの人数と、学校・クラブの場所が出ます。</p>
 ${trBox("map",null,true)}
 <p class="mut2">学校・クラブは、大学の公式ロスターに書かれている出身校・所属だけです。高校・クラブごとの一覧は<button class="lnk0" data-go="j-orgs">「高校・クラブ」</button>のページにあります。</p>
 <h2>都道府県ごとの人数</h2><p class="body">公式ロスターから出身の都道府県が分かった${T}人です。</p>
 <ol class="jpf">${L.map(([p,n])=>`<li><span class="jpf-p">${p}</span><span class="jpf-b"><i style="width:${(n/mx*100).toFixed(1)}%"></i></span><b>${n}<small>人</small></b></li>`).join("")}</ol>
 <p class="mut2">出典：各大学の公式ロスター（2026年12月5日に確認）。出身地の書き方は大学によって違い、高校の所在地を書いている場合もあります。</p>
 <nav class="pn"><button class="pv" data-go="j-pros"><small>前へ</small>プロ・日本代表</button><button class="nx" data-go="j-orgs"><small>次へ</small>高校・クラブ</button></nav>`};
document.addEventListener("click",e=>{const j=e.target.closest("[data-tjump]");if(!j)return;const st=TRS.map||(TRS.map={view:"f",sp:"",sel:null});st.sp=j.dataset.tjsp;st.sel=j.dataset.tjump;const box=document.querySelector('.tbx[data-tr="map"]');if(box){trMount(box);box.scrollIntoView({behavior:MOT()?"smooth":"auto",block:"start"})}});

 
const TF={all:0,q:""};
const TEVJ={roster:"ロスターで確認",gone:"最新ロスターに名前なし",unk:"未確認",move:"移籍",new:"新しく確認",back:"ふたたび確認"};
function trChain(i){const a=ATH[i],t=TRK[i]||{o:[],p:[]},os=trOrig(i),ch=[];
 ch.push(os.length?os.map(k=>TOI[k].home?`<span class="tcj hm">${TOI[k].full}</span>`:`<button class="tcj" data-org="${k}" title="${TOI[k].full}の詳しい情報">${TOI[k].full}</button>`).join(""):`<span class="tcj na">${a.js||"日本での所属の記載なし"}</span>`);
 t.p.forEach(k=>{const s=PSI[k];ch.push(`<button class="tcp${s[7]?" jp":""}" data-org="p${k}" title="${s[1]||s[0]}の詳しい情報"><em>${s[2]==="短大"?"短大":s[7]?"日本":s[2]==="NCAA"?"大学":s[2]||"大学"}</em>${s[1]||s[0]}</button>`)});
 if(!t.p.length&&a.ps)ch.push(`<span class="tcp"><em>前の所属</em>${a.ps}</span>`);
 const sk=ASCH[a.i],tg=typeof SCHX!=="undefined"&&SCHX[sk]?"button":"span";ch.push(`<${tg} class="tcn2${a.st!=="cur"?" gone":""}"${tg==="button"?` data-sch="${sk}" title="${a.s}の大学・チーム・コーチの情報"`:""}><em>${a.st==="cur"?a.se+"年度":a.st==="gone"?"名前なし":"未確認"}</em>${a.s}</${tg}>`);
 return ch.join(`<i class="tarr" aria-hidden="true">→</i>`)}
function trList(){const q=TF.q.trim().toLowerCase();return ATH.map((a,i)=>i).filter(i=>{const a=ATH[i],t=TRK[i];if(!TF.all&&a.r==="直接"&&!(t&&t.p.length)&&!(t&&t.ev.length>1))return false;
 if(!q)return true;return[a.n,a.ja,a.s,a.sp,a.js,a.ps,a.h,...trOrig(i).map(k=>TOI[k].full)].join(" ").toLowerCase().includes(q)})}
function trTrackRender(){const box=$("#tlist");if(!box)return;const l=trList();$("#tcount").textContent=`${l.length}人`;
 box.innerHTML=l.slice(0,TF.n||60).map(i=>{const a=ATH[i];return`<li class="ttr"><button data-ath="${a.i}" class="ttn"><b>${a.n}</b><span>${a.sp}・${DIVJ[a.d]}・${{直接:"直接",短大経由:"短大経由",他大学から:"他大学から",日本の大学から:"日本の大学から"}[a.r]||a.r}</span></button><p class="tch">${trChain(i)}</p></li>`}).join("");
 $("#tmore2").hidden=l.length<=(TF.n||60)}
VIEWS["j-track"]=()=>{const R=JSUM.route,T=R.reduce((t,r)=>t+r[1],0);
 return`<p class="chn">先輩</p><h1 class="ch1">${R.filter(r=>r[0]!=="直接").reduce((s,r)=>s+r[1],0)}人が、短大や他の大学を経由している</h1>
 <p class="body">名鑑の${T}人が、どのルートでいまの大学に入ったかを数えました。公式ロスターの前の所属（Previous School など）の記載をもとにしています。人数だけを載せ、個人ごとの経歴は載せていません。一人ひとりの経歴は、選手名鑑から大学公式のプロフィールでご覧ください。</p>
 <div class="kpis4 tkp">${R.map(([k,n])=>`<div><b class="v">${n}<small>人</small></b><span>${{直接:"日本から直接",短大経由:"短大（JUCO）を経由",他大学から:"米国の他大学から移籍",日本の大学から:"日本の大学から"}[k]||k}</span></div>`).join("")}</div>
 <p class="body">短大（JUCO）や他の大学を経由して入るルートについては、<button type="button" class="lnk0" data-go="g-transfer">転校・短大のページ</button>で詳しく説明しています。</p>
 <p class="mut2">出典：各大学の公式ロスター（2026年12月5日に確認）。前の所属が書かれていない場合は「日本から直接」に数えています。</p>
 <nav class="pn"><button class="pv" data-go="j-map"><small>前へ</small>出身の都道府県</button><button class="nx" data-go="j-schools"><small>次へ</small>受け入れ大学</button></nav>`};
function trTrackSetup(){if(!$("#tlist")||!$("#tq"))return;TF.n=60;$("#tq").value=TF.q;trTrackRender();let t=0;$("#tq").addEventListener("input",e=>{clearTimeout(t);t=setTimeout(()=>{TF.q=e.target.value;TF.n=60;trTrackRender()},160)})}
document.addEventListener("click",e=>{const a=e.target.closest("[data-tall]"),m=e.target.closest("#tmore2");
 if(a){TF.all=+a.dataset.tall;a.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===a));slideInd(a.parentNode);TF.n=60;trTrackRender()}else if(m){TF.n=(TF.n||60)+60;trTrackRender()}});

 
 
const TRMAP=new Map();
function trMapFill(root){(root||document).querySelectorAll("[data-trm]").forEach(el=>{const h=TRMAP.get(el.dataset.trm);if(h){el.innerHTML=h;el.removeAttribute("data-trm")}})}
function trProfile(a){const i=ATH.indexOf(a);if(i<0||!TRK[i])return"";const t=TRK[i],os=trOrig(i),steps=[];
  
 if(t.h)steps.push(["出身地",`${t.h[0]}${t.h[4]}`,"",tjp(t.h[1],t.h[2]),1]);
 os.filter(k=>!TOI[k].home).forEach(k=>{const o=TOI[k];steps.push([TRTYPE[o.type]||"日本での所属",o.full,o.pref+(o.city?o.city:"")+(o.conf===2?"（所在地は推定）":""),tjp(o.x,o.y),1,0,k])});
 t.p.forEach(k=>{const s=PSI[k];steps.push([s[2]==="短大"?"短大（JUCO）":s[7]?"日本の大学・クラブ":"前の大学",s[1]||s[0],s[7]?"":s[3],s[4]==null?null:s[7]?tjp(s[4],s[5]):tus(s[4],s[5]),s[7],0,"p"+k])});
 const d=trDest(i);steps.push(["いまの大学",a.s,(a.st==="cur"?`${a.se}年度ロスター`:a.st==="gone"?"最新ロスターに名前なし":"未確認")+(a.c?`・${a.c}`:""),d?tus(d.x,d.y):null,0,1]);
 const sk=ASCH[a.i],hasS=typeof SCHX!=="undefined"&&SCHX[sk];
 const P=steps.map((s,k)=>({p:s[3],jp:s[4],n:k+1,at:s[6]?`data-org="${s[6]}"`:s[5]&&hasS?`data-sch="${sk}"`:""})).filter(x=>x.p);
 let map="";
 if(P.length>1){let arcs="";for(let k=1;k<P.length;k++)arcs+=`<path d="${trArc(P[k-1].p,P[k].p,P[k-1].jp!==P[k].jp)}"/>`;
   
  const put=[];const tags=P.map((x,k)=>{let [bx,by]=[x.p[0]+18,x.p[1]-22];let g=0;while(put.some(q=>Math.hypot(q[0]-bx,q[1]-by)<38)&&g<6){bx+=36;g++}put.push([bx,by]);const last=k===P.length-1;
   return`<g class="tgo"${x.at?` ${x.at} role="button" tabindex="0" aria-label="${x.n}番の詳しい情報"`:""}><circle class="tpt${last?" last":""}" cx="${x.p[0].toFixed(1)}" cy="${x.p[1].toFixed(1)}" r="${last?10:7}"/><line class="ttl" x1="${x.p[0].toFixed(1)}" y1="${x.p[1].toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/><circle class="ttg${last?" last":""}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="17"/><text class="tnum" x="${bx.toFixed(1)}" y="${(by+7.5).toFixed(1)}">${x.n}</text></g>`}).join("");
  const mid="trm"+i;TRMAP.set(mid,`<svg class="tsvg tmini" viewBox="0 0 1100 520" role="img" aria-label="${a.n}の道のりの地図（番号は下の一覧と同じ）">${trBase()}<g class="tsel">${arcs}</g>${tags}</svg>`);
  map=`<div class="tmwrap" data-trm="${mid}"></div>`}
 return`<div class="ptr"><h3>道のり</h3><p class="ptr-l">日本にいたころから、いまの大学まで。地図の番号は、下の一覧の番号と同じです。</p>${map}<ol class="pst">${steps.map((s,k)=>`<li${s[5]?' class="now"':""}><i class="pstn" aria-hidden="true">${k+1}</i><em>${s[0]}</em><b>${s[5]&&typeof schBtn==="function"?schBtn(a,s[1]):s[6]&&typeof orgBtn==="function"?orgBtn(s[6][0],s[6].slice(1),s[1],"schl"):s[1]}</b>${s[2]?`<span>${s[2]}</span>`:""}${!s[3]?`<span class="pnm">地図には入っていません（所在地が分からないため）</span>`:""}</li>`).join("")}</ol>
 ${t.ev.length?`<p class="th">記録</p><ul class="pev">${t.ev.map(e=>`<li><time>${e[0].replace(/^(\d+)-0?(\d+)-0?(\d+)$/,"$1年$2月$3日")}</time>${e[2]}</li>`).join("")}</ul>`:""}</div>`}

 
 
const STJ={GP:"出場試合",GS:"先発",MIN:"出場時間（分）",G:"得点（ゴール）",A:"アシスト",PTS:"ポイント",SH:"シュート","SH%":"シュート決定率",SOG:"枠内シュート","SOG%":"枠内率",GW:"決勝点",PK:"PK得点","PK-ATT":"PK成功-試行",GA:"失点",GAA:"平均失点",SV:"セーブ","SV%":"セーブ率",SHO:"完封",
 AVG:"打率",AB:"打数",R:"得点",H:"安打","2B":"二塁打","3B":"三塁打",HR:"本塁打",RBI:"打点",BB:"四球",SO:"三振",K:"三振",SB:"盗塁","SB-ATT":"盗塁-企図",OBP:"出塁率",SLG:"長打率","OB%":"出塁率","SLG%":"長打率",HBP:"死球",SF:"犠飛",TB:"塁打",ERA:"防御率","W-L":"勝-敗",W:"勝",L:"敗",APP:"登板",IP:"投球回",ER:"自責点",CG:"完投",
 SP:"出場セット",KILLS:"キル","K/S":"1セットあたりキル",E:"エラー",TA:"アタック数",PCT:"アタック決定率",AST:"アシスト","A/S":"1セットあたりアシスト",SA:"サービスエース",SE:"サーブミス",DIG:"ディグ",DIGS:"ディグ","D/S":"1セットあたりディグ",BS:"ブロック（単独）",BA:"ブロック（アシスト）",BLK:"ブロック",RE:"レセプションミス",
 REB:"リバウンド",STL:"スティール",TO:"ターンオーバー",FG:"フィールドゴール","FG%":"FG成功率","3PT":"3ポイント","3PT%":"3P成功率",FT:"フリースロー","FT%":"FT成功率",OFF:"オフェンスリバウンド",DEF:"ディフェンスリバウンド",PF:"ファウル",
 RDS:"ラウンド",RD:"ラウンド",EVENTS:"大会",LOW:"最少スコア",T10:"トップ10","TOP 10":"トップ10",TOP10:"トップ10",
 SINGLES:"シングルス",DOUBLES:"ダブルス",DUAL:"対抗戦",OVERALL:"通算"};
function stJa(c){const k=String(c).toUpperCase().replace(/\s+/g," ");return STJ[k]||STJ[c]||""}
const stDate=d=>d?d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/,"$1年$2月$3日"):"";
function stProfile(a){const x=typeof STX!=="undefined"&&STX[a.i];
 const ro=x&&x.ro||{},row=(k,v)=>v?`<div><dt>${k}</dt><dd>${v}</dd></div>`:"";
 const ht=v=>{const m=/^(\d)[-'’ ]\s?(\d{1,2})/.exec(v||"");return m?`${v}（約${Math.round((+m[1]*12+ +m[2])*2.54)}cm）`:v};
 const info=`<dl class="pdl pst2">${row("カンファレンス",a.c||"（カンファレンス未加盟）")}${row("ディビジョン",DIVJ[a.d])}${row("背番号",ro.number)}${row("身長",ht(ro.height))}${row("投打・利き手",ro.bats_throws||ro.hand)}${row("種目・距離",ro.event)}</dl>`;
 const tb=x&&x.st&&x.st.length?x.st.map(t=>{const used=t[2].map(c=>[c,stJa(c)]).filter(c=>c[1]);
  return`<div class="stt"><p class="stt-h">${t[4]?`${t[4]}　`:""}${t[0]||""}${t[1]?`<span>${t[1]}</span>`:""}</p><div class="stt-w"><table><thead><tr>${t[2].map(c=>`<th scope="col"${stJa(c)?` title="${stJa(c)}"`:""}>${c}</th>`).join("")}</tr></thead><tbody><tr>${t[3].map(v=>`<td>${v}</td>`).join("")}</tr></tbody></table></div>${used.length?`<p class="stt-g">${used.map(c=>`${c[0]}＝${c[1]}`).join("　")}</p>`:""}</div>`}).join("")
  :`<p class="mut2">${x?"公式ページに、この選手の個人スタッツは載っていません（出場記録がない、または種目の性質上、個人の記録表がない場合があります）。":"スタッツはまだ取得できていません。"}</p>`;
 return`<div class="pst3"><h3>カンファレンス・スタッツ</h3>${info}${tb}${x?`<p class="stt-src">出典：<a href="${x.src||a.u}" target="_blank" rel="noopener">大学公式サイトの選手ページ</a>（${stDate(x.ck)}に取得。毎週更新）</p>`:""}</div>`}



const schIds=sk=>(SCHX[sk]?SCHX[sk].tm:[]).flatMap(k=>TMX[k].ids);
const schAth=sk=>schIds(sk).map(i=>ATH.find(a=>a.i===i)).filter(Boolean);
const schBtn=(a,label)=>{const sk=ASCH[a.i];return SCHX[sk]?`<button class="schl" data-sch="${sk}">${label}<i aria-hidden="true">›</i></button>`:label};
const schLoc=s=>[s.ci,s.st].filter(Boolean).join(", ");
function coachPh(co,cls="cph"){if(co&&co.ph){const[n,c,r]=co.ph,S=COACH_SHEET;return`<span class="${cls}" role="img" aria-label="${co.nm}の写真（大学公式サイトより）" style="background-image:url(img/coach/c${n}.jpg);background-size:${S.cols*100}% ${S.rows*100}%;background-position:${S.cols>1?c/(S.cols-1)*100:0}% ${S.rows>1?r/(S.rows-1)*100:0}%"></span>`}
 return`<span class="${cls} none" aria-hidden="true">${co?jInit(co.nm):"?"}</span>`}
const tmName=t=>{const s=SP4.find(x=>x.k===t.sp);return s?s.ja:t.spj};
 
function schPin(sk){const p=SCH[sk];if(!p)return"";return`<svg class="schmap" viewBox="0 0 975 610" aria-hidden="true"><path class="tun" d="${GU.nation}"/><path class="tum" d="${GU.mesh}"/><circle class="schpg" cx="${p[0]}" cy="${p[1]}" r="34"/><circle class="schpd" cx="${p[0]}" cy="${p[1]}" r="13"/></svg>`}
function teamBlock(k){const t=TMX[k],co=t.co,ath=t.ids.map(i=>ATH.find(a=>a.i===i)).filter(Boolean),s=SP4.find(x=>x.k===t.sp);
 return`<section class="stm" id="tm-${k.replace(/\W/g,"_")}"><header class="stm-h"><span class="stm-pg">${pict(t.sp)}</span><div><h3>${tmName(t)}</h3><p>${[t.n?`ロスター${t.n}人${t.se?`（${t.se}）`:""}`:"",t.rec?`前シーズンの成績 ${t.rec}`:""].filter(Boolean).join("・")||"チームの情報"}</p></div>${s?`<button class="lnk sm" data-go="sp-${s.k}">種目のページ</button>`:""}</header>
 ${co?`<div class="coach"><div class="coach-t"><p class="coach-ti">ヘッドコーチ（${co.ti}${co.se?`・${co.se}`:""}）</p><p class="coach-nm">${co.bu?`<a href="${co.bu}" target="_blank" rel="noopener">${co.nm}<span class="coach-ex">公式プロフィール（写真・経歴）↗</span></a>`:co.nm}</p>${co.sd?`<p class="coach-src"><a href="${co.sd}" target="_blank" rel="noopener">大学の公式スタッフ一覧</a></p>`:""}</div></div>`:`<p class="mut2">ヘッドコーチは確認中です（大学の公式サイトに、いまのヘッドコーチの記載が見つかりませんでした）。${t.url?`<a href="${t.url}" target="_blank" rel="noopener">チームの公式ページ</a>で確かめてください。`:""}</p>`}
 <p class="th">このチームの日本出身の選手（${ath.length}人）</p><div class="pgrid">${ath.map(jCard).join("")}</div>
 <p class="stm-ln">${t.url?`<a href="${t.url}" target="_blank" rel="noopener">チームの公式ページ</a>`:""}${t.ro?`<a href="${t.ro}" target="_blank" rel="noopener">公式ロスター</a>`:""}</p></section>`}
function schView(sk,tk){const s=SCHX[sk];if(!s)return"";const ath=schAth(sk),os={};
 return`<div class="pdh sdh"><div class="sdm">${schPin(sk)}</div><div class="pdt"><p class="pds">${DIVJ[s.dv]}・${s.cf||"カンファレンス未加盟"}${schLoc(s)?`・${schLoc(s)}`:SCH[sk]?`・${SCH[sk][3]}`:""}</p><h2 id="pdn">${s.nm}</h2>${s.an?`<p class="pdj">Athletics：${s.an}</p>`:""}<p class="pdb"><span class="bd ok">日本出身の選手 ${ath.length}人（名鑑・2026年12月）</span></p></div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 <dl class="pdl">${[["ディビジョン",DIVJ[s.dv]],["カンファレンス",s.cf?(typeof schCfKey==="function"&&schCfKey(s)?`<button type="button" class="gl" data-gl="${schCfKey(s)}">${s.cf}</button>`:s.cf):"（未加盟）"],["所在地",schLoc(s)||(SCH[sk]?SCH[sk][3]:"")],["日本出身の選手がいるチーム",s.tm.map(k=>tmName(TMX[k])).join("・")],["Athleticsの公式サイト",s.au?`<a href="${s.au}" target="_blank" rel="noopener">${s.au.replace(/^https?:\/\//,"").replace(/\/$/,"")}</a>`:""]].filter(r=>r[1]).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>
 ${Object.keys(os).length?`<div class="sorg"><p class="th">この大学の日本出身選手の、日本での所属</p><p>${Object.entries(os).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<span>${TOI[k].full}${n>1?`<b>${n}</b>`:""}</span>`).join("")}</p></div>`:""}
 ${typeof uniBlock==="function"?uniBlock(sk):""}
 ${typeof proFromUni==="function"&&typeof UNIX!=="undefined"?(()=>{const uk=Object.keys(UNIX).find(k=>UNIX[k].sk===sk);return uk?pplUni(uk):""})():""}
 ${s.tm.map(teamBlock).join("")}
 <p class="pdf"><span>大学・チーム・ヘッドコーチの名前は、各大学のAthleticsの公式サイトで確認したものです（${TMX[s.tm[0]].ck?stDate(TMX[s.tm[0]].ck):"2026年12月"}、毎週更新）。選手・コーチの写真・経歴などは、リンク先の公式サイトでご覧ください。</span></p>`}

 
let DCUR=null;const DST=[];
const dlgName=e=>e.k==="f"?stfNm(STF.p.find(x=>x.i===e.id)||{}):e.k==="r"?carNm(CARS.p.find(x=>x.i===e.id)||{}):e.k==="p"?proNm(PROS.p.find(x=>x.i===e.id)||{}):e.k==="u"?UNIX[e.id].n:e.k==="c"?(GLK[e.id][1]):e.k==="a"?(ATH.find(x=>x.i===e.id)||{}).n:e.k==="g"?(e.id[0]==="o"?JO[+e.id.slice(1)][1]:(PSI[+e.id.slice(1)][1]||PSI[+e.id.slice(1)][0])):SCHX[e.id].nm;
function dlgRender(e,back){const d=$("#pdlg");if(!d)return;let h="";
 if(e.k==="a"){const a=ATH.find(x=>x.i===e.id);if(!a)return;h=jProfile(a)}else if(e.k==="g"){h=orgView(e.id);if(!h)return}else if(e.k==="u"){h=uniView(e.id);if(!h)return}else if(e.k==="p"){h=proView(e.id);if(!h)return}else if(e.k==="r"){h=carView(e.id);if(!h)return}else if(e.k==="f"){h=stfView(e.id);if(!h)return}else if(e.k==="c"){h=confView(e.id);if(!h)return}else{h=schView(e.id)}
 const prev=DST[DST.length-1];
 d.innerHTML=(prev?`<button class="dback" data-dback>← もどる：${dlgName(prev)}</button>`:"")+h;if(typeof phrases==="function")phrases(d);if(d.open&&typeof hdDlg==="function")hdDlg(d);DCUR=e;
 if(!d.open){d.showModal();if(typeof hdDlg==="function")hdDlg(d);if(MOT())d.animate([{opacity:0,transform:"translateY(16px) scale(.98)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.16,1,.3,1)"})}
 else if(MOT())d.animate([{opacity:.4,transform:back?"translateX(-14px)":"translateX(14px)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.16,1,.3,1)"});
 d.scrollTop=0;const _x=d.querySelector(".pdx,.jd-x");if(_x&&!e.tk)try{_x.focus({preventScroll:true})}catch(_){}requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!e.tk)d.scrollTop=0;if(typeof trMapFill==="function")trMapFill(d)}));if(e.tk){const t=d.querySelector("#tm-"+e.tk.replace(/\W/g,"_"));if(t)t.scrollIntoView({block:"start"})}}
function dlgGo(k,id,tk){const d=$("#pdlg");if(!d||!d.open){DST.length=0}else if(DCUR&&!(DCUR.k===k&&DCUR.id===id)){
  
 const j=DST.findIndex(x=>x.k===k&&x.id===id);if(j>=0){DST.length=j;dlgRender({k,id,tk},1);return}DST.push(DCUR)}
 dlgRender({k,id,tk})}
jOpen=function(id){dlgGo("a",id)};
function schOpen(sk,tk){if(SCHX[sk])dlgGo("s",sk,tk)}
document.addEventListener("click",e=>{const s=e.target.closest("[data-sch]"),b=e.target.closest("[data-dback]");
 if(b){const p=DST.pop();if(p)dlgRender(p,1);return}
 if(s){e.preventDefault();schOpen(s.dataset.sch,s.dataset.tm)}});
document.addEventListener("close",e=>{if(e.target&&e.target.id==="pdlg"){DST.length=0;DCUR=null}},true);

 
const SF={q:"",d:"",sp:"",o:"n"};
function schList(){const q=SF.q.trim().toLowerCase();return Object.keys(SCHX).filter(sk=>{const s=SCHX[sk];if(SF.d&&s.dv!==SF.d)return false;
 if(SF.sp&&!s.tm.some(k=>SF.sp==="他"?!JTOP.includes(TMX[k].spj):TMX[k].spj===SF.sp))return false;
 if(!q)return true;return[s.nm,s.an,s.cf,s.ci,s.st,...s.tm.map(k=>tmName(TMX[k])),...s.tm.map(k=>TMX[k].co?TMX[k].co.nm:"")].join(" ").toLowerCase().includes(q)||uniHit(q,s.nm,[s.ci,s.st].filter(Boolean).join(", "))})
 .sort((a,b)=>SF.o==="a"?SCHX[a].nm.localeCompare(SCHX[b].nm):schIds(b).length-schIds(a).length||SCHX[a].nm.localeCompare(SCHX[b].nm))}
function schCard(sk){const s=SCHX[sk],n=schIds(sk).length;
 return`<button class="scc" data-sch="${sk}"><span class="scc-n"><b>${n}</b>人</span><span class="scc-t"><b>${s.nm}</b><small>${DIVJ[s.dv]}・${s.cf||"未加盟"}・${schLoc(s)||(SCH[sk]?SCH[sk][3]:"")}</small></span><span class="scc-s">${s.tm.map(k=>{const t=TMX[k];return`<span class="scc-tm" title="${tmName(t)}">${pict(t.sp)}<em>${tmName(t)}</em>${t.co&&t.co.ph?coachPh(t.co,"cph sm"):""}</span>`}).join("")}</span></button>`}
function schRender(){const box=$("#sgrid");if(!box)return;const L=schList();$("#scount").innerHTML=`<span class="pc-l">該当</span><b>${L.length}</b>校`;box.innerHTML=L.slice(0,SF.n||60).map(schCard).join("");$("#smore").hidden=L.length<=(SF.n||60);
 const svg=$("#smap");SCH_ON=new Set(L);if(svg){svg.querySelectorAll("circle[data-sch]").forEach(c=>c.classList.toggle("off",!SCH_ON.has(c.dataset.sch)))}if(SZ)schStList()}
 
let SZ=null,SCH_ON=null;
const schStOf=k=>SCH[k]?SCH[k][3]:null;
const usStJa=st=>typeof USJ!=="undefined"&&USJ[st]?USJ[st]:(GST[st]?GST[st].n:st);
function schMapHTML(S,mx){SZ=null;SCH_ON=null;
 const by={};S.forEach(k=>{const st=schStOf(k);if(st&&typeof GST!=="undefined"&&GST[st])(by[st]=by[st]||[]).push(k)});
 const pts=S.filter(k=>SCH[k]&&GST[schStOf(k)]).sort((a,b)=>schIds(b).length-schIds(a).length);
 return`<div class="smw" id="smw"><div class="smh"><p class="smt" id="smt">州を押すと、その州が大きくなり、大学を選べます。</p><button type="button" class="smback" id="smback" hidden>← 全米の地図に戻る</button></div>
 <svg class="schall nat" id="smap" viewBox="0 0 975 610" role="img" aria-label="日本出身の選手がいる大学の地図。州を押すと拡大します">${Object.keys(GST).map(st=>by[st]?`<path class="stp" data-stz="${st}" d="${GST[st].d}"><title>${usStJa(st)}（${by[st].length}校）</title></path>`:`<path class="stp0" d="${GST[st].d}"/>`).join("")}<path class="tum" d="${GU.mesh}"/>${pts.map(k=>{const p=SCH[k],n=schIds(k).length,q=Math.sqrt(n/mx);return`<circle data-sch="${k}" data-st="${p[3]}" data-q="${q.toFixed(3)}" cx="${p[0]}" cy="${p[1]}" r="${(4+9*q).toFixed(1)}"><title>${SCHX[k].nm}（${n}人）</title></circle>`}).join("")}</svg>
 <p class="mut2" id="smnote">円の大きさ＝日本出身の選手の人数。州を押すか、下の州の名前を押してください。</p>
 <div class="stlist" id="stlist" hidden></div>
 <p class="stch-h">州の名前から選ぶ</p><div class="stchips" id="stchips" role="group" aria-label="州から選ぶ">${Object.entries(by).sort((a,b)=>b[1].length-a[1].length||usStJa(a[0]).localeCompare(usStJa(b[0]),"ja")).map(([st,L])=>`<button type="button" data-stz="${st}" aria-pressed="false">${usStJa(st).replace(/州$/,"")}<b>${L.length}</b></button>`).join("")}</div>
</div>`}
let SVB_T=0;function svgVB(svg,to,done){const tk=++SVB_T;const fr=svg.getAttribute("viewBox").split(/\s+/).map(Number);const set=v=>svg.setAttribute("viewBox",v.map(x=>x.toFixed(1)).join(" "));
 if(!MOT()){set(to);done&&done();return}const t0=performance.now(),D=420;const f=t=>{if(tk!==SVB_T)return;let a=Math.min(1,(t-t0)/D);a=1-Math.pow(1-a,3);set(fr.map((v,i)=>v+(to[i]-v)*a));if(a<1)requestAnimationFrame(f);else done&&done()};requestAnimationFrame(f)}
function schZoom(st){const svg=$("#smap");if(!svg)return;SZ=st&&GST[st]?st:null;
 let vb=[0,0,975,610];
 if(SZ){let[x0,y0,x1,y1]=GST[SZ].b;const pad=Math.max(14,(x1-x0)*.08);x0-=pad;y0-=pad;x1+=pad;y1+=pad;let w=x1-x0,h=y1-y0;const mw=150;if(w<mw){x0-=(mw-w)/2;w=mw}const ar=975/610;if(w/h<ar){const nw=h*ar;x0-=(nw-w)/2;w=nw}else{const nh=w/ar;y0-=(nh-h)/2;h=nh}vb=[x0,y0,w,h]}
 const ppu=(svg.clientWidth||600)/vb[2];
 svg.classList.toggle("nat",!SZ);svg.classList.toggle("zm",!!SZ);
 svg.querySelectorAll(".stp").forEach(p=>p.classList.toggle("sel",p.dataset.stz===SZ));
 svg.querySelectorAll("circle[data-sch]").forEach(c=>{const q=+c.dataset.q,ins=!SZ||c.dataset.st===SZ;c.classList.toggle("oth",!ins);c.setAttribute("r",(SZ?(9+9*q)/ppu:4+9*q).toFixed(2))});
 svgVB(svg,vb);
 const b=$("#smback"),t=$("#smt"),n=$("#smnote");if(b)b.hidden=!SZ;
 if(t)t.textContent=SZ?`${usStJa(SZ)}：円か、下の大学の名前を押すと、大学の画面が開きます。`:"州を押すと、その州が大きくなり、大学を選べます。";
 if(n)n.hidden=!!SZ;
 document.querySelectorAll("#stchips [data-stz]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.stz===SZ)));
 schStList()}
function schStList(){const box=$("#stlist");if(!box)return;if(!SZ){box.hidden=true;box.innerHTML="";return}
 const L=Object.keys(SCHX).filter(k=>schStOf(k)===SZ&&(!SCH_ON||SCH_ON.has(k))).sort((a,b)=>schIds(b).length-schIds(a).length||SCHX[a].nm.localeCompare(SCHX[b].nm));
 box.hidden=false;box.innerHTML=`<p class="stl-h">${usStJa(SZ)}の大学<span>${L.length}校</span></p>${L.length?`<div class="stl">${L.map(k=>{const x=SCHX[k];return`<button type="button" class="stl-b" data-sch="${k}"><span class="stl-n"><b>${schIds(k).length}</b>人</span><span class="stl-t"><b>${x.nm}</b><small>${DIVJ[x.dv]}${x.cf?"・"+x.cf:""}</small></span></button>`}).join("")}</div>`:`<p class="mut2">いまの絞り込みに合う大学は、この州にはありません。</p>`}`}
document.addEventListener("click",e=>{const z=e.target.closest("[data-stz]");if(z&&z.closest("#smw")){e.preventDefault();const st=z.dataset.stz;schZoom(st===SZ&&z.tagName==="BUTTON"?null:st);if(z.tagName==="BUTTON"){const m=$("#smap");if(m)m.scrollIntoView({behavior:MOT()?"smooth":"auto",block:"center"})}return}
 if(e.target.closest("#smback")){e.preventDefault();schZoom(null)}});
VIEWS["j-schools"]=()=>{const S=Object.keys(SCHX),nT=Object.keys(TMX).length,nC=Object.values(TMX).filter(t=>t.co).length,div={I:0,II:0,III:0};S.forEach(k=>div[SCHX[k].dv]++);
 const mx=Math.max(...S.map(k=>schIds(k).length));
 return`<p class="chn">先輩</p><h1 class="ch1">全米${S.length}の大学、${nT}のチームに、日本出身の先輩がいる</h1>
 <p class="body">名鑑の選手が在籍している大学です（2026年12月時点）。入学のしやすさや、大学の評価を示すものではありません。大学のAthletics（運動部全体）、チーム、ヘッドコーチ（大学公式のプロフィールへのリンク）、そのチームの日本出身の選手が分かります。大学を押すと、詳しい画面が開きます。</p>
 <div class="kpis4 skp"><div><b class="v">${S.length}<small>校</small></b><span>日本出身の選手がいる大学（名鑑・2026年12月）</span></div><div><b class="v">${div.I}<small>校</small></b><span>D1</span></div><div><b class="v">${div.II}<small>校</small></b><span>D2</span></div><div><b class="v">${div.III}<small>校</small></b><span>D3</span></div></div>
 ${schMapHTML(S,mx)}
 <div class="pctl"><label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input id="sq" type="search" placeholder="大学名・州・カンファレンス・コーチ名で探す" aria-label="大学名・州・カンファレンス・コーチ名で探す" autocomplete="off"></label>
 <div class="prow"><div class="seg" role="group" aria-label="ディビジョンで絞り込む">${[["","すべて"],["I","D1"],["II","D2"],["III","D3"]].map(([k,t])=>`<button aria-pressed="${k===SF.d}" data-sd="${k}">${t}</button>`).join("")}<span class="segi" data-h="1" aria-hidden="true"></span></div>
 <div class="seg" role="group" aria-label="並べ方">${[["n","人数順"],["a","ABC順"]].map(([k,t])=>`<button aria-pressed="${k===SF.o}" data-so="${k}">${t}</button>`).join("")}<span class="segi" data-h="1" aria-hidden="true"></span></div><span class="pcount" id="scount" aria-live="polite"></span></div>
 <div class="chips" role="group" aria-label="種目で絞り込む">${[["","すべての種目"],...JTOP.map(s=>[s,s]),["他","その他の種目"]].map(([k,t])=>`<button aria-pressed="${k===SF.sp}" data-ssp="${k}">${t}</button>`).join("")}</div></div>
 <div class="sgrid" id="sgrid"></div><button class="pmore" id="smore" hidden>もっと見る</button>
 <p class="mut2">大学・チーム・ヘッドコーチの情報は、各大学のAthleticsの公式サイトで確認しました（毎週更新）。${nC?`<span class="nw nokp">${nT}チーム</span>のうち<span class="nw nokp">${nC}チームで</span>、ヘッドコーチを確認できています。`:""}コーチの経歴は、公式の経歴をもとに運営者がまとめた日本語の要約です（原文は各大学の公式サイトで確かめてください）。写真と連絡先は、各大学の公式サイトで見られます。</p>
 ${nextBtn()}`};
function schSetup(){if(!$("#sgrid"))return;SF.n=60;$("#sq").value=SF.q;schRender();let t=0;$("#sq").addEventListener("input",e=>{clearTimeout(t);t=setTimeout(()=>{SF.q=e.target.value;SF.n=60;schRender()},160)})}
document.addEventListener("click",e=>{const d=e.target.closest("[data-sd]"),o=e.target.closest("[data-so]"),p=e.target.closest("[data-ssp]"),m=e.target.closest("#smore");
 const set=(b,k,at)=>{SF[k]=b.dataset[at];b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));slideInd(b.parentNode);SF.n=60;schRender()};
 if(d)set(d,"d","sd");else if(o)set(o,"o","so");else if(p)set(p,"sp","ssp");else if(m){SF.n=(SF.n||60)+60;schRender()}});

 
function spTeams(k){const L=Object.entries(TMX).filter(([,t])=>t.sp===k).sort((a,b)=>b[1].ids.length-a[1].ids.length||SCHX[a[1].sk].nm.localeCompare(SCHX[b[1].sk].nm));if(!L.length)return"";
 return`<h2 class="dh">日本出身の選手がいるチームとヘッドコーチ<span class="h2n">${L.length}チーム</span>${DBG.now}</h2><p class="body">ヘッドコーチの名前を押すと、大学公式サイトのヘッドコーチのページ（写真・経歴）が開きます。右の「チーム」を押すと、チームと日本出身の選手の詳しい画面が開きます。</p>
 <div class="tmg tmg2">${L.map(([tk,t])=>coRow(tk,t)).join("")}</div>`}
 
document.addEventListener("click",e=>{const b=e.target.closest("[data-copy]");if(!b)return;const t=b.dataset.copy,done=()=>{b.textContent="コピーしました";setTimeout(()=>b.textContent="コピー",1600)};
 if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>{});else{const r=document.createElement("textarea");r.value=t;document.body.append(r);r.select();try{document.execCommand("copy");done()}catch(x){}r.remove()}});

 
const qDate=d=>d?d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/,"$1年$2月$3日").replace(/^(\d+)-0?(\d+)$/,"$1年$2月"):"";
function quoteCard(q,a){return`<figure class="qt" data-uctx="quote:${a?a.i:""}"><blockquote><p class="qt-ja">${q.ja}</p>${q.en?`<p class="qt-en" lang="en">“${q.en}”</p>`:""}</blockquote>
 <figcaption>${a?`<button class="qt-a" data-ath="${a.i}">${a.n}</button>について　`:""}<b>${q.c}</b>${q.t?`（${q.t}）`:""}${q.x?`・${q.x}`:""}<br><a href="${q.s}" target="_blank" rel="noopener">${q.k==="video"?"動画":"記事"}：${q.sn||hostOf(q.s)}${q.d?`（${qDate(q.d)}）`:""}</a></figcaption></figure>`}
function athQuotes(a){const L=typeof QX!=="undefined"&&QX[a.i];if(!L||!L.length)return"";
 return`<div class="pst3 pqt"><h3>ヘッドコーチの評価</h3><p class="ptr-l">大学の公式サイトや報道などで、ヘッドコーチがこの選手について話したことば。日本語は原文を訳したものです。出典のリンクから原文を確認できます。</p>${L.map(q=>quoteCard(q)).join("")}</div>`}
function coachQuotes(tk){if(typeof QX==="undefined")return"";const t=TMX[tk];const L=t.ids.flatMap(i=>(QX[i]||[]).map(q=>[q,ATH.find(a=>a.i===i)])).filter(([q,a])=>a);if(!L.length)return"";
 return`<details class="cqt"><summary>このコーチが日本出身の選手について話したこと（${L.length}件）</summary>${L.map(([q,a])=>quoteCard(q,a)).join("")}</details>`}

 
function coRow(tk,t){const s=SCHX[t.sk],co=t.co,u=co&&(co.bu||co.sd),ini=`<span class="cph none sm2" aria-hidden="true">${co?jInit(co.nm):"?"}</span>`,
 body=`<span class="tmc-t"><b>${co?co.nm:"ヘッドコーチ：確認中"}</b><small>${s.nm}</small><span>${DIVJ[s.dv]}・${s.cf||"未加盟"}・日本出身 ${t.ids.length}人</span></span>`;
 return`<div class="cr">${u?`<a class="cr-b" href="${u}" target="_blank" rel="noopener" aria-label="${co.nm}（${s.nm}）の公式プロフィールを大学のサイトで開く（新しいタブ）">${body}<span class="cr-ex" aria-hidden="true">${co.bu?"公式":"一覧"} ↗</span></a>`:`<button class="cr-b" data-sch="${t.sk}" data-tm="${tk}">${body}</button>`}<button class="cr-d" data-sch="${t.sk}" data-tm="${tk}" aria-label="${s.nm}のチームの詳細">チーム</button></div>`}

function orgW(n){return String(n).replace(/(?<=[ぁ-んァ-ヶー一-龠])(?=[A-Za-z]{3,})/g,"<wbr>").replace(/(付属|附属|系属|県立|都立|府立|道立|市立|区立|大学(?=[^校院]))/g,"$1<wbr>").replace(/(?<![（・\s])(?=(高等学校|高等学院|高等部|中等教育学校|インターナショナル|アカデミー|スクール|レディース|（))/g,"<wbr>").replace(/^<wbr>/,"").replace(/(<wbr>)+/g,"<wbr>")}


const ORG_ATH={o:{},p:{}};TRK.forEach((t,i)=>{if(!t)return;t.o.forEach(k=>(ORG_ATH.o[k]=ORG_ATH.o[k]||[]).push(i));t.p.forEach(k=>(ORG_ATH.p[k]=ORG_ATH.p[k]||[]).push(i))});
const orgX=(g,k)=>typeof ORGX!=="undefined"&&ORGX[g]&&ORGX[g][k]||{};
const orgBtn=(g,k,label,cls="orgl")=>`<button class="${cls}" data-org="${g}${k}">${label}<i aria-hidden="true">›</i></button>`;
const hostOf=u=>u?u.replace(/^https?:\/\/(www\.)?/,"").replace(/\/.*$/,""):"";
function jpPin(x,y){return`<svg class="schmap jpm" viewBox="0 0 460 520" aria-hidden="true">${Object.values(JGEO.p).map(d=>`<path class="tun" d="${d}"/>`).join("")}<circle class="schpg" cx="${x}" cy="${y}" r="26"/><circle class="schpd" cx="${x}" cy="${y}" r="10"/></svg>`}
function usPin(x,y){return`<svg class="schmap" viewBox="0 0 975 610" aria-hidden="true"><path class="tun" d="${GU.nation}"/><path class="tum" d="${GU.mesh}"/><circle class="schpg" cx="${x}" cy="${y}" r="34"/><circle class="schpd" cx="${x}" cy="${y}" r="13"/></svg>`}
const athCard=i=>{const a=ATH[i];return`<button class="sa" data-ath="${a.i}" aria-label="${a.n}の大学公式プロフィール"><span><b>${a.n}</b>${a.sp}・${DIVJ[a.d]}<br>${a.s}</span></button>`};
 
function orgDest(L){const m={};L.forEach(i=>{const a=ATH[i],sk=ASCH[a.i],key=sk!=null?sk:a.s;(m[key]=m[key]||{n:0,nm:a.s,sk}).n++});
 return Object.values(m).sort((a,b)=>b.n-a.n).map(d=>typeof SCHX!=="undefined"&&SCHX[d.sk]?`<button class="odst" data-sch="${d.sk}">${d.nm}${d.n>1?`<b>${d.n}</b>`:""}<i aria-hidden="true">›</i></button>`:`<span class="odst">${d.nm}${d.n>1?`<b>${d.n}</b>`:""}</span>`).join("")}
const linkRow=(t,u)=>u?[t,`<a href="${u}" target="_blank" rel="noopener">${hostOf(u)}</a>`]:null;
function orgView(id){const g=id[0],k=+id.slice(1);
 if(g==="o"){const o=JO[k];if(!o)return"";const x=orgX("jp",k),L=ORG_ATH.o[k]||[];
  return`<div class="pdh sdh"><div class="sdm">${jpPin(o[5],o[6])}</div><div class="pdt"><p class="pds">日本の${TRTYPE[o[2]]||o[2]}・${o[3]}${x.city||o[4]||""}</p><h2 id="pdn">${orgW(o[1])}</h2>${x.en?`<p class="pdj">${x.en}</p>`:""}${typeof favBtn==="function"?`<p class="pd-fav">${favBtn("org","o"+k,o[1])}</p>`:""}<p class="pdb"><span class="bd ok">ここからNCAAへ ${L.length}人（名鑑・2026年12月）</span></p></div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
  <dl class="pdl">${[["種類",x.kind||TRTYPE[o[2]]||o[2]],["所在地",`${o[3]}${x.city||o[4]||""}${o[7]===2?"（名鑑の情報からの推定）":""}`],linkRow("公式サイト",x.url),linkRow("部活動・アカデミーのページ",x.club_url)].filter(r=>r&&r[1]).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>
  ${x.url?`<p class="org-off"><a class="org-ob" href="${x.url}" target="_blank" rel="noopener">${o[1]}の公式サイト<span aria-hidden="true">↗</span></a></p>`:""}
  ${orgFlow(L,"o"+k)}
  <div class="sorg"><p class="th">種目ごとに、どの大学へ（${L.length}人）</p></div>${orgBySport(L)}
  <div class="sorg"><p class="th">いまの大学</p><p>${orgDest(L)}</p></div>${typeof pplOrg==="function"?pplOrg("o"+k):""}
  ${x.amb?`<p class="mut2 oamb">この学校・クラブの情報には、名前の似た学校との区別や、所属・名称の変更など、確認しきれていない点があります。公式サイトで確かめてください。</p>`:""}<p class="pdf"><span>選手と所属の対応は、各大学の公式ロスター（選手のプロフィール）に書かれている出身校・所属をもとにしています。${x.src?`学校の情報は<a href="${x.src}" target="_blank" rel="noopener">公式サイト</a>で確認しました。`:""}${o[8]?`所在地は<a href="${o[8]}" target="_blank" rel="noopener">こちらのページ</a>で確認しました。`:""}</span><button class="lnk sm" data-go="j-map">出身校マップで見る</button></p>`}
 const p=PSI[k];if(!p)return"";const x=orgX("prior",k),L=ORG_ATH.p[k]||[],jp=p[7];
 const kind=p[2]==="短大"?"短大（JUCO）":jp?"日本の大学・クラブ":"米国の大学";
 return`<div class="pdh sdh"><div class="sdm">${p[4]==null?"":jp?jpPin(p[4],p[5]):usPin(p[4],p[5])}</div><div class="pdt"><p class="pds">${kind}${x.assoc?`・${x.assoc}`:""}${p[3]&&!jp?`・${x.city?x.city+", ":""}${p[3]}`:""}</p><h2 id="pdn">${p[1]||p[0]}</h2>${p[1]&&p[1]!==p[0]?`<p class="pdj">${p[0]}</p>`:""}<p class="pdb"><span class="bd ok">ここを経てNCAAへ ${L.length}人（名鑑・2026年12月）</span></p></div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 <dl class="pdl">${[["種類",kind],["所属する団体",x.assoc],["カンファレンス",x.conf],["所在地",jp?"":[x.city,x.state||p[3]].filter(Boolean).join(", ")],linkRow("公式サイト",x.url),linkRow("Athleticsの公式サイト",x.athletics_url)].filter(r=>r&&r[1]).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>
 ${x.url?`<p class="org-off"><a class="org-ob" href="${x.url}" target="_blank" rel="noopener">${p[1]||p[0]}の公式サイト<span aria-hidden="true">↗</span></a></p>`:""}
 <div class="sorg"><p class="th">ここを経てNCAAでプレーしている選手（${L.length}人）</p></div>${orgBySport(L)}
 <div class="sorg"><p class="th">いまの大学</p><p>${orgDest(L)}</p></div>${typeof pplOrg==="function"?pplOrg("p"+k):""}
 ${x.amb?`<p class="mut2 oamb">この学校の情報には、名前の似た学校との区別や、所属・名称の変更など、確認しきれていない点があります。公式サイトで確かめてください。</p>`:""}<p class="pdf"><span>選手と前の所属の対応は、各大学の公式ロスター（選手のプロフィール）の「前の所属（Previous School）」の記載をもとにしています。${x.src?`学校の情報は<a href="${x.src}" target="_blank" rel="noopener">公式サイト</a>で確認しました。`:""}</span><button class="lnk sm" data-go="j-track">移籍の記録で見る</button></p>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-org]");if(!b)return;e.preventDefault();dlgGo("g",b.dataset.org)});
 
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('[role=button][data-org],[role=button][data-sch]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});

 
function orgFlow(L,mid){if(!L.length||typeof trFlowSvg!=="function")return"";const R=trFlowSvg(L);const id="trm-"+mid;TRMAP.set(id,R.svg.replace('class="tsvg"','class="tsvg tmini"'));
 return`<div class="sorg"><p class="th">日本から、アメリカの大学へ</p></div><div class="tmwrap" data-trm="${id}"></div>`}
 
function orgBySport(L){const G={};L.forEach(i=>{const a=ATH[i];(G[a.sp]=G[a.sp]||[]).push(i)});
 return`<div class="orgsp">${Object.entries(G).sort((a,b)=>b[1].length-a[1].length).map(([sp,l])=>`<section><h4>${sp}<span>${l.length}人</span></h4><ul>${l.map(i=>{const a=ATH[i],sk=ASCH[a.i],ok=typeof SCHX!=="undefined"&&SCHX[sk];return`<li><button type="button" class="orgsp-n" data-ath="${a.i}">${a.n}</button><span class="orgsp-a" aria-hidden="true">→</span>${ok?`<button type="button" class="orgsp-u" data-sch="${sk}">${a.s}<small>${DIVJ[a.d]||""}</small></button>`:`<span class="orgsp-u">${a.s}<small>${DIVJ[a.d]||""}</small></span>`}</li>`}).join("")}</ul></section>`).join("")}</div>`}
 
function profOrg(a,g,txt){if(!txt)return txt;const t=TRK[ATH.indexOf(a)];const ks=t&&t[g]||[];if(!ks.length)return txt;
 const nm=k=>g==="o"?(JO[k]&&JO[k][1]):(PSI[k]&&(PSI[k][1]||PSI[k][0]));
 const L=ks.filter(nm);return`${L.length===1&&nm(L[0]).toLowerCase()===String(txt).trim().toLowerCase()?"":txt}<span class="porg">${ks.filter(nm).map(k=>orgBtn(g,k,nm(k))).join("")}</span>`}



const ORGST={k:"",sp:"",pf:"",q:"",go:""};
const ORG_KJ={高校:"高校",クラブ:"クラブ",インター:"インターナショナルスクール",大学:"日本の大学"};
function orgRows(){const q=ORGST.q.trim().toLowerCase();
 return JO.map((o,k)=>({o,k,L:(ORG_ATH.o[k]||[]),x:orgX("jp",k)})).filter(r=>r.L.length&&(!ORGST.k||r.o[2]===ORGST.k)&&(!ORGST.pf||r.o[3]===ORGST.pf)&&(!ORGST.sp||r.L.some(i=>ATH[i].sp===ORGST.sp))&&(!q||[r.o[0],r.o[1],r.x.en||"",r.o[3],r.x.city||r.o[4]||""].join(" ").toLowerCase().includes(q)))}
function orgDirMap(R){ 
 const pts=R.slice().sort((a,b)=>b.L.length-a.L.length).map(r=>{const n=ORGST.sp?r.L.filter(i=>ATH[i].sp===ORGST.sp).length:r.L.length;return`<g class="odm-p${r.o[2]==="クラブ"?" cl":""}" data-org="o${r.k}" role="button" tabindex="0" aria-label="${r.o[1]}（${n}人）"><circle class="hit" cx="${r.o[5]}" cy="${r.o[6]}" r="${(5+2.6*Math.sqrt(n)+6).toFixed(1)}"/><circle class="d" cx="${r.o[5]}" cy="${r.o[6]}" r="${(3.2+2.6*Math.sqrt(n)).toFixed(1)}"/><title>${r.o[1]}（${n}人）</title></g>`}).join("");
 return`<figure class="odm"><svg viewBox="0 0 460 520" role="img" aria-label="日本の学校・クラブの場所と、そこからNCAAに進んだ先輩の人数">${Object.values(JGEO.p).map(d=>`<path class="odm-l" d="${d}"/>`).join("")}${pts}</svg><figcaption><span class="tlk"><i class="s"></i>学校</span><span class="tlk"><i class="c"></i>クラブ</span>点の大きさ＝人数。点を押すと、その学校・クラブの画面が開きます。</figcaption></figure>`}
function orgDirBody(){const R=orgRows(),all=JO.map((o,k)=>({o,k,L:ORG_ATH.o[k]||[]})).filter(r=>r.L.length);
 const kc={},pc={},sc={};all.forEach(r=>{kc[r.o[2]]=(kc[r.o[2]]||0)+1;pc[r.o[3]]=(pc[r.o[3]]||0)+1;new Set(r.L.map(i=>ATH[i].sp)).forEach(s=>sc[s]=(sc[s]||0)+1)});
 const PF=Object.keys(JGEO.lab||{});const G={};R.forEach(r=>(G[r.o[3]]=G[r.o[3]]||[]).push(r));
 const N=R.reduce((t,r)=>t+(ORGST.sp?r.L.filter(i=>ATH[i].sp===ORGST.sp).length:r.L.length),0);
 return`<div class="org-f"><label class="org-q"><span>名前でさがす</span><input type="search" id="orgq" value="${String(ORGST.q).replace(/"/g,"&quot;")}" placeholder="例：〇〇高校、アカデミー" autocomplete="off"></label>
 <label class="org-q"><span>都道府県</span><select id="orgpf"><option value="">すべて</option>${PF.filter(p=>pc[p]).map(p=>`<option${ORGST.pf===p?" selected":""}>${p}</option>`).join("")}</select></label></div>
 <div class="chips" role="group" aria-label="学校・クラブの種類"><button data-orgk="" aria-pressed="${!ORGST.k}">すべて ${all.length}</button>${Object.keys(ORG_KJ).filter(k=>kc[k]).map(k=>`<button data-orgk="${k}" aria-pressed="${ORGST.k===k}">${ORG_KJ[k]} ${kc[k]}</button>`).join("")}</div>
 <div class="chips" role="group" aria-label="種目"><button data-orgsp="" aria-pressed="${!ORGST.sp}">すべての種目</button>${Object.entries(sc).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<button data-orgsp="${s}" aria-pressed="${ORGST.sp===s}">${s} ${n}</button>`).join("")}</div>
 ${orgDirMap(R)}
 <h2 id="org-list">${R.length}の学校・クラブから、${N}人</h2>
 ${R.length?Object.keys(G).sort((a,b)=>PF.indexOf(a)-PF.indexOf(b)).map(pf=>`<h3 class="pr-h3">${pf}<span>${G[pf].length}</span></h3><ul class="orgd">${G[pf].sort((a,b)=>b.L.length-a.L.length||a.o[1].localeCompare(b.o[1],"ja")).map(r=>{const L=ORGST.sp?r.L.filter(i=>ATH[i].sp===ORGST.sp):r.L,S={};L.forEach(i=>S[ATH[i].sp]=(S[ATH[i].sp]||0)+1);
  return`<li><div class="orgd-h"><button type="button" class="orgd-n" data-org="o${r.k}"><b>${orgW(r.o[1])}</b><small>${r.x.kind||ORG_KJ[r.o[2]]||r.o[2]}・${r.o[3]}${r.x.city||r.o[4]||""}</small></button>${r.x.url?`<a class="orgd-o" href="${r.x.url}" target="_blank" rel="noopener" aria-label="${r.o[1]}の公式サイト（新しいタブ）">公式サイト<span aria-hidden="true">↗</span></a>`:""}</div>
  <p class="orgd-s">${Object.entries(S).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<span>${s}<b>${n}</b></span>`).join("")}</p>
  <ul class="orgd-a">${L.map(i=>{const a=ATH[i],sk=ASCH[a.i],ok=typeof SCHX!=="undefined"&&SCHX[sk];return`<li><button type="button" data-ath="${a.i}">${a.n}</button><span aria-hidden="true">→</span>${ok?`<button type="button" data-sch="${sk}">${a.s}</button>`:`<span>${a.s}</span>`}<small>${a.sp}・${DIVJ[a.d]||""}</small></li>`}).join("")}</ul></li>`}).join("")}</ul>`).join(""):`<p class="body">この条件に当てはまる学校・クラブは、まだ見つかっていません。</p>`}`}
VIEWS["j-orgs"]=()=>{const all=JO.map((o,k)=>ORG_ATH.o[k]||[]).filter(l=>l.length),n=new Set(all.flat()).size;
 return`${gHead("先輩｜高校・クラブ",`${all.length}の高校・クラブから、${n}人がNCAAへ`,`日本の高校・クラブチームごとに、どの種目で、どのアメリカの大学に進んだ先輩がいるかをまとめました。学校・クラブの名前を押すと、地図と、種目ごとの進学先が出ます。「公式サイト」から、学校・クラブの公式ウェブサイトに移れます。`)}
 <div id="org-dir">${orgDirBody()}</div>
 <section class="ab-s"><h2>この一覧の作り方</h2><ul class="ab-u"><li>先輩と学校・クラブの対応は、各大学の公式ロスター（選手のプロフィール）に、大学自身が書いている出身校・所属クラブだけを使っています（2026年12月5日に確認）。</li><li>学校・クラブの種類・所在地・公式サイトは、それぞれの公式サイトで確かめました。地図の点の位置は、学校・クラブの所在の市区町村です（一部は推定で、画面にそう書いています）。</li><li>入試の難易度（偏差値など）は、確かめられる一次資料がないため載せていません。進学の情報は、各学校の公式サイトでご確認ください。</li><li>載せてほしくない方、まちがいに気づいた方は「削除・訂正のご依頼」からお知らせください。すぐに対応します。</li></ul></section>
 ${gNext()}`};
function orgDirSetup(){const b=document.getElementById("org-dir");if(!b||b.dataset.on)return;b.dataset.on=1;
 const re=(keep)=>{b.innerHTML=orgDirBody();if(typeof phrases==="function")phrases(b);bind();if(keep){const q=document.getElementById("orgq");if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}};
 let t=0;const bind=()=>{const q=document.getElementById("orgq"),p=document.getElementById("orgpf");
  if(q)q.addEventListener("input",e=>{clearTimeout(t);t=setTimeout(()=>{ORGST.q=e.target.value;re(1)},200)});
  if(p)p.addEventListener("change",e=>{ORGST.pf=e.target.value;re()})};bind();
 b.addEventListener("click",e=>{const k=e.target.closest("[data-orgk]"),s=e.target.closest("[data-orgsp]");if(k){ORGST.k=k.dataset.orgk;re()}else if(s){ORGST.sp=s.dataset.orgsp;re()}})}



const GLC=["大学スポーツのしくみ","出場資格・進学","リクルート・お金","ビザ・留学","名簿・記録の表記","ポジションの略号","カンファレンス"];
const GLO=[
 ["ncaa","NCAA",["NCAA"],"National Collegiate Athletic Association（全米大学体育協会）","米国の大学スポーツを運営する、いちばん大きな団体。加盟校は、規模や奨学金の出し方によってディビジョン1・2・3（D1・D2・D3）に分かれます。","saf","g-div",0],
 ["div","ディビジョン",["ディビジョン"],"Division","NCAAの中の区分。D1・D2・D3の3つがあり、運動部の予算や奨学金の出し方、試合数などのルールが違います。","saf","g-div",0],
 ["d1","D1",["D1","ディビジョン1","DI"],"NCAA Division I","NCAAで最も規模の大きい区分。運動部の奨学金があり、テレビ中継される大会も多い区分です。","saf","g-div",0],
 ["d2","D2",["D2","DII"],"NCAA Division II","NCAAの2番目の区分。運動部の奨学金がありますが、チーム全体で分け合う「部分的な奨学金」が多い区分です。","saf","g-div",0],
 ["d3","D3",["D3","DIII"],"NCAA Division III","NCAAの3番目の区分。運動部としての奨学金（アスレティック・スカラシップ）はありません。学業成績や家計による大学の奨学金はあります。","saf","g-div",0],
 ["naia","NAIA",["NAIA"],"National Association of Intercollegiate Athletics","NCAAとは別の、大学スポーツの団体。小規模な大学が多く加盟しています。出場資格の審査はNAIA独自の仕組みです。","naia","g-naia",0],
 ["njcaa","NJCAA",["NJCAA"],"National Junior College Athletic Association","2年制の短大（ジュニアカレッジ）の運動部の団体。短大で2年間プレーしてから、NCAAの4年制大学へ移る人もいます。",["NJCAA 公式サイト","https://www.njcaa.org/"],"g-juco",0],
 ["juco","短大（JUCO）",["JUCO","短大","ジュニアカレッジ","コミュニティカレッジ"],"Junior College（ジュニアカレッジ）","米国の2年制の大学。地域の公立のコミュニティカレッジが多く、ここから4年制大学へ編入する道があります。運動部は主にNJCAA（カリフォルニア州はCCCAA、北西部はNWAC）に加盟しています。",["NJCAA 公式サイト","https://www.njcaa.org/"],"g-juco",0],
 ["conf","カンファレンス",["カンファレンス"],"Conference","大学どうしのリーグ。多くは地域ごとにまとまり、シーズン中はカンファレンス内で優勝を争います。カンファレンスの優勝校は、NCAAの全国大会に出られることが多いです。","saf","g-div",0],
 ["p4","パワー4",["パワー4","Power 4"],"Power Four","D1の中でも予算や注目度が特に大きい4つのカンファレンス（ACC、Big Ten、Big 12、SEC）をまとめた呼び方。",null,"g-div",0],
 ["ath","Athletics",["Athletics Department","アスレティック・デパートメント"],"Athletics Department（運動部局）","大学の中で、すべての運動部をまとめて運営する部署。チームの情報、ロスター、ニュース、スタッフの名簿は、各大学のAthleticsの公式サイトに載っています。",null,"j-schools",0],
 ["hc","ヘッドコーチ",["ヘッドコーチ"],"Head Coach","チームの監督。選手のスカウト（リクルート）と、だれに奨学金を出すかの判断に、大きな役割を持ちます。",null,"j-schools",0],
 ["staffdir","スタッフダイレクトリー",["スタッフダイレクトリー","Staff Directory"],"Staff Directory（職員名簿）","大学のAthleticsの公式サイトにある、コーチや職員の名簿のページ。肩書や、仕事用の連絡先（メールアドレス）が公開されています。",null,"j-schools",0],
 ["bio","公式の経歴（バイオ）",["バイオ","公式の経歴"],"Biography","大学の公式サイトにある、コーチや選手の紹介文。これまでの経歴、成績、指導の考え方などが書かれています。",null,"j-schools",0],
 ["roster","ロスター",["ロスター"],"Roster（登録選手名簿）","チームに登録されている選手の一覧。大学の公式サイトに、学年・ポジション・出身地・出身校などと一緒に公開されます。このサイトの名鑑は、各大学の公式ロスターをもとにしています。","roster","j-people",0],
 ["elig","出場資格",["出場資格","エリジビリティ"],"Eligibility","NCAAの試合に出るための条件。高校の成績（学業）と、プロとしての活動がないこと（アマチュア）などが審査されます。何年プレーできるかのルールも含みます。","intlpage","g-elig",1],
 ["ec","NCAA Eligibility Center",["Eligibility Center","エリジビリティセンター"],"NCAA Eligibility Center（資格審査センター）","D1・D2でプレーしたい人の、学業とアマチュアの資格を審査するNCAAの窓口。留学生も登録が必要です。","reg","g-elig",1],
 ["core","コア科目",["コア科目","コア16単位"],"Core Courses","出場資格の審査で数える、英語・数学・理科・社会などの主要科目。D1・D2では、高校で決められた数のコア科目を修める必要があります。","cbsa","g-elig",1],
 ["gpa","GPA",["GPA"],"Grade Point Average（成績の平均値）","成績を4点満点などの数字にして平均したもの。NCAAの出場資格や大学の入学審査で使われます。","cbsa","g-elig",1],
 ["red","レッドシャツ",["レッドシャツ"],"Redshirt","試合に出ずに練習だけをして、プレーできる年数を先に延ばす、これまでの仕組み。D1・D2では、2027年秋以降の入学者から年齢をもとにした新しい出場ルールになり、この仕組みは使われなくなります。","age","g-elig",1],
 ["age","年齢ベースの出場ルール",["年齢ベース","5年ルール"],"Age-Based Eligibility","D1・D2が採用した新しい出場資格のルール。年齢と、フルタイムで入学した時期をもとに、プレーできる期間が決まります。","age","g-elig",1],
 ["amat","アマチュア規定",["アマチュア"],"Amateurism","プロ契約や、プロとしての報酬を受けていないことを確かめる審査。日本でプロチームと関わった経験がある人は、特に確認が必要です。","pre","g-elig",1],
 ["transfer","トランスファー（転校）",["トランスファー","転校"],"Transfer","在学中に別の大学へ移ること。NCAAでは、移る時期（ウィンドウ）や手続きにルールがあります。","four","g-transfer",1],
 ["portal","トランスファーポータル",["トランスファーポータル","ポータル"],"Transfer Portal","転校を希望する選手の名前を登録する、NCAAのデータベース。登録すると、ほかの大学のコーチが連絡できるようになります。","four","g-transfer",1],
 ["recruit","リクルート",["リクルート","リクルーティング"],"Recruiting","大学のコーチが選手を探して、入学をすすめる活動。NCAAでは、コーチが連絡してよい時期や方法がルールで決まっています。","cal","g-cal",2],
 ["cal","リクルートカレンダー",["リクルートカレンダー"],"Recruiting Calendar","コーチが選手と連絡・面会してよい時期を、競技ごとに定めたNCAAの予定表。","cal","g-cal",2],
 ["ov","公式訪問（オフィシャルビジット）",["公式訪問","オフィシャルビジット"],"Official Visit","大学の費用で、選手が大学を訪問すること。回数や時期にルールがあります。","visit","g-cal",2],
 ["offer","オファー",["オファー"],"Offer（奨学金オファー）","大学が選手に、奨学金や入部を正式に申し出ること。D1では、以前のNLI（入学意思の書類）が、書面の奨学金オファーに置き換わりました。","nli","g-cal",2],
 ["schol","運動部の奨学金",["スカラシップ","運動部の奨学金"],"Athletics Scholarship","運動部の選手に出る奨学金。D1・D2・NAIAにはあり、D3にはありません。全額のこともあれば、一部のこともあります。","saf","g-visa",2],
 ["nil","NIL",["NIL"],"Name, Image and Likeness（名前・肖像の利用）","選手が自分の名前や写真を使って、広告やSNSなどで収入を得ること。留学生は、学生ビザの就労の制限があるため、米国内での活動に注意が必要です。","tcu","g-nil",2],
 ["agent","エージェント",["エージェント"],"Agent","選手の代理人。D1に2026年8月以降に入学する人は、入学前にプロの代理人と契約しても、出場資格に影響しません。ほかの区分や、入学したあとの契約は、出場資格に関わることがあります。留学を手伝う会社を「エージェント」と呼ぶこともあります。","pre","g-elig",2],
 ["compl","コンプライアンス",["コンプライアンス"],"Compliance（規則の担当部署）","大学のAthleticsの中で、NCAAの規則が守られているかを確かめる部署。出場資格やリクルートの規則で迷ったら、ここに確認します。",null,"g-cal",2],
 ["f1","F-1ビザ",["F-1"],"F-1 Student Visa（学生ビザ）","米国の大学で学ぶ留学生のためのビザ。働ける範囲に制限があります。","cfr214","g-visa",3],
 ["i20","I-20",["I-20"],"Form I-20","入学が決まった大学が発行する書類。F-1ビザの申請に必要です。","cfr214","g-visa",3],
 ["cpt","CPT",["CPT"],"Curricular Practical Training","在学中に、学位の一部として認められた実習として働ける仕組み。大学の許可が必要です。","cfr214","g-work",3],
 ["opt","OPT",["OPT"],"Optional Practical Training","専攻に関わる分野で、主に卒業後に働ける仕組み。移民局（USCIS）の許可が必要です。","cfr214","g-work",3],
 ["naces","NACES",["NACES"],"National Association of Credential Evaluation Services","外国の学校の成績や単位を、米国の基準に置きかえて評価する機関の団体。WES、ECEなどが加盟しています。","intl","g-transfer",3],
 ["fr","Fr.（1年）",["Fr."],"Freshman","大学1年生。公式ロスターの学年の表記です。",null,null,4],
 ["so","So.（2年）",["So."],"Sophomore","大学2年生。",null,null,4],
 ["jr","Jr.（3年）",["Jr."],"Junior","大学3年生。",null,null,4],
 ["sr","Sr.（4年）",["Sr."],"Senior","大学4年生。",null,null,4],
 ["gr","Gr.（大学院生）",["Gr.","大学院生"],"Graduate Student","大学を卒業して大学院に在籍しながら、残りの出場期間でプレーしている選手。",null,null,4],
 ["rs","R-（レッドシャツの学年）",["R-Fr.","R-So.","R-Jr.","R-Sr.","RS"],"Redshirt","学年の前の「R-」は、レッドシャツの年があったことを示します（例：R-Fr.＝レッドシャツをした1年目）。",null,"g-elig",4],
 ["stats","スタッツ",["スタッツ"],"Statistics（個人成績）","出場試合数、得点などの個人の記録。このサイトでは、大学の公式サイトに載っている数字だけを、そのままの表記で載せています。",null,null,4],
 ["allam","オールアメリカン",["オールアメリカン"],"All-American","その年の全米で特に活躍した選手に贈られる表彰。競技ごとのコーチ協会などが選びます。",null,null,4],
 ["allconf","オールカンファレンス",["オールカンファレンス"],"All-Conference","カンファレンスの中で、その年に特に活躍した選手に贈られる表彰。",null,null,4],
 ["allacad","オールアカデミック",["オールアカデミック"],"All-Academic","競技の成績に加えて、学業成績も優れた選手に贈られる表彰。",null,null,4],
 ["gk","GK",["GK"],"Goalkeeper","サッカーなどのゴールキーパー。",null,null,5],
 ["df","DF",["DF"],"Defender","ディフェンダー（守備の選手）。",null,null,5],
 ["mf","MF",["MF"],"Midfielder","ミッドフィールダー（中盤の選手）。",null,null,5],
 ["fw","FW",["FW"],"Forward","フォワード（攻撃の選手）。",null,null,5],
 ["oh","OH",["OH","アウトサイドヒッター"],"Outside Hitter","バレーボールのアウトサイドヒッター。",null,null,5],
 ["mb","MB",["MB","ミドルブロッカー"],"Middle Blocker","バレーボールのミドルブロッカー。",null,null,5],
 ["rhp","RHP・LHP",["RHP","LHP"],"Right/Left-Handed Pitcher","野球の右投げ・左投げの投手。",null,null,5],
 ["inf","INF",["INF"],"Infielder","野球の内野手。",null,null,5]];
const GLK={};GLO.forEach(g=>GLK[g[0]]=g);
 
if(typeof CONFX!=="undefined")Object.entries(CONFX).forEach(([k,c])=>{const[dv,ab]=k.split("|");const key="cf:"+k;
 const g=[key,ab,[ab],c.full||ab,[c.region?`加盟校の多くは${c.region}にあります。`:"",c.members?`加盟校は${c.members}校。`:"",c.note||""].filter(Boolean).join("")||`${DIVJ[dv]||""}のカンファレンス。`,c.url?[`${c.full||ab} 公式サイト`,c.url]:null,null,6,dv];
 GLO.push(g);GLK[key]=g});
 
const GLM=new Map();GLO.forEach(g=>g[2].forEach(w=>{const a=GLM.get(w)||[];if(!a.includes(g[0]))a.push(g[0]);GLM.set(w,a)}));
const GLRE=new RegExp(`(?<![A-Za-z0-9\\-])(${[...GLM.keys()].sort((a,b)=>b.length-a.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})(?![A-Za-z0-9])`,"g");
 
const glNum=s=>String(s).replace(/(\d)(?=[年月日人校回位歳倍割%か種章])/g,"$1\u2060");
const glSrc=s=>{if(!s)return null;if(Array.isArray(s))return s;return GSRC[s]||null};

 
const GL_SKIP=".cm-m,.kv7-eb,.kv7-st,.hs7-q,a,button,svg,input,textarea,select,script,style,h1,.gl,.glp,#hdr,nav,.ticker,.stt table,label,.pg,code,.chips,.seg,title,.tbx svg,.ftr";
const GL_BLOCK="p,li,dd,dt,td,h2,h3,h4,figcaption,.card,section,div";
const GL_OPEN="（(「『【［",GL_CLOSE="）)」』】］、。，,.：:";
 
function glNb(t,d){let n=d<0?t.previousSibling:t.nextSibling,x="";while(n&&x.length<8){const c=n.nodeName==="WBR"?"":n.textContent||"";x=d<0?c+x:x+c;n=d<0?n.previousSibling:n.nextSibling}return d<0?x.slice(-8):x.slice(0,8)}
function glAnnotate(root){if(!root)return;const seen=new WeakMap(),tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||!n.data.trim()||p.closest(GL_SKIP))return NodeFilter.FILTER_REJECT;GLRE.lastIndex=0;return GLRE.test(n.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];let n;while((n=tw.nextNode()))L.push(n);
 for(const t of L){const blk=t.parentElement.closest(GL_BLOCK)||root;let used=seen.get(blk);if(!used){used=new Set();seen.set(blk,used)}
  const s=t.data;let m,last=0,out=null;GLRE.lastIndex=0;
  while((m=GLRE.exec(s))){const keys=GLM.get(m[1]);const id=keys.join(" ");if(used.has(id))continue;
    
   if(/^[A-Z][a-z]+$/.test(m[1])&&keys.every(k=>/^cf:/.test(k))&&(/[A-Za-z][\s\u2060]+$/.test(glNb(t,-1)+s.slice(0,m.index))||/^[\s\u2060]+[A-Za-z]/.test(s.slice(m.index+m[1].length)+glNb(t,1))))continue;
   used.add(id);
   out=out||document.createDocumentFragment();
    
   let i0=m.index,i1=m.index+m[1].length;while(i0>last&&GL_OPEN.includes(s[i0-1]))i0--;while(i1<s.length&&GL_CLOSE.includes(s[i1]))i1++;
   if(i0>last)out.append(s.slice(last,i0));
   const b=document.createElement("button");b.type="button";b.className="gl";b.dataset.gl=id;b.textContent=m[1];b.setAttribute("aria-haspopup","dialog");
   if(i0<m.index||i1>m.index+m[1].length){const w=document.createElement("span");w.className="glw";w.append(s.slice(i0,m.index),b,s.slice(m.index+m[1].length,i1));out.append(w)}else out.append(b);last=i1}
  if(out){if(last<s.length)out.append(s.slice(last));const bs=[...out.querySelectorAll(".gl")];t.replaceWith(out);bs.forEach(glGlue)}}}
 
function glGlue(b){if(b.parentElement.classList.contains("glw"))return;let p=b.previousSibling,q=b.nextSibling;const pre=[],post=[];
 while(p&&p.nodeName==="WBR"){pre.push(p);p=p.previousSibling}let o="";if(p&&p.nodeType===3){let i=p.data.length;while(i>0&&GL_OPEN.includes(p.data[i-1]))i--;o=p.data.slice(i);if(o)p.data=p.data.slice(0,i)}
 while(q&&q.nodeName==="WBR"){post.push(q);q=q.nextSibling}let c="";if(q&&q.nodeType===3){let i=0;while(i<q.data.length&&GL_CLOSE.includes(q.data[i]))i++;c=q.data.slice(0,i);if(c)q.data=q.data.slice(i)}
 if(!o&&!c)return;const w=document.createElement("span");w.className="glw";b.replaceWith(w);if(o){pre.forEach(x=>x.remove());w.append(o)}w.append(b);if(c){post.forEach(x=>x.remove());w.append(c)}}
 
let GLQ=new Set(),GLT=0;const glIdle=window.requestIdleCallback||(f=>setTimeout(f,60));
function glQueue(el){if(!el)return;GLQ.add(el);if(GLT)return;GLT=1;glIdle(()=>{GLT=0;const L=[...GLQ];GLQ.clear();GLMO.disconnect();L.forEach(e=>{if(e.isConnected)glAnnotate(e)});glWatch()},{timeout:400})}
const GLMO=new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes){if(a.nodeType===1&&!a.classList.contains("gl")&&!a.classList.contains("glp"))glQueue(a.closest&&a.closest(GL_BLOCK)||a)}});
function glWatch(){["#main","#pdlg"].forEach(s=>{const e=document.querySelector(s);if(e)GLMO.observe(e,{childList:true,subtree:true})})}

 
function glCard(k,full){const g=GLK[k];if(!g)return"";const s=glSrc(g[5]);
 return`<div class="glc"><p class="glk">${GLC[g[7]]}${g[8]?`・${DIVJ[g[8]]}`:""}</p><p class="glt">${g[1]}</p>${g[3]&&g[3]!==g[1]?`<p class="glf">${g[3]}</p>`:""}<p class="gld">${glNum(g[4])}</p>
 ${s?`<p class="gls">出典：<a href="${s[1]}" target="_blank" rel="noopener">${glNum(s[0])}</a></p>`:""}${g[6]&&!full?`<button class="glgo" data-go="${g[6]}">くわしいページへ ›</button>`:""}</div>`}
let GLP=null;
function glKeys(raw){if(GLK[raw])return[raw];const T=raw.split(" "),R=[];let c="";for(const t of T){c=c?c+" "+t:t;if(GLK[c]){R.push(c);c=""}}return R}
function glShow(btn){if(!GLP){GLP=document.createElement("div");GLP.className="glp";GLP.id="glp";GLP.setAttribute("popover","auto");GLP.setAttribute("role","dialog");GLP.setAttribute("aria-label","用語の解説");document.body.append(GLP)}
 const ks=glKeys(btn.dataset.gl);GLP.innerHTML=`<button class="glx" aria-label="用語の説明を閉じる" title="閉じる" popovertarget="glp" popovertargetaction="hide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${ks.map(k=>glCard(k)).join("")}<button class="glall" data-go="g-terms">用語集をすべて見る</button>`;
 try{GLP.showPopover()}catch(e){GLP.style.display="block"}if(typeof phrases==="function")phrases(GLP);
 const r=btn.getBoundingClientRect(),W=innerWidth,H=innerHeight,pw=Math.min(340,W-24);GLP.style.width=pw+"px";
 if(W<600){GLP.classList.add("sheet");GLP.style.left="";GLP.style.top=""}else{GLP.classList.remove("sheet");const ph=GLP.offsetHeight;let x=Math.min(Math.max(12,r.left+r.width/2-pw/2),W-pw-12),y=r.bottom+8;if(y+ph>H-12)y=Math.max(12,r.top-ph-8);GLP.style.left=x+"px";GLP.style.top=y+"px"}
 GLP.querySelector(".glx").focus({preventScroll:true})}
document.addEventListener("click",e=>{const b=e.target.closest(".gl");if(b){e.preventDefault();e.stopPropagation();glShow(b);return}
 const go=e.target.closest(".glp [data-go]");if(go){try{GLP.hidePopover()}catch(x){}const d=$("#pdlg");if(d&&d.open)d.close()}},true);

 
VIEWS["g-terms"]=()=>`<p class="chn">進学ガイド</p><h1 class="ch1">わからない言葉は、ここで確かめる</h1>
 <p class="body">NCAAや米国の大学スポーツの専門用語を、日本語で短く説明しました。サイトの中で<button type="button" class="gl" data-gl="roster">点線の下線</button>がついた言葉は、押すとその場で説明が出ます。出典は、NCAAなどの公式の資料や、各カンファレンスの公式サイトです。</p>
 <div class="pctl"><label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input id="gq" type="search" placeholder="用語・略語で探す（例：D2、ロスター、SEC）" aria-label="用語・略語で探す" autocomplete="off"></label>
 <div class="chips" role="group" aria-label="分類">${["すべて",...GLC].map((c,i)=>`<button aria-pressed="${i===0}" data-gc="${i-1}">${c}</button>`).join("")}</div></div>
 <div id="glist">${GLC.map((c,i)=>{const L=GLO.filter(g=>g[7]===i);return L.length?`<section class="gsec" data-gc="${i}"><h2>${c}<span class="h2n">${L.length}</span></h2><div class="ggrid">${L.map(g=>`<article class="gterm" id="t-${g[0].replace(/\W/g,"_")}" data-s="${(g[1]+" "+g[2].join(" ")+" "+g[3]+" "+g[4]).toLowerCase().replace(/"/g,"")}">${glCard(g[0],1)}${g[6]?`<button class="glgo" data-go="${g[6]}">くわしいページへ ›</button>`:""}</article>`).join("")}</div></section>`:""}).join("")}</div>
 <p class="mut2" id="gnone" hidden>見つかりませんでした。別の言葉で探してください。</p>
 ${nextBtn()}`;
let GLF={q:"",c:-1};
function glFilter(){let any=0;document.querySelectorAll("#glist .gsec").forEach(s=>{let n=0;s.querySelectorAll(".gterm").forEach(t=>{const ok=(!GLF.q||t.dataset.s.includes(GLF.q))&&(GLF.c<0||+s.dataset.gc===GLF.c);t.hidden=!ok;n+=ok});s.hidden=!n;any+=n});$("#gnone").hidden=!!any}
function glSetup(){if(!$("#glist"))return;let t=0;$("#gq").addEventListener("input",e=>{clearTimeout(t);t=setTimeout(()=>{GLF.q=e.target.value.trim().toLowerCase();glFilter()},120)});GLF={q:"",c:-1}}
document.addEventListener("click",e=>{const c=e.target.closest("[data-gc]");if(c&&c.tagName==="BUTTON"){GLF.c=+c.dataset.gc;c.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===c));glFilter()}});
glWatch();



const QS={
 me:"わたしは、いつ何をすればいい？",
 "me-years":"あと何年、プレーできる？",
 "g-start":"アメリカのスポーツ留学とは？",
 "g-tryout":"アメリカの大学に、トライアウトはある？",
 "g-trouble":"留学がうまくいかないとき",
 "g-life":"アメリカの大学で、どんな生活をする？",
 "g-camp":"短期のスポーツ留学は、どうやって行く？",
 "g-major":"アメリカの大学で、スポーツを学ぶには？",
 "g-late":"高校を卒業したあとでも、スポーツ留学できる？",
 "g-compare":"スポーツ留学と日本の大学、何がちがう？",
 "g-offer":"奨学金のオファーが来たら、何を確かめる？",
 "g-drug":"いつもの薬やサプリを、アメリカでも飲んでいい？",
 "g-call":"コーチとのオンライン面談、何を話す？",
 "g-docs":"英文の成績証明書は、どうやって用意する？",
 "g-engup":"英語の点数が足りないとき、どうする？",
 "g-area":"アメリカの、どの地域に行く？",
 "g-visit":"大学の見学は、だれがお金を払う？",
 "g-ivy":"アイビーリーグなどの難関大学",
 "g-junior":"中学生のうちにできること",
 "g-women":"女子選手のスポーツ留学",
 "g-depart":"合格してから、渡米するまで",
 "g-agent":"スポーツ留学に、エージェントは必要？",
 "g-after":"卒業したあと、どうなる？",
 "g-hs":"高校からアメリカに行って、スポーツはできる？",
 "g-choose":"アメリカの大学は、どうやって選ぶ？",
 "g-teach":"生徒に「アメリカで競技を続けたい」と言われたら",
 "g-apply":"アメリカの大学に、どうやって出願する？",
 "g-care":"けがをしたら、治療費はだれが払う？",
 "g-video":"コーチに送る動画は、どう作る？",
 "g-week":"大学の選手は、どんな1週間を送る？",
 "g-reg":"NCAAへの登録は、どうやってする？",
 "g-mail":"コーチへの英語のメール、どう書く？",
 "g-naia":"NAIAとは？ NCAAと何がちがう？",
 "g-juco":"アメリカの短大から、NCAAの大学に進める？",
 "g-suisen":"アメリカの大学に、スポーツ推薦で入れる？",
 "g-parent":"保護者が、はじめに確かめること",
 "g-eng":"英語は、どのくらい必要？",
 "g-road":"進学までに、いつ何をする？",
 "g-elig":"試合に出るための条件は？",
 "g-cal":"コーチと話せるのは、いつから？",
 "g-div":"D1・D2・D3は、何が違う？",
 "g-transfer":"日本の大学からでも行ける？",
 "g-visa":"学生ビザで、何ができる？",
 "g-work":"学生ビザで、どんな仕事ならできる？",
 "g-nil":"留学生がNILをするとき、何に気をつける？",
 "g-faq":"スポーツ留学で、よくある質問は？",
 "g-terms":"この言葉、どういう意味？",
 "c-about":"「Nスポ留学」は、どんなサイト？",
 "c-index":"どこに、何が書いてある？",
 "c-team":"だれが作って、だれが監修している？",
 "m-aid":"奨学金は、どこまで出る？",
 "m-pay":"大学やNILから、お金はもらえる？",
 "m-calc":"自分で払うのは、いくら？",
 "m-save":"アメリカ留学の費用を、おさえるには？",
 "m-jpaid":"日本の奨学金で、アメリカの大学に行ける？",
 "m-cost":"大学ごとの学費は、いくら？",
 sp:"種目ごとに、留学生はどれくらい？",
 "j-people":"どんな先輩がいる？",
 "j-map":"先輩は、日本のどこから来た？",
 "me-board":"いま、何をすればいい？",
 "j-careers":"選手のほかに、どんな道がある？",
 "j-staff":"アメリカの大学で働く日本出身の人は？",
 "j-orgs":"どの高校・クラブから、NCAAに進んだ？",
 "j-pros":"NCAAから、プロや日本代表になった先輩はいる？",
 "j-track":"先輩は、どんな道を通ってきた？",
 "j-schools":"先輩は、どの大学にいる？",
 "j-japan":"日本出身の選手は、何人いる？",
 "j-asia":"アジアからは、何人来ている？",
 "l-top":"留学先で、何が壁になる？",
 "l-model":"新しい環境に、どう慣れていく？",
 "l-cope":"今日から、何を準備できる？",
 "l-papers":"どの研究をもとにした？",
 "l-time":"アメリカの大学は、日本と何時間ちがう？",
 "u-news":"いま、何が起きている？",
 "u-rules":"これから、規則はどう変わる？",
 "u-log":"このサイトは、いつ何を更新した？",
 "d-growth":"留学生は、どれくらい増えた？",
 "d-sports":"留学生が多い種目は？",
 "d-rookies":"1年生では、どうなっている？",
 "d-world":"留学生は、どの国から来ている？",
 "d-rules":"規則が変わると、何が起きる？",
 "d-top":"トップの選手では、どうなっている？",
 "d-cap":"20%の上限は、どのチームに効く？",
 "b-now":"20%法案は、いまどうなっている？",
 "b-timeline":"どんな経緯で、ここまで来た？",
 "b-outlook":"これから、どうなる？",
 "c-facts":"よく聞く話は、本当？",
 "c-method":"データは、どう調べた？",
 "s-list":"何を出典にした？",
 "c-terms":"使う前に、知っておくことは？",
 "c-privacy":"入れた情報は、どう扱われる？",
 "c-remove":"載っている情報を、消してほしいときは？"};
 
const ANS=new Set(["g-div","g-transfer","j-people","j-pros","j-careers","j-staff","j-map","j-orgs","j-track","j-schools","j-japan","j-asia","l-model","d-growth","d-sports","d-rookies","d-world","d-rules","d-top","d-cap","b-now"]);
function nameApply(p){if(!p||cur==="home")return;const r=RT[cur];if(!r)return;const G=GROUPS.find(g=>g.id===r.g),sport=cur.startsWith("sp-");
 const ey=p.querySelector(".chn");if(ey)ey.textContent=sport?G.jp:`${G.jp}｜${r.jp}`;
 const h=p.querySelector("h1");if(h&&QS[cur]){const old=h.textContent.replace(/\s+/g," ").trim(),oldH=h.innerHTML.trim();h.textContent=QS[cur];
   
  if(ANS.has(cur)&&old&&old!==QS[cur])h.insertAdjacentHTML("afterend",`<p class="ans"><b>答え</b><span>${oldH}</span></p>`)}
  
 p.querySelectorAll("nav.pn button[data-go]").forEach(b=>{const t=RT[b.dataset.go];if(!t)return;const sm=b.querySelector("small"),lab=sm?sm.outerHTML:"",tg=GROUPS.find(g=>g.id===t.g);
  b.innerHTML=lab+(t.g===r.g||b.dataset.go==="home"?t.jp:`${tg.jp}：${t.jp}`)})}

 
 
const jNorm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const JKEY=new Map();
function jKey(a){let k=JKEY.get(a);if(k)return k;const t=typeof TRK!=="undefined"?TRK[ATH.indexOf(a)]:null;const x=[a.n,a.ja,a.s,a.c,a.sp,a.h,a.js,a.ps];
 if(t){(t.o||[]).forEach(i=>{const o=JO[i];if(o)x.push(o[0],o[1],o[3],o[4])});(t.p||[]).forEach(i=>{const o=PSI[i];if(o)x.push(o[0],o[1])});if(t.h)x.push(t.h[0],t.h[4])}
 if(typeof SCHX!=="undefined"&&typeof ASCH!=="undefined"){const s=SCHX[ASCH[a.i]];if(s)x.push(s.nm,s.ja,s.st,uniText(s.nm,[s.ci,s.st].filter(Boolean).join(", ")))}
 k=jNorm(x.filter(Boolean).join(" "));JKEY.set(a,k);return k}
if(typeof jFilter==="function"){jFilter=function(){const q=jNorm(JF.q.trim());const F=W=>ATHS.filter(a=>(!JF.d||a.d===JF.d)&&(!JF.x||a.x===JF.x)&&(!JF.sp||(JF.sp==="他"?!JTOP.includes(a.sp):a.sp===JF.sp))&&(!JF.cur||a.st==="cur")&&W.every(w=>jKey(a).includes(w)));const L=F(q?q.split(/\s+/):[]);if(L.length||!q)return L;
  const N=uniNorm(q).map(jNorm);return N.length?F(N):L}}

 
(()=>{const d=document.getElementById("pdlg");if(!d)return;let pushed=false;
 new MutationObserver(()=>{if(d.open&&!pushed){pushed=true;try{history.pushState({dlg:1},"",location.href)}catch(e){}}}).observe(d,{attributes:true,attributeFilter:["open"]});
 d.addEventListener("close",()=>{if(pushed){pushed=false;if(history.state&&history.state.dlg){try{history.back()}catch(e){}}}});
 addEventListener("popstate",()=>{if(d.open&&pushed){pushed=false;if(typeof jClose==="function")jClose();else d.close()}});
 addEventListener("hashchange",()=>{if(d.open){pushed=false;d.close()}const g=document.getElementById("glp");if(g){try{g.hidePopover()}catch(e){}}});
})();

 
(()=>{const set=()=>{const h=document.getElementById("hdr");if(h)document.documentElement.style.setProperty("--hdrh",h.getBoundingClientRect().height+"px")};
 addEventListener("resize",set,{passive:true});addEventListener("hashchange",()=>setTimeout(set,50));setTimeout(set,300);setTimeout(set,1200)})();

 
document.addEventListener("click",e=>{if(!e.target.closest("[data-gcjump]"))return;const t=$("#gc-h");if(!t)return;const hd=$("#hdr");scrollTo({top:t.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:0)-12,behavior:MOT()?"smooth":"auto"})});

 
function glueInline(root){if(!root||!root.querySelectorAll)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];let n;while((n=w.nextNode()))L.push(n);
 L.forEach(t=>{const p=t.previousSibling,nx=t.nextSibling,v=t.nodeValue;if(!t.parentNode||t.parentNode.closest&&t.parentNode.closest("svg,script,style,.nw"))return;
  if(p&&p.nodeType===1&&p.tagName!=="BR"&&p.textContent.length<=10&&(/^[。、）」』，．]/.test(v)||p.classList&&p.classList.contains("gl")&&/^[校人年月日回位種]/.test(v))&&getComputedStyle(p).display.startsWith("inline")){const s=document.createElement("span");s.className="nw";p.replaceWith(s);s.appendChild(p);const m=(v.match(/^[。、）」』，．]+/)||[v[0]])[0];s.appendChild(document.createTextNode(m));t.nodeValue=v.slice(m.length)}
  else if(nx&&nx.nodeType===1&&nx.classList&&nx.classList.contains("gl")&&/[翌各全同両約計]$/.test(t.nodeValue)){const s=document.createElement("span");s.className="nw";const c=t.nodeValue.slice(-1);t.nodeValue=t.nodeValue.slice(0,-1);nx.replaceWith(s);s.appendChild(document.createTextNode(c));s.appendChild(nx)}})}
if(typeof phrases==="function"){const _ph=phrases;phrases=function(r){_ph(r);try{glueInline(r)}catch(e){}}}
if(typeof glAnnotate==="function"){const _ga=glAnnotate;glAnnotate=function(r){_ga(r);try{glueInline(r)}catch(e){}}}

 
function glueCodes(root){if(!root||!root.querySelectorAll)return;const RE=/(?<![A-Za-z0-9])(?:[A-Z]{1,4}-\d{1,4}[A-Z]?|[A-Z]\.[A-Z]\.\s\d{1,5})(?![A-Za-z0-9])/g;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest("svg,script,style,.nw,input,textarea,select"))return NodeFilter.FILTER_REJECT;RE.lastIndex=0;return RE.test(n.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];let n;while((n=w.nextNode()))L.push(n);
 L.forEach(t=>{const s=t.data,f=document.createDocumentFragment();let last=0,m;RE.lastIndex=0;while((m=RE.exec(s))){if(m.index>last)f.append(s.slice(last,m.index));const sp=document.createElement("span");sp.className="nw nokp";sp.textContent=m[0];f.append(sp);last=m.index+m[0].length}if(last<s.length)f.append(s.slice(last));t.replaceWith(f)})}
if(typeof phrases==="function"){const _ph2=phrases;phrases=function(r){try{glueCodes(r)}catch(e){}_ph2(r)}}
if(typeof glAnnotate==="function"){const _ga2=glAnnotate;glAnnotate=function(r){try{glueCodes(r)}catch(e){}_ga2(r)}}



const UK_ST="AL|Alabama|アラバマ,AK|Alaska|アラスカ,AZ|Arizona|アリゾナ,AR|Arkansas|アーカンソー,CA|California|カリフォルニア,CO|Colorado|コロラド,CT|Connecticut|コネチカット,DE|Delaware|デラウェア,FL|Florida|フロリダ,GA|Georgia|ジョージア,HI|Hawaii|ハワイ,ID|Idaho|アイダホ,IL|Illinois|イリノイ,IN|Indiana|インディアナ,IA|Iowa|アイオワ,KS|Kansas|カンザス,KY|Kentucky|ケンタッキー,LA|Louisiana|ルイジアナ,ME|Maine|メイン,MD|Maryland|メリーランド,MA|Massachusetts|マサチューセッツ,MI|Michigan|ミシガン,MN|Minnesota|ミネソタ,MS|Mississippi|ミシシッピ,MO|Missouri|ミズーリ,MT|Montana|モンタナ,NE|Nebraska|ネブラスカ,NV|Nevada|ネバダ,NH|New Hampshire|ニューハンプシャー,NJ|New Jersey|ニュージャージー,NM|New Mexico|ニューメキシコ,NY|New York|ニューヨーク,NC|North Carolina|ノースカロライナ カロライナ,ND|North Dakota|ノースダコタ ダコタ,OH|Ohio|オハイオ,OK|Oklahoma|オクラホマ,OR|Oregon|オレゴン,PA|Pennsylvania|ペンシルベニア,RI|Rhode Island|ロードアイランド,SC|South Carolina|サウスカロライナ カロライナ,SD|South Dakota|サウスダコタ ダコタ,TN|Tennessee|テネシー,TX|Texas|テキサス,UT|Utah|ユタ,VT|Vermont|バーモント,VA|Virginia|バージニア,WA|Washington|ワシントン,WV|West Virginia|ウェストバージニア,WI|Wisconsin|ウィスコンシン,WY|Wyoming|ワイオミング".split(",").map(x=>x.split("|"));
const UK_W="Southern California|南カリフォルニア サザンカリフォルニア,Los Angeles|ロサンゼルス,San Diego|サンディエゴ,San Francisco|サンフランシスコ,San Jose|サンノゼ,Las Vegas|ラスベガス,New Orleans|ニューオーリンズ,New England|ニューイングランド,Long Beach|ロングビーチ,Long Island|ロングアイランド,Santa Barbara|サンタバーバラ,Santa Clara|サンタクララ,Santa Cruz|サンタクルーズ,Santa Monica|サンタモニカ,Holy Cross|ホーリークロス,Notre Dame|ノートルダム,Wake Forest|ウェイクフォレスト,Boston|ボストン,Chicago|シカゴ,Dallas|ダラス,Houston|ヒューストン,Austin|オースティン,Miami|マイアミ,Denver|デンバー,Seattle|シアトル,Portland|ポートランド,Buffalo|バッファロー,Cincinnati|シンシナティ,Cleveland|クリーブランド,Columbus|コロンバス,Memphis|メンフィス,Milwaukee|ミルウォーキー,Pittsburgh|ピッツバーグ,Philadelphia|フィラデルフィア,Phoenix|フェニックス,Sacramento|サクラメント,Fresno|フレズノ,Irvine|アーバイン,Davis|デービス,Berkeley|バークレー,Riverside|リバーサイド,Fullerton|フラトン,Northridge|ノースリッジ,Monterey|モントレー,Bakersfield|ベーカーズフィールド,Honolulu|ホノルル,Hilo|ヒロ,Manoa|マノア,Tampa|タンパ,Orlando|オーランド,Jacksonville|ジャクソンビル,Charlotte|シャーロット,Greensboro|グリーンズボロ,Wilmington|ウィルミントン,Charleston|チャールストン,Richmond|リッチモンド,Louisville|ルイビル,Knoxville|ノックスビル,Nashville|ナッシュビル,Birmingham|バーミングハム,Tulsa|タルサ,Omaha|オマハ,Lincoln|リンカーン,Madison|マディソン,Rochester|ロチェスター,Syracuse|シラキュース,Albany|オールバニー,Brooklyn|ブルックリン,Akron|アクロン,Dayton|デイトン,Toledo|トレド,Boise|ボイシ,Spokane|スポケーン,Tacoma|タコマ,Atlanta|アトランタ,Baltimore|ボルティモア,Salem|セーラム,Springfield|スプリングフィールド,Stanford|スタンフォード,Harvard|ハーバード,Yale|イェール エール,Princeton|プリンストン,Columbia|コロンビア,Cornell|コーネル,Dartmouth|ダートマス,Brown|ブラウン,Duke|デューク,Rice|ライス,Vanderbilt|バンダービルト,Emory|エモリー,Tulane|テュレーン,Baylor|ベイラー,Purdue|パデュー,Clemson|クレムソン,Auburn|オーバーン,Gonzaga|ゴンザガ,Pepperdine|ペパーダイン,Creighton|クレイトン,Marquette|マーケット,Butler|バトラー,Villanova|ビラノバ,Georgetown|ジョージタウン,George Washington|ジョージワシントン,George Mason|ジョージメイソン,Northwestern|ノースウェスタン,Northeastern|ノースイースタン,Rutgers|ラトガース,Drexel|ドレクセル,Temple|テンプル,Fordham|フォーダム,Hofstra|ホフストラ,Seton Hall|シートンホール,Xavier|ゼイビア,Loyola|ロヨラ,Bucknell|バックネル,Colgate|コルゲート,Lehigh|リーハイ,Lafayette|ラファイエット,Davidson|デビッドソン,Wofford|ウォフォード,Furman|ファーマン,Elon|イーロン,Samford|サムフォード,Mercer|マーサー,Stetson|ステットソン,Troy|トロイ,Drake|ドレイク,Bradley|ブラッドリー,Valparaiso|バルパライソ,Concordia|コンコーディア,Wellesley|ウェルズリー,Smith|スミス,Mount Holyoke|マウントホリヨーク,Vassar|バッサー,Amherst|アマースト,Williams|ウィリアムズ,Middlebury|ミドルベリー,Wesleyan|ウェズリアン,Swarthmore|スワースモア,Haverford|ハバフォード,Pomona|ポモナ,Oberlin|オーバリン,Grinnell|グリネル,Wheaton|ウィートン,Babson|バブソン,Brandeis|ブランダイス,Tufts|タフツ,Emerson|エマーソン,Lindenwood|リンデンウッド,Keiser|カイザー,Barry|バリー,Lynn|リン,Rollins|ロリンズ,Queens|クイーンズ,Monroe|モンロー,Jefferson|ジェファーソン,Franklin|フランクリン,Jackson|ジャクソン,Liberty|リバティ,Radford|ラドフォード,Hampton|ハンプトン,Howard|ハワード,Marshall|マーシャル,Idaho State|アイダホステート,Utah Valley|ユタバレー,Pacific|パシフィック,Christian|クリスチャン,Baptist|バプテスト,Oxford|オックスフォード,Cambridge|ケンブリッジ".split(",").map(x=>x.split("|"));
const UK_A=[["california.{1,4}los angeles","UCLA"],["university of southern california","USC"],["massachusetts institute of technology","MIT"],["louisiana state","LSU"],["brigham young","BYU ブリガムヤング"],["texas christian","TCU"],["southern methodist","SMU サザンメソジスト"],["florida international","FIU"],["florida atlantic","FAU"],["virginia commonwealth","VCU"],["central florida","UCF"],["california.{1,4}san diego","UCSD"],["california.{1,4}santa barbara","UCSB"],["california.{1,4}irvine","UCI"],["california.{1,4}berkeley","UCB"]];
 
const UK_R=[...UK_ST.map(([a,e,k])=>[new RegExp(`\\b${e}\\b`,"i"),k,new RegExp(`(^|,\\s*)${a}$`)]),...UK_W.map(([e,k])=>[new RegExp(`\\b${e}\\b`,"i"),k])];const UK_N=UK_A.map(([e,k])=>[new RegExp(e,"i"),k]);
const UK_C=new Map();
function uniText(n,loc=""){const id=n+"|"+loc;let t=UK_C.get(id);if(t)return t;const s=n+" "+loc;
  
 const K=UK_R.filter(([r,k,a])=>(r.test(k==="バージニア"?s.replace(/West Virginia/gi,""):s)||(a&&a.test(loc.trim())))).map(x=>x[1]).concat(UK_N.filter(([r])=>r.test(n)).map(x=>x[1]));
 t=(" "+s+" "+K.join(" ")).toLowerCase();UK_C.set(id,t);return t}
const uniNorm=q=>q.normalize("NFKC").trim().toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60)).replace(/ヴァ/g,"バ").replace(/[・･]/g,"").replace(/(州立)?(大学|カレッジ)/g," ").split(/\s+/).map(t=>t.replace(/(州立|州|校)$/,"")).filter(Boolean);
const uniHit=(q,n,loc="")=>{const x=uniText(n,loc);return uniNorm(q).every(t=>x.includes(/^([ァ-ヶー]+|[a-z]{1,4})$/.test(t)?" "+t:t))};  



const UNI_SKIP="a,button,svg,input,textarea,select,script,style,h1,#pdn,.pdh,.unf,.ucm,.glfx,.unlead,.gl,.unl,.glp,#hdr,nav,.ticker,label,code,.chips,.seg,title,.ftr,.kv7-eb,.kv7-st,.hs7-q,.nouni";
let UNIRE=null;
function uniRe(){if(UNIRE)return UNIRE;const ks=Object.keys(typeof UNIM!=="undefined"?UNIM:{});if(!ks.length)return null;
 UNIRE=new RegExp(`(?<![A-Za-z0-9\\-'’&])(${ks.sort((a,b)=>b.length-a.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"[ \\u00a0]")).join("|")})(?![A-Za-z0-9\\-])`,"g");return UNIRE}
 
document.addEventListener("pointerover",e=>{const b=e.target.closest&&e.target.closest("button.unl[data-uni]");if(!b||b.title||e.pointerType==="touch")return;const u=UNIX[b.dataset.uni];if(u)b.title=`${u.n}の概要`});
function uniBtn(w,v){const b=document.createElement("button");b.type="button";
 if(v[0]==="c"){b.className="gl";b.dataset.gl=v.slice(2);b.setAttribute("aria-haspopup","dialog")}
 else{b.className="unl";b.dataset.uni=v.slice(2);b.setAttribute("aria-haspopup","dialog")}
 b.textContent=w;return b}
 
const UNICR={};function uniMap(c){if(UNICR[c])return UNICR[c];const cm=c&&typeof UNIC!=="undefined"&&UNIC[c];if(!cm){UNICR[c]=[uniRe(),UNIM];return UNICR[c]}
 const M=Object.assign({},UNIM,cm);UNICR[c]=[new RegExp(`(?<![A-Za-z0-9\\-'’&])(${Object.keys(M).sort((a,b)=>b.length-a.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"[ \\u00a0]")).join("|")})(?![A-Za-z0-9\\-])`,"g"),M];return UNICR[c]}
function uniAnnotate(root){if(!uniRe()||!root||!root.querySelectorAll)return;
 const cur=typeof DCUR!=="undefined"&&DCUR?DCUR:null;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||!/[A-Za-z大]/.test(n.data)||p.closest(UNI_SKIP))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
 const L=[];let n;while((n=tw.nextNode()))L.push(n);
 for(const t of L){const cx=t.parentElement.closest("[data-uctx]"),[re,MM]=uniMap(cx?cx.dataset.uctx:"");
  const s=t.data,map=[];let x="";for(let i=0;i<s.length;i++){if(s[i]!=="\u2060"){map.push(i);x+=s[i]}}map.push(s.length);
  re.lastIndex=0;let m,last=0,out=null;
  while((m=re.exec(x))){const w=m[1].replace(/\u00a0/g," "),v=MM[w];if(!v)continue;
    
   if(cur&&v[0]==="u"){const u=UNIX[v.slice(2)];if(u&&((cur.k==="s"&&u.sk===cur.id)||(cur.k==="u"&&v.slice(2)===cur.id)))continue}
   const a=map[m.index],b=map[m.index+m[1].length];out=out||document.createDocumentFragment();if(a>last)out.append(s.slice(last,a));out.append(uniBtn(s.slice(a,b).replace(/\u2060/g,""),v));last=b}
  if(out){if(last<s.length)out.append(s.slice(last));t.replaceWith(out)}}}
 
if(typeof phrases==="function"){const _p0=phrases;phrases=function(r){try{uniAnnotate(r)}catch(e){}_p0(r)}}
if(typeof glAnnotate==="function"){const _g0=glAnnotate;glAnnotate=function(r){try{uniAnnotate(r)}catch(e){}_g0(r)}}

 
const uniHost=u=>u.replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/$/,"");
function uniFacts(u){const R=[["愛称（チーム名）",u.nk],["所属",u.as],["カンファレンス",u.cf?(u.cfk?`<button type="button" class="gl" data-gl="${u.cfk}">${u.cf}</button>`:u.cf):""],
 ["大学の対抗戦の競技",u.tm?`${u.tm}競技`:""],["体育局長（アスレティック・ディレクター）",u.ad],
 ["おもな会場",(u.ven||[]).map(v=>`<span class="uvn"><small>${v[0]}</small>${v[1]}</span>`).join("")],
 ["所在地",u.loc],["創立",u.est?`${u.est}年`:""],["種類",u.ty],["学生数",u.enr?`約${Number(u.enr).toLocaleString("ja-JP")}人`:""],["スクールカラー",u.col],
 ["Athleticsの公式サイト",u.au?`<a href="${u.au}" target="_blank" rel="noopener">${uniHost(u.au)}</a>`:""]].filter(r=>r[1]);
 return`<dl class="pdl unf">${R.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`}
function uniLead(u){const p=[];if(u.end)return`<p class="unlead"><b>${u.end[0]}しました。</b>いまは、この大学の代表チームでプレーすることはできません（<a href="${u.end[1]}" target="_blank" rel="noopener">出典</a>）。</p>`;if(u.nk)p.push(`チーム名は「${u.nk}」`);if(u.as)p.push(`${u.as}${u.cf?`の${u.cfk?`<button type="button" class="gl" data-gl="${u.cfk}">${u.cf}</button>`:u.cf}`:""}に所属`);if(u.tm)p.push(`${u.tm}の競技で大学の代表チームを持っています`);
 return p.length?`<p class="unlead">${p.join("。").replace(/。(?=[^。]*$)/,"。")}。</p>`:""}
function uniSrc(u){const L=[];if(u.w)L.push(`<a href="${u.w}" target="_blank" rel="noopener">Wikipedia（英語版）${u.wt?`「${u.wt}」`:""}</a>`);if(u.au)L.push(`<a href="${u.au}" target="_blank" rel="noopener">Athleticsの公式サイト</a>`);
 return`<p class="pdf"><span>出典：${L.join("、")}（${u.ck?stDate(u.ck):"2026年12月"}に確認）。${u.sk?"所属・区分・公式サイトは、大学のAthleticsの公式サイトで確かめたものです。それ以外の項目は":"この画面の項目はすべて"}Wikipediaの記載によるもので、年によって変わります。最新の情報は大学の公式サイトで確かめてください。${u.w?`Wikipediaの部分は、英語版の記事の情報ボックス（<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ja" target="_blank" rel="noopener">CC BY-SA 4.0</a>）をもとに、運営者が抜き出して日本語にしたものです。`:""}</span></p>`}
 
 
function uniCost(k){const m=typeof MONEY_U!=="undefined"&&MONEY_U[k];if(!m)return"";const coa=m[8]||m[9];if(!coa)return"";
 const fx=typeof MC!=="undefined"&&MC.fx||150,Q=typeof mqStat==="function"?mqStat():null,[a,b,d]=typeof mqSeg==="function"?mqSeg(m):[m[4]||0,0,0];
 const rank=Q?Q.C.filter(x=>x>coa).length+1:0,pc=x=>(x/coa*100).toFixed(2)+"%",pos=x=>Q?(x/Q.max*100).toFixed(2)+"%":"0";
 const seg=[["s1","学費と諸費用（州外の学生）",a],["s2","寮と食事（学内）",b],["s3",m[8]?"教科書・生活費など":"教科書・住まい・生活費など（学外に住む場合）",d]].filter(x=>x[2]>0);
 return`<div class="uncost"><p class="th">1年間の費用（定価・${MONEY_META.cy}年度・米国教育省 IPEDS）</p><p><b>${usd(coa)}</b><span>約${yen(coa*fx)}（1ドル＝${fx}円の目安）。奨学金をもらう前の金額です。</span></p>
 <div class="uc-bar" aria-hidden="true">${seg.map(([c,,v])=>`<i class="${c}" style="width:${pc(v)}"></i>`).join("")}</div>
 <ul class="uc-leg">${seg.map(([c,t,v])=>`<li><i class="${c}"></i><span>${t}</span><b>${usd(v)}</b></li>`).join("")}</ul>
 ${Q?`<p class="th">${Q.n}校の中での位置</p><div class="uc-pos" aria-hidden="true">${Q.C.map(x=>`<i style="left:${pos(x)}"></i>`).join("")}<i class="md" style="left:${pos(Q.med)}"></i><b style="left:${pos(coa)}"></b></div>
 <div class="uc-ax" aria-hidden="true"><span>安い</span><span class="uc-k"><i class="me"></i>この大学<i class="md"></i>真ん中<i class="ot"></i>ほかの大学</span><span>高い</span></div>
 <p class="uc-rk">高いほうから <b>${rank}</b> 番目／${Q.n}校（真ん中は ${usd(Q.med)}）</p>`:""}
 ${m[10]!=null?`<p class="uc-gr">大学独自の奨学金：1年生の <b>${m[10]}%</b> が受け、平均 <b>${usd(m[11])}</b>（${MONEY_META.ay}年度。米国の学生をふくむ数字で、留学生や選手だけの数字ではありません）</p>`:""}
 <button type="button" class="lnk sm" data-mcuse="${k}">この大学で、自分で払う額を計算する</button></div>`}
 
const ENG_FL={r:"この点は目安（推奨）で、必ず満たす条件ではないと書かれています。",s:"合計点のほかに、技能（読む・聞く・話す・書く）ごとの点にも条件があります。",p:"看護・工学など、専攻によってはもっと高い点が必要です。",e:"英検も受け付けています（級は公式ページで確かめてください）。"};
function uniEng(k){const e=typeof ENG!=="undefined"&&ENG[k];if(!e)return"";const [st,ibt,ns,ie,de,cd,url,fl,ck]=e;
 const head=`<p class="th">英語力の条件（留学生が1年生で入学するとき）</p>`;
 const src=url?`<p class="eng-src">出典：<a href="${url}" target="_blank" rel="noopener">大学の公式ページ</a>（${stDate(ck)}に確認）。NCAAの出場資格ではなく、大学に入学するための条件です。点は年によって変わるので、出願の前に必ず確かめてください。</p>`:"";
 if(st==="x")return`<div class="uneng">${head}<p class="eng-na">大学の公式サイトで、最低点を確かめられませんでした（${stDate(ck)}）。出願の前に、大学の留学生の入試の担当（International Admissions）に確かめてください。</p></div>`;
 if(st==="n")return`<div class="uneng">${head}<p class="eng-na">${fl.includes("q")?"入学の条件として、英語の試験の点を求めていないと書かれています。入学したあとに、英語の力を測るテストがあることがあります。":"最低点の決まりはなく、ほかの書類と合わせて判断すると書かれています。"}</p>${src}</div>`;
 const f1=v=>v==null?null:(+v).toFixed(1);const C=[["TOEFL iBT",ibt,"0〜120"],["新しいTOEFL",f1(ns),"1〜6・2026年1月21日からの試験"],["IELTS",f1(ie),"0〜9"],["Duolingo",de,"10〜160"]].filter(c=>c[1]!=null);
 const N=[...fl].map(f=>ENG_FL[f]).filter(Boolean);if(cd)N.push("点が足りなくても、大学の英語の授業を受けることを条件に入学できる制度があります。");
 return`<div class="uneng">${head}<dl class="eng-g">${C.map(c=>`<div><dt>${c[0]}<small>${c[2]}</small></dt><dd>${c[1]}<span>以上</span></dd></div>`).join("")}</dl>${N.length?`<ul class="eng-n">${N.map(n=>`<li>${n}</li>`).join("")}</ul>`:""}${src}</div>`}
function uniBlock(sk){if(typeof UNIX==="undefined")return"";const k=Object.keys(UNIX).find(k=>UNIX[k].sk===sk);if(!k)return"";const u=UNIX[k];
 return`<section class="unb"><p class="th">Athleticsの概要</p>${uniLead(u)}${uniFacts(u)}${typeof tzBox==="function"?tzBox(k):""}${uniCost(k)}${uniEng(k)}${uniSrc(u)}</section>`}
 
function uniView(key){const u=UNIX[key];if(!u)return"";
 return`<div class="pdh unh"><div class="pdt"><p class="pds">${[u.as,u.loc].filter(Boolean).join("・")||"大学"}</p><h2 id="pdn">${u.n}</h2>${u.nk?`<p class="pdj">Athletics：${u.nk}</p>`:""}${typeof favBtn==="function"?`<p class="pd-fav">${favBtn("school",key,u.n)}</p>`:""}</div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 <section class="unb">${uniLead(u)}${uniFacts(u)}${typeof tzBox==="function"?tzBox(key):""}${uniCost(key)}${uniEng(key)}${typeof pplUni==="function"?pplUni(key):""}</section>${uniSrc(u)}`}

 
function confMembers(k){if(typeof UNIX==="undefined")return[];return Object.entries(UNIX).filter(([,u])=>u.cfk===k).sort((a,b)=>a[1].n.localeCompare(b[1].n))}
function confFacts(k){const c=typeof CONFW!=="undefined"&&CONFW[k];if(!c)return"";const R=[["創立",c.fd?`${c.fd}年`:""],["本部",c.hq],["コミッショナー",c.cm],["加盟校",c.mb?`${c.mb}校`:""]].filter(r=>r[1]);
 return R.length?`<dl class="glfx">${R.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`:""}
function confView(k){const g=GLK[k];if(!g)return"";const M=confMembers(k),c=typeof CONFW!=="undefined"&&CONFW[k]||{},s=glSrc(g[5]);
 return`<div class="pdh unh"><div class="pdt"><p class="pds">カンファレンス${g[8]&&DIVJ[g[8]]?`・${DIVJ[g[8]]}`:""}</p><h2 id="pdn">${g[3]||g[1]}</h2>${g[3]&&g[3]!==g[1]?`<p class="pdj">略称：${g[1]}</p>`:""}</div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 <section class="unb"><p class="unlead">${/[。.）]$/.test(g[4])?g[4]:g[4]+"。"}</p>${confFacts(k)}
 ${M.length?`<p class="th">このサイトに出てくる加盟校（${M.length}校）</p><div class="ucm">${M.map(([uk,u])=>`<button type="button" class="unl" data-uni="${uk}">${u.n}${u.nk?`<small>${u.nk}</small>`:""}</button>`).join("")}</div>`:""}</section>
 <p class="pdf"><span>出典：${[s?`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`:"",c.w?`<a href="${c.w}" target="_blank" rel="noopener">Wikipedia（英語版）</a>`:""].filter(Boolean).join("、")}</span></p>`}

 
function uniOpen(key){const u=UNIX[key];if(!u)return;try{GLP&&GLP.hidePopover()}catch(e){}
 if(u.sk&&SCHX[u.sk])return schOpen(u.sk);if(u.og)return dlgGo("g",u.og);dlgGo("u",key)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-uni]");if(b){e.preventDefault();uniOpen(b.dataset.uni);return}
 const c=e.target.closest("[data-confv]");if(c){e.preventDefault();try{GLP&&GLP.hidePopover()}catch(x){}dlgGo("c",c.dataset.confv)}});
 
if(typeof glCard==="function"){const _gc=glCard;glCard=function(k,full){let h=_gc(k,full);if(/^cf:/.test(k)){const n=confMembers(k).length;h=h.replace(/<\/div>$/,`${confFacts(k)}<button type="button" class="glgo" data-confv="${k}">カンファレンスの概要${n?`と、このサイトに出てくる加盟校（${n}校）`:""}を見る ›</button></div>`)}return h}}
 
function schCfKey(s){if(!s||!s.cf||typeof CONFX==="undefined")return null;const k=s.dv+"|"+s.cf;if(CONFX[k])return"cf:"+k;const f=Object.keys(CONFX).find(x=>x.split("|")[0]===s.dv&&(CONFX[x].full===s.cf));return f?"cf:"+f:null}
if(typeof DIVJ!=="undefined"){DIVJ.N=DIVJ.N||"NAIA";DIVJ.J=DIVJ.J||"短大（NJCAA）";DIVJ.C=DIVJ.C||"カナダ"}



const TZZ={
 ET:{t:"東部時間",a:"ET",ia:"America/New_York",w:14,s:13,c:"#257de0",ex:"ニューヨーク・フロリダ・ボストンなど"},
 CT:{t:"中部時間",a:"CT",ia:"America/Chicago",w:15,s:14,c:"#f47230",ex:"テキサス・シカゴ・テネシー州の中部と西部など"},
 MT:{t:"山岳部時間",a:"MT",ia:"America/Denver",w:16,s:15,c:"#00b894",ex:"コロラド・ユタ・ニューメキシコなど"},
 AZ:{t:"山岳部時間（アリゾナ州・夏時間なし）",a:"MST",ia:"America/Phoenix",w:16,s:16,c:"#f2a600",ex:"アリゾナ州（ナバホ・ネーションを除く）"},
 PT:{t:"太平洋時間",a:"PT",ia:"America/Los_Angeles",w:17,s:16,c:"#ee7fac",ex:"カリフォルニア・オレゴン・ワシントンなど"},
 AK:{t:"アラスカ時間",a:"AKT",ia:"America/Anchorage",w:18,s:17,c:"#008a17",ex:"アラスカ州"},
 HI:{t:"ハワイ時間（夏時間なし）",a:"HST",ia:"Pacific/Honolulu",w:19,s:19,c:"#5b6b7c",ex:"ハワイ州"}};
const TZ_ORD=["ET","CT","MT","AZ","PT","AK","HI"];
 
["dowlingcollege","cardinalstritchuniversity","holynamesuniversity","birminghamsoutherncollege","globeinstituteoftechnology","aibcollegeofbusiness","saintjosephscollegeindiana","universityoftexaspanamerican","castletonuniversity","rutgersuniversity","simonfraseruniversity"].forEach(k=>{if(typeof UTZ!=="undefined")delete UTZ[k]});
if(typeof UTZ!=="undefined"&&UTZ.campbellsvilleuniversity)UTZ.campbellsvilleuniversity[0]="ET";
 
const tzDst=y=>{const sun=(m,n)=>{const d=new Date(Date.UTC(y,m,1));const f=(7-d.getUTCDay())%7;return 1+f+7*(n-1)};return[`${y}年3月${sun(2,2)}日（日）`,`${y}年11月${sun(10,1)}日（日）`]};
 
let TZ_SK=null;
function tzOf(k){if(typeof UTZ==="undefined")return null;if(UTZ[k])return UTZ[k];if(!TZ_SK){TZ_SK={};for(const u in UNIX)if(UNIX[u].sk)TZ_SK[UNIX[u].sk]=u}const u=TZ_SK[k];return u&&UTZ[u]?UTZ[u]:(typeof STZ!=="undefined"&&STZ[k])||null}
 
function tzNow(z){const Z=TZZ[z];if(!Z)return null;const now=new Date();
 const f=(tz,o)=>new Intl.DateTimeFormat("ja-JP",Object.assign({timeZone:tz},o)).format(now);
 const part=tz=>{const p={};new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(now).forEach(x=>p[x.type]=+x.value);return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)};
 const diff=Math.round((part("Asia/Tokyo")-part(Z.ia))/3600000);
 return{loc:f(Z.ia,{month:"numeric",day:"numeric",weekday:"short",hour:"2-digit",minute:"2-digit"}),ld:f(Z.ia,{month:"numeric",day:"numeric",weekday:"short"}),lt:f(Z.ia,{hour:"2-digit",minute:"2-digit"}),jp:f("Asia/Tokyo",{month:"numeric",day:"numeric",weekday:"short",hour:"2-digit",minute:"2-digit"}),diff,dst:diff===Z.s&&Z.s!==Z.w}}
 
const tzH=x=>x===12?"昼の12時":x===0?"夜中の0時":`${x<12?"午前":"午後"}${x%12}時`;
const tzConv=(h,d)=>{let x=h-d,day="";if(x<0){x+=24;day="前日の"}return`${day}${tzH(x)}`};


const TZF={};const tzFmt=(ia,k)=>TZF[ia+k]||(TZF[ia+k]=new Intl.DateTimeFormat("ja-JP",Object.assign({timeZone:ia},k==="t"?{hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}:k==="d"?{month:"numeric",day:"numeric",weekday:"short"}:{hour:"numeric",minute:"numeric",hourCycle:"h23"})));
function tzHM(ia,now){const p={};tzFmt(ia,"h").formatToParts(now).forEach(x=>p[x.type]=+x.value);return p.hour+p.minute/60}
const TZU={};function tzDiff(ia,now){const g=tz=>{const f=TZU[tz]||(TZU[tz]=new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",hourCycle:"h23"}));const p={};f.formatToParts(now).forEach(x=>p[x.type]=+x.value);return Date.UTC(p.year,p.month-1,p.day,p.hour)};return Math.round((g("Asia/Tokyo")-g(ia))/3600000)}
function tzTick(){const now=new Date();document.querySelectorAll("[data-ia]").forEach(el=>{const ia=el.dataset.ia,f=el.dataset.f;
 if(f==="t"||f==="d"){const v=tzFmt(ia,f).format(now);if(el.textContent!==v)el.textContent=v}
 else if(f==="h"){const h=tzHM(ia,now);el.style.setProperty("--p",(h/24*100).toFixed(2)+"%");const n=h<6||h>=18;const c=el.closest(".wc");if(c)c.classList.toggle("night",n)}
 else if(f==="r"){const v="日本より"+tzDiff(ia,now)+"時間遅い";if(el.textContent!==v)el.textContent=v}})}
let TZQ=0;const tzKick=()=>{if(TZQ)return;TZQ=requestAnimationFrame(()=>{TZQ=0;tzTick()})};
function tzRun(){tzTick()}
setInterval(()=>{if(!document.hidden&&document.querySelector("[data-ia]"))tzTick()},1000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)tzKick()});
new MutationObserver(m=>{for(const r of m)for(const n of r.addedNodes)if(n.nodeType===1&&(n.matches("[data-ia]")||n.querySelector("[data-ia]"))){tzKick();return}}).observe(document.documentElement,{childList:true,subtree:true});
 
const tzEx=s=>{const a=String(s).split(/・(?!ネーション)/);return a.map((x,i)=>`<span class="tzex">${x.replace("（","<wbr>（").replace(/州の/,"州の<wbr>")}${i<a.length-1?"・":""}</span>`).join("<wbr>")};
const tzClock=(ia,big)=>`<time class="wc-t${big?" big":""}" data-ia="${ia}" data-f="t">--:--:--</time><span class="wc-d" data-ia="${ia}" data-f="d"></span>`;
const tzBar=ia=>`<span class="wc-bar" data-ia="${ia}" data-f="h" aria-hidden="true"><i></i></span>`;
 
function tzBox(k){const v=tzOf(k);if(!v)return"";const Z=TZZ[v[0]];const y=new Date().getFullYear();const d=tzDst(y);
 return`<section class="tzb" style="--tz:${Z.c}"><p class="th">日本との時差</p>
 <p class="tzb-z"><i aria-hidden="true"></i><b>${Z.t}</b><small>${Z.a}</small></p>
 <div class="tzb-g">${Z.w===Z.s?`<div><span>1年中</span><b>${Z.w}<small>時間</small></b><em>日本より遅い</em></div>`:`<div><span>冬（11月〜3月）</span><b>${Z.w}<small>時間</small></b><em>日本より遅い</em></div><div><span>夏（3月〜11月）</span><b>${Z.s}<small>時間</small></b><em>日本より遅い</em></div>`}</div>
 <div class="wc-pair"><div class="wc wc-loc" style="--tz:${Z.c}"><p class="wc-k">いまの現地</p>${tzClock(Z.ia)}${tzBar(Z.ia)}</div><div class="wc wc-jp"><p class="wc-k">いまの日本</p>${tzClock("Asia/Tokyo")}${tzBar("Asia/Tokyo")}</div></div>
 <p class="tzb-e">${Z.w!==Z.s?`いまは<b data-ia="${Z.ia}" data-f="r"></b>です。夏時間は${d[0]}〜${d[1]}（現地時間の午前2時に切り替わります）。`:"この地域は夏時間がないため、時差は1年中同じです。"}</p>
 <p class="tzb-l"><button type="button" class="lnk0" data-go="l-time">世界時計と、大学の地図を見る</button></p></section>`}
 
const TZST={z:""};
function tzMap(){const G=GEO.U;const pts=Object.entries(UTZ).filter(([k,v])=>v[2]&&(!TZST.z||v[0]===TZST.z));
 return`<svg class="tsvg tzsvg" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="アメリカの大学の位置と、タイムゾーン（色）"><path class="tz-n" d="${G.nation}"/><path class="tz-s" d="${G.mesh||G.states||""}"/>${pts.map(([k,v])=>`<circle class="tz-d" cx="${v[2][0]}" cy="${v[2][1]}" r="4.2" style="fill:${TZZ[v[0]].c}"><title>${UNIX[k].n}：${TZZ[v[0]].t}</title></circle>`).join("")}</svg>`}
function tzTable(){const y=new Date().getFullYear();const d0=tzDst(y),d1=tzDst(y+1);
 return`<div class="tbl"><table class="tzt"><thead><tr><th>タイムゾーン</th><th>冬<br><small>11月〜3月</small></th><th>夏<br><small>3月〜11月</small></th><th>いまの現地</th></tr></thead><tbody>
 ${TZ_ORD.filter(z=>Object.values(UTZ).some(v=>v[0]===z)).map(z=>{const Z=TZZ[z];
  return`<tr style="--tz:${Z.c}"><th scope="row"><i aria-hidden="true"></i>${Z.t}<small>${tzEx(Z.ex)}</small></th><td data-l="冬"><b>${Z.w}</b>時間</td><td data-l="夏"><b>${Z.s}</b>時間</td><td data-l="いまの現地"><b class="tz-live" data-ia="${Z.ia}" data-f="t">--:--:--</b><small data-ia="${Z.ia}" data-f="d"></small></td></tr>`}).join("")}
 </tbody></table></div><p class="body tz-note">時差は「日本のほうが何時間進んでいるか」です。アメリカの夏時間は、<b>${d0[0]}〜${d0[1]}</b>、次は<b>${d1[0]}〜${d1[1]}</b>（どちらも現地時間の午前2時に切り替わります）。アリゾナ州（ナバホ・ネーションを除く）とハワイ州には夏時間がありません。日本にも夏時間はありません。</p>`}
 
function tzYear(){const y=new Date().getFullYear(),day=(m,d)=>(Date.UTC(y,m,d)-Date.UTC(y,0,1))/864e5,len=day(11,31)+1;
 const sun=(m,n)=>{const d=new Date(Date.UTC(y,m,1));return 1+(7-d.getUTCDay())%7+7*(n-1)};const a=day(2,sun(2,2)),b=day(10,sun(10,1));
 const now=new Date(),t=(Date.UTC(y,now.getMonth(),now.getDate())-Date.UTC(y,0,1))/864e5,pc=x=>(x/len*100).toFixed(2)+"%";
 const row=(lab,on,sub)=>`<div class="tzy-r"><p>${lab}${sub?`<small>${sub}</small>`:""}</p><div class="tzy-b">${on?`<i class="tzy-s" style="left:${pc(a)};width:${pc(b-a)}"><span>夏時間</span></i>`:`<em>夏時間なし</em>`}</div></div>`;
 return`<figure class="ux-fig tzy" aria-label="${y}年の夏時間の期間"><figcaption>${y}年のカレンダー：夏時間のあいだは、日本との時差が1時間短くなります</figcaption>
 <div class="tzy-m" aria-hidden="true"><span></span><div>${[...Array(12)].map((_,i)=>`<b style="left:${pc(day(i,1))}">${i+1}月</b>`).join("")}</div></div>
 ${row("東部・中部・山岳部・太平洋・アラスカ",1,`${y}年3月${sun(2,2)}日〜11月${sun(10,1)}日`)}${row("アリゾナ州・ハワイ州",0)}${row("日本",0)}
 <div class="tzy-t" aria-hidden="true"><span></span><div><i style="left:${pc(t)}">今日</i></div></div></figure>`}
function tzList(){const by={};Object.entries(UTZ).forEach(([k,v])=>{if(TZST.z&&v[0]!==TZST.z)return;(by[v[0]]=by[v[0]]||[]).push(k)});
 return TZ_ORD.filter(z=>by[z]).map(z=>{const Z=TZZ[z];const L=by[z].sort((a,b)=>UNIX[a].n.localeCompare(UNIX[b].n));
  return`<details class="tzl" style="--tz:${Z.c}"${TZST.z?" open":""}><summary><i aria-hidden="true"></i><b>${Z.t}</b><span>${L.length}校・日本より${Z.w===Z.s?Z.w:`${Z.s}〜${Z.w}`}時間遅い</span></summary><ul>${L.map(k=>`<li><button type="button" class="unl" data-uni="${k}" aria-haspopup="dialog">${UNIX[k].n}</button><small>${UTZ[k][1]}</small></li>`).join("")}</ul></details>`}).join("")}
function tzBody(){const cnt={};Object.values(UTZ).forEach(v=>cnt[v[0]]=(cnt[v[0]]||0)+1);
 return`<div class="chips tz-chips" role="group" aria-label="タイムゾーンでしぼる"><button data-tzz="" aria-pressed="${!TZST.z}">すべて ${Object.keys(UTZ).length}校</button>${TZ_ORD.filter(z=>cnt[z]).map(z=>`<button data-tzz="${z}" aria-pressed="${TZST.z===z}" style="--tz:${TZZ[z].c}"><i aria-hidden="true"></i>${TZZ[z].t.replace(/（.*）/,"")}${z==="AZ"?"（アリゾナ）":""} ${cnt[z]}</button>`).join("")}</div>
 <figure class="tz-fig">${tzMap()}<figcaption class="tz-lg">${TZ_ORD.filter(z=>cnt[z]).map(z=>`<span style="--tz:${TZZ[z].c}"><i aria-hidden="true"></i>${TZZ[z].t}</span>`).join("")}</figcaption></figure>
 <h2>大学の一覧（タイムゾーンごと）</h2><p class="body">大学名を押すと、その大学の概要と、日本との時差・いまの現地の時刻が出ます。</p>${tzList()}`}
VIEWS["l-time"]=()=>{const now=TZ_ORD.map(z=>{const Z=TZZ[z];return`<li class="wc" style="--tz:${Z.c}"><p class="wc-h"><i aria-hidden="true"></i><span>${z==="AZ"?"アリゾナ州":Z.t.replace(/（.*）/,"")}</span></p>${tzClock(Z.ia,1)}${tzBar(Z.ia)}<p class="wc-r"><b data-ia="${Z.ia}" data-f="r"></b>${Z.w===Z.s?`<span class="nw">（夏時間なし）</span>`:""}<small>${tzEx(Z.ex)}</small></p></li>`}).join("");
 return`${gHead("留学生活｜日本との時差","アメリカの大学は、日本と何時間ちがう？","アメリカには、大学がある場所によって6つのタイムゾーンがあります。日本との時差は13〜19時間で、3月から11月の夏時間のあいだは、多くの地域で1時間短くなります。家族との連絡、試合の中継、オンライン面談や出願の締め切りの時刻を考えるときに使ってください。")}
 <section class="tz-now" aria-label="世界時計"><h2>世界時計</h2><p class="body">いまの時刻を、1秒ごとに表示しています。下の帯は1日の24時間で、白い点がいまの時刻、紺色の部分が夜（午後6時〜午前6時）です。</p>
 <div class="wc wc-jp wc-hero"><p class="wc-h"><i aria-hidden="true"></i><span>日本<em>東京</em></span></p>${tzClock("Asia/Tokyo",1)}${tzBar("Asia/Tokyo")}</div>
 <ul class="tz-nl wcl">${now}</ul></section>
 <h2>時差の一覧</h2>${tzTable()}
 ${tzYear()}
 <h2>大学がある場所と、タイムゾーン</h2><p class="body">点の色が、その大学のタイムゾーンです。同じ州の中でも、タイムゾーンが分かれる州があります（インディアナ州の北西部と南西部、テネシー州の東部、ケンタッキー州の西部、フロリダ州の西端、テキサス州のエルパソ、アイダホ州の北部など）。この一覧は、大学の所在地の郡で分けています。</p>
 <div id="tz-body">${tzBody()}</div>
 <section class="ab-s"><h2>気をつけること</h2><ul class="ab-u"><li><b>締め切りの時刻</b>：締め切りのタイムゾーンは、手続きごとに違います。案内に書かれたタイムゾーンを必ず確かめてください。日本では翌日になることがあります。</li><li><b>試合の中継</b>：現地の夜の試合は、日本では翌日の朝〜昼になります。</li><li><b>夏時間の切り替え</b>：3月と11月の切り替えの日は、日本との時差が1時間変わります。オンラインの約束は、相手の時刻で確かめましょう。</li><li>出典：アメリカのタイムゾーンの境界は連邦の規則（49 CFR Part 71）、夏時間の期間は連邦法（15 U.S.C. 260a）で決められています。大学の所在地は、米国教育省の大学データ（IPEDS 2024年）の郡によります。</li></ul></section>
 ${gNext()}`};
function tzSetup(){tzRun();const b=document.getElementById("tz-body");if(!b||b.dataset.on)return;b.dataset.on=1;
 b.addEventListener("click",e=>{const c=e.target.closest("[data-tzz]");if(c){TZST.z=c.dataset.tzz;b.innerHTML=tzBody()}})}



const PRO_SP={"m-basketball":"男子バスケットボール","w-basketball":"女子バスケットボール",baseball:"野球",softball:"ソフトボール",football:"アメリカンフットボール","m-icehockey":"男子アイスホッケー","w-icehockey":"女子アイスホッケー","m-soccer":"男子サッカー","w-soccer":"女子サッカー","w-volleyball":"女子バレーボール","m-volleyball":"男子バレーボール","m-tennis":"男子テニス","w-tennis":"女子テニス","m-golf":"男子ゴルフ","w-golf":"女子ゴルフ","m-track":"男子陸上","w-track":"女子陸上","m-swim":"男子競泳","w-swim":"女子競泳","m-diving":"男子飛込","w-diving":"女子飛込","m-wrestling":"男子レスリング","w-wrestling":"女子レスリング","m-fencing":"男子フェンシング","w-fencing":"女子フェンシング","m-rowing":"男子ボート","w-rowing":"女子ボート","m-gymnastics":"男子体操","w-gymnastics":"女子体操","w-fieldhockey":"女子ホッケー","m-waterpolo":"男子水球","w-waterpolo":"女子水球","m-ski":"男子スキー","w-ski":"女子スキー",rifle:"ライフル射撃","m-lacrosse":"男子ラクロス","w-lacrosse":"女子ラクロス","w-rugby":"女子ラグビー","m-xc":"男子クロスカントリー","w-xc":"女子クロスカントリー","w-beach":"ビーチバレー"};
const proSpJa=k=>PRO_SP[k]||k;
const proCol=k=>{const b=String(k).replace(/^[mw]-/,"").replace(/^track$/,"run");return typeof SPC!=="undefined"&&SPC[b]||"#1f3b57"};
const proLv=l=>String(l||"").replace(/^NCAA\s*D?([123])$/i,"NCAA D$1").replace(/^NCAA Division ([I]+)$/i,(m,r)=>"NCAA D"+r.length).replace(/^NJCAA.*$/,"短大（NJCAA）").replace(/^JUCO.*$|^California community college.*$/i,"短大").replace(/^NAIA$/,"NAIA");
const proHow=h=>String(h||"").replace(/^draft \((\d{4}) ([A-Za-z ]*?Supplemental Draft)\)/i,"$1年 $2").replace(/^draft \((\d{4}) ([A-Za-z ]*?(?:Super)?Draft)\s*/i,"$1年 $2（").replace(/→standard\)/,"→通常契約)").replace(/\bSuperDraft\b/g,"スーパードラフト").replace(/[・,]\s*(\d{4})\)/,"、$1年)").replace(/\btwo-way\b/gi,"2ウェイ契約").replace(/\bD-League\b/g,"Dリーグ").replace(/\b(\d+)(?:st|nd|rd|th) round\b/gi,"$1巡目").replace(/\b(\d+)(?:st|nd|rd|th) (?:overall )?pick\b/gi,"全体$1位").replace(/\bround (\d+)\b/gi,"$1巡目").replace(/\bpick (\d+)\b/gi,"全体$1位").replace(/(巡目|位),\s*/g,"$1・").replace(/・(\d{4})）|,\s*(\d{4})\)/g,(m,a,b)=>"、"+(a||b)+"年）").replace(/\bundrafted free agent\b/gi,"ドラフト外で契約").replace(/\bfree agent\b/gi,"FA契約").replace(/\bsupplemental draft\b/gi,"サプリメンタル・ドラフト").replace(/\bdraft\b/gi,"ドラフト").replace(/\btrade[d]?\b/gi,"トレード").replace(/\bsigned\b/gi,"契約").replace(/\bloan\b/gi,"期限付き移籍").replace(/\btransfer\b/gi,"移籍").replace(/\bpractice squad\b/gi,"プラクティス・スクワッド").replace(/\bround\b/gi,"巡目").replace(/\bpick\b/gi,"位").replace(/\bsupplemental\b/gi,"サプリメンタル").replace(/\s*\(\s*/g,"（").replace(/\s*\)\s*/g,"）");
 
const proNm=p=>p.ja||p.en,proSub=p=>p.ja?p.en:"";
const proLast=p=>p.pro[p.pro.length-1]||[];
const proNCAA=p=>p.us.filter(u=>/^NCAA/.test(u[1])).slice(-1)[0]||p.us[p.us.length-1]||[];
const proIsP=p=>/p/.test(p.cat||"p"),proIsN=p=>/n/.test(p.cat||"");
 
const proPlaces=p=>new Set([...p.pro.map(x=>x[2]),...(p.af||[]).map(x=>x[1])].filter(k=>k&&PROS.c[k]));
 
const PRO_NK=["オリンピック","パラリンピック","世界選手権","ワールドカップ","世界室内選手権","世界リレー","パンパシフィック選手権","アジア大会","アジア選手権","ユニバーシアード"];
const proTopNat=p=>(p.nat||[]).slice().sort((a,b)=>(PRO_NK.indexOf(a[2])+1||9)-(PRO_NK.indexOf(b[2])+1||9)||(b[1]||0)-(a[1]||0))[0];
const PROST={sp:"",cat:"",a:null};
 
const PRO_HOWJ={dr:"ドラフトで指名",fa:"ドラフト外・自由契約で",jp:"日本に帰ってプロに",ot:"そのほか（クラブとの契約など）"};
 
function proHowC(p){const f=p.pro[0];if(!f)return"ot";const s=String(f[4]||"");
 if(/draft|ドラフト/i.test(s)&&!/undrafted|ドラフト外/i.test(s))return"dr";
 if(f[2]==="jp")return"jp";
 if(/undrafted|free agent|ドラフト外|two-way|\bFA\b/i.test(s)||(/^(NBA|MLB|NFL|MLS|NWSL|CFL|WNBA|NHL)/.test(f[1]||"")&&!/MLS NEXT Pro/.test(f[1]||"")))return"fa";
 return"ot"}
 
const PRO_LGN=[[/^NBA D-League$/,"NBA G League"],[/^B\.LEAGUE（B3）$/,"B.LEAGUE"],[/マイナーリーグ/,"MLB傘下マイナーリーグ"],[/^NPBファーム/,"NPB"],[/^Xリーグ/,"Xリーグ"],[/^日本女子プロゴルフ(協会|ツアー)（JLPGA）$/,"日本女子プロゴルフツアー（JLPGA）"],[/^(ATP)?チャレンジャー$/,"ATPチャレンジャー"],[/^ITFワールドテニスツアー/,"ITFワールドテニスツアー"],[/^PGA Tour$/i,"PGAツアー"]];
const proLgs=x=>{const r=String(x&&x[1]||"");if(/マイナーリーグ/.test(r))return["MLB傘下マイナーリーグ"];return[...new Set(r.split(/\s*[\/／]\s*/).map(t=>{t=t.trim();for(const[re,v]of PRO_LGN)if(re.test(t))return v;return t}).filter(Boolean))]};
const proNatK=p=>new Set((p.nat||[]).map(x=>x[2]||"そのほかの国際大会"));
 
const PRO_A={
 how:{l:"プロになった方法",f:(p,v)=>proIsP(p)&&proHowC(p)===v,n:v=>PRO_HOWJ[v]||v},
 lg:{l:"最後に所属したリーグ",f:(p,v)=>proIsP(p)&&proLgs(proLast(p)).includes(v),n:v=>v},
 pl:{l:"所属したことのあるリーグ",f:(p,v)=>p.pro.some(x=>proLgs(x).includes(v)),n:v=>v},
 nat:{l:"日本代表として出た大会",f:(p,v)=>proIsN(p)&&proNatK(p).has(v),n:v=>v},
 ct:{l:"大学のあと競技を続けた国・地域",f:(p,v)=>proPlaces(p).has(v),n:v=>PROS.c[v]?PROS.c[v][2]:v},
 pf:{l:"出身の都道府県",f:(p,v)=>p.pf===v,n:v=>v},
 un:{l:"アメリカの大学",f:(p,v)=>p.us.some(u=>/^NCAA/.test(u[1])&&u[0]===v),n:v=>v}};
const proA=(p,a)=>!a||!PRO_A[a.t]||PRO_A[a.t].f(p,a.v);
function proBase(){return PROS.p.filter(p=>(!PROST.sp||p.sp===PROST.sp)&&(!PROST.cat||(PROST.cat==="p"?proIsP(p):proIsN(p))))}
function proList(){return proBase().filter(p=>proA(p,PROST.a))}
 
const proAB=(t,v,n)=>{const on=PROST.a&&PROST.a.t===t&&PROST.a.v===v;return`<li class="prab"><button type="button" data-praj="${t}|${String(v).replace(/"/g,"&quot;")}" aria-pressed="${on}"><span>${PRO_A[t].n(v)}</span><b>${n}<small>人</small></b></button></li>`};
const proCnt=(L,t,keys)=>{const N={};L.forEach(p=>keys(p).forEach(k=>{if(k)N[k]=(N[k]||0)+1}));return N};
 
function proFlowSvg(L){const S=new Map(),P={};let arcs="";
 L.forEach(p=>{const a=JGEO.lab[p.pf];P[p.pf]=(P[p.pf]||0)+1;const u=p.us.filter(u=>u[4]);if(!a||!u.length)return;const n=proNCAA(p),b=(n[4]?n:u[u.length-1]);
  const A=tjp(a[0],a[1]),B=tus(b[4][0],b[4][1]);arcs+=`<path class="ta" style="stroke:${proCol(p.sp)}" d="${trArc(A,B,1)}"/>`;
  const k=b[0];if(!S.has(k))S.set(k,{xy:B,l:[]});S.get(k).l.push(p)});
 const ud=[...S.entries()].sort((a,b)=>b[1].l.length-a[1].l.length).map(([k,o])=>`<g class="tdu"><circle class="d" cx="${o.xy[0].toFixed(1)}" cy="${o.xy[1].toFixed(1)}" r="${trRu(o.l.length)}"/><title>${k}（${o.l.map(proNm).join("・")}）</title></g>`).join("");
 const od=Object.entries(P).map(([pf,n])=>{const a=JGEO.lab[pf];if(!a)return"";const p=tjp(a[0],a[1]);return`<g class="tdo"><circle class="d" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${trR(n)}"/><title>${pf}（${n}人）</title></g>`}).join("");
 return`<svg class="tsvg prsvg" viewBox="0 0 1100 520" role="img" aria-label="先輩の、出身の都道府県からアメリカの大学への移動">${trBase()}<g class="tas pra">${arcs}</g><g class="tus">${ud}</g><g class="tos">${od}</g></svg>`}
 
function proCtryN(L){const N={};L.forEach(p=>proPlaces(p).forEach(k=>N[k]=(N[k]||0)+1));return N}
function proWorldSvg(L){const G=GEO.W,C=PROS.c,N=proCtryN(L);
 const hub=C.us,E=Object.entries(N).sort((a,b)=>a[1]-b[1]);
 const arc=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,d=Math.hypot(b[0]-a[0],b[1]-a[1]);return`M${a[0]},${a[1]}Q${mx.toFixed(1)},${(my-d*.28).toFixed(1)} ${b[0]},${b[1]}`};
 const rr=n=>(4+2.6*Math.sqrt(n)).toFixed(1);
 const lines=E.filter(([k])=>k!=="us").map(([k,n])=>`<path class="pw-a" d="${arc(hub,C[k])}" style="stroke-width:${(1+Math.log2(1+n)*1.2).toFixed(2)}"/>`).join("");
  
 const box=[],lab=[];[...E].reverse().forEach(([k,n])=>{const p=C[k],t=`${p[2]} ${n}人`,w=t.length*13+6,r=+rr(n);let x=p[0]+r+4,y=p[1]+5;if(x+w>G.w-4)x=p[0]-r-4-w;const R=[x,y-14,x+w,y+4];if(box.some(b=>R[0]<b[2]&&R[2]>b[0]&&R[1]<b[3]&&R[3]>b[1]))return;box.push(R);lab.push(`<text class="pw-t" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${p[2]} <tspan>${n}人</tspan></text>`)});
 const dots=E.map(([k,n])=>`<g><circle class="pw-d${k==="us"?" us":k==="jp"?" jp":""}" cx="${C[k][0]}" cy="${C[k][1]}" r="${rr(n)}"/><title>${C[k][2]}：${n}人</title></g>`).join("");
 return`<svg class="tsvg pwsvg" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="先輩が、大学のあとに競技を続けた国・地域と人数"><path class="pw-s" d="${G.sphere}"/><path class="pw-l" d="${G.land}"/><path class="pw-u" d="${G.usa}"/><g>${lines}</g><g>${dots}</g><g>${lab.join("")}</g></svg>`}
function proCtryList(L){const N=proCtryN(L);
 return`<ul class="pr-cl">${Object.entries(N).sort((a,b)=>b[1]-a[1]).map(([k,n])=>proAB("ct",k,n)).join("")}</ul>`}
 
function proCard(p){const n=proNCAA(p),l=proLast(p),ck=l[2]&&PROS.c[l[2]]?PROS.c[l[2]][2]:"",t=proTopNat(p);
 const end=l[1]?`<span>${l[1]}${ck?`<em>${ck}</em>`:""}</span>`:t?`<span>${t[0]}<em>日本代表</em></span>`:"";
 const tags=`${proIsP(p)?`<i class="prt p">プロ</i>`:""}${proIsN(p)?`<i class="prt n">日本代表</i>`:""}`;
 return`<li><button class="prc" data-pro="${p.i}" style="--sc:${proCol(p.sp)}"><span class="prc-sp">${p.path?`<span class="prc-x">競技を変えて</span>${p.ps}`:proSpJa(p.sp)}</span><b>${proNm(p)}</b>${proSub(p)?`<small>${proSub(p)}</small>`:""}<span class="prc-t">${tags}</span>
 <span class="prc-r"><span>${p.pf}</span><i aria-hidden="true">→</i><span>${n[0]||""}<em>${proLv(n[1])}</em></span>${end?`<i aria-hidden="true">→</i>${end}`:""}</span>${p.path?`<span class="prc-path">${p.path}</span>`:""}</button></li>`}
 
function proCross(L){const X=L.filter(p=>p.path);if(!X.length)return"";
 return`<section class="pr-x"><h2>競技を変えて、プロになった先輩</h2><p class="body">日本でやっていた競技、NCAAでやった競技、プロの競技が、それぞれちがう先輩です。大学での経験が、別の競技のプロにつながることもあります。</p>
 <ul class="pr-xl">${X.map(p=>`<li><button class="pr-xc" data-pro="${p.i}"><b class="nokp">${proNm(p)}</b>${proSub(p)?`<small>${proSub(p)}</small>`:""}<ol class="pr-xp nokp">${p.path.split(/\s*→\s*/).map((s,k,a)=>`<li><span>${s}</span><em>${k===0?"日本":k===a.length-1?"プロ":"NCAA"}</em></li>`).join("")}</ol>${p.hl?`<span class="pr-xh">${p.hl}</span>`:""}</button></li>`).join("")}</ul></section>`}
 
function proWho(L){const P=L.filter(proIsP),N=L.filter(proIsN);let h="";
 const ul=(t,N,ord)=>`<ul class="pr-cl">${Object.entries(N).sort(ord||((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"ja"))).map(([k,n])=>proAB(t,k,n)).join("")}</ul>`;
 if(P.length){const how=proCnt(P,"how",p=>[proHowC(p)]);
  h+=`<div><h3 class="pr-h3">どうやってプロになったか<span>${P.length}人</span></h3>${ul("how",how,(a,b)=>Object.keys(PRO_HOWJ).indexOf(a[0])-Object.keys(PRO_HOWJ).indexOf(b[0]))}
  <h3 class="pr-h3">最後に所属したリーグ</h3>${ul("lg",proCnt(P,"lg",p=>proLgs(proLast(p))))}
  <h3 class="pr-h3">所属したことのあるリーグ・ツアー</h3>${ul("pl",proCnt(P,"pl",p=>[...new Set(p.pro.flatMap(proLgs))]))}</div>`}
 if(N.length){h+=`<div><h3 class="pr-h3">日本代表として出た大会<span>${N.length}人</span></h3>${ul("nat",proCnt(N,"nat",p=>[...proNatK(p)]),(a,b)=>(PRO_NK.indexOf(a[0])+1||9)-(PRO_NK.indexOf(b[0])+1||9))}
  <p class="pr-note">1人が複数の大会に出ていれば、それぞれに数えています。プロでない人もふくみます。</p></div>`}
 h+=`<div><h3 class="pr-h3">出身の都道府県</h3>${ul("pf",proCnt(L,"pf",p=>[p.pf]))}
  <h3 class="pr-h3">アメリカの大学</h3>${ul("un",proCnt(L,"un",p=>[...new Set(p.us.filter(u=>/^NCAA/.test(u[1])).map(u=>u[0]))]))}</div>`;
 return`<div class="pr-who"><p class="pr-who-l">項目を押すと、当てはまる先輩だけの一覧になります。</p>${h}</div>`}
 
function proAF(){const a=PROST.a;if(!a||!PRO_A[a.t])return"";return`<div class="pr-af" role="status"><span>しぼり込み中</span><b>${PRO_A[a.t].l}：${PRO_A[a.t].n(a.v)}</b><button type="button" data-praj="">解除する</button></div>`}
function proBody(){const B=proBase(),L=proList(),cnt={},cc={"":PROS.p.length,p:PROS.p.filter(proIsP).length,n:PROS.p.filter(proIsN).length};
 PROS.p.filter(p=>!PROST.cat||(PROST.cat==="p"?proIsP(p):proIsN(p))).forEach(p=>cnt[p.sp]=(cnt[p.sp]||0)+1);
 const G={};L.forEach(p=>(G[p.sp]=G[p.sp]||[]).push(p));
 const ttl=PROST.cat==="p"?"プロになった先輩":PROST.cat==="n"?"日本代表になった先輩":PROST.a?"当てはまる先輩":"すべての先輩";
 return`<div class="pr-cat" role="group" aria-label="プロ・日本代表でしぼる">${[["","すべて"],["p","プロ"],["n","日本代表"]].map(([k,t])=>`<button data-prcat="${k}" aria-pressed="${PROST.cat===k}">${t}<small>${cc[k]}人</small></button>`).join("")}</div>
 ${proAF()}<div class="chips pr-chips" role="group" aria-label="種目でしぼる"><button data-prsp="" aria-pressed="${!PROST.sp}">すべての種目</button>${Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<button data-prsp="${k}" aria-pressed="${PROST.sp===k}">${proSpJa(k)} ${n}</button>`).join("")}</div>
 ${L.length?`<h2>日本から、アメリカの大学へ</h2><p class="body">出身の都道府県から、プレーしたアメリカの大学（NCAA）への線です。色は種目、点の大きさは人数です。</p>
 <figure class="pr-fig">${proFlowSvg(L)}</figure>
 <h2>アメリカの大学から、世界へ</h2><p class="body">大学のあと、プロとして、または代表をめざして競技を続けた国・地域と人数です。日本に帰って競技を続けた人もふくみます（1人が複数の国でプレーしていれば、それぞれに数えています）。</p>
 <figure class="pr-fig">${proWorldSvg(L)}</figure>${proCtryList(B)}
 <h2>どんな先輩たちか</h2><p class="body">${stDate(PROS.ck)}時点です。</p>${proWho(B)}
 ${PROST.cat==="n"?"":proCross(L)}
 <h2 id="pr-list">${PROST.sp?proSpJa(PROST.sp)+"の":""}${ttl}（${L.length}人）</h2>${proAF()}<p class="body">名前を押すと、日本からプロ・日本代表までの道のりと出典が出ます。</p>
 ${Object.entries(G).map(([k,l])=>`<h3 class="pr-h3">${proSpJa(k)}<span>${l.length}人</span></h3><ul class="prl">${l.map(proCard).join("")}</ul>`).join("")}`:`<p class="body">この条件に当てはまる先輩は、まだ見つかっていません。</p>${proAF()}`}`}
VIEWS["j-pros"]=()=>{const N=PROS.p.length,NP=PROS.p.filter(proIsP).length,NN=PROS.p.filter(proIsN).length,S=new Set(PROS.p.map(p=>p.sp)).size,C=new Set(PROS.p.flatMap(p=>[...proPlaces(p)])).size,U=new Set(PROS.p.map(p=>proNCAA(p)[0])).size;
 return`${gHead("先輩｜プロ・日本代表になった先輩",`日本で育った${N}人が、NCAAからプロや日本代表に`,`日本で育ち、アメリカの大学でNCAAのチームに入り、そのあとプロになった人、日本代表としてオリンピックや世界選手権に出た人です。NBA、MLB、NFL、MLS、ヨーロッパのリーグ、日本のBリーグやWEリーグ、競技を変えてプロレスのWWEへ進んだ先輩もいます。`)}
 ${senSw("j-pros")}
 <dl class="pr-st"><div><dt>先輩</dt><dd>${N}<span>人</span></dd></div><div><dt>プロ</dt><dd>${NP}<span>人</span></dd></div><div><dt>日本代表</dt><dd>${NN}<span>人</span></dd></div><div><dt>種目</dt><dd>${S}</dd></div><div><dt>アメリカの大学</dt><dd>${U}<span>校</span></dd></div><div><dt>競技を続けた国・地域</dt><dd>${C}</dd></div></dl>
 <div id="pr-body">${proBody()}</div>
 <section class="ab-s pr-meth"><h2>この一覧の作り方</h2><ul class="ab-u"><li>載せた人：日本で育ち（都道府県が分かる人）、アメリカの大学でNCAA（D1〜D3）のチームに在籍し、そのあと、①プロのリーグ・ツアー・団体と契約した人、または②日本代表として、オリンピック・パラリンピック、世界選手権・ワールドカップ、パンパシフィック選手権・アジア大会・アジア選手権、ユニバーシアード（世界大学競技大会）などのシニアの国際大会に、日本代表として出場した・代表に選ばれた人です。プロでない人もふくみます。ジュニア（U20など）だけの代表歴は数えていません。</li><li>載せていない人：日本で生まれて海外で育った人、短大（NJCAAなど）やNAIAだけでNCAAの経験がない人、社会人・アマチュアのリーグだけで代表歴のない人、情報の確かさが足りない人。</li><li>名前：漢字は、日本の競技団体・所属先・報道などで確かめられた人だけ漢字で書いています。確かめられない人は、ローマ字で書いています。</li><li>確かめ方：大学の公式ロスター、リーグ・球団・クラブの公式サイト、日本の競技団体・JOC・国際競技団体の公式記録。移籍の年など一部は報道・Wikipediaで補い、出典にその旨を書いています。</li><li>${stDate(PROS.ck)}時点です。調べきれていない先輩がいる可能性があります。載っていない先輩や、まちがいに気づいた方は、<button class="lnk0" data-go="c-remove">削除・訂正のご依頼</button>からお知らせください。</li></ul></section>
 ${gNext()}`};
function proSetup(){const b=document.getElementById("pr-body");if(!b||b.dataset.on)return;b.dataset.on=1;
 b.addEventListener("click",e=>{const c=e.target.closest("[data-prsp]");if(c){PROST.sp=c.dataset.prsp;if(PROST.a&&!proList().length)PROST.a=null;b.innerHTML=proBody();return}
  const g=e.target.closest("[data-prcat]");if(g){PROST.cat=g.dataset.prcat;if(PROST.sp&&!proBase().length)PROST.sp="";if(PROST.a&&!proList().length)PROST.a=null;b.innerHTML=proBody()}})
 if(PROST.go){PROST.go=0;requestAnimationFrame(()=>{const h=document.getElementById("pr-list");if(h)h.scrollIntoView({block:"start",behavior:"auto"})})}}
 
 
function proGoA(t,v,keep){PROST.a=t?{t,v}:null;if(t&&!keep){PROST.sp="";PROST.cat=""}
 const d=document.getElementById("pdlg");if(d&&d.open)try{d.close()}catch(_){}
 const b=document.getElementById("pr-body");
 if(cur==="j-pros"&&b){b.innerHTML=proBody();if(typeof phrases==="function")phrases(b);if(t){const h=document.getElementById("pr-list");if(h)h.scrollIntoView({block:"start",behavior:MOT()?"smooth":"auto"})}}
 else{PROST.go=1;location.hash="j-pros"}}
document.addEventListener("click",e=>{const x=e.target.closest("[data-praj]");if(!x)return;e.preventDefault();const s=x.dataset.praj,k=s.indexOf("|");proGoA(k<0?"":s.slice(0,k),k<0?"":s.slice(k+1),!!x.closest("#pr-body"))});
 
const proLx=t=>/[À-ɏ]/.test(t)?`<span class="lx">${t}</span>`:t;
 
const proYr=y=>{y=String(y||"").trim();if(!y)return"";if(/^\d{4}-$/.test(y))return y.slice(0,4)+"年〜";if(/^\d{4}-\d{4}$/.test(y))return y.replace("-","〜")+"年";return y+(/\d$/.test(y)?"年":"")};
 
const proNrm=t=>String(t||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\(.*?\)|（.*?）/g,"").replace(/^the /,"").replace(/[^a-z0-9]/g,"");
let PRO_UK=null;
function proUniKey(n){if(typeof UNIX==="undefined")return"";
 if(!PRO_UK){PRO_UK=new Map();const E=Object.entries(UNIX);E.forEach(([k,u])=>PRO_UK.set(proNrm(u.n),k));
   
  E.forEach(([k,u])=>{if(!/,/.test(u.n))return;const b=proNrm(u.n.replace(/,.*$/,""));if(!PRO_UK.has(b))PRO_UK.set(b,k)})}
 return PRO_UK.get(proNrm(n))||""}
const PRO_ORG_AL={"早稲田実業高校":"早稲田実業学校高等部"};
function proOrgId(t){if(typeof JO==="undefined")return"";t=String(t||"").replace(/（.*?）/g,"").trim();t=PRO_ORG_AL[t]||t;if(!t)return"";
 const n=t.replace(/高校$/,"高等学校"),PF=/(県立|都立|府立|道立|市立|区立|付属|附属|系属)$/;
 const ok=x=>{const raw=String(x||""),y=raw.replace(/（.*?）/g,"").trim();if(!y)return false;
  return y===t||y===n||(y.endsWith(n)&&PF.test(y.slice(0,-n.length)))||(n.endsWith(y)&&PF.test(n.slice(0,-y.length)))||raw.includes("旧・"+n)};
 let k=JO.findIndex(o=>ok(o[1]));if(k>=0)return"o"+k;
 if(typeof PSI!=="undefined"){k=PSI.findIndex(q=>q[7]&&(ok(q[1])||ok(q[0])));if(k>=0)return"p"+k}return""}
 
function proFromUni(key){return PROS.p.filter(p=>p.us.some(u=>/^NCAA/.test(u[1])&&proUniKey(u[0])===key))}
function proFromOrg(id){return PROS.p.filter(p=>[...(p.js||[]),...(p.jl||[]).map(j=>j[0])].some(s=>proOrgId(s)===id)||p.us.some(u=>{const k=/^NCAA/.test(u[1])&&proUniKey(u[0]);return k&&UNIX[k].og===id}))}
function proMini(L,t){if(!L.length)return"";return`<div class="sorg pr-mini"><p class="th">${t}（${L.length}人）</p><ul>${L.map(p=>`<li><button type="button" class="lnk0" data-pro="${p.i}">${proNm(p)}</button><span>${proSpJa(p.sp)}・${[proIsP(p)?"プロ":"",proIsN(p)?"日本代表":""].filter(Boolean).join("・")}</span></li>`).join("")}</ul></div>`}
 
function carFromUni(key){return typeof CARS==="undefined"?[]:CARS.p.filter(p=>p.us.some(u=>/^NCAA/.test(u[1])&&proUniKey(u[0])===key))}
function carFromOrg(id){return typeof CARS==="undefined"?[]:CARS.p.filter(p=>String(p.js||"").split(/[、,／\/]/).some(s=>s.trim()&&proOrgId(s)===id)||p.us.some(u=>{const k=/^NCAA/.test(u[1])&&proUniKey(u[0]);return k&&UNIX[k].og===id}))}
function stfFromUni(key){return typeof STF==="undefined"?[]:STF.p.filter(p=>[p.cur,...(p.usu||[]),...p.st.filter(s=>s[3]&&s[3].us).map(s=>s[1])].some(n=>proUniKey(n)===key))}
function stfFromOrg(id){return typeof STF==="undefined"?[]:STF.p.filter(p=>(p.jpu||[]).some(s=>proOrgId(s)===id)||p.st.some(s=>/日本の大学・学校|高校/.test(s[0])&&proOrgId(s[1])===id))}
function pplMini(id,tit,pros,cars,stfs){const g=[];
 if(pros.length)g.push(`<p class="th">${tit[0]}（${pros.length}人）</p><ul>${pros.map(p=>`<li><button type="button" class="lnk0" data-pro="${p.i}">${proNm(p)}</button><span>${proSpJa(p.sp)}・${[proIsP(p)?"プロ":"",proIsN(p)?"日本代表":""].filter(Boolean).join("・")}</span></li>`).join("")}</ul>`);
 if(cars.length)g.push(`<p class="th">${tit[1]}（${cars.length}人）</p><ul>${cars.map(p=>`<li><button type="button" class="lnk0" data-car="${p.i}">${carNm(p)}</button><span>${(typeof CAR_F!=="undefined"&&CAR_F[p.now])||""}</span></li>`).join("")}</ul>`);
 if(stfs.length)g.push(`<p class="th">${tit[2]}（${stfs.length}人）</p><ul>${stfs.map(p=>`<li><button type="button" class="lnk0" data-stf="${p.i}">${stfNm(p)}</button><span>${p.cur}・${p.role}</span></li>`).join("")}</ul>`);
 return g.length?`<div class="sorg pr-mini">${g.join("")}</div>`:""}
const PPL_U=["この大学からプロ・日本代表になった先輩","この大学を出て、アスリート以外の道に進んだ先輩","この大学で学んだ・働いた、日本出身のスタッフ"];
const PPL_O=["ここからNCAAを経て、プロ・日本代表になった先輩","ここからNCAAを経て、アスリート以外の道に進んだ先輩","ここを卒業して、NCAAの大学で働くスタッフ"];
const pplUni=key=>pplMini(key,PPL_U,proFromUni(key),carFromUni(key),stfFromUni(key));
const pplOrg=id=>pplMini(id,PPL_O,proFromOrg(id),carFromOrg(id),stfFromOrg(id));
const proBtn=(a,t)=>`<button type="button" class="pr-lk" ${a}>${t}</button>`;
const proQ=v=>String(v).replace(/"/g,"&quot;");
 
function proView(id){const p=PROS.p.find(x=>x.i===id);if(!p)return"";
 const jl=(p.jl||[]).filter(j=>j[1]||j[2]);
 const org=s=>{const id=proOrgId(s);return id?proBtn(`data-org="${id}"`,s):s};
 const st=[[proBtn(`data-praj="pf|${proQ(p.pf)}"`,p.pf)+(p.ct?" "+p.ct:""),"出身",jl.length?"":(p.js.length?p.js.map(org).join("、"):""),"jp"],
  ...jl.map(j=>[org(j[0]),"日本の"+(j[1]||"学校"),[j[2],j[3]&&j[3]!==p.pf?j[3]:""].filter(Boolean).join("・"),"jp"]),
  ...p.us.map(u=>{const k=/^NCAA/.test(u[1])?proUniKey(u[0]):"";return[k?proBtn(`data-uni="${k}"`,u[0]):u[0],proLv(u[1]),[u[2],proYr(u[3])].filter(Boolean).join("・"),"us"]}),
  ...p.pro.map(x=>{const cl=x[2]&&PROS.c[x[2]]&&x[1].toLowerCase()===String(PROS.cen&&PROS.cen[x[2]]||"").toLowerCase();
   const lb=x[1]===x[0]?"プロツアー":cl?"プロのクラブ":proLgs(x).map(l=>proBtn(`data-praj="pl|${proQ(l)}"`,l)).join(" / ");
   return[proLx(x[0]),lb+(x[2]&&PROS.c[x[2]]?"（"+PROS.c[x[2]][2]+"）":""),[proYr(x[3]),proHow(x[4])].filter(Boolean).join("・"),"pro"]}),
  ...(p.af||[]).map(a=>[proLx(a[0]),"大学のあとの拠点"+(a[1]&&PROS.c[a[1]]?"（"+PROS.c[a[1]][2]+"）":""),proYr(a[2]),"af"])];
 const nat=p.nat||[];
 const lab=[proIsP(p)?"プロ":"",proIsN(p)?"日本代表":""].filter(Boolean).join("・");
 return`<div class="pdh unh"><div class="pdt"><p class="pds">${p.path?p.path:`${typeof RT!=="undefined"&&RT["sp-"+p.sp]?proBtn(`data-go="sp-${p.sp}"`,proSpJa(p.sp)):proSpJa(p.sp)}・${lab}になった先輩`}</p><h2 id="pdn">${proNm(p)}</h2><p class="pdj">${[proSub(p),p.by?`<span class="nw">${p.by}年生まれ</span>`:""].filter(Boolean).join("・")}</p>${typeof favBtn==="function"?`<p class="pd-fav">${favBtn("pro",p.i,proNm(p))}</p>`:""}</div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 ${p.hl?`<p class="pr-hl">${p.hl}</p>`:""}
 <h3 class="pr-h3">日本から、いまの場所までの道のり</h3>${proRouteSvg(p)}<ol class="pr-tl">${st.map(s=>`<li class="${s[3]}"><b>${s[0]}</b><span>${s[1]}</span>${s[2]?`<small>${s[2]}</small>`:""}</li>`).join("")}</ol>
 ${nat.length?`<h3 class="pr-h3">日本代表として</h3><ul class="pr-nat">${nat.map(n=>`<li><b>${n[2]?proBtn(`data-praj="nat|${proQ(n[2])}"`,n[0]):n[0]}</b><span>${[n[3]==="登録"?"代表に選ばれた":"",n[4]].filter(Boolean).join("・")}</span></li>`).join("")}</ul>`:""}
 ${proSame(p)}
 <h3 class="pr-h3">出典</h3><ul class="pr-src">${p.src.map(s=>`<li><a href="${s[0]}" target="_blank" rel="noopener">${s[0].replace(/^https?:\/\/(www\.)?/,"").split("/")[0]}</a>${s[2]?"":"<em>報道・二次情報</em>"}<span>${s[1]}</span></li>`).join("")}</ul>
 <p class="pdf"><span>${stDate(PROS.ck)}時点。${p.kv?"漢字の表記を公開資料で確かめられていないため、ローマ字で書いています。":""}${p.cf==="m"?"この人の情報の一部は、公式の資料でなく報道・Wikipediaによるものです。":""}まちがいに気づいた方は「削除・訂正のご依頼」からお知らせください。</span></p>`}
 
function proHomeFind(){const P=PROS.p.filter(proIsP),N=PROS.p.filter(proIsN);
 const lg=Object.entries(proCnt(P,"pl",p=>[...new Set(p.pro.flatMap(proLgs))])).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const nt=Object.entries(proCnt(N,"nat",p=>[...proNatK(p)])).sort((a,b)=>(PRO_NK.indexOf(a[0])+1||9)-(PRO_NK.indexOf(b[0])+1||9)).slice(0,4);
 return`<div class="hpr-f"><p>リーグ・大会から、その道に進んだ先輩をさがす</p><ul class="pr-cl">${lg.map(([k,n])=>proAB("pl",k,n)).join("")}${nt.map(([k,n])=>proAB("nat",k,n)).join("")}</ul></div>`}
 
function senSw(on){const n1=typeof JSUM!=="undefined"?JSUM.records:"",n2=PROS.p.length,n3=typeof CARS!=="undefined"?CARS.p.length:0,n4=typeof STF!=="undefined"?STF.p.length+(STF.cw||[]).length:0;
 const b=(id,sm,t,n)=>`<button type="button" data-go="${id}"${on===id?' aria-current="page"':""}><small>${sm}</small><b>${t}</b><span>${n}人</span></button>`;
 return`<nav class="sen-sw s4" aria-label="先輩の種類">${b("j-people","いまNCAAでプレーしている","現役の先輩",n1)}${b("j-pros","大学のあと、プロ・日本代表に","プロ・日本代表になった先輩",n2)}${n3?b("j-careers","コーチ・スポーツの仕事・会社・起業","アスリート以外の道に進んだ先輩",n3):""}${n4?b("j-staff","コーチ・トレーナー・S&C・運営","NCAAの大学で働くスタッフ",n4):""}</nav>`}
 
function proSame(p){const R=[],seen=new Set(),add=(t,v)=>{if(!v)return;const k=t+"|"+v;if(seen.has(k))return;seen.add(k);const n=PROS.p.filter(q=>PRO_A[t].f(q,v)).length;if(n>1)R.push([t,v,n])};
 add("pf",p.pf);p.us.filter(u=>/^NCAA/.test(u[1])).forEach(u=>add("un",u[0]));p.pro.forEach(x=>proLgs(x).forEach(l=>add("pl",l)));[...proPlaces(p)].forEach(k=>add("ct",k));if(proIsN(p))[...proNatK(p)].forEach(k=>add("nat",k));if(proIsP(p))add("how",proHowC(p));
 if(!R.length)return"";return`<h3 class="pr-h3">同じ道を通った先輩</h3><ul class="pr-same">${R.map(([t,v,n])=>`<li><button type="button" data-praj="${t}|${String(v).replace(/"/g,"&quot;")}"><small>${PRO_A[t].l}</small><b>${PRO_A[t].n(v)}</b><span>${n}人</span></button></li>`).join("")}</ul>`}
 
function proRouteSvg(p){const G=GEO.W,C=PROS.c;const pts=[["jp","日本"],["us","アメリカの大学"]];
 const add=(k,t)=>{if(!k||!C[k])return;const l=pts[pts.length-1];if(l[0]===k){if(l[1].indexOf(t)<0)l[1]+="・"+t;return}pts.push([k,C[k][2]+"で"+t])};
 p.pro.forEach(x=>add(x[2],"プロ"));(p.af||[]).forEach(a=>add(a[1],"競技"));
 const arc=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,d=Math.hypot(b[0]-a[0],b[1]-a[1]);return`M${a[0]},${a[1]}Q${mx.toFixed(1)},${(my-d*.3).toFixed(1)} ${b[0]},${b[1]}`};
 let ln="";for(let k=1;k<pts.length;k++)ln+=`<path class="prr-a" d="${arc(C[pts[k-1][0]],C[pts[k][0]])}" marker-end="url(#prr-m)"/>`;
 const xs=pts.map(([k])=>C[k][0]),x0=Math.max(0,Math.min(...xs)-90),x1=Math.min(G.w,Math.max(...xs)+90),ys=pts.map(([k])=>C[k][1]),y0=Math.max(0,Math.min(...ys)-110),y1=Math.min(G.h,Math.max(...ys)+60);
  
 const R=Math.max(9,(x1-x0)/44),seen={};const dots=pts.map(([k,t],i)=>{const n=seen[k]=(seen[k]||0)+1,c=C[k],x=(c[0]+(n-1)*R*2.3).toFixed(1);return`<g class="prr-d"><circle cx="${x}" cy="${c[1]}" r="${R.toFixed(1)}"/><text x="${x}" y="${c[1]}" dominant-baseline="central" style="font-size:${(R*1.15).toFixed(1)}px">${i+1}</text></g>`}).join("");
 return`<figure class="prr"><svg viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" role="img" aria-label="${proNm(p)}さんの道のり：${pts.map(x=>x[1]).join("、")}"><defs><marker id="prr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z"/></marker></defs><path class="pw-l" d="${G.land}"/><path class="pw-u" d="${G.usa}"/>${ln}${dots}</svg>
 <figcaption><ol class="prr-l">${pts.map(x=>`<li>${x[1]}</li>`).join("")}</ol></figcaption></figure>`}
function proOpen(id){if(typeof dlgGo==="function")dlgGo("p",id)}
document.addEventListener("click",e=>{const t=e.target.closest("[data-pro]");if(!t||t.closest(".ac-wrap"))return;e.preventDefault();proOpen(t.dataset.pro)});



const CAR_F={coach:"コーチ・監督",pro:"スポーツの専門職",admin:"スポーツの運営・ビジネス",found:"起業・経営",biz:"会社員・専門職"};
const CAR_FD={coach:"大学・高校・クラブ・代表チームのコーチや監督",pro:"通訳・アスレティックトレーナー・分析・スカウトなど",admin:"大学の体育局・リーグ・球団やクラブのフロント",found:"会社を立ち上げた・経営している",biz:"会社員・医師・教員など、スポーツ以外の仕事"};
const CARST={f:"",sp:"",a:null,go:0};
const carNm=p=>p.ja||p.en,carSub=p=>p.ja?p.en:"";
const carLast=p=>p.car[p.car.length-1]||[];
const carCtry=k=>typeof PROS!=="undefined"&&PROS.c[k]?PROS.c[k][2]:k==="jp"?"日本":k==="us"?"アメリカ":k;
const carLv=l=>typeof proLv==="function"?proLv(l):l;
 
const CAR_A={
 now:{l:"いまの仕事の分野",f:(p,v)=>p.now===v,n:v=>CAR_F[v]||v},
 fld:{l:"これまでに経験した分野",f:(p,v)=>p.car.some(c=>c[2]===v),n:v=>CAR_F[v]||v},
 ct:{l:"働いた国・地域",f:(p,v)=>p.car.some(c=>c[3]===v),n:v=>carCtry(v)},
 lv:{l:"アメリカの大学の区分",f:(p,v)=>p.us.some(u=>carLv(u[1])===v),n:v=>v},
 un:{l:"アメリカの大学",f:(p,v)=>p.us.some(u=>u[0]===v),n:v=>v},
 pf:{l:"出身の都道府県",f:(p,v)=>p.pf===v,n:v=>v},
 sp:{l:"大学でやった種目",f:(p,v)=>p.sp===v,n:v=>typeof proSpJa==="function"?proSpJa(v):v}};
const carA=(p,a)=>!a||!CAR_A[a.t]||CAR_A[a.t].f(p,a.v);
const carBase=()=>CARS.p.filter(p=>(!CARST.f||p.now===CARST.f)&&(!CARST.sp||p.sp===CARST.sp));
const carList=()=>carBase().filter(p=>carA(p,CARST.a));
const carCnt=(L,keys)=>{const N={};L.forEach(p=>new Set(keys(p).filter(Boolean)).forEach(k=>N[k]=(N[k]||0)+1));return N};
const carAB=(t,v,n)=>{const on=CARST.a&&CARST.a.t===t&&CARST.a.v===v;return`<li class="prab"><button type="button" data-caraj="${t}|${String(v).replace(/"/g,"&quot;")}" aria-pressed="${on}"><span>${CAR_A[t].n(v)}</span><b>${n}<small>人</small></b></button></li>`};
const carUl=(t,N,ord)=>`<ul class="pr-cl">${Object.entries(N).sort(ord||((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]),"ja"))).map(([k,n])=>carAB(t,k,n)).join("")}</ul>`;
function carWho(B){const FO=Object.keys(CAR_F);
 return`<div class="pr-who"><p class="pr-who-l">項目を押すと、当てはまる先輩だけの一覧になります。</p>
 <div><h3 class="pr-h3">いまの仕事の分野</h3>${carUl("now",carCnt(B,p=>[p.now]),(a,b)=>FO.indexOf(a[0])-FO.indexOf(b[0]))}
 <h3 class="pr-h3">これまでに経験した分野</h3>${carUl("fld",carCnt(B,p=>p.car.map(c=>c[2])),(a,b)=>FO.indexOf(a[0])-FO.indexOf(b[0]))}
 <h3 class="pr-h3">働いた国・地域</h3>${carUl("ct",carCnt(B,p=>p.car.map(c=>c[3])))}</div>
 <div><h3 class="pr-h3">大学でやった種目</h3>${carUl("sp",carCnt(B,p=>[p.sp]))}
 <h3 class="pr-h3">アメリカの大学の区分</h3>${carUl("lv",carCnt(B,p=>p.us.map(u=>carLv(u[1]))))}
 <h3 class="pr-h3">出身の都道府県</h3>${carUl("pf",carCnt(B,p=>[p.pf]))}</div>
 <div><h3 class="pr-h3">アメリカの大学</h3>${carUl("un",carCnt(B,p=>p.us.map(u=>u[0])))}</div></div>`}
function carAF(){const a=CARST.a;if(!a||!CAR_A[a.t])return"";return`<div class="pr-af" role="status"><span>しぼり込み中</span><b>${CAR_A[a.t].l}：${CAR_A[a.t].n(a.v)}</b><button type="button" data-caraj="">解除する</button></div>`}
function carCard(p){const u=p.us[p.us.length-1]||[],l=carLast(p);
 return`<li><button class="prc crc" data-car="${p.i}" style="--sc:${typeof proCol==="function"?proCol(p.sp):"#1f3b57"}"><span class="prc-sp">${typeof proSpJa==="function"?proSpJa(p.sp):p.sp}</span><b>${carNm(p)}</b>${carSub(p)?`<small>${carSub(p)}</small>`:""}<span class="prc-t"><i class="prt c-${p.now}">${CAR_F[p.now]||""}</i></span>
 <span class="prc-r">${p.pf?`<span>${p.pf}</span><i aria-hidden="true">→</i>`:""}<span>${u[0]||""}<em>${carLv(u[1]||"")}</em></span><i aria-hidden="true">→</i><span>${l[0]||""}<em>${l[1]||""}</em></span></span></button></li>`}
function carBody(){const B=carBase(),L=carList(),FO=Object.keys(CAR_F),fc={"":CARS.p.length},sc={};CARS.p.forEach(p=>fc[p.now]=(fc[p.now]||0)+1);CARS.p.filter(p=>!CARST.f||p.now===CARST.f).forEach(p=>sc[p.sp]=(sc[p.sp]||0)+1);
 const G={};L.forEach(p=>(G[p.now]=G[p.now]||[]).push(p));
 return`<div class="pr-cat car-cat" role="group" aria-label="仕事の分野でしぼる">${[["","すべて"],...FO.filter(k=>fc[k]).map(k=>[k,CAR_F[k]])].map(([k,t])=>`<button data-carf="${k}" aria-pressed="${CARST.f===k}">${t}<small>${fc[k]}人</small></button>`).join("")}</div>
 ${carAF()}<div class="chips pr-chips" role="group" aria-label="種目でしぼる"><button data-carsp="" aria-pressed="${!CARST.sp}">すべての種目</button>${Object.entries(sc).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<button data-carsp="${k}" aria-pressed="${CARST.sp===k}">${typeof proSpJa==="function"?proSpJa(k):k} ${n}</button>`).join("")}</div>
 <h2>どんな先輩たちか</h2><p class="body">${typeof stDate==="function"?stDate(CARS.ck):CARS.ck}時点です。</p>${carWho(B)}
 <h2 id="car-list">${CARST.a||CARST.f||CARST.sp?"当てはまる先輩":"すべての先輩"}（${L.length}人）</h2>${carAF()}<p class="body">名前を押すと、日本からいまの仕事までの道のりと出典が出ます。</p>
 ${L.length?FO.filter(k=>G[k]).map(k=>`<h3 class="pr-h3">${CAR_F[k]}<span>${G[k].length}人</span></h3><p class="mut2">${CAR_FD[k]}</p><ul class="prl">${G[k].map(carCard).join("")}</ul>`).join(""):`<p class="body">この条件に当てはまる先輩は、まだ見つかっていません。</p>`}`}
VIEWS["j-careers"]=()=>{const N=CARS.p.length,U=new Set(CARS.p.flatMap(p=>p.us.map(u=>u[0]))).size,S=new Set(CARS.p.map(p=>p.sp)).size;
 return`${gHead("先輩｜アスリート以外の道に進んだ先輩",`NCAAのあと、コーチ・スポーツの仕事・会社や起業へ`,`日本で育ち、アメリカの大学で競技したあと、コーチ、通訳やトレーナーなどのスポーツの専門職、球団や大学の運営、会社員、起業など、選手とはちがう道で活躍している先輩です。大学での経験が、どんな仕事につながっているかを見られます。`)}
 ${typeof senSw==="function"?senSw("j-careers"):""}
 <dl class="pr-st"><div><dt>先輩</dt><dd>${N}<span>人</span></dd></div>${Object.keys(CAR_F).map(k=>{const n=CARS.p.filter(p=>p.now===k).length;return n?`<div><dt>${CAR_F[k]}</dt><dd>${n}<span>人</span></dd></div>`:""}).join("")}<div><dt>アメリカの大学</dt><dd>${U}<span>校</span></dd></div><div><dt>種目</dt><dd>${S}</dd></div></dl>
 <div id="car-body">${carBody()}</div>
 <section class="ab-s pr-meth"><h2>この一覧の作り方</h2><ul class="ab-u"><li>載せた人：日本で育ち、アメリカの大学（NCAA・NAIA・短大）で学生アスリートとして競技し、そのあと選手以外の仕事をしている（していた）人です。プロ選手・日本代表になった人は「プロ・日本代表になった先輩」にいます（コーチなどになった人は、こちらにも載せることがあります）。</li><li>使った情報：職場・チーム・会社・大学の公式ページ（スタッフ紹介・役員紹介・プレスリリース）と、本人が自分の経歴を語ったインタビュー記事、在籍を確かめるための大学の公式ロスターだけです。SNS・個人のブログは使っていません。</li><li>生年月日・住所・収入は載せていません。名前の漢字は、公式ページか本人のインタビューで確かめられた人だけです。</li><li>まだ一部の人しか調べられていません。順に増やします。載せてほしくない方、まちがいに気づいた方は「削除・訂正のご依頼」からお知らせください。</li></ul></section>
 ${typeof gNext==="function"?gNext():""}`};
function carSetup(){const b=document.getElementById("car-body");if(!b||b.dataset.on)return;b.dataset.on=1;
 b.addEventListener("click",e=>{const f=e.target.closest("[data-carf]"),s=e.target.closest("[data-carsp]");
  if(f){CARST.f=f.dataset.carf;if(CARST.sp&&!carBase().length)CARST.sp="";if(CARST.a&&!carList().length)CARST.a=null;b.innerHTML=carBody();if(typeof phrases==="function")phrases(b);return}
  if(s){CARST.sp=s.dataset.carsp;if(CARST.a&&!carList().length)CARST.a=null;b.innerHTML=carBody();if(typeof phrases==="function")phrases(b)}});
 if(CARST.go){CARST.go=0;requestAnimationFrame(()=>{const h=document.getElementById("car-list");if(h)h.scrollIntoView({block:"start"})})}}
 
function carGoA(t,v,keep){CARST.a=t?{t,v}:null;if(t&&!keep){CARST.f="";CARST.sp=""}
 const d=document.getElementById("pdlg");if(d&&d.open)try{d.close()}catch(_){}
 const b=document.getElementById("car-body");
 if(cur==="j-careers"&&b){b.innerHTML=carBody();if(typeof phrases==="function")phrases(b);if(t){const h=document.getElementById("car-list");if(h)h.scrollIntoView({block:"start",behavior:MOT()?"smooth":"auto"})}}
 else{CARST.go=1;location.hash="j-careers"}}
document.addEventListener("click",e=>{const x=e.target.closest("[data-caraj]");if(!x)return;e.preventDefault();const s=x.dataset.caraj,k=s.indexOf("|");carGoA(k<0?"":s.slice(0,k),k<0?"":s.slice(k+1),!!x.closest("#car-body"))});
 
function carRouteSvg(p){if(typeof GEO==="undefined"||typeof PROS==="undefined")return"";const G=GEO.W,C=PROS.c;const pts=[["jp","日本"],["us","アメリカの大学"]];
 p.car.forEach(c=>{const k=c[3];if(!k||!C[k])return;const l=pts[pts.length-1];if(l[0]===k){if(l[1].indexOf("仕事")<0)l[1]+="・仕事";return}pts.push([k,C[k][2]+"で仕事"])});
 const arc=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,d=Math.hypot(b[0]-a[0],b[1]-a[1]);return`M${a[0]},${a[1]}Q${mx.toFixed(1)},${(my-d*.3).toFixed(1)} ${b[0]},${b[1]}`};
 let ln="";for(let k=1;k<pts.length;k++)ln+=`<path class="prr-a" d="${arc(C[pts[k-1][0]],C[pts[k][0]])}" marker-end="url(#crr-m)"/>`;
 const xs=pts.map(([k])=>C[k][0]),ys=pts.map(([k])=>C[k][1]),x0=Math.max(0,Math.min(...xs)-90),x1=Math.min(G.w,Math.max(...xs)+90),y0=Math.max(0,Math.min(...ys)-110),y1=Math.min(G.h,Math.max(...ys)+60);
 const R=Math.max(9,(x1-x0)/44),seen={};const dots=pts.map(([k],i)=>{const n=seen[k]=(seen[k]||0)+1,c=C[k],x=(c[0]+(n-1)*R*2.3).toFixed(1);return`<g class="prr-d"><circle cx="${x}" cy="${c[1]}" r="${R.toFixed(1)}"/><text x="${x}" y="${c[1]}" dominant-baseline="central" style="font-size:${(R*1.15).toFixed(1)}px">${i+1}</text></g>`}).join("");
 return`<figure class="prr"><svg viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" role="img" aria-label="${carNm(p)}さんの道のり：${pts.map(x=>x[1]).join("、")}"><defs><marker id="crr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z"/></marker></defs><path class="pw-l" d="${G.land}"/><path class="pw-u" d="${G.usa}"/>${ln}${dots}</svg>
 <figcaption><ol class="prr-l">${pts.map(x=>`<li>${x[1]}</li>`).join("")}</ol></figcaption></figure>`}
 
function carSame(p){const R=[],seen=new Set(),add=(t,v)=>{if(!v)return;const k=t+"|"+v;if(seen.has(k))return;seen.add(k);const n=CARS.p.filter(q=>CAR_A[t].f(q,v)).length;if(n>1)R.push([t,v,n])};
 add("now",p.now);p.car.forEach(c=>add("fld",c[2]));add("sp",p.sp);p.us.forEach(u=>{add("un",u[0]);add("lv",carLv(u[1]))});add("pf",p.pf);p.car.forEach(c=>add("ct",c[3]));
 if(!R.length)return"";return`<h3 class="pr-h3">同じ道を通った先輩</h3><ul class="pr-same">${R.map(([t,v,n])=>`<li><button type="button" data-caraj="${t}|${String(v).replace(/"/g,"&quot;")}"><small>${CAR_A[t].l}</small><b>${CAR_A[t].n(v)}</b><span>${n}人</span></button></li>`).join("")}</ul>`}
const carYr=y=>typeof proYr==="function"?proYr(y):y;
function carView(id){const p=CARS.p.find(x=>x.i===id);if(!p)return"";
 const B=(a,t)=>typeof proBtn==="function"?proBtn(a,t):t,Q=v=>String(v).replace(/"/g,"&quot;");
 const org=s=>{const id=typeof proOrgId==="function"?proOrgId(s):"";return id?B(`data-org="${id}"`,s):s};
 const st=[[p.pf?B(`data-caraj="pf|${Q(p.pf)}"`,p.pf):"日本","出身",p.js?String(p.js).split("、").map(org).join("、"):"","jp"],
  ...p.us.map(u=>{const k=/^NCAA/.test(u[1])&&typeof proUniKey==="function"?proUniKey(u[0]):"";return[k?B(`data-uni="${k}"`,u[0]):u[0],carLv(u[1]),[u[2],carYr(u[3])].filter(Boolean).join("・"),"us"]}),
  ...p.car.map(c=>[c[0],c[1],[c[3]?B(`data-caraj="ct|${Q(c[3])}"`,carCtry(c[3])):"",carYr(c[4])].filter(Boolean).join("・"),"pro"])];
 const off=(p.src||[]).find(s=>s[2]===1);
 return`<div class="pdh unh"><div class="pdt"><p class="pds">${typeof RT!=="undefined"&&RT["sp-"+p.sp]&&typeof proBtn==="function"?proBtn(`data-go="sp-${p.sp}"`,proSpJa(p.sp)):(typeof proSpJa==="function"?proSpJa(p.sp):p.sp)}・${CAR_F[p.now]?(typeof proBtn==="function"?proBtn(`data-caraj="now|${p.now}"`,CAR_F[p.now]):CAR_F[p.now]):""}</p><h2 id="pdn">${carNm(p)}</h2>${carSub(p)?`<p class="pdj">${carSub(p)}</p>`:""}${typeof favBtn==="function"?`<p class="pd-fav">${favBtn("car",p.i,carNm(p))}</p>`:""}</div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 ${p.hl?`<p class="pr-hl">${p.hl}</p>`:""}
 ${off?`<p class="org-off" style="padding:0 20px"><a class="org-ob" href="${off[0]}" target="_blank" rel="noopener">公式のプロフィール<span aria-hidden="true">↗</span></a></p>`:""}
 <h3 class="pr-h3">日本から、いまの仕事までの道のり</h3>${carRouteSvg(p)}<ol class="pr-tl">${st.map(s=>`<li class="${s[3]}"><b>${s[0]}</b><span>${s[1]}</span>${s[2]?`<small>${s[2]}</small>`:""}</li>`).join("")}</ol>
 ${carSame(p)}
 <h3 class="pr-h3">出典</h3><ul class="pr-src">${p.src.map(s=>`<li><a href="${s[0]}" target="_blank" rel="noopener">${s[0].replace(/^https?:\/\/(www\.)?/,"").split("/")[0]}</a><em>${s[2]===2?"本人のインタビュー":s[2]===3?"大学の公式ロスター":"公式ページ"}</em><span>${s[1]}</span></li>`).join("")}</ul>
 <p class="pdf"><span>${typeof stDate==="function"?stDate(CARS.ck):CARS.ck}時点。肩書きは変わることがあります。最新の情報は公式ページでご確認ください。まちがいに気づいた方は「削除・訂正のご依頼」からお知らせください。</span></p>`}
document.addEventListener("click",e=>{const t=e.target.closest("[data-car]");if(!t||t.closest(".ac-wrap"))return;e.preventDefault();if(typeof dlgGo==="function")dlgGo("r",t.dataset.car)});



const STF_F={coach:"コーチ",med:"トレーナー",perf:"S&C・分析",admin:"運営"};
const STF_FD={coach:"ヘッドコーチ・アシスタントコーチ・大学院生のアシスタントコーチなど",med:"アスレティックトレーナー・理学療法士など、選手のけがの予防と治療（医療）",perf:"ストレングス＆コンディショニング（S&C、体づくり）・スポーツ科学・分析",admin:"体育局全体や競技の運営、広報、学業支援など"};
const STFST={f:"",a:null,go:0};
const stfNm=p=>p.ja||p.en,stfSub=p=>p.ja?p.en:"";
const stfSp=p=>p.sp.map(s=>typeof proSpJa==="function"?proSpJa(s):s).join("・");
 
const STF_A={
 now:{l:"いまの仕事",f:(p,v)=>p.now===v,n:v=>STF_F[v]||v},
 pf:{l:"出身の都道府県",f:(p,v)=>p.pf===v,n:v=>v},
 jpu:{l:"日本で卒業した学校",f:(p,v)=>p.jpu.includes(v),n:v=>v},
 usu:{l:"アメリカで学んだ大学",f:(p,v)=>p.usu.includes(v),n:v=>v},
 cst:{l:"いま働いている州",f:(p,v)=>p.cst===v,n:v=>typeof GST!=="undefined"&&GST[v]?`${GST[v].n}（${v}）`:v},
 sp:{l:"担当している種目",f:(p,v)=>p.sp.includes(v),n:v=>typeof proSpJa==="function"?proSpJa(v):v},
 ath:{l:"学生アスリートだったか",f:(p,v)=>(p.ath?"y":"n")===v,n:v=>v==="y"?"学生アスリートだった":"選手経験の記載なし"}};
const stfA=(p,a)=>!a||!STF_A[a.t]||STF_A[a.t].f(p,a.v);
const stfBase=()=>STF.p.filter(p=>!STFST.f||p.now===STFST.f);
const stfList=()=>stfBase().filter(p=>stfA(p,STFST.a));
const stfCnt=(L,keys)=>{const N={};L.forEach(p=>new Set(keys(p).filter(Boolean)).forEach(k=>N[k]=(N[k]||0)+1));return N};
const stfAB=(t,v,n)=>{const on=STFST.a&&STFST.a.t===t&&STFST.a.v===v;return`<li class="prab"><button type="button" data-stfaj="${t}|${String(v).replace(/"/g,"&quot;")}" aria-pressed="${on}"><span${t==="now"?' class="nw"':""}>${STF_A[t].n(v)}</span><b>${n}<small>人</small></b></button></li>`};
const stfUl=(t,N,ord)=>`<ul class="pr-cl">${Object.entries(N).sort(ord||((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]),"ja"))).map(([k,n])=>stfAB(t,k,n)).join("")}</ul>`;
function stfWho(B){const FO=Object.keys(STF_F);
 return`<div class="pr-who"><p class="pr-who-l">項目を押すと、当てはまる人だけの一覧になります。</p>
 <div><h3 class="pr-h3">いまの仕事</h3>${stfUl("now",stfCnt(B,p=>[p.now]),(a,b)=>FO.indexOf(a[0])-FO.indexOf(b[0]))}
 <h3 class="pr-h3">出身の都道府県</h3>${stfUl("pf",stfCnt(B,p=>[p.pf]))}
 <h3 class="pr-h3">学生アスリートだったか</h3>${stfUl("ath",stfCnt(B,p=>[p.ath?"y":"n"]))}</div>
 <div><h3 class="pr-h3">日本で卒業した学校</h3>${stfUl("jpu",stfCnt(B,p=>p.jpu))}
 <h3 class="pr-h3">担当している種目</h3>${stfUl("sp",stfCnt(B,p=>p.sp))}</div>
 <div><h3 class="pr-h3">アメリカで学んだ大学</h3>${stfUl("usu",stfCnt(B,p=>p.usu))}
 <h3 class="pr-h3">いま働いている州</h3>${stfUl("cst",stfCnt(B,p=>[p.cst]))}</div></div>`}
function stfAF(){const a=STFST.a;if(!a||!STF_A[a.t])return"";return`<div class="pr-af" role="status"><span>しぼり込み中</span><b>${STF_A[a.t].l}：${STF_A[a.t].n(a.v)}</b><button type="button" data-stfaj="">解除する</button></div>`}
function stfCard(p){const u=p.usu[p.usu.length-1]||"";
 return`<li><button class="prc crc stc" data-stf="${p.i}" style="--sc:${typeof proCol==="function"&&p.sp[0]?proCol(p.sp[0]):"#1f3b57"}"><span class="prc-sp">${p.sp.length?stfSp(p):"体育局"}</span><b>${stfNm(p)}</b>${stfSub(p)?`<small>${stfSub(p)}</small>`:""}<span class="prc-t"><i class="prt s-${p.now}">${STF_F[p.now]||""}</i></span>
 <span class="prc-r">${p.pf?`<span>${p.pf}</span><i aria-hidden="true">→</i>`:""}${p.jpu[0]?`<span>${p.jpu[0]}</span><i aria-hidden="true">→</i>`:""}${u&&u!==p.cur?`<span>${u}</span><i aria-hidden="true">→</i>`:""}<span>${p.cur}<em>${p.role}</em></span></span></button></li>`}
 
function stfAllSvg(L){if(typeof trBase!=="function")return"";let arcs="",dots="";const seen=new Set();
 L.forEach(p=>{const P=p.st.filter(s=>s[3]).map(s=>s[3].jp?tjp(...s[3].jp):tus(...s[3].us));const J=p.st.filter(s=>s[3]).map(s=>!!s[3].jp);
  for(let k=1;k<P.length;k++)arcs+=`<path d="${trArc(P[k-1],P[k],J[k-1]!==J[k])}"/>`;
  P.forEach((q,k)=>{const key=q.map(v=>v.toFixed(0)).join(",")+(k===P.length-1?"n":"");if(seen.has(key))return;seen.add(key);dots+=`<circle class="${k===P.length-1?"tpt last":J[k]?"tpt jp":"tpt"}" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${k===P.length-1?7:5}"/>`})});
 return`<svg class="tsvg stf-all" viewBox="0 0 1100 520" role="img" aria-label="日本の出身地・学校から、アメリカの大学と職場までの道のり（${L.length}人）">${trBase()}<g class="tsel">${arcs}</g>${dots}</svg>`}
function stfBody(){const B=stfBase(),L=stfList(),FO=Object.keys(STF_F),fc={"":STF.p.length};STF.p.forEach(p=>fc[p.now]=(fc[p.now]||0)+1);
 const G={};L.forEach(p=>(G[p.now]=G[p.now]||[]).push(p));
 return`<div class="pr-cat car-cat" role="group" aria-label="仕事でしぼる">${[["","すべて"],...FO.filter(k=>fc[k]).map(k=>[k,STF_F[k]])].map(([k,t])=>`<button data-stff="${k}" aria-pressed="${STFST.f===k}"><span class="nw">${t}</span><small>${fc[k]}人</small></button>`).join("")}</div>
 ${stfAF()}
 <h2>日本から、アメリカの大学で働くまで</h2><p class="body">日本の出身地・卒業した学校（青い点）から、アメリカで学んだ大学、いまの職場（赤い点）までを線で結んでいます。${STFST.a||STFST.f?"しぼり込んだ人だけを表示しています。":""}</p>
 <figure class="stf-map">${stfAllSvg(L)}<figcaption class="tleg"><span class="tlk"><i class="s"></i>日本の出身地・学校</span><span class="tlk"><i class="u"></i>アメリカの大学・前の職場</span><span class="tlk"><i class="n"></i>いまの職場</span></figcaption></figure>
 <h2>どんな人たちか</h2><p class="body">${typeof stDate==="function"?stDate(STF.ck):STF.ck}時点です。</p>${stfWho(B)}
 <h2 id="stf-list">${STFST.a||STFST.f?"当てはまる人":"すべての人"}（${L.length}人）</h2>${stfAF()}<p class="body">名前を押すと、日本からいまの職場までの道のりの地図と出典が出ます。</p>
 ${L.length?FO.filter(k=>G[k]).map(k=>`<h3 class="pr-h3">${STF_F[k]}<span>${G[k].length}人</span></h3><p class="mut2">${STF_FD[k]}</p><ul class="prl">${G[k].map(stfCard).join("")}</ul>`).join(""):`<p class="body">この条件に当てはまる人は、まだ見つかっていません。</p>`}`}
VIEWS["j-staff"]=()=>{const N=STF.p.length,U=new Set([...STF.p.map(p=>p.cur),...(STF.cw||[]).map(c=>c.u)]).size,S=new Set(STF.p.map(p=>p.cst).filter(Boolean)).size;
 return`${gHead("先輩｜NCAAの大学で働く日本出身のスタッフ",`コーチ、トレーナー、S&C、運営。アメリカの大学スポーツを支える日本出身の人たち`,`日本で生まれ育ち、いまNCAAの大学の体育局で働いている人です。学生アスリートだった人も、そうでない人もいます。日本の大学を出てからアメリカの大学院で資格を取り、アスレティックトレーナーやS&Cコーチになった人も多くいます。`)}
 ${typeof senSw==="function"?senSw("j-staff"):""}
 <dl class="pr-st"><div><dt>全体</dt><dd>${N+(STF.cw||[]).length}<span>人</span></dd></div>${Object.keys(STF_F).map(k=>{const n=STF.p.filter(p=>p.now===k).length;return n?`<div><dt>${STF_F[k]}</dt><dd>${n}<span>人</span></dd></div>`:""}).join("")}${(STF.cw||[]).length?`<div><dt>学生アスリートを経た先輩</dt><dd>${STF.cw.length}<span>人</span></dd></div>`:""}<div><dt>いまの職場</dt><dd>${U}<span>校</span></dd></div><div><dt>州</dt><dd>${S}</dd></div></dl>
 <div id="stf-body">${stfBody()}</div>
 ${STF.cw&&STF.cw.length&&typeof carCard==="function"?`<h2 id="stf-cw"><span class="nw">学生アスリートを経て、</span><span class="nw">いまNCAAの大学で働く先輩</span><span class="h2n">${STF.cw.length}人</span></h2><p class="body">アメリカの大学で選手だったあと、いまNCAAの大学でコーチなどをしている人です。「アスリート以外の道に進んだ先輩」の一覧にいます（情報源には、本人のインタビュー記事もふくみます）。名前を押すと、その人の道のりが出ます。</p><ul class="prl">${STF.cw.map(c=>{const p=CARS.p.find(x=>x.i===c.i);return p?carCard(p):""}).join("")}</ul>`:""}
 <section class="ab-s pr-meth"><h2>この一覧の作り方</h2><ul class="ab-u"><li>載せた人：日本で生まれ育ち、いまNCAA加盟校の体育局で働いていることが、その大学の公式スタッフ紹介で確かめられた人です。名前が日本風というだけでは載せていません。</li><li>情報源：各大学の体育局の公式スタッフ紹介（staff directory・個人の紹介ページ）と、体育局の公式ニュースだけです。SNS・個人のブログ・報道は使っていません。前の職場の情報は、その職場の公式スタッフ紹介で確かめたものもあります。</li><li>出身地・学校・前の職場は、公式の紹介に書いてあるものだけです。書いていないものは空けています。年齢・家族・住所・給与は載せていません。</li><li>地図の点は、日本は都道府県または学校の所在地の都道府県の中心、アメリカは大学の所在地（分からないときは州の中心）です。</li><li>肩書きや職場は変わることがあります。載っている方で、訂正や削除を希望される方は「削除・訂正のご依頼」からお知らせください。</li></ul></section>
 ${typeof gNext==="function"?gNext():""}`};
function stfSetup(){const b=document.getElementById("stf-body");if(!b||b.dataset.on)return;b.dataset.on=1;
 b.addEventListener("click",e=>{const f=e.target.closest("[data-stff]");if(f){STFST.f=f.dataset.stff;if(STFST.a&&!stfList().length)STFST.a=null;b.innerHTML=stfBody();if(typeof phrases==="function")phrases(b)}});
 if(STFST.go){STFST.go=0;requestAnimationFrame(()=>{const h=document.getElementById("stf-list");if(h)h.scrollIntoView({block:"start"})})}}
 
function stfGoA(t,v,keep){STFST.a=t?{t,v}:null;if(t&&!keep)STFST.f="";
 const d=document.getElementById("pdlg");if(d&&d.open)try{d.close()}catch(_){}
 const b=document.getElementById("stf-body");
 if(cur==="j-staff"&&b){b.innerHTML=stfBody();if(typeof phrases==="function")phrases(b);if(t){const h=document.getElementById("stf-list");if(h)h.scrollIntoView({block:"start",behavior:MOT()?"smooth":"auto"})}}
 else{STFST.go=1;location.hash="j-staff"}}
document.addEventListener("click",e=>{const x=e.target.closest("[data-stfaj]");if(!x)return;e.preventDefault();const s=x.dataset.stfaj,k=s.indexOf("|");stfGoA(k<0?"":s.slice(0,k),k<0?"":s.slice(k+1),!!x.closest("#stf-body"))});
 
function stfRoute(p){const P=p.st.map((s,k)=>({n:k+1,p:s[3]?(s[3].jp?tjp(...s[3].jp):tus(...s[3].us)):null,jp:!!(s[3]&&s[3].jp)})).filter(x=>x.p);
 if(P.length<2)return"";let arcs="";for(let k=1;k<P.length;k++)arcs+=`<path d="${trArc(P[k-1].p,P[k].p,P[k-1].jp!==P[k].jp)}"/>`;
 const put=[];const tags=P.map((x,k)=>{let [bx,by]=[x.p[0]+18,x.p[1]-22];let g=0;while(put.some(q=>Math.hypot(q[0]-bx,q[1]-by)<38)&&g<8){bx+=36;g++}put.push([bx,by]);const last=k===P.length-1;
  return`<g class="tgo"><circle class="tpt${last?" last":""}" cx="${x.p[0].toFixed(1)}" cy="${x.p[1].toFixed(1)}" r="${last?10:7}"/><line class="ttl" x1="${x.p[0].toFixed(1)}" y1="${x.p[1].toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/><circle class="ttg${last?" last":""}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="17"/><text class="tnum" x="${bx.toFixed(1)}" y="${(by+7.5).toFixed(1)}">${x.n}</text></g>`}).join("");
 const mid="stm-"+p.i;TRMAP.set(mid,`<svg class="tsvg tmini" viewBox="0 0 1100 520" role="img" aria-label="${stfNm(p)}さんの道のりの地図（番号は下の一覧と同じ）">${trBase()}<g class="tsel">${arcs}</g>${tags}</svg>`);
 return`<div class="tmwrap" data-trm="${mid}"></div>`}
 
function stfLk(p,s){const B=(a,t)=>typeof proBtn==="function"?proBtn(a,t):t,Q=v=>String(v).replace(/"/g,"&quot;"),n=s[1];
 if(s[0]==="出身地"&&p.pf)return B(`data-stfaj="pf|${Q(p.pf)}"`,n);
 if(/日本の大学・学校|高校/.test(s[0])){const id=typeof proOrgId==="function"?proOrgId(n):"";if(id)return B(`data-org="${id}"`,n);if((p.jpu||[]).includes(n))return B(`data-stfaj="jpu|${Q(n)}"`,n);return n}
 if(/アメリカの大学|いまの職場|前の職場/.test(s[0])&&s[3]&&s[3].us){const k=typeof proUniKey==="function"?proUniKey(n):"";if(k)return B(`data-uni="${k}"`,n)}
 return n}
 
function stfSame(p){const R=[],seen=new Set(),add=(t,v)=>{if(!v)return;const k=t+"|"+v;if(seen.has(k))return;seen.add(k);const n=STF.p.filter(q=>STF_A[t].f(q,v)).length;if(n>1)R.push([t,v,n])};
 add("now",p.now);add("pf",p.pf);p.jpu.forEach(v=>add("jpu",v));p.usu.forEach(v=>add("usu",v));add("cst",p.cst);p.sp.forEach(v=>add("sp",v));
 if(!R.length)return"";return`<h3 class="pr-h3">同じ道を通った人</h3><ul class="pr-same">${R.map(([t,v,n])=>`<li><button type="button" data-stfaj="${t}|${String(v).replace(/"/g,"&quot;")}"><small>${STF_A[t].l}</small><b>${STF_A[t].n(v)}</b><span>${n}人</span></button></li>`).join("")}</ul>`}
function stfView(id){const p=STF.p.find(x=>x.i===id);if(!p)return"";const off=(p.src||[]).find(s=>s[2]===1)||p.src[0];
 return`<div class="pdh unh"><div class="pdt"><p class="pds">${STF_F[p.now]&&typeof proBtn==="function"?proBtn(`data-stfaj="now|${p.now}"`,STF_F[p.now]):(STF_F[p.now]||"")}${p.sp.length?"・"+p.sp.map(s=>typeof RT!=="undefined"&&RT["sp-"+s]&&typeof proBtn==="function"?proBtn(`data-go="sp-${s}"`,proSpJa(s)):(typeof proSpJa==="function"?proSpJa(s):s)).join("・"):""}</p><h2 id="pdn">${stfNm(p)}</h2>${stfSub(p)?`<p class="pdj">${stfSub(p)}</p>`:""}${typeof favBtn==="function"?`<p class="pd-fav">${favBtn("stf",p.i,stfNm(p))}</p>`:""}</div><button class="pdx" aria-label="閉じる" data-close>×</button></div>
 ${p.hl?`<p class="pr-hl">${p.hl}</p>`:""}
 ${off?`<p class="org-off" style="padding:0 20px"><a class="org-ob" href="${off[0]}" target="_blank" rel="noopener">大学の公式スタッフ紹介<span aria-hidden="true">↗</span></a></p>`:""}
 <div class="ptr"><h3>道のり</h3><p class="ptr-l">日本にいたころから、いまの職場まで。地図の番号は、下の一覧の番号と同じです。</p>${stfRoute(p)}
 <ol class="pst">${p.st.map((s,k)=>`<li${k===p.st.length-1?' class="now"':""}><i class="pstn" aria-hidden="true">${k+1}</i><em>${s[0]}</em><b>${stfLk(p,s)}</b>${s[2]?`<span>${s[2]}</span>`:""}${!s[3]&&s[0]!=="高校"?`<span class="pnm">地図には入っていません（${s[0]==="出身地"?"出身の都道府県が書かれていないため":"アメリカ以外、または所在地が分からないため"}）</span>`:""}</li>`).join("")}</ol></div>
 ${p.ath?`<p class="pr-hl" style="margin-top:10px">学生アスリートとして：${p.ath}</p>`:""}
 ${stfSame(p)}
 <h3 class="pr-h3">出典</h3><ul class="pr-src">${p.src.map(s=>`<li><a href="${s[0]}" target="_blank" rel="noopener">${s[0].replace(/^https?:\/\/(www\.)?/,"").split("/")[0]}</a><em>大学の公式ページ</em><span>${s[1]}</span></li>`).join("")}</ul>
 <p class="pdf"><span>${typeof stDate==="function"?stDate(STF.ck):STF.ck}時点。肩書きや職場は変わることがあります。最新の情報は大学の公式ページでご確認ください。まちがいに気づいた方は「削除・訂正のご依頼」からお知らせください。</span></p>`}
document.addEventListener("click",e=>{const t=e.target.closest("[data-stf]");if(!t||t.closest(".ac-wrap"))return;e.preventDefault();if(typeof dlgGo==="function")dlgGo("f",t.dataset.stf)});



const SR={idx:null,ents:null,q:"",sel:0,items:[]};
const srEsc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const srRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 
function srPat(t){if(/^[A-Za-z0-9][A-Za-z0-9.\-]*$/.test(t))return`(?<![A-Za-z])${srRe(t)}${t.length<=4?"(?![A-Za-z])":""}`;return[...t].map(c=>{const k=c.charCodeAt(0);
 if(k>=0x3041&&k<=0x3096)return`[${c}${String.fromCharCode(k+0x60)}]`;
 if(k>=0x30a1&&k<=0x30f6)return`[${String.fromCharCode(k-0x60)}${c}]`;
 return srRe(c)}).join("")}
function srTokens(q){return q.normalize("NFKC").trim().split(/[\s　]+/).filter(Boolean).slice(0,5)}
const srPage=id=>{const G=GROUPS.find(g=>g.id===RT[id].g);return G&&G.id!=="home"?`${G.jp}｜${RT[id].jp}`:RT[id].jp};

 
function srBuild(){if(SR.idx)return SR.idx;const out=[],keep=cur,T=document.createElement("template");
 for(const id of ORDER){if(id==="c-index"||!VIEWS[id])continue;let h="";try{cur=id;h=VIEWS[id]()}catch(e){continue}
  T.innerHTML=h;const R=T.content;R.querySelectorAll("script,style,nav.pn,.pn,svg title,[aria-hidden=true]").forEach(x=>x.remove());
  const h1=R.querySelector("h1");let sec={r:id,n:0,h:(typeof QS!=="undefined"&&QS[id])||(h1?h1.textContent:RT[id].jp),t:""};out.push(sec);let n=0;
  const w=document.createTreeWalker(R,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let x,lastB=null;
  while((x=w.nextNode())){if(x.nodeType===1){if(x.tagName==="H2"){n++;sec={r:id,n,h:x.textContent.replace(/\s+/g," ").trim(),t:""};out.push(sec)}continue}
   if(x.parentNode&&x.parentNode.closest&&x.parentNode.closest("h2"))continue;const v=x.nodeValue.replace(/[⁠­]/g,"").replace(/\s+/g," ");if(v.trim()){let bk=x.parentNode;while(bk&&bk.tagName&&(/^(B|STRONG|EM|I|A|SUP|SUB|MARK|ABBR|SMALL|CODE)$/.test(bk.tagName)||(bk.tagName==="SPAN"&&/\b(nwr?|gl)\b/.test(bk.className))))bk=bk.parentNode;if(bk!==lastB&&sec.t&&!/\s$/.test(sec.t))sec.t+="　";lastB=bk;sec.t+=v}}}
 cur=keep;SR.idx=out.filter(s=>s.t.trim()||s.n);return SR.idx}
function srEnts(){if(SR.ents)return SR.ents;const E=[];
 if(typeof GLO!=="undefined")GLO.forEach(g=>E.push({k:"用語",n:g[1],s:g[3]&&g[3]!==g[1]?g[3]:"",x:[g[1],...g[2],g[3]].join(" "),go:{gl:g[0]}}));
 if(typeof SPORD!=="undefined")SPORD.forEach(s=>E.push({k:"種目",n:s.ja,s:"種目のページ",x:s.ja+" "+(s.en||""),go:{r:"sp-"+s.k}}));
 if(typeof ATH!=="undefined")ATH.forEach(a=>E.push({k:"選手",n:a.n,s:[a.s,a.sp].filter(Boolean).join("・"),x:[a.ja,a.n,a.s,a.sp].join(" "),go:{d:"a",id:a.i}}));
 if(typeof PROS!=="undefined")PROS.p.forEach(p=>E.push({k:"プロ・代表",n:typeof proNm==="function"?proNm(p):(p.ja||p.en),s:p.en&&p.ja?p.en:"",x:[p.ja,p.en].join(" "),go:{d:"p",id:p.i}}));
 if(typeof UNIX!=="undefined")for(const k in UNIX)E.push({k:"大学",n:UNIX[k].n,s:UNIX[k].st||"",x:[UNIX[k].n,UNIX[k].ja||""].join(" "),u:[UNIX[k].n,UNIX[k].loc||""],go:{d:"u",id:k}});
 SR.ents=E;return E}

 
function srFind(q){const T=srTokens(q);if(!T.length)return{ents:[],secs:[]};const R=T.map(t=>new RegExp(srPat(t),"i"));
 const UQ=uniNorm(q).length;const ents=srEnts().map(e=>{if(!R.every(r=>r.test(e.x))&&!(e.u&&UQ&&uniHit(q,...e.u)))return null;const m=R[0].exec(e.n);const uh=e.u&&UQ&&uniHit(q,e.u[0]),us=uh&&/State/.test(e.n);return{e,sc:(uh&&!m?20+(/州立/.test(q)?(us?5:0):(us?-5:0)):0)+(m?(m.index===0?30:15):0)+(e.k==="用語"?12:e.k==="種目"?10:0)-e.n.length/40}}).filter(Boolean).sort((a,b)=>b.sc-a.sc);
 const RG=T.map(t=>new RegExp(srPat(t),"gi"));
 const secs=srBuild().map(s=>{const all=s.h+" "+s.t;if(!R.every(r=>r.test(all)))return null;let sc=0;
  T.forEach((t,i)=>{if(R[i].test(s.h))sc+=12;if(R[i].test(RT[s.r].jp))sc+=8;const c=(s.t.match(RG[i])||[]).length;sc+=Math.min(c,8)});if(s.n===0)sc+=1;if(s.r==="s-list"||s.r==="c-method")sc-=6;return{s,sc}}).filter(Boolean).sort((a,b)=>b.sc-a.sc);
 return{ents,secs,T}}
function srSnip(t,T){const r=new RegExp(T.map(srPat).join("|"),"i"),m=r.exec(t);if(!m)return srEsc(t.slice(0,90))+(t.length>90?"…":"");
 const a=Math.max(0,m.index-36),b=Math.min(t.length,m.index+m[0].length+60);
 return(a>0?"…":"")+srEsc(t.slice(a,b)).replace(new RegExp(T.map(x=>srPat(srEsc(x))).join("|"),"gi"),"<mark>$&</mark>")+(b<t.length?"…":"")}
const srMark=(s,T)=>srEsc(s).replace(new RegExp(T.map(x=>srPat(srEsc(x))).join("|"),"gi"),"<mark>$&</mark>");

 
const SR_SUG=["奨学金","学費","ビザ","OPT","NIL","出場資格","GPA","編入","解禁日","時差","20%","英語","D3","寮"];
function srDlg(){let d=$("#sdlg");if(d)return d;d=document.createElement("dialog");d.id="sdlg";d.setAttribute("aria-label","サイト内を検索");
 d.innerHTML=`<div class="sr-top"><label class="sr-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input id="srq" type="search" enterkeyhint="search" autocomplete="off" placeholder="サイト内を検索（例：奨学金、OPT、時差）" aria-label="検索する言葉" aria-controls="srr" role="combobox" aria-expanded="false" aria-autocomplete="list"></label><button type="button" class="sr-x" data-srclose aria-label="検索を閉じる" title="閉じる"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <div class="sr-body" id="srr" role="listbox" aria-label="検索結果"></div>
 <p class="sr-ft"><button type="button" data-go="c-index" data-srclose>索引（言葉の一覧）から探す ›</button><span class="sr-kb">↑↓で選ぶ・Enterで開く・Escで閉じる</span></p>`;
 document.body.append(d);
 const q=d.querySelector("#srq");let tm=0;
 q.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(()=>srRender(q.value),110)});
 q.addEventListener("keydown",e=>{const n=SR.items.length;if(e.key==="ArrowDown"&&n){e.preventDefault();srSel((SR.sel+1)%n)}else if(e.key==="ArrowUp"&&n){e.preventDefault();srSel((SR.sel-1+n)%n)}else if(e.key==="Enter"){e.preventDefault();const it=SR.items[SR.sel];if(it)it.click()}});
 d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-srclose]")){srClose();return}
  const s=e.target.closest("[data-srs]");if(s){q.value=s.dataset.srs;srRender(q.value);q.focus();return}
  const it=e.target.closest(".sr-it");if(it){srOpen(JSON.parse(it.dataset.go),SR.q)}});
 d.addEventListener("close",()=>document.documentElement.classList.remove("sr-on"));
 return d}
function srSel(i){SR.sel=i;SR.items.forEach((x,j)=>x.setAttribute("aria-selected",j===i));const x=SR.items[i];if(x){x.scrollIntoView({block:"nearest"});$("#srq").setAttribute("aria-activedescendant",x.id)}}
function srRender(q){SR.q=q;const b=$("#srr"),inp=$("#srq");
 if(!srTokens(q).length){b.innerHTML=`<p class="sr-h">よく探されている言葉</p><div class="sr-sug">${SR_SUG.map(s=>`<button type="button" data-srs="${s}">${s}</button>`).join("")}</div>
  <p class="sr-h">ページから探す</p><div class="sr-pages">${GROUPS.filter(g=>g.id!=="home"&&g.id!=="sports"&&g.id!=="data").map(g=>`<div><b>${g.jp}</b>${g.subs.map(s=>`<button type="button" data-go="${s[0]}" data-srclose>${s[1]}</button>`).join("")}</div>`).join("")}</div>`;
  SR.items=[];inp.setAttribute("aria-expanded","false");return}
 const {ents,secs,T}=srFind(q);const by={};ents.forEach(x=>(by[x.e.k]=by[x.e.k]||[]).push(x.e));let i=0;
 const ent=k=>by[k]?`<section class="sr-g"><h3>${k}<span>${by[k].length}</span></h3>${by[k].slice(0,k==="用語"||k==="種目"?6:5).map(e=>`<button type="button" class="sr-it sr-e" role="option" id="sri${i++}" data-go='${JSON.stringify(e.go)}'><span class="sr-k sr-k-${{"用語":"g","種目":"s","選手":"a","プロ・代表":"p","大学":"u"}[k]}">${k}</span><b>${srMark(e.n,T)}</b>${e.s?`<small>${srEsc(e.s)}</small>`:""}</button>`).join("")}${by[k].length>5&&k!=="用語"&&k!=="種目"?`<p class="sr-more">ほか${by[k].length-5}件。言葉を足すと、しぼりこめます。</p>`:""}</section>`:"";
 const pg=secs.length?`<section class="sr-g"><h3>ページの中<span>${secs.length}</span></h3>${secs.slice(0,40).map(({s})=>`<button type="button" class="sr-it" role="option" id="sri${i++}" data-go='${JSON.stringify({r:s.r,n:s.n})}'><span class="sr-p">${srEsc(srPage(s.r))}</span><b>${srMark(s.h,T)}</b><small>${srSnip(s.t,T)}</small></button>`).join("")}${secs.length>40?`<p class="sr-more">ほか${secs.length-40}件。言葉を足すと、しぼりこめます。</p>`:""}</section>`:"";
 const r0=new RegExp("^"+srPat(T[0]),"i"),P=["選手","プロ・代表","大学"],strong=P.filter(k=>by[k]&&(k==="大学"&&uniNorm(q).length&&uniHit(q,by[k][0].u[0])||r0.test(by[k][0].n.replace(/^[^\w぀-鿿]+/,"")))),weak=P.filter(k=>!strong.includes(k));
 const top=["用語","種目",...strong].map(ent).join("");
 b.innerHTML=(top+pg+weak.map(ent).join(""))||`<p class="sr-none">「${srEsc(q)}」は見つかりませんでした。<br>言葉を短くするか、ちがう書き方（カタカナ・英語・略語）でためしてください。<button type="button" data-go="c-index" data-srclose>索引から探す ›</button></p>`;
 SR.items=[...b.querySelectorAll(".sr-it")];inp.setAttribute("aria-expanded",SR.items.length?"true":"false");if(SR.items.length)srSel(0);b.scrollTop=0}
function srShow(q){const d=srDlg();if(!d.open){d.showModal();document.documentElement.classList.add("sr-on");if(MOT())d.animate([{opacity:0,transform:"translateY(-10px)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.16,1,.3,1)"})}
 const i=$("#srq");if(q!=null)i.value=q;srRender(i.value);i.focus();i.select();
 if(!SR.idx){const b=$("#srr");if(srTokens(i.value).length)b.innerHTML=`<p class="sr-h">ページを読みこんでいます…</p>`;setTimeout(()=>{srBuild();srRender(i.value)},30)}}
function srClose(){const d=$("#sdlg");if(d&&d.open)d.close()}

 
function srOpen(g,q){srClose();
 if(g.d){if(typeof dlgGo==="function")dlgGo(g.d,g.id);return}
 const r=g.gl?"g-terms":g.r,f=g.gl?()=>{const el=document.getElementById("t-"+g.gl.replace(/\W/g,"_"));if(el)srFocus(el)}:()=>srHit(g.n||0,q);
 if(cur===r){f();return}const old=$("#main .panel");go(r);srWait(old,f)}
 
function srWait(old,f){let k=0;const t=setInterval(()=>{const p=$("#main .panel");if((p&&p!==old)||++k>80){clearInterval(t);setTimeout(f,MOT()?380:0)}},40)}
function srOpenUp(el){for(let p=el;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true;if(p.hidden&&p.closest("#main"))p.hidden=false}}
function srFocus(el){srOpenUp(el);el.scrollIntoView({block:"center",behavior:MOT()?"smooth":"auto"});el.classList.remove("sr-flash");void el.offsetWidth;el.classList.add("sr-flash")}
 
function srHit(n,q){const m=$("#main"),T=srTokens(q||"");const hs=[...m.querySelectorAll(".panel h2")];const h=n?hs[n-1]:null;
 const r=T.length?new RegExp(T.map(srPat).join("|"),"gi"):null;let first=null;const ranges=[];
 if(r){const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT);let x;
  while((x=w.nextNode())){if(!x.nodeValue.trim())continue;r.lastIndex=0;let mm;while((mm=r.exec(x.nodeValue))){const g=document.createRange();g.setStart(x,mm.index);g.setEnd(x,mm.index+mm[0].length);if(ranges.length<400)ranges.push(g);
   if(!first&&(!h||(h.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING)))first=x.parentElement;if(!mm[0].length)break}}}
 if(window.CSS&&CSS.highlights&&typeof Highlight!=="undefined"){CSS.highlights.set("sr-hit",new Highlight(...ranges))}
 const tg=first||h;if(tg)srFocus(tg);else if(h)srFocus(h)}

 
document.addEventListener("click",e=>{const b=e.target.closest("[data-srch]");if(b){e.preventDefault();srShow(b.dataset.srch||null)}});
document.addEventListener("keydown",e=>{const t=e.target,typing=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
 if((e.key==="k"||e.key==="K")&&(e.metaKey||e.ctrlKey)){e.preventDefault();srShow();return}
 if(e.key==="/"&&!typing&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();srShow()}});

 
 
const IDX_W=[
 ["奨学金","しょうがくきん","奨学金","スカラシップ"],["学費","がくひ","学費","授業料"],["生活費","せいかつひ","生活費"],["寮","りょう","寮"],["保険","ほけん","保険"],
 ["税金","ぜいきん","税金","課税","租税条約"],["租税条約","そぜいじょうやく","租税条約"],["時差","じさ","時差"],["夏時間","なつじかん","夏時間"],["タイムゾーン","たいむぞーん","タイムゾーン"],
 ["ビザ","びざ","ビザ"],["SEVIS","sevis","SEVIS"],["DSO","dso","DSO"],["留学生","りゅうがくせい","留学生"],["人数制限","にんずうせいげん","人数制限","上限"],
 ["20%法案","20","20%"],["収益分配","しゅうえきぶんぱい","収益分配","レベニューシェア"],["ハウス和解","はうすわかい","House","ハウス和解","和解"],["解禁日","かいきんび","解禁日"],
 ["編入","へんにゅう","編入"],["単位","たんい","単位"],["英語の試験","えいごのしけん","TOEFL","IELTS","Duolingo","英語の試験","英語力"],["TOEFL","toefl","TOEFL"],["SAT・ACT","sat","SAT","ACT"],
 ["成績証明書","せいせきしょうめいしょ","成績証明書"],["卒業","そつぎょう","卒業"],["大学院","だいがくいん","大学院"],["学業","がくぎょう","学業"],
 ["適応","てきおう","適応"],["ホームシック","ほーむしっく","ホームシック"],["カルチャーショック","かるちゃーしょっく","カルチャーショック"],["孤独","こどく","孤独"],["メンタルヘルス","めんたるへるす","メンタル"],
 ["けが","けが","けが","ケガ","怪我"],["家族","かぞく","家族","保護者"],["締め切り","しめきり","締め切り"],["面談・面接","めんだん","面談","面接"],
 ["プロ","ぷろ","プロ"],["日本代表","にほんだいひょう","日本代表"],["オリンピック","おりんぴっく","オリンピック","五輪"],["ドラフト","どらふと","ドラフト"],["就職","しゅうしょく","就職"],
 ["アルバイト・仕事","あるばいと","アルバイト","オンキャンパス","働く"],["移籍","いせき","移籍"],["出身校","しゅっしんこう","出身校","出身高校"],["高校","こうこう","高校"],
 ["社会人・年齢","しゃかいじん","社会人","年齢"],["コーチ","こーち","コーチ"],["連絡（メール）","れんらく","メール","連絡"],["ハイライト動画","はいらいとどうが","ハイライト","動画"],
 ["米国教育省","べいこくきょういくしょう","教育省","IPEDS"],["裁判","さいばん","裁判","訴訟","判決"],["法案","ほうあん","法案"],["議会","ぎかい","議会","上院","下院"],
 ["サッカー","さっかー","サッカー"],["テニス","てにす","テニス"],["ゴルフ","ごるふ","ゴルフ"],["陸上","りくじょう","陸上"],["水泳","すいえい","水泳","競泳"],["野球","やきゅう","野球"],
 ["ソフトボール","そふとぼーる","ソフトボール"],["バスケットボール","ばすけっとぼーる","バスケットボール"],["バレーボール","ばれーぼーる","バレーボール"],["アメリカンフットボール","あめりかんふっとぼーる","アメリカンフットボール","アメフト"],
 ["レスリング","れすりんぐ","レスリング"],["アイスホッケー","あいすほっけー","アイスホッケー"],["ボート","ぼーと","ボート"],["フェンシング","ふぇんしんぐ","フェンシング"],["体操","たいそう","体操"]];
const IDX_RD={"短大（JUCO）":"たんだい","公式の経歴（バイオ）":"こうしきのけいれき","出場資格":"しゅつじょうしかく","年齢ベースの出場ルール":"ねんれいべーすのしゅつじょうるーる","アマチュア規定":"あまちゅあきてい","公式訪問（オフィシャルビジット）":"こうしきほうもん","運動部の奨学金":"うんどうぶのしょうがくきん","コア科目":"こあかもく","トランスファー（転校）":"とらんすふぁー"};
const IDX_SKIP=new Set(["home","c-terms","c-privacy","c-rights","c-remove","u-log","s-list"]);const KROW="あかさたなはまやらわ",KSTART="あかさたなはまやらわん";
function idxRow(rd){const c=(rd||"").normalize("NFKC")[0]||"";if(/[0-9]/.test(c))return"0-9";if(/[a-z]/i.test(c))return c.toUpperCase();
 const h=c.normalize("NFD")[0];const k=h.charCodeAt(0);const kana=k>=0x30a1&&k<=0x30f6?String.fromCharCode(k-0x60):h;
 const T="あいうえおぁぃぅぇぉ|かきくけこ|さしすせそ|たちつてとっ|なにぬねの|はひふへほ|まみむめも|やゆよゃゅょ|らりるれろ|わをん".split("|");const i=T.findIndex(r=>r.includes(kana));return i>=0?KROW[i]:"他"}
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
function idxTerms(){const L=[];const seen=new Set();
 if(typeof GLO!=="undefined")GLO.forEach(g=>{const rd=IDX_RD[g[1]]||toHira(g[1]);seen.add(g[1]);L.push({w:g[1],rd,f:[...new Set([g[1].replace(/（.*?）/,""),...g[2]])],gl:g[0]})});
 IDX_W.forEach(([w,rd,...f])=>{if(seen.has(w))return;L.push({w,rd,f})});
 const S=srBuild();
 L.forEach(t=>{const r=new RegExp(t.f.filter(Boolean).map(srPat).join("|"),"i");const hit=[],byR={};
  S.forEach(s=>{if(IDX_SKIP.has(s.r))return;if(r.test(s.h)||r.test(s.t)){if(!byR[s.r]){byR[s.r]={r:s.r,n:s.n,h:s.h,c:0};hit.push(byR[s.r])}byR[s.r].c++}});t.hit=hit.sort((a,b)=>b.c-a.c)});
 return L.filter(t=>t.hit.length).sort((a,b)=>a.rd.localeCompare(b.rd,"ja"))}
VIEWS["c-index"]=()=>`<p class="chn">このサイト｜索引</p><h1 class="ch1">どこに、何が書いてある？</h1>
 <p class="lead">このサイトに出てくる大事な言葉を、五十音とABCの順にならべました。言葉の下のページ名を押すと、そのページの、その言葉が出てくる場所へ移動します。</p>
 <div class="ix-ctl"><label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><input id="ixq" type="search" placeholder="索引の言葉をしぼりこむ（例：ビザ）" aria-label="索引の言葉をしぼりこむ" autocomplete="off"></label>
 <button type="button" class="ix-full" data-srch="">サイト全体を検索する</button></div>
 <nav class="ix-az" aria-label="頭の文字で移動" id="ixaz">${[...KROW,"A-Z","0-9"].map(k=>`<span aria-hidden="true">${k}</span>`).join("")}</nav>
 <div id="ixb" aria-live="polite"><p class="body" style="min-height:100vh">索引をつくっています…</p></div>
 <p class="mut2" id="ixnone" hidden>この言葉は索引にありません。<button type="button" class="lnk0" data-srch="">サイト全体を検索する</button></p>
 ${nextBtn()}`;
function idxRender(){const b=$("#ixb");if(!b)return;const L=idxTerms(),G={};L.forEach(t=>{const k=idxRow(t.rd);(G[k]=G[k]||[]).push(t)});
 const ord=[...KROW,..."ABCDEFGHIJKLMNOPQRSTUVWXYZ","0-9","他"].filter(k=>G[k]);
 $("#ixaz").innerHTML=[...KROW,"A-Z","0-9"].map(k=>{const on=k==="A-Z"?ord.some(x=>/^[A-Z]$/.test(x)):G[k];const tgt=k==="A-Z"?ord.find(x=>/^[A-Z]$/.test(x)):k;return on?`<a href="#ix-${tgt}" data-ixj="${tgt}">${k}</a>`:`<span aria-hidden="true">${k}</span>`}).join("");
 b.innerHTML=`<p class="ix-n">${L.length}語</p>`+ord.map(k=>`<section class="ix-s" id="ix-${k}" data-ixs><h2>${k}</h2><ul class="ix-l">${G[k].map(t=>`<li data-ixw="${srEsc((t.w+" "+t.rd+" "+t.f.join(" ")).toLowerCase())}"><p class="ix-w"><b>${t.w}</b>${/^[ぁ-ゖー]/.test(t.rd)&&t.rd!==toHira(t.w)?`<small>${t.rd}</small>`:""}</p>
  <p class="ix-p">${t.gl?`<button type="button" class="gl ix-gl" data-gl="${t.gl}">意味を見る</button>`:""}${t.hit.slice(0,8).map(h=>`<button type="button" data-ixgo='${JSON.stringify({r:h.r,n:h.n,q:t.f[0]})}' title="${srEsc(h.h)}">${srEsc(RT[h.r].jp)}</button>`).join("")}${t.hit.length>8?`<button type="button" class="ix-more" data-srch="${srEsc(t.f[0])}">ほか${t.hit.length-8}ページ</button>`:""}</p></li>`).join("")}</ul></section>`).join("")}
function srSetup(id){if(id!=="c-index")return;setTimeout(()=>{idxRender();const q=$("#ixq");if(q)q.addEventListener("input",()=>{const v=q.value.trim().normalize("NFKC").toLowerCase(),r=v?new RegExp(srPat(v),"i"):null;let n=0;
  document.querySelectorAll("#ixb li[data-ixw]").forEach(li=>{const on=!r||r.test(li.dataset.ixw);li.hidden=!on;if(on)n++});
  document.querySelectorAll("[data-ixs]").forEach(s=>s.hidden=!s.querySelector("li:not([hidden])"));$("#ixnone").hidden=n>0})},20)}
document.addEventListener("click",e=>{const j=e.target.closest("[data-ixj]");if(j){e.preventDefault();const s=document.getElementById("ix-"+j.dataset.ixj);if(s)s.scrollIntoView({behavior:MOT()?"smooth":"auto"});return}
 const g=e.target.closest("[data-ixgo]");if(g){const o=JSON.parse(g.dataset.ixgo);srOpen({r:o.r,n:o.n},o.q)}});



const TOC_SKIP=new Set(["home","c-index","g-terms","me","s-list"]);
function uxToc(id){const m=$("#main"),p=m&&m.querySelector(".panel");if(!p||TOC_SKIP.has(id)||id.startsWith("sp-")||p.querySelector(".ptoc"))return;
 const hs=[...p.querySelectorAll("h2")].filter(h=>!h.closest("details:not([open]),dialog,.ptoc,[hidden],.sr-g")&&h.offsetParent!==null);if(hs.length<4)return;
 const nm=h=>{const c=h.cloneNode(true);c.querySelectorAll(".h2n,.cf,sup,small").forEach(x=>x.remove());const t=c.textContent.replace(/\s+/g," ").trim().replace(/^\d+[.．]\s*/,"");return [...t].length>20?t.replace(/（[^（）]*）$/,""):t};
 hs.forEach((h,i)=>{if(!h.id)h.id="sec-"+(i+1)});
 const nav=document.createElement("nav");nav.className="ptoc";nav.setAttribute("aria-label","このページの内容");
 nav.innerHTML=`<p class="ptoc-h">このページの内容<span>${hs.length}</span></p><ol>${hs.map((h,i)=>`<li${i>=6?' class="ptoc-x"':""}><a href="#${cur}" data-toc="${h.id}"><span class="ptoc-n">${String(i+1).padStart(2,"0")}</span><span class="ptoc-t">${nm(h)}</span></a></li>`).join("")}</ol>${hs.length>6?`<button type="button" class="ptoc-all" data-tocall>すべて見る（あと${hs.length-6}）</button>`:""}`;
 const hero=p.querySelector(".phero");if(hero)hero.after(nav);else p.prepend(nav);if(typeof phrases==="function")phrases(nav);else if(typeof glueNum==="function")glueNum(nav)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tocall]");if(b){b.closest(".ptoc").classList.add("all");b.remove();return}const a=e.target.closest("[data-toc]");if(!a)return;e.preventDefault();const h=document.getElementById(a.dataset.toc);if(h){h.scrollIntoView({behavior:MOT()?"smooth":"auto"});h.classList.remove("sr-flash");void h.offsetWidth;h.classList.add("sr-flash")}});
function uxSetup(id){uxToc(id);uxChk()}
 
const uxNw=c=>typeof c==="string"&&!/[<\s]/.test(c)&&[...c].length<=16?`<span class="nw">${c}</span>`:c;
 
function uxCmp(cols,rows,o={}){return`<div class="tbl cmpw${o.cls?" "+o.cls:""}"><table class="stack cmp"${o.cap?` aria-label="${o.cap}"`:""}><thead><tr>${cols.map((c,i)=>`<th scope="col"${i&&o.col&&o.col[i-1]?` style="--cc:${o.col[i-1]}"`:""}>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c=>`<td${c==="—"?' class="cmp-na"':""}>${uxNw(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${o.note?`<p class="cmp-note">${o.note}</p>`:""}`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-jumpq]");if(!b)return;const el=document.querySelector("#main "+b.dataset.jumpq);if(el){el.scrollIntoView({behavior:MOT()?"smooth":"auto",block:"center"});el.classList.remove("sr-flash");void el.offsetWidth;el.classList.add("sr-flash")}});
 
function uxChk(){document.querySelectorAll("#main [data-chk]").forEach(L=>{if(L.dataset.on)return;L.dataset.on=1;const k="ck:"+L.dataset.chk;let S=[];try{S=JSON.parse(localStorage.getItem(k)||"[]")}catch(e){}
 const lis=[...L.children].filter(x=>x.tagName==="LI");L.classList.add("ckl");
 const bar=document.createElement("p");bar.className="ckl-p";bar.setAttribute("aria-live","polite");L.before(bar);
 const upd=()=>{const n=lis.filter(li=>li.classList.contains("done")).length;bar.innerHTML=`<span class="ckl-g"><i style="width:${(n/lis.length*100).toFixed(0)}%"></i></span><b>${n}/${lis.length}</b> 確認ずみ<small>（チェックは、この端末にだけ保存されます）</small>`};
 lis.forEach((li,i)=>{const b=document.createElement("button");b.type="button";b.className="ckb";b.setAttribute("aria-label",`${i+1}番目を確認ずみにする`);const on=S.includes(i);b.setAttribute("aria-pressed",on);li.classList.toggle("done",on);li.prepend(b);
  b.addEventListener("click",()=>{const v=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",v);li.classList.toggle("done",v);const s=lis.map((x,j)=>x.classList.contains("done")?j:-1).filter(j=>j>=0);try{localStorage.setItem(k,JSON.stringify(s))}catch(e){}upd()})});upd()})}


function uxGlue(root){if(!root||!root.querySelectorAll)return;const W=s=>[...s].reduce((a,c)=>a+(c.charCodeAt(0)<256?.55:1),0);
 root.querySelectorAll(".unl,button.gl,.cf,button.lnk0").forEach(b=>{if(b.dataset.gd||b.closest(".ucm,.tzl"))return;b.dataset.gd=1;
 const nx=b.nextSibling,pv=b.previousSibling;const mA=nx&&nx.nodeType===3&&nx.nodeValue.match(/^[⁠]*[）」』】〉》)、。，．,.:：；;！？!?ー…]+/);const mB=pv&&pv.nodeType===3&&pv.nodeValue.match(/[（「『【〈《(]+[⁠]*$/);if(!mA&&!mB)return;
 if(b.classList.contains("unl")){const t=document.createElement("span");t.className="unt";while(b.firstChild)t.append(b.firstChild);b.append(t);b.classList.add("unx");
  if(mB){pv.nodeValue=pv.nodeValue.slice(0,-mB[0].length);const s=document.createElement("span");s.className="unp";s.textContent=mB[0];b.prepend(s)}
  if(mA){nx.nodeValue=nx.nodeValue.slice(mA[0].length);const s=document.createElement("span");s.className="unp";s.textContent=mA[0];b.append(s)}return}
 if(W(b.textContent)>12)return;
 const w=document.createElement("span");w.className="unw";b.before(w);
 if(mB){pv.nodeValue=pv.nodeValue.slice(0,-mB[0].length);w.append(mB[0])}w.append(b);
 if(mA){nx.nodeValue=nx.nodeValue.slice(mA[0].length);w.append(mA[0])}})}


const HD_SEL="h1,h2,.kv7-h,#pdn";
function hdTexts(h){const fs=parseFloat(getComputedStyle(h).fontSize),T=[],tw=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let t;
 while((t=tw.nextNode())){let ok=true;for(let e=t.parentElement;e&&e!==h;e=e.parentElement){const d=getComputedStyle(e);if(d.display!=="inline"||parseFloat(d.fontSize)<fs*.8){ok=false;break}}if(ok&&t.nodeValue.trim())T.push(t)}return T}
function hdRows(h){const fs=parseFloat(getComputedStyle(h).fontSize),ys=[];hdTexts(h).forEach(t=>{const rg=document.createRange();rg.selectNodeContents(t);[...rg.getClientRects()].forEach(q=>{if(q.width<1)return;if(!ys.some(y=>Math.abs(y-q.top)<fs*.5))ys.push(q.top)})});return ys.length}
const hdTop=(t,i)=>{const rg=document.createRange();rg.setStart(t,i);rg.setEnd(t,i+1);const q=rg.getClientRects()[0];return q?q.top:null};
function hdComma(h){if(h.querySelector("br:not(.hdbr)"))return;const fs=parseFloat(getComputedStyle(h).fontSize),C=[];
 hdTexts(h).forEach(t=>{for(let i=0;i<t.nodeValue.length;i++){if(/[\s\u2060\u200b]/.test(t.nodeValue[i]))continue;const y=hdTop(t,i);if(y!=null)C.push({t,i,c:t.nodeValue[i],y})}});
 for(let j=0;j<C.length-1;j++){if(C[j].c!=="、")continue;if(C[j].t.parentElement.closest(".nw,.nwr"))continue;
  let cut=-1;for(let k=j+1;k<C.length&&k<=j+6;k++){if(C[k].y-C[j].y>fs*.5){cut=k;break}}
  if(cut<=j+1)continue;
  const before=hdRows(h),br=document.createElement("br");br.className="hdbr";const {t,i}=C[j];
  if(i<t.nodeValue.length-1){const rest=t.splitText(i+1);rest.parentNode.insertBefore(br,rest)}else t.parentNode.insertBefore(br,t.nextSibling);
  if(hdRows(h)<=Math.max(2,before))return;br.remove();h.normalize();return}}
function hdShrink(h,min){if(hdRows(h)<3)return true;const fs=parseFloat(getComputedStyle(h).fontSize);
 for(let f=.96;f>=min-.001;f-=.02){h.style.fontSize=(fs*f).toFixed(1)+"px";if(hdRows(h)<=2){h.dataset.hdfit=1;return true}}h.style.fontSize="";return false}
function hdOne(h){if(h.dataset.hdok||!h.offsetParent||parseFloat(getComputedStyle(h).fontSize)<17)return;const q=h.getBoundingClientRect(),vh=innerHeight;if(!h.closest("dialog")&&(q.bottom<-vh||q.top>2*vh))return;if(!hdRows(h))return;
 const fz=parseFloat(getComputedStyle(h).fontSize),min=h.closest("#pdlg")?Math.max(.76,16/fz):Math.max(.8,18/fz);try{hdComma(h);if(!hdShrink(h,min)){const br=h.querySelector("br.hdbr");if(br){br.remove();h.normalize();hdShrink(h,min)}}}catch(_){}h.dataset.hdok=1}
function hdFit(root){root=root||document;if(!root.querySelectorAll)return;if(root.matches&&root.matches(HD_SEL))hdOne(root);root.querySelectorAll(HD_SEL).forEach(hdOne)}
function hdRefit(root){if(!root||!root.querySelectorAll)return;const L=[...root.querySelectorAll("[data-hdok]")];if(root.dataset&&root.dataset.hdok)L.push(root);
 L.forEach(h=>{delete h.dataset.hdok;if(h.dataset.hdfit){h.style.fontSize="";delete h.dataset.hdfit}h.querySelectorAll("br.hdbr").forEach(b=>b.remove());h.normalize()});hdFit(root)}
function hdDlg(d){hdRefit(d);requestAnimationFrame(()=>hdRefit(d));setTimeout(()=>hdRefit(d),400)}
function hdReset(){document.querySelectorAll("br.hdbr").forEach(b=>{const q=b.parentNode;b.remove();q&&q.normalize()});document.querySelectorAll("[data-hdfit]").forEach(h=>{h.style.fontSize="";delete h.dataset.hdfit});document.querySelectorAll("[data-hdok]").forEach(h=>delete h.dataset.hdok)}
let HDS=0;addEventListener("scroll",()=>{clearTimeout(HDS);HDS=setTimeout(()=>hdFit(document),120)},{passive:true});
let HDT=0;addEventListener("resize",()=>{clearTimeout(HDT);HDT=setTimeout(()=>{hdReset();hdFit(document)},200)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{hdReset();hdFit(document)});



const MC_KEY="beyond_money";
const MC=(()=>{let d=null;try{d=JSON.parse(localStorage.getItem(MC_KEY)||"null")}catch(e){}
 return Object.assign({u:"",res:"on",dv:"D1",sch:"none",pct:50,amt:0,merit:0,need:0,sp:"",ins:0,trv:0,one:1,fx:150,yrs:4,inc:3,man:null,q:"",fd:"",so:"coa",lim:60},d||{})})();
const mcSave=()=>{try{const{q,fd,so,lim,...k}=MC;localStorage.setItem(MC_KEY,JSON.stringify(k))}catch(e){}};
const usd=x=>x==null||isNaN(x)?"—":"$"+Math.round(x).toLocaleString("en-US");
const yen=x=>x==null||isNaN(x)?"—":(Math.abs(x)>=1e4?(Math.round(x/1e4)).toLocaleString("ja-JP")+"万円":Math.round(x).toLocaleString("ja-JP")+"円");
const MDV=v=>!v?"":/NCAA D1/.test(v)?"D1":/NCAA D2/.test(v)?"D2":/NCAA D3/.test(v)?"D3":/NAIA/.test(v)?"NAIA":/NJCAA.*ディビジョンIII$/.test(v)?"NJCAA3":/NJCAA.*ディビジョンII$/.test(v)?"NJCAA2":/NJCAA.*ディビジョンI$/.test(v)?"NJCAA1":/NJCAA/.test(v)?"NJCAA":/CCCAA|NWAC/.test(v)?"JC":v;
const MDVJ={D1:"NCAA D1",D2:"NCAA D2",D3:"NCAA D3",NAIA:"NAIA",NJCAA1:"NJCAA 1部",NJCAA2:"NJCAA 2部",NJCAA3:"NJCAA 3部",NJCAA:"NJCAA",JC:"短大（州の協会）",USCAA:"USCAA"};

 
const MU=()=>typeof MONEY_U==="undefined"?{}:MONEY_U;
const muCoa=u=>u[8]||u[9]||null;
 
let _MU1=null;const MU1=()=>{if(_MU1)return _MU1;const R={high:3,medium:2,low:1},best={};
 Object.entries(MU()).forEach(([k,u])=>{const id=u[14]||k,b=best[id];const sc=(u[1]?10:0)+(R[u[12]]||0);if(!b||sc>b[0])best[id]=[sc,k]});
 return _MU1=Object.fromEntries(Object.values(best).map(([,k])=>[k,MU()[k]]))};
const mDivTxt=u=>MDVJ[MDV(u[1])]||u[1]||(u[15]==="2-year"?"短大（区分の情報なし）":"区分の情報なし");
const MFD=[["","すべて"],["D1","D1"],["D2","D2"],["D3","D3"],["NAIA","NAIA"],["JC","短大（NJCAAなど）"]];
const mFit=(u,f)=>!f||(f==="JC"?(u[15]==="2-year"&&!/NCAA D|NAIA/.test(u[1]))||/NJCAA|JC|CCCAA|NWAC/.test(MDV(u[1])+u[1]):MDV(u[1])===f);
function mcList(){const q=MC.q.trim().toLowerCase(),L=Object.entries(MU1()).filter(([k,u])=>mFit(u,MC.fd)&&(!q||u[2].toLowerCase()===q||uniHit(q,u[0],u[2])));
 const S={coa:(a,b)=>(muCoa(b[1])||0)-(muCoa(a[1])||0),coaa:(a,b)=>(muCoa(a[1])||9e9)-(muCoa(b[1])||9e9),tu:(a,b)=>(b[1][4]||0)-(a[1][4]||0),nm:(a,b)=>a[1][0].localeCompare(b[1][0])}[MC.so]||(()=>0);L.sort(S);return L}
function mcRows(){const L=mcList(),V=L.slice(0,MC.lim);
 return `<p class="mq-n" aria-live="polite">${L.length}校${L.length>V.length?`（うち${V.length}校を表示）`:""}</p>${L.length?"":`<p class="mq-hint">見つかりませんでした。大学名は英語（例：Stanford）、州は略称（例：FL）で入れてください。</p>`}
 ${mqChart(V)}
 <details class="mv-tbl"><summary>表で見る（同じ大学）</summary><div class="tw"><table class="mq-t"><thead><tr><th>大学</th><th>区分</th><th>学費と諸費用<small>州外の学生</small></th><th>寮と食事<small>学内</small></th><th>年間の費用<small>合計の目安</small></th><th>大学独自の奨学金<small>米国の学生を含む1年生で受けた割合・平均</small></th><th></th></tr></thead><tbody>
 ${V.map(([k,u])=>`<tr><td data-l="大学"><button type="button" class="mq-u" data-uni="${k}">${u[0]}</button><small>${u[2]}・${{pub:"州立など（公立）",np:"私立",fp:"私立（営利）"}[u[3]]||""}</small></td><td data-l="区分">${mDivTxt(u)}</td><td data-l="学費と諸費用">${usd(u[4])}</td><td data-l="寮と食事">${u[5]?usd(u[5]):"学内寮なし"}</td><td data-l="年間の費用"><b>${usd(muCoa(u))}</b>${!u[8]&&u[9]?`<small>学外に住む場合</small>`:""}</td><td data-l="独自の奨学金">${u[10]!=null?`${u[10]}%・${usd(u[11])}`:"—"}</td><td><button type="button" class="mq-go" data-mcuse="${k}">計算に使う</button></td></tr>`).join("")}</tbody></table></div></details>
 ${L.length>V.length?`<button type="button" class="mq-more" data-mcmore>もっと見る（あと${L.length-V.length}校）</button>`:""}`}
function mcCostView(){return `<div class="mq-f"><label class="mq-s"><span>大学名で探す</span><input type="search" id="mcq" value="${MC.q.replace(/"/g,"&quot;")}" placeholder="例：ハワイ、テネシー、UCLA、CA" autocomplete="off"></label>
 <label class="sel mq-so"><span>並べ方</span><select id="mcso">${[["coa","年間の費用が高い順"],["coaa","年間の費用が安い順"],["tu","学費が高い順"],["nm","名前の順（A→Z）"]].map(([v,t])=>`<option value="${v}"${MC.so===v?" selected":""}>${t}</option>`).join("")}</select></label></div>
 <div class="chips mq-fd" role="group" aria-label="区分で絞る">${MFD.map(([v,t])=>`<button type="button" data-mcfd="${v}" aria-pressed="${MC.fd===v}">${t}</button>`).join("")}</div>
 <div id="mcl">${mcRows()}</div>`}
const mcLRe=()=>{const l=document.getElementById("mcl");if(l)l.innerHTML=mcRows()};
document.addEventListener("input",e=>{if(e.target.id==="mcq"){MC.q=e.target.value;MC.lim=60;mcLRe()}});
document.addEventListener("change",e=>{if(e.target.id==="mcso"){MC.so=e.target.value;mcLRe()}});
document.addEventListener("click",e=>{const f=e.target.closest("[data-mcfd]");if(f){MC.fd=f.dataset.mcfd;MC.lim=60;f.parentElement.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===f));mcLRe();return}
 if(e.target.closest("[data-mcmore]")){MC.lim+=60;mcLRe();return}
 const u=e.target.closest("[data-mcuse]");if(u){mcPickU(u.dataset.mcuse);location.hash="m-calc"}});

 
 
const MK={sevis:350,visa:185,naiaec:170,fxNote:"為替は、入力した数字（1ドル＝何円）で換算しています。"};
function mcPickU(k){const u=MU()[k];if(!u)return;MC.u=k;MC.man=null;const d=MDV(u[1]);if(d)MC.dv=d;MC.res=u[8]?"on":"off";if(MC.dv==="D3"&&!["none"].includes(MC.sch))MC.sch="none";mcSave()}
function mcCost(){const u=MU()[MC.u],m=MC.man;
 if(m)return{tu:+m.tu||0,rb:+m.rb||0,bk:+m.bk||0,ot:+m.ot||0,src:"man"};
 if(!u)return null;
 const on=MC.res==="on"&&u[8];
  
 const rest=Math.max(0,(u[9]||0)-(u[4]||0)-(u[6]||0)),oo=Math.min(u[7]||0,rest);
 return{tu:u[4]||0,rb:on?u[5]||0:rest-oo,bk:u[6]||0,ot:on?u[7]||0:oo,src:on?"on":"off",coaPub:on?u[8]:u[9]}}
 
const IVY=new Set(["Brown University","Columbia University in the City of New York","Cornell University","Dartmouth College","Harvard University","University of Pennsylvania","Princeton University","Yale University"]);
const mcIvy=()=>{const u=MU()[MC.u];return !!(u&&IVY.has(u[0]))};
const mcNoAth=()=>MC.dv==="D3"||MC.dv==="NJCAA3"||mcIvy();
function mcYear(c,f){const tu=c.tu*f,rb=c.rb*f,bk=c.bk*f,ot=c.ot*f,coa=tu+rb+bk+ot,gia=tu+rb+bk;
 const ath=mcNoAth()?0:({none:0,full:coa,gia:gia,tuit:tu,pct:gia*MC.pct/100,amt:+MC.amt||0}[MC.sch]||0);
 const inst=(+MC.merit||0)+(+MC.need||0);let aid=ath+inst,capped=false;if(aid>coa){aid=coa;capped=true}
 const extra=((+MC.ins||0)+(+MC.trv||0))*f;
 return{tu,rb,bk,ot,coa,gia,ath,inst,aid,capped,extra,net:Math.max(0,coa+extra-aid)}}
function mcCalc(){const c=mcCost();if(!c)return null;const y0=mcYear(c,1),n=Math.max(1,Math.min(6,+MC.yrs||4)),yr=[];
 for(let i=0;i<n;i++)yr.push(mcYear(c,Math.pow(1+(+MC.inc||0)/100,i)).net);
 const one=MC.one?[MK.sevis,MK.visa,MC.dv==="NAIA"?MK.naiaec:null].filter(x=>x!=null).reduce((s,x)=>s+x,0):0;
 return Object.assign(y0,{c,one,yr,tot:one+yr.reduce((s,x)=>s+x,0)})}
const mcN=(id,v,lab,opt={})=>`<label class="mq-i"><span>${lab}</span><span class="mq-iw">${opt.pre??"$"}<input type="number" inputmode="numeric" min="0" step="${opt.step||100}" id="${id}" value="${v??0}"${opt.max?` max="${opt.max}"`:""}>${opt.suf||""}</span>${opt.note?`<small>${opt.note}</small>`:""}</label>`;
const mcR=(name,val,L)=>`<div class="mq-rg" role="radiogroup">${L.map(([v,t,sub,dis])=>`<label class="mq-ro${dis?" dis":""}"><input type="radio" name="${name}" value="${v}"${String(val)===String(v)?" checked":""}${dis?" disabled":""}><span><b>${t}</b>${sub?`<small>${sub}</small>`:""}</span></label>`).join("")}</div>`;
function mcUniOpts(){const by={};Object.entries(MU1()).forEach(([k,u])=>{const d=mDivTxt(u);(by[d]=by[d]||[]).push([k,u[0]])});
 const ord=["NCAA D1","NCAA D2","NCAA D3","NAIA","NJCAA 1部","NJCAA 2部","NJCAA 3部","NJCAA","短大（州の協会）","USCAA","短大（区分の情報なし）","区分の情報なし"];
 return `<option value="">大学を選ぶ（${Object.keys(MU1()).length}校）</option><option value="__man"${MC.man?" selected":""}>金額を自分で入れる</option>`+ord.filter(d=>by[d]).map(d=>`<optgroup label="${d}">${by[d].sort((a,b)=>a[1].localeCompare(b[1])).map(([k,n])=>`<option value="${k}"${!MC.man&&MC.u===k?" selected":""}>${n}</option>`).join("")}</optgroup>`).join("")}
const MSPK=()=>typeof MONEY_SP==="undefined"?[]:MONEY_SP;
const mcSp=()=>MSPK().find(s=>s.k===MC.sp);
 
function mcAvgPct(){const s=mcSp();if(!s)return null;const f=MC.dv==="D2"?s.d2f:MC.dv==="D1"?s.d1f:null;return f==null?null:Math.min(100,Math.round(f*100))}
function mcIn(){const u=MU()[MC.u],ivy=mcIvy(),d3=mcNoAth(),s=mcSp(),ap=mcAvgPct();
 return `<div class="mq-in" data-calc="money">
 <p class="mq-pre">この計算は<b>目安</b>です。大学の公式な費用・奨学金の額・税金ではありません。費用は米国教育省の統計（IPEDS、${MONEY_META.cy}年度）の公表価格で、実際は大学・学年・住む場所・保険・渡航費などで変わります。<b>税金は計算に入っていません。</b>入力した数字は、この端末の中だけで計算し、どこにも送りません。</p>
 <section class="mq-sec"><h3><i>1</i>大学と住まい</h3>
  <label class="sel mq-uni"><span>大学</span><select id="mcu">${mcUniOpts()}</select></label>
  ${MC.man?`<div class="mq-g2">${mcN("mcm-tu",MC.man.tu,"学費と諸費用（1年）")}${mcN("mcm-rb",MC.man.rb,"寮と食事（1年）")}${mcN("mcm-bk",MC.man.bk,"教科書など（1年）")}${mcN("mcm-ot",MC.man.ot,"そのほかの生活費（1年）")}</div>
   <label class="sel"><span>区分</span><select id="mcdv">${Object.entries({D1:"NCAA D1",D2:"NCAA D2",D3:"NCAA D3",NAIA:"NAIA",NJCAA1:"NJCAA 1部",NJCAA2:"NJCAA 2部",NJCAA3:"NJCAA 3部"}).map(([v,t])=>`<option value="${v}"${MC.dv===v?" selected":""}>${t}</option>`).join("")}</select></label>`
  :u?`<p class="mq-u1"><b>${u[0]}</b><span>${mDivTxt(u)}・${u[2]}・${{pub:"州立など（公立）",np:"私立",fp:"私立（営利）"}[u[3]]||""}</span></p>
   ${u[8]&&u[9]?mcR("mcres",MC.res,[["on","学内の寮に住む"],["off","学外に住む"]]):`<p class="mq-hint">${u[8]?"学内の寮に住む場合の費用です。":"この大学は学内の寮の費用を出していないため、学外に住む場合の費用です。"}</p>`}`:`<p class="mq-hint">大学を選ぶと、その大学が公表している1年間の費用（${MONEY_META.cy}年度）が入ります。一覧にない大学は「金額を自分で入れる」を選んでください。</p>`}
 </section>
 <section class="mq-sec"><h3><i>2</i>運動部の奨学金</h3>
  ${d3?`<p class="mq-hint warn">${ivy?"アイビーリーグの8校は、運動部の奨学金も学業の奨学金も出しません。家計にもとづく奨学金（3）だけです。":(MC.dv==="D3"?"D3":"NJCAAの3部")+"には、運動部の奨学金がありません。学業や家計にもとづく奨学金（3）だけです。"}</p>`:""}
  ${mcR("mcsch",d3?"none":MC.sch,[["none","なし"],["gia","授業料・寮と食事・教科書","いわゆる「全額」",d3],["full","1年間の費用すべて","生活費の分まで出る場合",d3],["tuit","授業料と諸費用だけ","",d3],["pct","一部（割合）","授業料・寮と食事・教科書に対する割合",d3],["amt","金額で入れる","オファーの書面の金額",d3]])}
  ${MC.sch==="pct"&&!d3?`<label class="sel"><span>種目（平均的な割合の目安を出す）</span><select id="mcsp"><option value="">種目を選ぶ</option>${MSPK().map(x=>`<option value="${x.k}"${MC.sp===x.k?" selected":""}>${x.ja}</option>`).join("")}</select></label>
   ${ap!=null?`<p class="mq-hint">${s.ja}（${MC.dv}）で、<b>チームの奨学金の上限を部員の平均人数で割ると、1人あたり約${ap}%</b>です（種目を選ぶと、割合にこの数字が入ります。自由に変えられます）。大学が上限まで出した場合の数字で、実際はもっと低いことが多く、選手によって大きく違います。<button type="button" class="mq-lk" data-mcap="${ap}">${ap}%を入れてみる</button></p>`:s?`<p class="mq-hint">この種目と区分の組み合わせには、平均的な割合の目安がありません。</p>`:""}
   <label class="mq-rng"><span>割合 <b id="mcpv">${MC.pct}%</b></span><input type="range" id="mcpct" min="1" max="100" step="1" value="${MC.pct}"></label>`:""}
  ${MC.sch==="amt"&&!d3?mcN("mcamt",MC.amt,"運動部の奨学金（1年）"):""}
  <p class="mq-hint">競技の実力と奨学金の割合を対応させた公式の表はありません。オファーの金額は、大学・種目・その年の予算と、あなたの評価で決まります。<button type="button" class="mq-lk" data-go="m-aid">奨学金のしくみ</button></p>
 </section>
 <section class="mq-sec"><h3><i>3</i>学業・家計の奨学金（大学独自）</h3>
  <div class="mq-g2">${mcN("mcmerit",MC.merit,"学業の成績による奨学金（1年）")}${mcN("mcneed",MC.need,"家計による奨学金（1年）")}</div>
  ${{D3:"D3では、この欄が中心です。選手にも、ほかの学生と同じ基準で出すことが決まっています。",NAIA:"NAIAでは、大学独自の学業の奨学金もチームの上限に数えますが、成績のよい学生（新入生は高校のGPA 3.75以上など）は数えない決まりがあります。",D1:"運動部の奨学金と合わせて、1年間の費用（Cost of Attendance）までです。",D2:"運動部の奨学金と合わせて、1年間の費用（Cost of Attendance）までです。"}[MC.dv]?`<p class="mq-hint">${{D3:"D3では、この欄が中心です。選手にも、ほかの学生と同じ基準で出すことが決まっています。",NAIA:"NAIAでは、大学独自の学業の奨学金もチームの上限に数えますが、成績のよい学生（新入生は高校のGPA 3.75以上など）は数えない決まりがあります。",D1:"運動部の奨学金と合わせて、1年間の費用（Cost of Attendance）までです。",D2:"運動部の奨学金と合わせて、1年間の費用（Cost of Attendance）までです。"}[MC.dv]}</p>`:""}
  ${u&&u[10]!=null?`<p class="mq-hint">${u[0]}では、2023-24年度の1年生（米国の学生を含む）の<b>${u[10]}%</b>が大学独自の奨学金を受け、<b>平均${usd(u[11])}</b>でした。留学生にも出るかどうかは、大学によって違います。<button type="button" class="mq-lk" data-mcavg>この平均額を「学業の成績による奨学金」に入れてみる</button></p>`:""}
  <p class="mq-hint">留学生は、米国政府の奨学金・学生ローン（ペル奨学金など）の対象外です。留学生の学部生のうち、米国の大学からのお金が主な資金だった人は13.3%でした（IIE Open Doors、2025/26年度）。</p>
 </section>
 <section class="mq-sec"><h3><i>4</i>そのほかの費用</h3>
  <div class="mq-g2">${mcN("mcins",MC.ins,"保険（1年）",{note:"大学の保険に入る場合など"})}${mcN("mctrv",MC.trv,"日本との往復の渡航費（1年）")}</div>
  <label class="mq-ck"><input type="checkbox" id="mcone"${MC.one?" checked":""}><span>最初の1回だけかかる費用を足す（SEVIS費 $350・学生ビザの申請料 $185${MC.dv==="NAIA"?"・NAIAの登録料 $170":""}）</span></label>
 </section>
 <section class="mq-sec"><h3><i>5</i>計算の前提</h3>
  <div class="mq-g3">${mcN("mcfx",MC.fx,"1ドル＝",{pre:"",suf:"円",step:1})}${mcN("mcyrs",MC.yrs,"年数",{pre:"",suf:"年",step:1,max:6})}${mcN("mcinc",MC.inc,"毎年の値上がり",{pre:"",suf:"%",step:.5})}</div>
  <p class="mq-hint">為替と値上がりは仮の数字です。自分で変えてください。</p>
 </section></div>`}
 
const mcApp=()=>`<div class="app-in"><h3>詳しい結果は、無料の会員登録をすると見られます</h3><ul><li>卒業までの合計と、年ごとの額</li><li>奨学金の形を変えたときの比較</li><li>為替が変わったときの比較</li></ul>
 <p><a class="ab-btn" href="${SITE_CFG.app}signup?from=cost">登録して詳しい結果を見る</a></p><p class="mut2">登録できるのは高校1年生からです。ここで入れた条件は送られないので、登録したあとの画面でもう一度入れてください。もう登録した人は<a href="${SITE_CFG.app}login?next=/me/cost">ログイン</a>へ。</p></div>`;
function mcOut(){const r=mcCalc(),fx=+MC.fx||0;if(!r)return `<div class="mq-out empty"><p>大学を選ぶか、金額を入れると、ここに自分で払う額の目安が出ます。</p></div>`;
 const all=r.coa+r.extra,bar=(v,cls)=>all>0?`<i class="${cls}" style="--w:${(v/all*100).toFixed(1)}%"></i>`:"";
 const instShow=Math.max(0,r.aid-Math.min(r.ath,r.aid));
 const rows=[["学費と諸費用",r.tu],["寮と食事",r.rb],["教科書など",r.bk],["そのほかの生活費",r.ot],r.extra?["保険・渡航費",r.extra]:null].filter(Boolean);
 const minus=[r.ath?["運動部の奨学金",Math.min(r.ath,r.aid)]:null,instShow?["学業・家計の奨学金",instShow]:null].filter(Boolean);
 return `<div class="mq-out" aria-live="polite">
 <div class="mq-big" id="mqbig"><span>自分で払う額の目安（1年目）</span><b>${usd(r.net)}</b><em>約${yen(r.net*fx)}（税金は含みません）</em></div><p class="mq-tax">税金は入っていません。F-1の学生は、奨学金のうち寮・食事など授業料以外にあたる部分に、原則14%の源泉徴収がかかります。<button type="button" class="lnk0" data-go="m-aid">税金の説明</button></p>
 ${r.extra||!all?"":`<p class="mq-miss">保険と渡航費は、まだ入っていません（0ドルで計算しています）。下の入力欄で足せます。</p>`}
 ${all>0?`<a class="mq-stk" href="#mqbig" data-mqstk>1年目に自分で払う額 <b>${usd(r.net)}</b><span>内訳へ</span></a>`:""}
 <div class="mq-bar" aria-hidden="true">${bar(Math.min(r.aid,all),"aid")}${bar(r.net,"net")}</div>
 <p class="mq-lg"><span class="aid">奨学金</span><span class="net">自分で払う</span></p>
 <table class="mq-bd"><tbody>${rows.map(([t,v])=>`<tr><th>${t}</th><td>${usd(v)}</td></tr>`).join("")}<tr class="sum"><th>1年間の費用</th><td>${usd(all)}</td></tr>
 ${minus.map(([t,v])=>`<tr class="mn"><th>${t}</th><td>−${usd(v)}</td></tr>`).join("")}<tr class="sum"><th>自分で払う（1年目）</th><td>${usd(r.net)}</td></tr></tbody></table>
 ${r.capped?`<p class="mq-w">奨学金の合計は、1年間の費用（Cost of Attendance）をこえられないため、費用までで止めています。</p>`:""}
 ${APP_ON()?mcApp():`<div class="mq-tot"><span>${r.yr.length}年間の合計${r.one?"（最初の1回の費用を含む）":""}</span><b>${usd(r.tot)}</b><em>約${yen(r.tot*fx)}</em></div>
 ${r.yr.length>1?`<ol class="mq-yrs">${r.yr.map((v,i)=>`<li><span>${i+1}年目</span><b>${usd(v)}</b></li>`).join("")}</ol>`:""}`}
 <details class="mq-about"><summary><span>この結果について（必ず読んでください）</span></summary><ol>
  <li>正式な金額は、志望校の「Cost of Attendance（年間の費用の目安）」と、奨学金のオファーの書面で確かめてください。奨学金の額は、大学・種目・あなたの条件で決まり、毎年見直されることがあります。</li>
  <li>収益分配（大学から選手への支払い）とNIL（名前・肖像の利用による収入）は、この計算に入れていません。全体の傾向は<button type="button" class="mq-lk" data-go="m-pay">収益分配・NIL</button>のページにあります。あなたが受け取れる金額の予測ではありません。</li>
  <li>F-1ビザ（学生ビザ）の留学生は、米国内でのNIL活動による収入が、原則として認められていません。大学からの収益分配を受け取ってよいかについても、2026年12月時点で米国政府の明確な指針はありません。必ず大学の留学生担当（DSO）に確かめてください。</li>
  <li>税金（米国での課税・源泉徴収、日本での課税）は、この計算に含めていません。奨学金のうち寮と食事などの分は、米国で課税の対象になることがあります。大学の留学生担当と、税の専門家に確かめてください。</li>
  <li>このツールは、お金の運用・借入れ・保険についての助言ではありません。</li></ol></details>
 <p class="mq-src">費用：U.S. Department of Education, National Center for Education Statistics「IPEDS」${MONEY_META.cy}年度（COST1_2024・DRVCOST2024）、大学独自の奨学金：同 ${MONEY_META.ay}年度（SFA2324）、${MONEY_META.got}取得。SEVIS費：ICE、学生ビザの申請料：米国国務省（連邦官報）、NAIAの登録料：NAIA。${MK.fxNote}</p></div>`}
function mcCalcView(){return `<div class="mq" id="mcalc">${mcIn()}${mcOut()}</div>`}
function mcRe(keep){const el=document.getElementById("mcalc");if(!el)return;const a=document.activeElement,id=a&&a.id,ss=a&&a.selectionStart;
 if(keep){const o=el.querySelector(".mq-out");if(o)o.outerHTML=mcOut();return}
 el.outerHTML=mcCalcView();if(id){const n=document.getElementById(id);if(n){n.focus({preventScroll:true});try{if(ss!=null)n.setSelectionRange(ss,ss)}catch(e){}}}}
const MCN={mcamt:"amt",mcmerit:"merit",mcneed:"need",mcins:"ins",mctrv:"trv",mcfx:"fx",mcyrs:"yrs",mcinc:"inc"};
document.addEventListener("input",e=>{const t=e.target;if(!t.closest||!t.closest("#mcalc"))return;
 if(MCN[t.id]){MC[MCN[t.id]]=Math.max(0,+t.value||0);mcSave();mcRe(true);return}
 if(t.id==="mcpct"){MC.pct=+t.value;const v=document.getElementById("mcpv");if(v)v.textContent=MC.pct+"%";mcSave();mcRe(true);return}
 if(/^mcm-/.test(t.id)&&MC.man){MC.man[t.id.slice(4)]=Math.max(0,+t.value||0);mcSave();mcRe(true)}});
document.addEventListener("change",e=>{const t=e.target;if(!t.closest||!t.closest("#mcalc"))return;
 if(t.id==="mcu"){if(t.value==="__man"){const c=mcCost();MC.man=c?{tu:c.tu,rb:c.rb,bk:c.bk,ot:c.ot}:{tu:0,rb:0,bk:0,ot:0};}else if(t.value)mcPickU(t.value);else{MC.u="";MC.man=null}mcSave();mcRe();return}
 if(t.id==="mcdv"){MC.dv=t.value;if(MC.dv==="D3")MC.sch="none";mcSave();mcRe();return}
 if(t.name==="mcres"){MC.res=t.value;mcSave();mcRe();return}
 if(t.name==="mcsch"){MC.sch=t.value;mcSave();mcRe();return}
 if(t.id==="mcone"){MC.one=t.checked?1:0;mcSave();mcRe(true);return}
 if(t.id==="mcsp"){MC.sp=t.value;const ap=mcAvgPct();if(ap!=null)MC.pct=Math.max(1,ap);mcSave();mcRe()}});
document.addEventListener("click",e=>{const ap=e.target.closest("[data-mcap]");if(ap){MC.pct=Math.max(1,Math.min(100,Math.round(+ap.dataset.mcap)));mcSave();mcRe();return}
 if(e.target.closest("[data-mcavg]")){const u=MU()[MC.u];if(u&&u[11]){MC.merit=u[11];mcSave();mcRe()}}});

 
const MSRC={ipeds:["米国教育省 NCES「IPEDS」データファイル（COST1_2024・DRVCOST2024・SFA2324・HD2024）","https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx"]};
Object.assign(STORY_SRC,Object.fromEntries(Object.entries(MSRC).map(([k,v])=>["m_"+k,v])));
const mcite=(...ks)=>cite(...ks.map(k=>"m_"+k));
VIEWS["m-calc"]=()=>`${gHead("お金｜費用の計算","自分で払う額を計算する","大学を選び、奨学金の形を選ぶと、1年間と卒業までに自分で払う額の目安が出ます。入れた数字は、この端末の中にだけ保存されます。")}
 ${mcCalcView()}
 <div class="note">この計算は目安です。法律・税金・ビザの判断をするものではありません。実際の金額は、大学が出す書面（奨学金のオファー、Cost of Attendance）と、大学の留学生担当で確かめてください。</div>
 ${mcite("ipeds","ivy","irs14")}${gNext()}`;
VIEWS["m-cost"]=()=>`${gHead("お金｜大学ごとの学費","大学ごとの、1年間の費用","アメリカの大学が国に届け出ている、2024-25年度の費用（定価）です。奨学金をもらう前の金額です。学費は「州外の学生」の金額を使っています（州の住民向けの安い学費は、ふつう留学生には当てはまらないため）。留学生向けの費用が別にかかる大学もあります。")}
 ${mcCostView()}
 ${APP_ON()?`<div class="app-in"><h3>種目や英語の点でもさがせます</h3><p>無料の会員登録をすると、種目・区分・場所・公表の費用・英語の試験の点を組み合わせて、条件に合う大学をさがせます。</p>
 <p><a class="ab-btn" href="${SITE_CFG.app}signup?from=schools">登録して大学をさがす</a></p><p class="mut2">登録できるのは高校1年生からです。もう登録した人は<a href="${SITE_CFG.app}login?next=/me/schools">ログイン</a>へ。</p></div>`:""}
 <div class="note">数字は米国教育省のデータ（IPEDS）にある、大学の公表価格です。「年間の費用」は、学費と諸費用・寮と食事・教科書など・そのほかの生活費を足したもので、大学が出す Cost of Attendance と同じ考え方です。大学独自の奨学金の割合と平均額は、米国の学生を含む1年生全体の数字で、留学生や選手だけの数字ではありません。日本の大学など、米国外の大学は載っていません。</div>
 ${mcite("ipeds")}${gNext()}`;


 
Object.assign(MSRC,{
 ncaasch:["NCAA「Scholarships and Financial Aid」","https://www.ncaa.org/student-athletes/scholarships-and-financial-aid/"],
 ff:["NCAA「2026-27 Divisional Facts and Figures」","https://ncaaorg.s3.amazonaws.com/ncaa/common/2026-27_NCAADivisionalFactsandFigures.pdf"],
 d1man:["NCAA Division I Manual（Bylaw 15）","https://web3.ncaa.org/lsdbi/reports/getReport/90008"],
 d2sch:["NCAA「Division II Athletics Scholarships」","https://www.ncaa.org/division-ii/governance/membership-and-institutional-resources/athletics-scholarships/"],
 d3aid:["NCAA「Division III Financial Aid Reporting Program」","https://www.ncaa.org/division-iii/governance/membership-and-institutional-resources/financial-aid-reporting-program/"],
 naiah:["NAIA Official Handbook 2025-26（Policy XIII）","https://www.naia.org/wp-content/uploads/2026/05/2025_Official_Handbook.pdf"],
 naiaint:["NAIA「International Students」","https://www.naia.org/student-athletes/prospective/international-students/"],
 njcaa:["NJCAA「Handbook：Bylaws 2026-27」","https://ardor-prod-media.s3.us-east-2.amazonaws.com/files/404933495157163011/6b815aea7cf842719e5deeefd7dc9310-NJCAA-Handbook---Bylaws---2026-27-9-9-26.pdf"],
 roster:["College Sports Commission「Roster Limits」","https://www.collegesportscommission.org/focus-areas/roster-limits/"],
 sport:["NCAA Sports Sponsorship and Participation（平均の部員数）","https://ncaaorg.s3.amazonaws.com/research/sportpart/RES_SportsSponsorshipParticipationRatesReport.xlsx"],
 iie:["IIE Open Doors「Primary Source of Funding」2025/26","https://opendoorsdata.org/wp-content/uploads/2026/11/Census_Primary-Source-of-Funding_OD26_Website.xlsx"],
 fsa:["米国教育省「2026-27 Federal Student Aid Handbook」Vol.1 Ch.2","https://fsapartners.ed.gov/sites/default/files/2026-2027/2026-2027_Federal_Student_Aid_Handbook/_knowledge-center_fsa-handbook_2026-2027_vol1_ch2-us-citizenship-eligible-noncitizens.pdf"],
 nacubo:["Higher Ed Dive（NACUBO 2025 Tuition Discounting Study の報道・二次情報）","https://www.highereddive.com/news/tuition-discount-rate-reaches-57-for-private-nonprofits-nacubo-says/821554/"],
 irs421:["IRS「Topic No. 421 Scholarships, Fellowship Grants, and Other Grants」","https://www.irs.gov/taxtopics/tc421"],
 ivy:["Ivy League「Prospective Athlete Information」","https://ivyleague.com/sports/2017/7/28/information-psa-index.aspx"],
 irs14:["IRS「Withholding federal income tax on scholarships, fellowships and grants」","https://www.irs.gov/individuals/international-taxpayers/withholding-federal-income-tax-on-scholarships-fellowships-and-grants"],
 treaty:["財務省「日米租税条約（英文・統合版）」","https://www.mof.go.jp/tax_policy/summary/international/tax_convention/USA_ST_en.pdf"],
 cscfaq:["College Sports Commission「FAQ」","https://www.collegesportscommission.org/resources/faq/"],
 cscrs:["College Sports Commission「Revenue Sharing」","https://www.collegesportscommission.org/focus-areas/revenue-sharing/"],
 cscnil:["College Sports Commission「NIL」","https://www.collegesportscommission.org/focus-areas/nil/"],
 cscpr:["College Sports Commission（収益分配1年目の発表）","https://www.collegesportscommission.org/college-sports-commission-tracks-1-8-billion-in-payments-to-athletes-in-first-year-of-revenue-sharing/"],
 cscrep:["College Sports Commission「School Revenue Share Compensation Report」","https://www.collegesportscommission.org/school-revenue-share-compensation-report/"],
 cscnilrep:["College Sports Commission「NIL Go Payments Compensation Report」","https://www.collegesportscommission.org/nil-go-transparency-report/"],
 cscdata:["College Sports Commission「Compensation Data」","https://www.collegesportscommission.org/college-sports-commission-compensation-data/"],
 alston:["On3「Alston awards」（二次情報）","https://www.on3.com/news/alston-awards-ncaa-v-alston-supreme-court-of-the-united-states-brett-kavanaugh"],
 nilpol:["NCAA「Interim NIL Policy」","https://ncaaorg.s3.amazonaws.com/ncaa/NIL/NIL_InterimPolicy.pdf"],
 cfr:["8 CFR 214.2(f)(9)（コーネル大学 LII）","https://www.law.cornell.edu/cfr/text/8/214.2"],
 sevp:["SEVP Broadcast Message 2107-02（2021年7月19日）","https://www.ice.gov/doclib/sevis/pdf/bcm2107-02.pdf"],
 icem:["Ice Miller LLP（法律事務所の解説・二次情報）","https://www.icemiller.com/thought-leadership/international-college-athletes-remain-in-limbo-after-house-v-ncaa-decision-considerations-for-international-athletes-in-name-image-and-likeness-and-revenue-sharing-opportunities"],
 fiba:["FIBA「Q&A Guide for International Players Exploring NCAA」","https://about.fiba.basketball/en/q-and-a-guide-for-ncaa-international-players"]
});
Object.assign(STORY_SRC,Object.fromEntries(Object.entries(MSRC).map(([k,v])=>["m_"+k,v])));

const mFr=x=>x==null?"—":Math.round(x*100)+"%";
const mUsd0=x=>x==null?"—":"$"+Number(x).toLocaleString("en-US");
 
const mF1=()=>`<div class="mq-f1" role="note"><b>留学生（F-1ビザ）の方へ</b><p>大学からの収益分配と、アメリカ国内でのNILの報酬を、F-1ビザの学生が受け取ってよいかについて、国土安全保障省（DHS）・学生交流プログラム（SEVP）の指針は、2026年12月時点で出ていません${conf("","u","m_sevp")}。SEVPの最後の発信は2021年7月19日の「検討を続ける」です。無許可の就労と判断されると、在留資格を失うおそれがあります。<b>受け取る前に、必ず大学の留学生担当（DSO）と、移民法の専門家に相談してください。</b>下の数字は、アメリカの選手全体の分布で、留学生がもらえる額ではありません。</p></div>`;

VIEWS["m-aid"]=()=>{const S=MSPK();
 const D=[["","D1","D2","D3","NAIA","NJCAA（短大）"],
  ["運動部の奨学金","あり","あり","なし","あり","1部・2部はあり、<span class=\"nw\">3部はなし</span>"],
  ["上限の決まり方","和解に参加した大学：部員数の上限まで、何人にでも出せる。不参加の大学：競技ごとの上限（全額換算または人数）","競技ごとに、チーム全体で全額何人分まで（全額換算）","競技の実力を考えた<span class=\"nw\">奨学金は禁止</span>","競技ごとに、チーム全体で全額何人分まで（全額換算）","1部：全額まで／2部：授業料・諸費・教科書と教材250ドルまで"],
  ["受けている選手の割合","70%","77%","80%が競技以外の奨学金（成績・家計）","公表の数字なし","公表の数字なし"],
  ["出せる上限（1人）","年間の費用<span class=\"nw\">（COA）まで</span>","年間の費用<span class=\"nw\">（COA）まで</span>","一般の学生と同じ基準","年間の費用<span class=\"nw\">（COA）まで</span>","区分ごとの範囲"]];
 return`${gHead("お金｜奨学金","奨学金は、<br>どこまで出る？","「全額奨学金」は、学費だけでなく寮・食事・教科書までふくむ言葉です。ただ、多くの選手は全額ではなく一部をもらっています。ディビジョンと競技で、出る額の考え方が大きく変わります。")}
 <div class="kpis4 g-k">${[["70<small>%</small>","D1で運動部の奨学金を受ける選手","p","m_ff"],["77<small>%</small>","D2で運動部の奨学金を受ける選手","p","m_ff"],["0","D3の運動部の奨学金<span class=\"nw\">（ほかの奨学金はある）</span>","p","m_ff"],["13.3<small>%</small>","アメリカの大学が主な資金源の、学部の留学生","p","m_iie"]].map(([v,t,c,k])=>`<div class="kpi"><b class="v">${v}</b><span>${t} ${conf("",c,k)}</span></div>`).join("")}</div>
 <h2>ディビジョンごとの違い</h2>
 <div class="tbl"><table class="stack dvt"><thead><tr>${D[0].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${D.slice(1).map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
 <p class="body">D1でも、アイビーリーグの8校（Brown・Columbia・Cornell・Dartmouth・Harvard・Penn・Princeton・Yale）は、運動部の奨学金も学業の奨学金も出しません。家計にもとづく奨学金だけです${conf("","p","m_ivy")}。</p>
 <p class="body">割合は、NCAAの2026-27年度の資料の数字です${conf("","p","m_ff")}。NJCAAの区分は、NJCAAの2026-27年度の規則集で確かめました${conf("","p","m_njcaa")}。</p>
 <h2>「全額」とは、何をふくむか</h2>
 <div class="grid g2"><div class="card"><h3>全額奨学金の中身 ${conf("","p","m_d1man")}</h3><p class="mut2">NCAAの規則では、授業料と諸費、寮と食事、教科書、そのほかの修学にかかる費用で、大学が計算する「年間の費用（Cost of Attendance）」が上限です。NAIAの全額も、年間の費用全体です。</p></div>
 <div class="card"><h3>1年ごとの約束 ${conf("","p","m_ncaasch")}</h3><p class="mut2">NCAAは「奨学金はふつう1年ごと、更新は保証されない」と説明しています。ただしD1では、競技の成績・けが・病気など競技上の理由で、減らしたり更新しなかったりすることはできません（Bylaw 15.3.4.3）。</p></div></div>
 <h2>競技ごとの上限と、1人あたりの平均</h2>
 <p class="body">「全額換算」は、チーム全体で全額何人分まで出せるかです。たとえば上限9人分を30人で分けると、平均は1人30%になります。下の「1人あたりの平均」は、上限を平均の部員数で割った計算で、実際にもらっている額ではありません${conf("","d","m_sport")}。和解に参加したD1の大学では、旧上限がなくなり、部員数の上限の範囲で出せるようになりました（2025-26年度から）。</p>
 ${mvBox("aid","cap")}
 <details class="mv-tbl"><summary>表で見る</summary><div class="tbl"><table class="stack mq-sp"><thead><tr><th>競技</th><th>D1 旧上限（2024-25まで）</th><th>D1 部員数の上限（和解参加校）</th><th>D1 1人あたりの平均（旧上限）</th><th>D2 上限</th><th>D2 1人あたりの平均</th><th>NAIA 上限</th></tr></thead><tbody>${S.concat(SP15F()).map(s=>`<tr><th scope="row">${s.ja}</th><td>${s.d1o==null?"—":s.d1o+(s.d1t==="h"?"人（人数）":"人分")}</td><td>${s.d1r==null?"—":s.d1r+"人"}</td><td>${mFr(s.d1f)}</td><td>${s.d2==null?"—":s.d2+"人分"}</td><td>${mFr(s.d2f)}</td><td>${s.na==null?"—":s.na+"人分"}</td></tr>`).join("")}</tbody></table></div><p class="mut2">陸上とクロスカントリーのD1・D2の上限は、2つを合わせた数です。女子フラッグフットボールのD1の部員数の上限は、2027-28年度からです。</p></details>
 <p class="body">「人数」の競技（バスケットボールなど）は、1人ごとに全額を出す数え方です。平均が100%を超える競技は、平均の部員数が上限より少ないためです。競技の実力やレベルごとに、いくら出るかを示した公式の表はありません${conf("","u")}。</p>
 <h2>留学生がもらえる、競技以外の奨学金</h2>
 <div class="grid g3"><div class="card"><h3>国の奨学金は対象外 ${conf("","p","m_fsa")}</h3><p class="mut2">F-1ビザの学生は、ペル奨学金や連邦ローンなど、アメリカ政府の学生支援を受けられません。</p></div>
 <div class="card"><h3>大学の主な資金は13.3% ${conf("","p","m_iie")}</h3><p class="mut2">アメリカの大学からの奨学金が主な資金源の学部の留学生は、13.3%です（2025/26年度、IIE Open Doors）。多くは自分や家族のお金です。</p></div>
 <div class="card"><h3>私立大学の割引率 ${conf("","s","m_nacubo")}</h3><p class="mut2">私立大学の1年生は、定価から平均57.1%の割引（大学独自の奨学金）を受けています（2025-26年度の速報値、NACUBOの調査の報道）。米国の学生をふくむ数字です。</p></div></div>
 <p class="body">D3には運動部の奨学金がありませんが、成績や家計にもとづく奨学金は、一般の学生と同じ基準で受けられます。NAIAでは、成績のよい1年生（高校のGPA 3.75以上など）の学業奨学金は、競技の上限に数えません${conf("","p","m_naiah")}。</p>
 <h2>税金について（計算はしません）</h2>
 <figure class="ux-fig txb" aria-label="奨学金の、税金がかからない部分とかかる部分"><div class="txb-bar"><div class="txb-f"><span class="tg tg-g">非課税</span><b>授業料・必須の諸費・<span class="nwr">教科書と教材</span></b></div><div class="txb-t"><span class="tg tg-n">課税</span><b>寮・食事・旅費</b><small>F-1の学生は、原則14%が源泉徴収</small></div></div><figcaption>奨学金を、使いみちで2つに分けた図です。帯の長さは、金額の割合ではありません。「全額」の奨学金でも、寮・食事の分には税金がかかります。</figcaption></figure>
 <div class="note"><p>アメリカでは、奨学金のうち非課税なのは、授業料・必須の諸費・教科書と教材に使う部分だけです。寮・食事・旅費に使う部分は課税されます${conf("","p","m_irs421")}。F-1ビザの学生は、課税される部分から原則14%が源泉徴収されます${conf("","p","m_irs14")}。日米租税条約の学生の条項（第19条）は、主に、アメリカの外から受け取る生活費・学費を対象としています。当てはまるかどうかは個別の判断です${conf("","p","m_treaty")}。このサイトでは税額を計算しません。大学の留学生担当と、税の専門家に確かめてください。</p></div>
 <div class="note">このサイトは、個々の選手の奨学金の有無や金額を扱いません。実際の額は、大学が出すオファーの書面と、年間の費用（Cost of Attendance）で確かめてください。</div>
 <h2>有料のサービスを使うときに確かめること</h2>
 <div class="note"><p>大学探しや、コーチへの売り込みを手伝う有料のサービスがあります（留学会社・スポーツ留学の業者・仲介のサポート会社などと呼ばれます）。頼むかどうかは自由ですが、契約の前に次のことを確かめてください。約束と違う、詐欺かもしれないと感じたら、契約の前に、消費生活センター（消費者ホットライン188）に相談できます。</p><ul data-chk="agent">
 <li>NCAA Eligibility Center への登録は、本人と家族が公式サイトで行うものです。</li>
 <li>奨学金を出すか、いくら出すかを決めるのは、大学のコーチと大学です。「奨学金を保証する」という約束は、だれにもできません。</li>
 <li>料金の総額、返金の条件、何をしてくれるかを、書面で受け取ってください。</li>
 <li>「これまでの実績」は、どの選手が、どの大学に、どんな条件で入ったかまで聞いてください。</li></ul></div>
 ${fqR(["m-save","費用をおさえる"],["g-offer","オファーと署名"],["g-ivy","運動部の奨学金がない難関大学"],["g-women","女子の奨学金と種目"],["g-agent","エージェントは必要？"],["m-jpaid","日本の奨学金・教育ローン"],["m-calc","自分で払う額を計算する"])}
 ${mcite("ncaasch","ff","d1man","d2sch","d3aid","ivy","naiah","njcaa","roster","sport","iie","fsa","nacubo","irs421","irs14","treaty")}${gNext()}`};

VIEWS["m-pay"]=()=>{const S=MSPK().filter(s=>s.rs||s.nil);
 return`${gHead("お金｜収益分配・NIL","大学やNILから、<br>お金はもらえる？","2025年の和解で、大学が選手に直接お金を払えるようになりました（収益分配）。会社などから名前や肖像の使用料をもらうNILも広がっています。ただ、どちらも多くの選手にとっては小さな額で、留学生にはビザの問題があります。")}
 ${mF1()}
 <h2>大学からの支払い（収益分配）</h2>
 <div class="kpis4 g-k">${[["$20.5<small>M</small>","1校が1年に払える上限（2025-26年度）","p","m_cscrs"],["307<small>校</small>","1年目に実際に払った大学（参加は319校）","p","m_cscpr"],["34,915<small>人</small>","1年目に受け取った選手","p","m_cscpr"],["$1.77<small>B</small>","1年目の支払いの合計","p","m_cscpr"]].map(([v,t,c,k])=>`<div class="kpi"><b class="v">${v}</b><span>${t} ${conf("",c,k)}</span></div>`).join("")}</div>
 <p class="body">上限は、5つの主要リーグの平均収入の22%で決まります${conf("","p","m_cscrs")}。2026-27年度の上限は、College Sports Commission（CSC）のページによって約2,130万〜2,158万ドルと数字が分かれています${conf("","p","m_cscrs")}。上限には、大学からのNILの支払いと、Alstonの学業の報奨金と、旧上限を超えて増やした奨学金が数えられます。学外のNILは数えません${conf("","p","m_cscrs")}。払うかどうか、だれにいくら払うかは大学が決めます。多くの大学は、アメリカンフットボールと男女のバスケットボールに大半を配分しています${conf("","s")}。</p>
 <h2>Alston（学業の報奨金）</h2>
 <p class="body">2021年の最高裁判決（NCAA対Alston）のあと、大学は学業の成績に応じたお金を払えるようになりました。1人の年間の上限は5,980ドルと、大学や報道が説明しています${conf("","s","m_alston")}。和解後は収益分配の上限に数えられ、2025-26年度の支給総額は4,203万ドルでした${conf("","p","m_cscpr")}。</p>
 <h2>NIL（名前・肖像の使用料）</h2>
 <div class="kpis4 g-k">${[["46,478<small>件</small>","NIL Goを通った契約（2026年8月31日まで）","p","m_cscdata"],["$582<small>M</small>","その契約の合計額","p","m_cscdata"],["$600","この額以上の学外の契約は、報告が必要","p","m_cscfaq"],["2021<small>年</small>","NCAAがNILを解禁した年","p","m_nilpol"]].map(([v,t,c,k])=>`<div class="kpi"><b class="v">${v}</b><span>${t} ${conf("",c,k)}</span></div>`).join("")}</div>
 <p class="body">D1の選手は、留学生をふくめ、合計600ドル以上の学外のNIL契約をNIL Goに報告する義務があります${conf("","p","m_cscfaq")}。プレーの対価や、入学の勧誘としての支払いは禁止のままです${conf("","p","m_nilpol")}。NAIAでも選手はNILの報酬を受けられます（報告が必要）${conf("","p","m_naiah")}。</p>
 <h2>競技ごとの、全体の分布（2025-26年度）</h2>
 <p class="mq-f1s" role="note">留学生（F-1ビザ）が受け取れるかどうかの注意は、<button type="button" class="lnk0" data-jumpq=".mq-f1">このページの先頭の「留学生（F-1ビザ）の方へ」</button>にまとめています。</p>
 <p class="body">CSCが公表した、競技ごとの集計です。<b>個人の金額ではなく、アメリカの大学の<span class="nw">選手全体の分布</span></b>です。「受け取った割合」は、主要4リーグ（A4）の部員のうち、大学から1ドル以上受け取った人の割合です。CSCの人数からこのサイトが計算した割合です${conf("","d","m_cscdata")}。中央値と上位25%の境目は、受け取った人だけの数字で、受け取っていない人はふくみません${conf("","p","m_cscdata")}。学外NILは、NIL Goを通った2025年6月11日〜2026年6月30日の契約の合計額で、1年あたりの額ではありません。</p>
 ${mvBox("pay","pct")}
 <details class="mv-tbl"><summary>表で見る</summary><div class="tbl"><table class="stack mq-sp"><thead><tr><th>競技</th><th>収益分配を受け取った割合（A4）</th><th>収益分配の中央値（A4・受け取った人）</th><th>上位25%の境目（A4）</th><th>収益分配の中央値（A4以外）</th><th>学外NILの中央値（A4・契約のあった人）</th><th>学外NILの中央値（A4以外）</th></tr></thead><tbody>${S.map(s=>{const r=s.rs||{},n=s.nil||{};return`<tr><th scope="row">${s.ja}</th><td>${r.pct==null?"—":r.pct+"%"}</td><td>${mUsd0(r.p50)}</td><td>${mUsd0(r.p75)}</td><td>${mUsd0(r.np50)}</td><td>${mUsd0(n.p50)}</td><td>${mUsd0(n.np50)}</td></tr>`}).join("")}</tbody></table></div></details>
 <p class="body">「—」は、CSCが数字を出していないところです（人数が少ない、または集計の区分がちがう）。男女のバスケットボールとアメリカンフットボールは、リーグ別・ポジション別の集計のため、この表には入れていません。A4は、ACC・Big Ten・Big 12・SECです。</p>
 <div class="note">このサイトは、個々の選手のNIL・収益分配・奨学金・収入を扱いません。数字は、CSCが公表した全体の集計と、公的な資料にもとづく目安です。法律・税金・ビザの判断をするものではありません。</div>
 ${mcite("cscfaq","cscrs","cscpr","cscnil","cscdata","cscrep","cscnilrep","alston","nilpol","cfr","sevp","icem","fiba")}${gNext()}`};

 
const MVS={};
const mvSex=s=>/^w-|^softball$/.test(s.k)?"w":"m";
function mvAxis(mx){const r=mx/4,p=Math.pow(10,Math.floor(Math.log10(r))),f=r/p,st=(f<=1.5?1:f<=2.25?2:f<=3.5?2.5:f<=7.5?5:10)*p,top=mx*1.06,T=[];for(let v=0;v<=top+1e-9;v+=st)T.push(+v.toFixed(6));return{T,top}}
const mvYen=v=>v>=1e4?(v/1e4)+"万ドル":v>=1e3?(v/1e3)+"千ドル":v?"$"+v:"0";
function mvCfg(id){const S=MSPK();
 if(id==="pay"){const L=S.filter(s=>s.rs||s.nil),r=s=>s.rs||{},n=s=>s.nil||{};
  return{S:L,ttl:"収益分配・NILの、競技ごとの分布（2025-26年度）",tabs:[
  {k:"pct",tab:"受け取った割合",h:"大学から収益分配を受け取った部員の割合（A4）",kind:"sq",v:s=>r(s).pct,lab:s=>r(s).pct+"%",ax:"%",
   note:`■1つが、部員10人のうちの1人です。主要4リーグ（A4）の部員のうち、大学から1ドル以上受け取った人の割合で、CSCの人数からこのサイトが計算しました${conf("","d","m_cscdata")}。`,leg:[["on","受け取った"],["off","受け取っていない"]]},
  {k:"rs",tab:"収益分配の額（A4）",h:"大学からの収益分配の額（A4・受け取った人）",kind:"rg",v:s=>r(s).p50,v2:s=>r(s).p75,lab:s=>mUsd0(r(s).p50),ax:"$",ex:1,
   note:`受け取った人だけの数字で、受け取っていない人はふくみません${conf("","p","m_cscdata")}。`,leg:[["m","中央値（真ん中の人）"],["x","上位25%の境目まで"]]},
  {k:"rsn",tab:"収益分配の額（A4以外）",h:"大学からの収益分配の中央値（A4以外の大学・受け取った人）",kind:"bar",v:s=>r(s).np50,lab:s=>mUsd0(r(s).np50),ax:"$",
   note:`受け取った人だけの数字です${conf("","p","m_cscdata")}。`,leg:[["m","中央値（真ん中の人）"]]},
  {k:"nil",tab:"学外NILの額（A4）",h:"学外NILの額（A4・契約のあった人）",kind:"rg",v:s=>n(s).p50,v2:s=>n(s).p75,lab:s=>mUsd0(n(s).p50),ax:"$",ex:1,
   note:`NIL Goを通った、2025年6月11日〜2026年6月30日の契約の合計額で、1年あたりの額ではありません${conf("","p","m_cscdata")}。`,leg:[["m","中央値（真ん中の人）"],["x","上位25%の境目まで"]]},
  {k:"niln",tab:"学外NILの額（A4以外）",h:"学外NILの中央値（A4以外の大学・契約のあった人）",kind:"bar",v:s=>n(s).np50,lab:s=>mUsd0(n(s).np50),ax:"$",
   note:`NIL Goを通った、2025年6月11日〜2026年6月30日の契約の合計額です${conf("","p","m_cscdata")}。`,leg:[["m","中央値（真ん中の人）"]]}],
  det:s=>[["受け取った割合（A4）",r(s).pct==null?null:`${r(s).pct}%<small>（10人に約${Math.round(r(s).pct/10)}人）</small>`],
   ["収益分配（A4）",r(s).p50==null?null:`中央値 ${mUsd0(r(s).p50)}<small>上位25%の境目 ${mUsd0(r(s).p75)}${r(s).n?`・受け取った人 ${Number(r(s).n).toLocaleString("en-US")}人`:""}</small>`],
   ["収益分配（A4以外）",r(s).np50==null?null:`中央値 ${mUsd0(r(s).np50)}`],
   ["学外NIL（A4）",n(s).p50==null?null:`中央値 ${mUsd0(n(s).p50)}<small>上位25%の境目 ${mUsd0(n(s).p75)}${n(s).n?`・契約のあった人 ${Number(n(s).n).toLocaleString("en-US")}人`:""}</small>`],
   ["学外NIL（A4以外）",n(s).np50==null?null:`中央値 ${mUsd0(n(s).np50)}`]]}}
 const u=(x,s)=>x==null?"":x+(s.d1t==="h"?"人":"人分");
 return{S,ttl:"競技ごとの、奨学金の上限と1人あたりの平均",tabs:[
  {k:"cap",tab:"D1の上限と部員数",h:"D1：奨学金の旧上限と、和解に参加した大学の部員数の上限",kind:"rg",v:s=>s.d1o,v2:s=>s.d1r,lab:s=>`${s.d1r==null?"—":s.d1r+"人"}<small>旧 ${u(s.d1o,s)}</small>`,sl:s=>"旧上限 "+u(s.d1o,s),ax:"人",
   note:`濃い部分が旧上限（2024-25年度まで）、うすい部分までが部員数の上限です。和解に参加した大学では旧上限がなくなり、部員数の上限まで奨学金を出せるようになりました${conf("","p","m_roster")}。「人分」は全額換算、「人」は人数での数え方です。`,leg:[["m","旧上限（2024-25年度まで）"],["x","部員数の上限まで（和解参加校）"]]},
  {k:"d1f",tab:"D1の1人あたり平均",h:"D1：旧上限で、1人あたり平均どれだけ出るか",kind:"gauge",v:s=>s.d1f,lab:s=>mFr(s.d1f),ax:"%",
   note:`旧上限を平均の部員数で割った計算で、実際にもらっている額ではありません${conf("","d","m_sport")}。点線が全額（100%）です。`,leg:[["m","1人あたりの平均"],["full","全額（100%）"]]},
  {k:"d2",tab:"D2の上限",h:"D2：競技ごとの奨学金の上限（全額換算）",kind:"bar",v:s=>s.d2,lab:s=>s.d2==null?"—":s.d2+"人分",ax:"人",
   note:`チーム全体で、全額何人分まで出せるかです${conf("","p","m_d2sch")}。`,leg:[["m","上限（全額換算）"]]},
  {k:"d2f",tab:"D2の1人あたり平均",h:"D2：1人あたり平均どれだけ出るか",kind:"gauge",v:s=>s.d2f,lab:s=>mFr(s.d2f),ax:"%",
   note:`上限を平均の部員数で割った計算で、実際にもらっている額ではありません${conf("","d","m_sport")}。点線が全額（100%）です。`,leg:[["m","1人あたりの平均"],["full","全額（100%）"]]},
  {k:"na",tab:"NAIAの上限",h:"NAIA：競技ごとの奨学金の上限（全額換算）",kind:"bar",v:s=>s.na,lab:s=>s.na==null?"—":s.na+"人分",ax:"人",
   note:`チーム全体で、全額何人分まで出せるかです${conf("","p","m_naiah")}。`,leg:[["m","上限（全額換算）"]]}],
  det:s=>[["D1 旧上限（2024-25まで）",s.d1o==null?null:u(s.d1o,s)],["D1 部員数の上限（和解参加校）",s.d1r==null?null:s.d1r+"人"],["D1 1人あたりの平均",s.d1f==null?null:mFr(s.d1f)],
   ["D2 上限",s.d2==null?null:s.d2+"人分"],["D2 1人あたりの平均",s.d2f==null?null:mFr(s.d2f)],["NAIA 上限",s.na==null?null:s.na+"人分"]]}}
function mvTrack(t,s,A){const v=t.v(s);if(v==null)return`<span class="mv-na">数字なし</span>`;
 const W=x=>Math.max(.6,Math.min(100,x/A.top*100)).toFixed(2)+"%",G=A.T.map(x=>`<i class="mv-g" style="left:${(x/A.top*100).toFixed(2)}%"></i>`).join("");
 if(t.kind==="sq"){const on=Math.round(v/10);return`<span class="mv-sq" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i class="${i<on?"on":""}"></i>`).join("")}</span>`}
 const v2=t.v2?t.v2(s):null,full=t.kind==="gauge"?`<i class="mv-full" style="left:${(1/A.top*100).toFixed(2)}%"></i>`:"";
 return`<span class="mv-tr">${G}${v2!=null&&v2>v?`<i class="mv-x" style="width:${W(v2)}"></i>`:""}<i class="mv-m" style="width:${W(v)}"></i>${full}</span>`}
function mvInner(id){const C=mvCfg(id),st=MVS[id],t=C.tabs.find(x=>x.k===st.t)||C.tabs[0];
 let L=C.S.filter(s=>!st.g||mvSex(s)===st.g);
 if(st.s==="v")L=L.slice().sort((a,b)=>(t.v(b)??-1)-(t.v(a)??-1));
 const V=L.filter(s=>t.v(s)!=null),mx=Math.max(...V.map(s=>Math.max(t.v(s),t.v2&&t.v2(s)||0)),t.kind==="gauge"?1.02:0),A=t.kind==="sq"?{T:[],top:100}:mvAxis(mx||1);
 const hi=V.length?V.reduce((a,b)=>t.v(b)>t.v(a)?b:a):null,lo=V.length?V.reduce((a,b)=>t.v(b)<t.v(a)?b:a):null,los=lo?V.filter(s=>t.v(s)===t.v(lo)):[];
 const nm=L2=>L2.length>1?`${L2[0].ja}など${L2.length}競技`:L2[0].ja,tl=x=>t.sl?t.sl(x):t.lab(x).replace(/<small>.*$/,"");
 const ax=t.kind==="sq"?"":`<div class="mv-ax" aria-hidden="true"><span></span><span class="mv-axt">${A.T.map((x,i)=>`<i style="left:${(x/A.top*100).toFixed(2)}%"><span>${t.ax==="$"?mvYen(x):t.ax==="%"?Math.round(x*100)+"%":x}</span></i>`).join("")}${t.kind==="gauge"?`<b style="left:${(1/A.top*100).toFixed(2)}%">全額</b>`:""}</span><span></span></div>`;
 const sel=C.S.find(s=>s.k===st.sel);
 return`<div class="mv-tabs" role="tablist" aria-label="見る項目">${C.tabs.map(x=>`<button type="button" role="tab" id="mvt-${id}-${x.k}" aria-selected="${x.k===t.k}" aria-controls="mvp-${id}" tabindex="${x.k===t.k?0:-1}" data-mvt="${x.k}">${x.tab}</button>`).join("")}</div>
 <div class="mv-p" id="mvp-${id}" role="tabpanel" aria-labelledby="mvt-${id}-${t.k}">
 <p class="mv-h">${t.h}</p>
 ${hi?`<div class="mv-sum"><p><span>いちばん大きい</span><b>${hi.ja}</b><em>${tl(hi)}</em></p><p><span>いちばん小さい</span><b>${nm(los)}</b><em>${tl(lo)}</em></p><p><span>数字のある競技</span><b>${V.length}<small>／${L.length}競技</small></b></p></div>`:""}
 <div class="mv-ctl"><div class="chips mv-c" role="group" aria-label="男女で絞る">${[["","すべて"],["m","男子"],["w","女子"]].map(([v,x])=>`<button type="button" data-mvg="${v}" aria-pressed="${(st.g||"")===v}">${x}</button>`).join("")}</div>
 <div class="chips mv-c" role="group" aria-label="並べ方">${[["v","大きい順"],["o","競技の順"]].map(([v,x])=>`<button type="button" data-mvs="${v}" aria-pressed="${st.s===v}">${x}</button>`).join("")}</div></div>
 ${t.ex?`<div class="mv-ex" aria-hidden="true"><span class="mv-exb">${[2,3,4,5,6,8,10,13,17].map((h,i)=>`<i class="${i===4?"md":i===6?"q3":""}" style="height:${h*2}px"></i>`).join("")}</span><span class="mv-ext"><b>中央値</b>受け取った人を額の順に並べたときの、真ん中の人の額<br><b class="q">上位25%の境目</b>上から4分の1の位置の人の額<small>（図は説明のためのもの）</small></span></div>`:""}
 <ul class="mv-leg">${t.leg.map(([c,x])=>`<li><i class="${c}"></i>${x}</li>`).join("")}</ul>
 ${ax}<div class="mv-l">${L.map(s=>`<button type="button" class="mv-r${s.k===st.sel?" on":""}" data-mvr="${s.k}" aria-pressed="${s.k===st.sel}"><span class="mv-n">${s.ja}</span><span class="mv-b">${mvTrack(t,s,A)}</span><span class="mv-v">${t.v(s)==null?"—":t.lab(s)}</span></button>`).join("")}</div>
 <p class="mv-note">${t.note}</p>
 <div class="mv-d" aria-live="polite">${mvDet(C,sel)}</div></div>`}
function mvDet(C,s){if(!s)return`<p class="mv-hint">競技を押すと、その競技の数字がまとめて出ます。</p>`;
 return`<p class="mv-dn">${s.ja}</p><dl>${C.det(s).map(([k,v])=>`<div><dt>${k}</dt><dd>${v==null?`<span class="mut">数字なし</span>`:v}</dd></div>`).join("")}</dl>`}
function mvBox(id,def){MVS[id]=MVS[id]||{t:def,g:"",s:"v",sel:""};return`<div class="mv" data-mv="${id}">${mvInner(id)}</div>`}
function mvRe(w,focusSel){const id=w.dataset.mv;w.innerHTML=mvInner(id);if(typeof phrases==="function")phrases(w);if(focusSel){const f=w.querySelector(focusSel);f&&f.focus({preventScroll:true})}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-mvt],[data-mvg],[data-mvs],[data-mvr]");if(!b)return;const w=b.closest("[data-mv]");if(!w)return;const st=MVS[w.dataset.mv],d=b.dataset;let f;
 if(d.mvt!=null){st.t=d.mvt;f=`[data-mvt="${d.mvt}"]`}else if(d.mvg!=null){st.g=d.mvg;f=`[data-mvg="${d.mvg}"]`}else if(d.mvs!=null){st.s=d.mvs;f=`[data-mvs="${d.mvs}"]`}else{st.sel=st.sel===d.mvr?"":d.mvr;f=`[data-mvr="${d.mvr}"]`}
 mvRe(w,f)});
document.addEventListener("keydown",e=>{const b=e.target.closest&&e.target.closest("[data-mvt]");if(!b||!/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key))return;const B=[...b.parentElement.querySelectorAll("[data-mvt]")],i=B.indexOf(b);
 const j=e.key==="Home"?0:e.key==="End"?B.length-1:(i+(e.key==="ArrowRight"?1:-1)+B.length)%B.length;e.preventDefault();B[j].click()});
document.addEventListener("mouseover",e=>{const r=e.target.closest&&e.target.closest(".mv-r");if(!r)return;const w=r.closest("[data-mv]"),d=w&&w.querySelector(".mv-d");if(!d||d.dataset.h===r.dataset.mvr)return;d.dataset.h=r.dataset.mvr;const C=mvCfg(w.dataset.mv);d.innerHTML=mvDet(C,C.S.find(s=>s.k===r.dataset.mvr))});
document.addEventListener("mouseout",e=>{const l=e.target.closest&&e.target.closest(".mv-l");if(!l||l.contains(e.relatedTarget))return;const w=l.closest("[data-mv]"),d=w.querySelector(".mv-d");delete d.dataset.h;const C=mvCfg(w.dataset.mv);d.innerHTML=mvDet(C,C.S.find(s=>s.k===MVS[w.dataset.mv].sel))});

 
let _MQS=null;const mqStat=()=>{if(_MQS)return _MQS;const C=Object.values(MU1()).map(muCoa).filter(Boolean).sort((a,b)=>a-b),n=C.length,med=n%2?C[(n-1)/2]:(C[n/2-1]+C[n/2])/2;return _MQS={C,n,med,max:C[n-1]}};
const mqSeg=u=>{const c=muCoa(u)||0,t=u[4]||0,r=u[8]&&u[5]?u[5]:0;return[t,r,Math.max(0,c-t-r)]};
function mqChart(V){if(!V.length)return"";const Q=mqStat(),A=mvAxis(Q.max),P=x=>(x/A.top*100).toFixed(2)+"%";
 return`<div class="mq-ch"><ul class="mv-leg"><li><i class="s1"></i>学費と諸費用（州外の学生）</li><li><i class="s2"></i>寮と食事（学内）</li><li><i class="s3"></i>教科書・生活費など</li><li><i class="md"></i>${Q.n}校の真ん中 ${usd(Q.med)}</li></ul>
 <div class="mv-ax" aria-hidden="true"><span></span><span class="mv-axt">${A.T.map(x=>`<i style="left:${P(x)}"><span>${mvYen(x)}</span></i>`).join("")}</span><span></span></div>
 <div class="mq-l">${V.map(([k,u])=>{const c=muCoa(u),[a,b,d]=mqSeg(u);return`<button type="button" class="mq-r" data-uni="${k}"><span class="mq-rn"><b>${u[0]}</b><small>${u[2]}・${mDivTxt(u)}</small></span><span class="mv-b">${c?`<span class="mv-tr">${A.T.map(x=>`<i class="mv-g" style="left:${P(x)}"></i>`).join("")}<span class="mq-st" style="width:${P(c)}"><i class="s1" style="flex:${a}"></i>${b?`<i class="s2" style="flex:${b}"></i>`:""}${d?`<i class="s3" style="flex:${d}"></i>`:""}</span><i class="mq-md" style="left:${P(Q.med)}"></i></span>`:`<span class="mv-na">数字なし</span>`}</span><span class="mv-v">${c?`${usd(c)}<small>約${yen(c*MC.fx)}</small>`:"—"}</span></button>`}).join("")}</div>
 <p class="mv-note">大学を押すと、費用の内訳と、${Q.n}校の中での位置が出ます。円は1ドル＝${MC.fx}円で計算した目安です${conf("","d")}。${V.some(([,u])=>!u[8]&&u[9])?"学内寮の情報がない大学は、学外に住む場合の費用です。":""}</p></div>`}







const SITE_CFG={url:"https://nsporyugaku.com/",app:"",social:{x:"",instagram:"",tiktok:"",facebook:"",line:"",youtube:""},form:"",repo:"",enacted:"2026年12月5日",sb:{url:"",key:""},mail:false,operator:{name:"「Nスポ留学」運営事務局",rep:"",addr:"",contact:"matsuo.lab.tsukuba@gmail.com",url:"",about:"米国の大学（NCAA）でのスポーツ留学を考える中高生と保護者の方に向けて、公開されている情報を日本語でまとめています。監修者・制作者のプロフィールは「監修者・運営者」のページにあります。"}};
const SITE_NAME="Nスポ留学",SITE_TAG="NCAAでスポーツ留学をしたいと思ったら、最初にみるウェブサイト";
const APP_ON=()=>/^https:\/\/[a-z0-9.-]+\/$/.test(SITE_CFG.app);
const abSec=(h,body)=>`<section class="ab-s"><h2>${h}</h2>${body}</section>`;
const abP=(...L)=>L.map(x=>`<p class="body">${x}</p>`).join("");
const abL=L=>`<ol class="ab-l">${L.map(x=>`<li>${x}</li>`).join("")}</ol>`;
const abFoot=()=>`<p class="ab-d">［${SITE_CFG.enacted} 制定］</p>`;
const abForm=()=>SITE_CFG.form?`<p><a class="ab-btn" href="${SITE_CFG.form}" target="_blank" rel="noopener">削除・訂正のご依頼フォームを開く</a></p><p class="ab-note">運営者のお問い合わせフォームが開きます。ご相談の内容の欄に「削除・訂正の依頼」と、対象のページ・お名前・ご依頼の内容をお書きください。</p>`:(SITE_CFG.operator&&/@/.test(SITE_CFG.operator.contact)?`<p><a class="ab-btn" href="mailto:${SITE_CFG.operator.contact}?subject=${encodeURIComponent("削除・訂正の依頼")}">削除・訂正をメールで依頼する</a></p><p class="ab-note">運営者（${SITE_CFG.operator.name}）宛てのメール（<span class="mail">${SITE_CFG.operator.contact}</span>）が開きます。対象のページ・お名前・ご依頼の内容をお書きください。</p>`:`<p class="ab-pend">受付の窓口は準備中です。</p>`);
 
const AB_ACC=()=>!!(SITE_CFG.sb&&SITE_CFG.sb.url&&SITE_CFG.sb.key);
const AB_MAIL=()=>AB_ACC()&&SITE_CFG.mail===true;
const AB_OP=()=>SITE_CFG.operator&&SITE_CFG.operator.name?SITE_CFG.operator.name:"";
 
const abOpDl=()=>{const o=SITE_CFG.operator||{};const R=[["運営","name"],["代表","rep"],["所在地","addr"],["お問い合わせ","contact"],["公式サイト","url"],["概要","about"]].filter(([,k])=>o[k]);
 return`<div class="ab-ext"><div class="ab-e"><dl>${R.map(([t,k])=>`<dt>${t}</dt><dd>${k==="url"?`<a href="${acEsc(o.url)}" target="_blank" rel="noopener">${acEsc(o.url)}</a>`:k==="contact"&&/@/.test(o.contact)?`<a class="mail" href="mailto:${acEsc(o.contact)}">${acEsc(o.contact)}</a>`:k==="contact"&&/^https?:/.test(o.contact)?`<a href="${acEsc(o.contact)}" target="_blank" rel="noopener">お問い合わせフォーム</a>`:acEsc(o[k])}</dd>`).join("")}</dl></div></div>`};
const AB_KEYS=["beyond_gy","beyond_grades","beyond_money","beyond_prof","beyond_nseen","beyond_board","beyond_fav"];

VIEWS["c-terms"]=()=>`${gHead("このサイト｜免責事項・利用規約","免責事項・利用規約","このサイトを使う前に読んでください。18歳未満の方は、保護者の方と一緒に読んでください。")}
<h2 class="ab-h">免責事項</h2>
${abSec("1. このサイトについて",abP(`このサイト「${SITE_NAME}」（${SITE_TAG}。以下「本サイト」）は、日本の中学生・高校生と保護者の方に向けて、アメリカの大学スポーツ（NCAAなど）への進学に関する一般的な情報を、日本語でまとめた非公式の情報サイトです。`,"本サイトは、NCAA（全米大学体育協会）、NAIA、各カンファレンス、民間の仲介サービス、各大学、各競技団体、その他の団体とは関係がなく、これらの団体から承認・後援・推薦を受けたものではありません。本サイトに出てくる団体名・大学名・大会名などは、各団体の名称または商標であり、説明のためにだけ使っています。"))}
${abSec("2. 情報の正確さ",abP("本サイトは、公式の資料（NCAAの規則・発表、米国政府の発表など）と、信頼できる報道をもとに作っています。ただし、NCAAの規則、ビザ・在留の制度、法案、大学の費用などは、ひんぱんに変わります。各ページの「〇年〇月〇日時点」の表示より後に変わっていることがあります。","本サイトは、内容が正確・完全・最新であることを保証しません。"))}
${abSec("3. 専門家の助言ではありません",abP("本サイトの内容は一般的な情報です。法律、ビザ・在留資格、税金、お金の運用、医療についての、あなた個人に向けた助言ではありません。","出場資格の判定はNCAA Eligibility Centerと各大学が、ビザ・在留資格の判断は米国政府と大学の留学生担当（DSO）が、税金は税務当局と税の専門家が行います。出願・契約・書類の提出・お金の支払いの前に、必ず志望校の担当者と公式の情報で確かめてください。必要なときは、弁護士・税理士などの専門家に相談してください。"))}
${abSec("4. 計算ツールについて",abP("出場期間、コアGPA、費用などの計算ツールは、入力した条件に、公開されている規則・データを機械的に当てはめた「目安」を出すものです。実際の結果は、学校の成績の換算方法、大学の判断、規則の例外などによって変わります。計算結果だけを根拠に、進路やお金のことを決めないでください。"))}
${abSec("5. 実在の人物・大学の情報について",abP(`選手・コーチ・大学についての情報は、大学の公式サイトなどで公開されている情報をもとに、確認した日付とともに載せています。所属や記録は変わることがあります。本人や関係者の方で、訂正や削除を希望される場合は、<button class="lnk0" data-go="c-remove">削除・訂正のご依頼</button>のページからお知らせください。`))}
${abSec("6. 外部のサイト",abP("本サイトから外部のサイトへリンクしています。リンク先の内容や、リンク先で起きたことについて、本サイトは責任を負いません。"))}
${abSec("7. 責任の範囲",abP("本サイトの利用によって生じた損害について、運営者は、運営者に故意または重大な過失がある場合を除き、責任を負いません。"))}
${abSec("8. 変更",abP("この免責事項は、予告なく変更することがあります。変更後の内容は、このページに載せた時点から適用します。"))}
${abFoot()}
<h2 class="ab-h">利用規約</h2>
${abP("本サイトを利用する方は、次のことに同意したものとします。18歳未満の方は、保護者の方と一緒に読んでください。")}
${abSec("1. 利用料",abP(AB_ACC()?"本サイトは無料で利用できます。希望する方は、無料のアカウントを作れます。アカウントを作らなくても、すべてのページと計算ツールを使えます。":APP_ON()?"本サイトの記事は、会員登録をしないで、無料で読めます。「残りの出場期間」「成績（GPA）」「費用」の詳しい結果と、自分の予定表を見るときだけ、無料の会員登録が要ります。会員登録は、同じ運営事務局の別のサイトで行います。":"本サイトは無料で利用できます。会員登録はありません。"))}
${AB_ACC()?abSec("1-2. アカウント",abL(["アカウントは、ご本人のメールアドレスで、1人1つ作れます。他人のメールアドレスで作ること、他人のアカウントを使うことは禁止します。","18歳未満の方は、保護者の方の同意を得てから作ってください。","パスワードはご自身で管理し、他の人に教えないでください。他のサイトと同じパスワードは使わないでください。2段階認証の設定をおすすめします。","アカウントは、マイページからいつでも削除できます。削除すると、アカウントに保存したデータはすべて消え、元に戻せません。","運営者は、この規約に反する使い方があったとき、そのアカウントを止め、または削除することがあります。","運営者は、アカウントの機能を変更し、または終了することがあります。終了するときは、原則として30日前までにこのサイトでお知らせし、その間はデータをダウンロードできるようにします。","アカウントで扱う情報は、プライバシーポリシーのとおりに扱います。"].concat(AB_MAIL()?["「メールでのお知らせ」は、ご本人が受け取ることに同意した場合だけ送ります。届くニュースの選び方は、マイページでいつでも変えられ、メールの最後のリンクやマイページから、いつでも止められます。メールの内容は本サイトのニュースと同じく一般的な情報で、内容の正確さについては「免責事項」のとおりです。"]:[]))):""}
${abSec("2. 本サイトの内容の利用",abL(["本サイトで運営者が書いた文章・図表は、出典として本サイトの名前とページのURLを示せば、個人の学習や、学校・部活動での説明に使えます。",`写真、引用した発言、他のサイトのデータなど、運営者以外の人が権利を持つものは、それぞれの権利者の条件に従ってください<span class="nw">（<button class="lnk0" data-go="c-rights">権利表記</button>のページを参照）</span>。`,"選手・コーチなど実在の人物の情報を、まとめて複製・再配布すること、営業・勧誘・広告・名簿作りに使うこと、本人への一斉の連絡に使うことは禁止します。","本サイトを機械的に大量に取得して、サーバーに負担をかけることは禁止します。"]))}
${abSec("3. 禁止事項",abL(["法令または公序良俗に反すること","他人の権利（著作権、肖像権、プライバシーなど）を侵害すること","本サイトの運営を妨げること","本サイトがNCAA・大学などの公式サイトであるかのように紹介すること"]))}
${abSec("4. 本サイトが行わないこと",abP("本サイトは、出願書類・ビザ申請書類・NCAA Eligibility Centerの登録などの作成や代行、個別の法律・税金・ビザについての相談、大学やコーチの紹介・仲介、選手の売り込みを行いません。"))}
${abSec("5. 免責",abP("上の「免責事項」のとおりです。"))}
${abSec("6. 変更・中止",abP("運営者は、本サイトの内容を変更し、または本サイトの公開を中止することがあります。"))}
${abSec("7. 準拠法",abP("この規約は日本法に従って解釈します。"))}
${AB_OP()?abSec("運営者情報",abOpDl()):""}
${abFoot()}${gNext()}`;

VIEWS["c-privacy"]=()=>`${gHead("このサイト｜プライバシー","プライバシーポリシーと、解析の設定",`本サイトの運営者（${AB_OP()||"個人"}。以下「運営者」）は、利用者の情報と、本サイトに載せている人物の情報を、次のとおり扱います。外部送信に関する公表事項（電気通信事業法第27条の12）をふくみます。`)}
<div class="ab-box" id="an-set"><h2>解析の設定</h2><div id="an-state">${typeof anState==="function"?anState():""}</div>
<h3>この端末に保存したデータ</h3><p class="body">マイプラン・コアGPAの計算・卒業年の選択・費用の計算で入れた内容を、この端末から消せます。</p><p><button class="ab-btn" data-abclr="1">保存したデータを消す</button> <span class="ab-msg" id="ab-msg" role="status"></span></p></div>
<h2 class="ab-h">第1部　本サイトを利用する方の情報</h2>
${abSec("1. 端末の中だけに保存する情報",abP("「マイプラン」「わたしの進捗」「コアGPAの計算」「卒業年の選択」「費用の計算」で入力した内容（種目、いまの段階、卒業年、生年月日、成績、入学年月、金額、目標、志望校の段階とメモ、お気に入りなど）は、お使いのブラウザの中（localStorage）にだけ保存します。運営者や外部に送ることはありません。","このページ上の「保存したデータを消す」ボタン、またはブラウザのサイトデータの削除で、いつでも消せます。共用の端末では、使い終わったら消してください。"))}
${AB_ACC()?abSec("1-2. アカウントを作った方の情報",abP("アカウントを作った方について、次の情報を、アカウントのサービスのデータベース（Supabase。下の2.（3））に保存します。")+`<div class="ab-ext"><div class="ab-e"><dl><dt>保存する情報</dt><dd>メールアドレス、パスワード（元に戻せない形に変換したもの。運営者もパスワードそのものは見られません）、登録・ログインの日時、2段階認証を設定したかどうか、プロフィール（表示名・立場・高校卒業年・種目・目指す区分・都道府県。表示名と都道府県は任意）、同意した規約とポリシーの版と日時、保護者の同意の有無（本人の申告）、マイプランなどで入れた内容、お気に入りに入れた選手・大学</dd>
${AB_MAIL()?`<dt>メールでのお知らせを受け取る方だけ</dt><dd>受け取るかどうか、届くニュースの選び方（分野・種目・区分・大学・カンファレンス）、届く回数、受け取りに同意した日時と同意した文面の版、止めた日時、送ったニュースの記録。同意した日時と止めた日時は、特定電子メールの送信の適正化等に関する法律にもとづく記録として残します。メールは、送信を委託する事業者（Resend。Plus Five Five, Inc.、米国）を通して送り、その事業者には、メールアドレスとメールの内容が送られます</dd>`:""}<dt>同意した方だけ</dt><dd>閲覧の記録：開いたページ、その前のページ、開いた時刻、滞在した時間、端末の種類（スマホ・タブレット・パソコン）。マイページの「閲覧の記録」で、いつでもやめられます。やめた時点から記録しません</dd>
<dt>利用目的</dt><dd>（1）ログインと、ほかの端末で同じ入力・お気に入りを使えるようにするため　（2）なりすましや不正なログインを防ぐため　（3）どんな人が、どんな選手・大学・ページに関心を持っているかを集計し、サイトの改善と、統計としての情報発信に使うため（統計は、個人を特定できない形にしてから公表します）　（4）規約・ポリシーの重要な変更や、アカウントの機能の終了を、メールでお知らせするため${AB_MAIL()?"　（5）ご本人が希望した場合に、ご本人が選んだ条件に合う本サイトのニュースを、メールで届けるため":""}</dd>
<dt>運営者が見る方法</dt><dd>運営者だけが見られる Google スプレッドシート（Google LLC、米国）に、10分ごとに書き出します。運営者以外の人とは共有しません</dd>
<dt>第三者への提供</dt><dd>法令にもとづく場合を除き、ご本人の同意なく第三者に提供しません。広告のために使うこと、販売することはありません</dd>
<dt>保存期間</dt><dd>アカウントを削除するまで。${AB_MAIL()?"ただし、メールでのお知らせを受け取ったことのある方がアカウントを削除したときは、法律で求められる同意の記録（メールアドレス、同意した日時と文面の版、止めた日時）だけを、削除の日から1か月残し、そのあと自動的に消します。":""}閲覧の記録は13か月で自動的に消します。アカウントを削除すると、データベースから直ちに消え、スプレッドシートからも次の書き出し（10分以内）で消えます（バックアップからは、サービスの定める期間の後に消えます）</dd>
<dt>ご本人ができること</dt><dd>マイページから、プロフィールの訂正、閲覧の記録への同意の取り消し、保存しているデータすべてのダウンロード（開示）、アカウントの削除ができます。そのほかの開示・訂正・利用停止などのご請求は、下の「11. 運営者」の連絡先へどうぞ</dd>
<dt>パスワードの確認</dt><dd>アカウントを作るとき・パスワードを変えるとき、そのパスワードが過去に漏れたものでないかを、Have I Been Pwned（下の2.（4））で確かめます。パスワードを変換した値の最初の5文字だけを送るので、パスワードそのものやメールアドレスは送りません</dd>
<dt>ブラウザに保存するもの</dt><dd>ログインの状態を保つための鍵（localStorage の beyond-auth）。ログアウトすると消えます</dd>
<dt>18歳未満の方</dt><dd>保護者の方の同意を得てから登録してください。保護者の方は、上の「ご本人ができること」をお子さんと一緒に、または「11. 運営者」へのご請求で行えます</dd></dl></div></div>`):""}
${abSec("2. 外部に送信される情報（電気通信事業法第27条の12にもとづく公表）",abP("本サイトでは、利用者の端末から、次の事業者に情報が送信されます。")+`<div class="ab-ext">${[["（1）Google アナリティクス 4（アクセス解析）","Google LLC（米国）","閲覧したページのURL、参照元のURL、閲覧日時、滞在時間、ページ内の操作（クリック・タップ・スクロールなど）、端末・OS・ブラウザの種類、画面の大きさ、言語の設定、おおよその地域（IPアドレスから推定。Google アナリティクス 4 は IPアドレスを記録・保存しないとしています）、Cookie などに保存される識別子（例：_ga、_ga_［測定ID］）","本サイトの利用状況を集計し、読みやすさ・使いやすさを改善するため","https://policies.google.com/technologies/partner-sites","下の「5. 解析を止める方法」のとおり。Google アナリティクス オプトアウト アドオン（https://tools.google.com/dlpage/gaoptout）も使えます。"],["（2）GitHub Pages（本サイトの配信）","GitHub, Inc.（米国）","IPアドレス、閲覧したページ、閲覧日時、ブラウザの種類など（ページを配信するために必要な情報）","本サイトを配信し、安全に運用するため","https://docs.github.com/ja/site-policy/privacy-policies/github-general-privacy-statement",""],...(AB_ACC()?[["（3）Supabase（アカウント・データベース）※アカウントを使う方だけ","Supabase Inc.（米国。データは東京のサーバーに保存）","メールアドレス、パスワード、上の「1-2.」の情報、IPアドレス、ブラウザの種類（ログインの安全のため）","ログイン、データの保存、不正なログインの防止のため","https://supabase.com/privacy","アカウントを作らなければ、送信されません"],["（4）Have I Been Pwned（漏れたパスワードの確認）※アカウントを作る・パスワードを変える方だけ","Superlative Enterprises Pty Ltd（オーストラリア）","パスワードを SHA-1 で変換した値の最初の5文字、IPアドレス","過去に漏れたパスワードを使わないようにして、アカウントを守るため","https://haveibeenpwned.com/Privacy",""]]:[])].map(([h,to,info,why,pol,opt])=>`<div class="ab-e"><h3>${h}</h3><dl><dt>送信先</dt><dd>${to}</dd><dt>送信される情報</dt><dd>${info}</dd><dt>利用目的</dt><dd>${why}</dd><dt>事業者による情報の利用</dt><dd><a href="${pol}" target="_blank" rel="noopener">${pol.replace(/^https:\/\//,"")}</a></dd>${opt?`<dt>オプトアウト</dt><dd>${opt}</dd>`:""}</dl></div>`).join("")}</div>`+abP("文字の表示には、端末に入っているフォントを使い、外部のフォントは読み込みません。"))}
${abSec("3. 運営者が受け取る情報",abP("運営者は、Google アナリティクスの管理画面で、上の情報を集計した結果を見ることができます。運営者は、これらの情報から、利用者の氏名などを調べることはしません。氏名・メールアドレスなどを解析ツールに送ることもしません。"))}
${abSec("4. Cookie と同意",`<ul class="ab-u"><li>日本など、欧州経済領域（EEA）・英国・スイス以外からのアクセスでは、アクセス解析を有効にした状態で表示し、いつでも止められるようにしています。</li><li>EEA・英国・スイスからのアクセスでは、同意をいただくまで、アクセス解析の Cookie を使いません。表示されるバナーで「同意する」を選んだ場合だけ有効にします。</li><li>ブラウザの Global Privacy Control（GPC）の設定がオンの場合は、アクセス解析を止めます。</li></ul>`)}
${abSec("5. 解析を止める方法",abP("このページの上の「解析の設定」で「止める」を選ぶと、その端末では Google アナリティクスの読み込みを止めます（設定はブラウザの中に保存します）。ブラウザのサイトデータを削除した場合は、もう一度設定してください。"))}
${abSec("6. 保存期間",abP("Google アナリティクスのデータの保存期間は2か月に設定しています。"))}
${abSec("7. 18歳未満の方へ",abP(AB_ACC()?"本サイトは中学生・高校生も使うことを想定しています。本サイトは、利用者の氏名を集めません。アカウントを作らない場合、マイプランに入れた情報は端末の中にだけ保存されます。アカウントを作る場合は、保護者の方の同意を得てからにしてください（上の「1-2.」）。":"本サイトは中学生・高校生も使うことを想定しています。本サイトは、利用者の氏名・連絡先を集めません。マイプランに入れた情報は、端末の中にだけ保存されます。"))}
<h2 class="ab-h">第2部　本サイトに載せている人物の情報</h2>
${abSec("8. 載せている情報と取得元",`<ul class="ab-u"><li>日本出身の選手：氏名（公式ロスターの英語表記）、在籍する大学・区分・種目と、大学公式サイトの本人のプロフィールへのリンク。写真・学年・出身地・出身校・成績などは載せず、リンク先の公式サイトで見ていただく形にしています。出身の都道府県と進学のルートは、人数の集計だけを載せています。取得元は、各大学の公式ロスターです。</li><li>ヘッドコーチ：氏名、肩書きと、大学公式サイトの本人のプロフィール・スタッフ一覧へのリンク。取得元は、各大学の公式サイトです。</li><li>確認した日付を、各画面に表示しています。</li></ul>`)}
${abSec("9. 利用目的",abP("日本の中学生・高校生と保護者が、アメリカの大学スポーツへの進学の実例（どんな学校・種目・道すじで進学しているか）を知るための参考情報として、公開するためです。","運営者は、これらの情報を、営業・勧誘・広告・名簿の販売などには使いません。個人のNIL（名前・肖像の利用）、収益分配、奨学金、収入、けが、退部の理由などは載せません。"))}
${abSec("10. 削除・訂正・利用停止のご依頼",abP(`ご本人（18歳未満の方は保護者の方も）は、ご自身の情報の削除・訂正・利用の停止を求めることができます。<button class="lnk0" data-go="c-remove">削除・訂正のご依頼</button>のページから、メールでお知らせください。ご本人であることを確かめたうえで、原則として7日以内に非表示にし、その結果をお知らせします。いったん非表示にした方の情報は、定期の更新で再び載せることはありません。`))}
${AB_ACC()?abSec("10-2. 外国にある事業者への委託と、安全のための措置",`<ul class="ab-u"><li>アカウントの情報は、米国の事業者（Supabase Inc.、Google LLC${AB_MAIL()?"、メールの送信は Plus Five Five, Inc.（Resend）":""}）に保存・処理を委託しています。運営者は、これらの事業者と、個人情報の保護に関する法律の求める措置に相当する内容をふくむ契約（利用規約・データ処理の条件）を結び、その状況を定期的に確かめています。米国の個人情報の保護の制度は、個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」で確かめられます。ご請求があれば、この措置について、さらに詳しくお知らせします。</li><li>安全のための措置：通信の暗号化（HTTPS）、パスワードの変換保存、行ごとのアクセス制御（ご本人は自分のデータだけを読み書きでき、運営者用の集計は専用の鍵でだけ読めます）、2段階認証、漏れたパスワードの拒否、運営者のアカウントの2段階認証、スプレッドシートを共有しないこと。</li><li>万一、情報の漏えいなどが起き、法令で定める場合にあたるときは、個人情報保護委員会に報告し、ご本人にお知らせします。</li></ul>`):""}
${abSec("11. 運営者",AB_OP()?abP("本サイトは、次の者が運営しています。")+abOpDl()+abP(SITE_CFG.operator.addr?"":"運営者の住所は、個人情報の保護に関する法律にもとづいてご請求があった場合、遅滞なくお知らせします。"):abP("本サイトは個人が運営しています。運営者の氏名と住所は、個人情報の保護に関する法律にもとづいてご請求があった場合、遅滞なくお知らせします（「削除・訂正のご依頼」のフォームからご請求ください）。"))}
${abSec("12. 変更",abP("このポリシーを変更したときは、このページで変更日とともにお知らせします。"))}
${abFoot()}${gNext()}`;

VIEWS["c-rights"]=()=>`${gHead("このサイト｜権利表記","引用・画像の権利表記","本サイトで使っている写真・引用・データの扱いと、本サイトの内容を使うときの条件です。")}
${abSec("本サイトのオリジナルの内容",`<ul class="ab-u"><li>運営者が書いた文章と、運営者が作った図表は、出典として「${SITE_NAME}」とページのURLを示せば、個人の学習や、学校・部活動での説明に使えます（<button class="lnk0" data-go="c-terms">利用規約</button>の2）。</li><li>プログラムのコード：MIT ライセンス（GitHub のリポジトリの LICENSE を参照）。</li><li>上の2つに、次の第三者の素材と、実在の人物に関する情報はふくみません。</li></ul>`)}
${abSec("写真",`<ul class="ab-u"><li>Wikimedia Commons の自由ライセンスの写真だけを使います。写真ごとに、作品名・作者・ライセンス・元のページを表示します。</li><li>表示の形式：写真：「作品名」作者名／CC BY 2.0／Wikimedia Commons（トリミング・縮小）</li><li>トリミング・縮小・色の変更をしたときは、その旨を書きます。CC BY-SA の写真を加工したものは、同じ CC BY-SA の条件で提供します。</li><li>選手・コーチの写真と、大学・チームの公式サイトの写真は載せていません。</li><li>NCAA・カンファレンス・大学のロゴは使いません。</li></ul>`)}
${abSec("引用（記事・発言）",`<ul class="ab-u"><li>引用は、本サイトの説明に必要な部分だけ（原則として2文以内）にします。</li><li>引用部分は、枠（引用のブロック）や「 」で、本サイトの文章とはっきり分けます。</li><li>英語の発言は、原文と日本語訳を並べ、訳は運営者によるものです。</li><li>出典として、発言した人、媒体名、日付、URLを示します。</li><li>記事の全文や大部分の翻訳は載せません。ニュースは、運営者の言葉で短くまとめ、元の記事にリンクします。</li></ul>`)}
${abSec("Wikipedia",abP("大学・カンファレンスの概要の一部は、英語版 Wikipedia の記事の情報ボックス（CC BY-SA 4.0）から、運営者が抜き出して日本語にしたものです。各画面に記事へのリンクと確認日を示します。この部分は CC BY-SA 4.0 の条件で提供します。"))}
${abSec("統計・データ",abP("NCAA の統計、米国教育省（IPEDS）などのデータは、出典名・年度・取得日を示して使います。"))}
${abSec("地図",abP("Natural Earth（パブリックドメイン）、us-atlas（米国勢調査局のデータにもとづく。ISC ライセンス）。"))}
${gNext()}`;

VIEWS["c-remove"]=()=>`${gHead("このサイト｜削除・訂正","削除・訂正のご依頼","本サイトに載っているご本人（選手・コーチなど。18歳未満の方は保護者の方も）、大学・チームの関係者、写真・文章の権利者の方は、次のメールでお知らせください。")}
<div class="ab-box">${abForm()}</div>
${abSec("お知らせいただきたいこと",`<ul class="ab-u"><li>対象のページ（URLか、ページの名前）と、対象の人物・写真・文章</li><li>ご依頼の内容（削除・訂正・利用の停止）と、その理由（任意）</li><li>ご本人・権利者との関係</li><li>返信先のメールアドレス</li></ul>`)}
${abSec("対応",`<ul class="ab-u"><li>ご本人であることを確かめたうえで、原則7日以内に、対象の情報を非表示にします（ご本人からのご依頼の場合、理由は問いません）。</li><li>ご本人・権利者であることを確かめるため、追加でお尋ねすることがあります。</li><li>非表示にした情報は、定期の更新でも再び載せません。</li>${SITE_CFG.repo?`<li>事実の誤り（人物に関係しないもの：規則・日付・数字など）は、<a href="${SITE_CFG.repo}/issues" target="_blank" rel="noopener">GitHub の Issues</a> でもお知らせいただけます。Issues は誰でも見られるため、個人の情報や削除のご依頼は書かないでください。</li>`:""}</ul>`)}
${gNext()}`;

document.addEventListener("click",e=>{const b=e.target.closest("[data-abclr]");if(!b)return;
 if(!confirm("この端末に保存した、マイプラン・評定・費用の計算などの入力を消します。よろしいですか？"))return;
 AB_KEYS.forEach(k=>{try{localStorage.removeItem(k)}catch(_){}});location.reload()});



const TEAM_LAB={name:"「Nスポ留学」運営事務局",mail:"matsuo.lab.tsukuba@gmail.com"};
const TEAM=[
 {id:"yamada",n:"山田 晋三",r:"やまだ しんぞう",en:"Shinzo Yamada",img:"img/team/yamada.jpg",ini:"山田",
  role:"運営代表",pos:["筑波大学 体育スポーツ局 次長","筑波大学 准教授"],
  prof:"筑波大学の運動部を支える体育スポーツ局で、大学スポーツの運営と改革にあたっています。筑波大学アスレチックデパートメントの立ち上げにかかわり、学生アスリートの支援や、大学スポーツのあり方についての研究・実践を続けています。",
  car:[["2017年","筑波大学大学院 修士課程 修了"],["現在","筑波大学 体育スポーツ局 次長・准教授"]],
  works:[
   ["寄稿", "座談会 大学スポーツがつくる\"誇り\"と\"つながり\"：ブランディング戦略としての新展開", "乾眞寛・本荘雅章・椿雅人・山田晋三・須藤智徳、大学時報 75(427)、14–29、2026年", "https://ndlsearch.ndl.go.jp/books/R000000004-I034649730"],
   ["寄稿", "未来創造のスポーツ共創への挑戦", "山田晋三、大学時報 73(415)、74–79、2024年", "https://ndlsearch.ndl.go.jp/books/R000000004-I033412192"],
   ["論文", "Unraveling the Current Issues in and Defining the Status of University Athletics in Japan: A Scoping Study", "Kasahara H., Yamada S., Rakwal R., Matsuo H.、Asian Sports Management Review 16、45–59、2022年", ""],
   ["報告", "大学における運動部活動の位置付けと その活動を通して身につけて欲しい能力", "高木英樹・山田晋三・松尾博一・坂上輝将・山中裕太、大学体育研究 43、69–80、2021年", "http://hdl.handle.net/2241/0002001076"],
   ["報告", "筑波大学アスレチックデパートメントにおける2020 NCAAコンベンション視察研修", "松尾博一・山田晋三、大学体育研究 43、125–131、2021年", "http://hdl.handle.net/2241/0002001089"],
   ["学会発表", "スコーピング研究を用いた日本の大学スポーツが抱える課題の特定", "笠原春香・山田晋三・ラクワール ランディープ・松尾博一、日本体育・スポーツ・健康学会 第71回大会、2021年", "https://doi.org/10.20693/jspehssconf.71.0_335"],
   ["学会発表", "学生アスリートのウェルビーイングに影響を与える要因の特定", "海老原加英・山田晋三・稲垣和希・松尾博一、日本体育・スポーツ・健康学会 第71回大会、2021年", "https://doi.org/10.20693/jspehssconf.71.0_291"],
   ["学会発表", "A study of the Current State of Student Athletes in Japanese University from the Perspective of Well-being", "Ebihara K., Yamada S., Matsuo H.、International Academy Conference、2020年", ""],
   ["学会発表", "Issues in Japanese University Athletics: A Scoping Study", "Kasahara H., Yamada S., Matsuo H.、International Academy Conference、2020年", ""],
   ["報告", "筑波大学アスレチックデパートメント発足の経緯とその足跡", "高木英樹・山田晋三・佐藤壮二郎、大学体育研究 42、37–46、2020年", "http://hdl.handle.net/2241/00159927"],
   ["寄稿", "大学スポーツのマネジメント", "山田晋三、現代スポーツ評論 39、97–106、2018年", "https://ndlsearch.ndl.go.jp/books/R000000004-I029399867"]],
  src:[["筑波大学 研究者情報（TRIOS）","https://trios.tsukuba.ac.jp/researcher/0000004678"]]},
 {id:"matsuo",n:"松尾 博一",r:"まつお ひろかず",en:"Hirokazu Matsuo",img:"img/team/matsuo.jpg",ini:"松尾",
  role:"監修",pos:["筑波大学 体育系 助教","博士（コーチング学）"],
  prof:"米国の大学スポーツ（NCAA）と、日本出身の留学生アスリートの適応を研究しています。2017年から2018年まで、ミネソタ大学（School of Kinesiology）の客員研究員として、米国の大学スポーツの運営を現地で学びました。元Xリーグ選手（IBM BIG BLUE）で、筑波大学アメリカンフットボール部の顧問も務めています。",
  car:[["2012年","筑波大学 体育専門学群 卒業"],["2014年","筑波大学大学院 博士前期課程 修了（修士・体育学）"],["2017〜18年","ミネソタ大学 School of Kinesiology 客員研究員（トビタテ！留学JAPAN 第5期）"],["2019年","筑波大学大学院 博士後期課程 修了（博士・コーチング学）"],["2019年","筑波大学 体育系 助教（つくば国際スポーツアカデミー）"],["2020年〜","筑波大学 体育系 助教（体育センター）"],["2023年","日本スポーツ産業学会 学会賞"],["2025年〜","日本アメリカンフットボール協会 指導者育成委員会 委員長"]],
  works:[
   ["研究課題", "米国NCAAにおける日本人留学生アスリートの競技的・学業的・社会文化的適応過程", "科研費 若手研究（25K20962）、研究代表者、2025〜2027年度", "https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-25K20962/"],
   ["学会発表", "社会的投資収益率（SROI）を用いた観戦型スポーツイベントの社会的価値評価：大学が主催するホームゲームイベントを事例として", "松尾博一、大学体育スポーツ研究フォーラム（全国大学体育連合）、2025年", ""],
   ["学会発表", "教育現場における正課外活動としての運動部活動の未来", "松尾博一（招待・ランチョンセミナー）／稲垣和希・松尾博一、日本コーチング学会 第36回学会大会、2025年", ""],
   ["論文", "The Japanese Intercollegiate Athletic Department and Categorization of Organizational Structure into Three Dimensions", "Kasahara H., Rakwal R., Matsuo H.、Asian Sport Management Review 18、1–43、2024年", ""],
   ["論文", "米国大学スポーツのホームゲーム事業に関与するステークホルダーに関する研究―ハワイ大学アスレチック・デパートメントを事例として―", "塚本拓也・松尾博一、帝京経済学研究 57(2)、1–20、2024年", "http://hdl.handle.net/10682/5975"],
   ["論文", "米国大学に所属する適応期における日本人留学生アスリートの成果に影響を与える先行要因への認識―NCAA D1に所属する学生を対象とした質的研究―", "塚本拓也・松尾博一・笠原春香・海老原加英・藤野素宏、スポーツ産業学研究 32(4)、463–480、2022年", "https://doi.org/10.5997/sposun.32.4_463"],
   ["論文", "Unraveling the Current Issues in and Defining the Status of University Athletics in Japan: A Scoping Study", "Kasahara H., Yamada S., Rakwal R., Matsuo H.、Asian Sports Management Review 16、45–59、2022年", ""],
   ["論文", "ナショナルフットボールリーグを目指す日本人アメリカンフットボール選手の課題", "松尾博一・松元剛、コーチング学研究 35(2)、285–294、2022年", "https://doi.org/10.24776/jcoaching.35.2_285"],
   ["論文", "日本における国際的なスポーツ人材育成のための海外短期研修の開発に関する事例的研究―3大学の事例を比較して―", "塚本拓也・大山高・松尾博一、スポーツ産業学研究 32(1)、117–135、2022年（2023年 日本スポーツ産業学会 学会賞）", "https://doi.org/10.5997/sposun.32.1_117"],
   ["学会発表", "日本の大学スポーツ統括部局の組織構造における評価項目の策定 組織構造の3次元の観点から", "笠原春香・松尾博一、日本体育・スポーツ・健康学会 第72回大会、2022年", "https://doi.org/10.20693/jspehssconf.72.0_277"],
   ["共同研究", "日本人学生アスリートの海外スポーツ留学における課題の特定と、中高生を対象とした「グローバルスポーツ教育プログラム」の開発", "研究代表者、2021〜2023年", ""],
   ["学会発表", "UT Athletic Department: The initiative for reforming a system to support student-athletes", "Matsuo H.（招待）、CSR (NTNU) x FHSS (UT) Sport Forum Online、2021年", ""],
   ["学会発表", "スコーピング研究を用いた日本の大学スポーツが抱える課題の特定", "笠原春香・山田晋三・ラクワール ランディープ・松尾博一、日本体育・スポーツ・健康学会 第71回大会、2021年", "https://doi.org/10.20693/jspehssconf.71.0_335"],
   ["学会発表", "学生アスリートのウェルビーイングに影響を与える要因の特定", "海老原加英・山田晋三・稲垣和希・松尾博一、日本体育・スポーツ・健康学会 第71回大会、2021年", "https://doi.org/10.20693/jspehssconf.71.0_291"],
   ["研究資料", "米国における大学生アスリートへのライフスキル開発支援プログラムの実態―ミネソタ大学の事例―", "松尾博一、大学体育研究 43、31–43、2021年", "http://hdl.handle.net/2241/0002001070"],
   ["報告", "筑波大学アスレチックデパートメントにおける2020 NCAAコンベンション視察研修", "松尾博一・山田晋三、大学体育研究 43、125–131、2021年", "http://hdl.handle.net/2241/0002001089"],
   ["論文", "A study of the effect of Student Support Programs provided by an university athletic department on Student Athletes' Well-Being", "Ebihara K., Matsuo H.、Sport and Olympic-Paralympic Studies Journal、2020年", ""],
   ["学会発表", "Institutional Collaboration for Checking Stress Levels and Providing Psychological Support for University Athletes during the Spread of Covid-19", "Amemiya R., Matsuo H., Hiroyama T., Sakairi Y.、Tsukuba Global Science Week 2020、2020年", ""],
   ["学会発表", "A study of the Current State of Student Athletes in Japanese University from the Perspective of Well-being", "Ebihara K., Yamada S., Matsuo H.、International Academy Conference、2020年", ""],
   ["学会発表", "Issues in Japanese University Athletics: A Scoping Study", "Kasahara H., Yamada S., Matsuo H.、International Academy Conference、2020年", ""],
   ["論文", "米国の大学におけるスポーツアドミニストレーターとしてのアスレチックディレクターの機能", "松尾博一・松元剛、大学体育スポーツ学研究 17、58–69、2020年", "https://doi.org/10.20723/jpeshe.17.0_58"],
   ["論文", "Current Status of College Sports in Japan – An Outline of University Sports Reform", "Matsuo H., Matsumoto G.、Sport and Olympic-Paralympic Studies Journal、2019年", ""],
   ["研究資料", "米国におけるNational Collegiate Athletic Association（NCAA）の歴史的変遷", "松尾博一・相澤くるみ・井上雄平・松元剛、大学体育研究 40、47–64、2018年", "http://hdl.handle.net/2241/00151273"],
   ["報告", "Japan College Sport Research Project : NCAA Convention 2018におけるセミナー", "松元剛・松尾博一・山田幸雄、大学体育研究 40、75–81、2018年", "http://hdl.handle.net/2241/00151275"]],
  src:[["筑波大学 研究者情報（TRIOS）","https://trios.tsukuba.ac.jp/researcher/0000004304"],["researchmap","https://researchmap.jp/matsuo.hirokazu"],["KAKEN 研究者ページ","https://nrid.nii.ac.jp/ja/nrid/1000020835251/"]]},
 {id:"kikuchi",n:"菊地 康介",r:"きくち こうすけ",en:"Kosuke Kikuchi",img:"img/team/kikuchi.jpg",ini:"菊地",
  role:"制作・調査",pos:["筑波大学大学院 スポーツ・オリンピック学学位プログラム","筑波大学 体育系 リサーチ・アシスタント","筑波大学 体育スポーツ局 大学院生アシスタント・ティーチング・アシスタント","KICK-TEE LAB 代表"],
  prof:"筑波大学大学院で、大学スポーツとスポーツガバナンスを研究しています。科研費プロジェクト「米国NCAAにおける日本人留学生アスリートの競技的・学業的・社会文化的適応過程」の研究補助と、筑波大学 体育スポーツ局での米国の大学スポーツ（NCAA）の調査にあたっています。学部時代は、筑波大学アメリカンフットボール部で選手とスタッフを務め、主務としてチームの運営を担いました。",
  car:[["2022〜26年","筑波大学 情報学群 知識情報・図書館学類"],["2022〜25年","筑波大学アメリカンフットボール部 選手（WR/RB）・スタッフ（主務）"],["2023〜24年","筑波大学 体育スポーツ局「TSUKUBA LIVE!」 ホームゲームの企画・運営・広報"],["2025年〜","日本アメリカンフットボール協会 強化育成・指導者育成・国際事業の企画"],["2026年3月","KICK-TEE LAB 開業（代表）"],["2026年10月〜","筑波大学大学院 スポーツ・オリンピック学学位プログラム"],["2026年10月〜","筑波大学 体育スポーツ局 大学院生アシスタント（NCAAの調査）"],["2026年11月〜","筑波大学 体育スポーツ局 ティーチング・アシスタント（授業「スポーツが変われば、大学が変わる」）"],["2026年12月〜","筑波大学 体育系 リサーチ・アシスタント"]],
  wh:"研究・活動",
  works:[
   ["研究補助","米国NCAAにおける日本人留学生アスリートの競技的・学業的・社会文化的適応過程","科研費 若手研究（25K20962、研究代表者：松尾博一）、リサーチ・アシスタント、2026年12月〜","https://kaken.nii.ac.jp/ja/grant/KAKENHI-PROJECT-25K20962/"],
   ["学術調査","2026 NACDA & Affiliates Convention での学術調査（立案・実施）","2026年6月","https://researchmap.jp/kosuke.kikuchi/academic_contribution/54510217"],
   ["学術調査","2026 NCAA Convention での学術調査（立案・実施）","2026年1月","https://researchmap.jp/kosuke.kikuchi/academic_contribution/54510215"],
   ["研究会発表","アメリカンフットボール試合観戦者の身体知形成プロセス ―『からだメタ認知』の視座に基づく観戦体験の質的構造化―","菊地康介・松尾博一・松原正樹、人工知能学会 第48回身体知研究会（SIG-SKL-048）、予稿集 48(4)、16–23、2026年3月","https://researchmap.jp/kosuke.kikuchi/published_papers/54510257"]],
  src:[["researchmap","https://researchmap.jp/kosuke.kikuchi"],["KICK-TEE LAB プロフィール","https://www.kick-tee-lab.com/about.html"]]}];
const tmEsc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tmPh=p=>p.img?`<img src="${p.img}" alt="${p.n}の顔写真" width="240" height="240" loading="lazy" decoding="async">`:`<span class="tm-ini" aria-hidden="true">${p.ini}</span>`;
function tmCard(p){return`<article class="tm-c" id="tm-${p.id}" aria-labelledby="tmn-${p.id}">
 <header class="tm-hd"><div class="tm-ph">${tmPh(p)}</div><div><p class="tm-role">${p.role}</p><h2 class="tm-n" id="tmn-${p.id}">${p.n}<small>${p.r}／${p.en}</small></h2><ul class="tm-pos">${p.pos.map(x=>`<li>${x}</li>`).join("")}</ul></div></header>
 <p class="tm-prof">${p.prof}</p>
 <h3 class="tm-h">経歴</h3><dl class="tm-car">${p.car.map(([y,t])=>`<dt>${y}</dt><dd>${t}</dd>`).join("")}</dl>
 <h3 class="tm-h">${p.wh||"NCAA・米国と日本の大学スポーツ・学生アスリートに関する研究業績"}</h3>
 <ol class="tm-w">${p.works.map(([k,t,m,u])=>`<li><span class="tm-k">${k}</span><b>${u?`<a href="${u}" target="_blank" rel="noopener">${t}</a>`:t}</b><small>${m}</small></li>`).join("")}</ol>
 <p class="tm-src">出典：${p.src.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("・")}</p></article>`}
VIEWS["c-team"]=()=>`${gHead("このサイト｜監修者・運営者","監修者と運営者","このサイトは、運営事務局が運営し、大学スポーツの研究者が監修しています。制作と調査は、菊地康介が担当しています。")}
<div class="tm-list">${TEAM.map(tmCard).join("")}</div>
<section class="tm-op" aria-labelledby="tmop"><h2 id="tmop" class="ab-h">運営者</h2><dl class="tm-car"><dt>運営</dt><dd>${TEAM_LAB.name}</dd><dt>制作・調査</dt><dd>菊地 康介</dd><dt>連絡先</dt><dd><a class="mail" href="mailto:${TEAM_LAB.mail}">${TEAM_LAB.mail}</a></dd></dl>
<p class="tm-note">このサイトは、運営事務局が作っている情報サイトで、筑波大学の公式見解を示すものではありません。運営代表・監修者・制作者は個人として参加しており、所属する組織（筑波大学 体育系・体育スポーツ局など）の業務として行っているものではありません。筑波大学への進学の案内や、特定の大学・サービスの推薦も行いません。このサイトは研究のためのデータ収集を目的としていません。NCAA（全米大学体育協会）・米国の各大学とも関係はありません。</p></section>${typeof gNext==="function"?gNext():""}`;
 
const teamHome=()=>`<section class="tm-home" aria-labelledby="tmhh"><div class="tm-home-in"><p class="sec-over dk">運営・監修・制作</p><h2 class="sec-h dk two" id="tmhh"><span class="nw">大学スポーツの研究者が、</span><br><span class="nw">監修しています</span></h2>
 <ul class="tm-hl">${TEAM.map(p=>`<li><button type="button" data-go="c-team" class="tm-hb"><span class="tm-ph sm">${tmPh(p)}</span><span><b>${p.n}</b><small>${p.role}｜${p.id==="kikuchi"?"筑波大学大学院 スポーツ・オリンピック学学位プログラム":p.pos[0]+(p.id==="yamada"?"・准教授":"")}</small></span></button></li>`).join("")}</ul>
 <p class="tm-hop">運営：${TEAM_LAB.name}<br>連絡先：<a class="mail" href="mailto:${TEAM_LAB.mail}">${TEAM_LAB.mail}</a></p>
 <button class="lnk" data-go="c-about">「Nスポ留学」とは</button> <button class="lnk" data-go="c-team">運営代表・監修者・制作者のプロフィールと研究業績</button></div></section>`;



const abGo=(r,t)=>`<button class="lnk0" data-go="${r}">${t}</button>`;
VIEWS["c-about"]=()=>`${gHead("このサイト｜Nスポ留学とは","「Nスポ留学」とは",`「${SITE_NAME}」は、アメリカの大学でスポーツを続けたい日本の中高生と、その保護者・指導者のための情報サイトです。NCAA（全米大学体育協会）を中心に、出場資格・リクルートの時期・費用・留学生活を、日本語で説明しています。だれでも無料で読めます。`)}
<h2 class="ab-h">このサイトでわかること</h2>
<ul class="ab-u ab-w">
<li>${abGo("g-road","いつ、何をするか")}：高校1年生から渡米までの道のり</li>
<li>${abGo("g-elig","試合に出るための条件")}：成績（GPA）、高校の卒業、アマチュア資格</li>
<li>${abGo("g-cal","コーチと連絡できる時期")}：種目ごとのリクルートの解禁日</li>
<li>${abGo("g-div","D1・D2・D3の違い")}：NAIA・短大との比べ方</li>
<li>${abGo("m-aid","奨学金")}と${abGo("m-calc","費用の計算")}：自分で払う額の目安</li>
<li>${abGo("sp","種目ごとのページ")}：留学生の割合と、日本出身の選手の人数</li>
<li>${abGo("u-news","最新ニュース")}と${abGo("u-rules","規則の改正")}：これから何が変わるか</li>
</ul>
<h2 class="ab-h">だれが作っている？</h2>
<p class="body">${TEAM_LAB.name}が運営しています。運営代表は山田晋三、監修は松尾博一（筑波大学 体育系 助教）、制作と調査は菊地康介です。経歴と研究業績は、${abGo("c-team","監修者と運営者のページ")}にあります。</p>
<h2 class="ab-h">大切にしていること</h2>
<ul class="ab-u">
<li>規則や費用は、NCAAや米国政府などの公式の資料で確かめ、確認した日付と、もとの資料へのリンクをつけます（${abGo("s-list","出典一覧")}）。</li>
<li>特定の大学・エージェント・サービスを勧めません。</li>
<li>このサイトの独自の推定には、推定だとわかる印をつけます（${abGo("c-method","データの調べ方")}）。</li>
<li>まちがいが見つかったら直し、${abGo("u-log","更新履歴")}に残します。</li>
</ul>
<h2 class="ab-h">このサイトについての質問</h2>
<p class="body">スポーツ留学そのものの質問は、${abGo("g-faq","よくある質問")}にまとめています。</p>
${abSec("NCAAの公式サイトですか？",abP("いいえ。非公式の情報サイトです。NCAA、NAIA、米国の各大学とは関係がありません。出願や契約の前には、NCAAの公式サイトと志望校の担当者に、最新の情報を確かめてください。"))}
${abSec("どの種目がわかりますか？",abP(`NCAAの種目を、種目ごとのページにまとめています。${abGo("sp","種目一覧")}から選んでください。`))}
${abSec("まだ中学生ですが、読んでも役に立ちますか？",abP(`はい。NCAAの成績の条件は、中学3年生からの科目も関係します。まず${abGo("g-junior","中学生のうちにできること")}を読んでください。`))}
${abSec("前とアドレスや名前が変わりましたか？",abP(`前の名前は「${SITE_TAG}」です。いまの名前は「${SITE_NAME}」で、2026年12月30日から、アドレスも nsporyugaku.com になりました。前のアドレスを開いても、このサイトに移ります。`))}
${abSec("問い合わせ先は？",abP(`<a class="mail" href="mailto:${TEAM_LAB.mail}">${TEAM_LAB.mail}</a> にお送りください。載っている情報の訂正や削除のご依頼は、${abGo("c-remove","削除・訂正のページ")}をご覧ください。`))}
${typeof gNext==="function"?gNext():""}`;



const fqMid=()=>{const v=Object.values(MU1()).map(muCoa).filter(Boolean).sort((a,b)=>a-b),n=v.length;return{n,m:n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2}};
const fqR=(...L)=>`<p class="fq-r">くわしく：${L.map(([r,t])=>`<button class="lnk0" data-go="${r}">${t}</button>`).join("、")}</p>`;
const fqS=(q,a,...go)=>`<section class="ab-s"><h3>${q}</h3><p class="body">${a}</p>${fqR(...go)}</section>`;
VIEWS["g-faq"]=()=>{const c=fqMid(),R=JSUM.route,all=R.reduce((t,x)=>t+x[1],0),jc=(R.find(x=>x[0]==="短大経由")||[])[1];return `${gHead("進学ガイド｜よくある質問","スポーツ留学のよくある質問","アメリカの大学（NCAA）へのスポーツ留学について、はじめて調べる中高生と保護者がよく迷うことに、短く答えます。規則は毎年変わります。くわしい条件と、もとの資料は、それぞれのページで確かめてください。")}
<h2 class="ab-h">成績と英語</h2>
${fqS("成績は、どのくらい必要？","NCAAのD1はコア科目（英語・国語、数学、理科、社会など）16単位でGPA 2.3以上、D2は2.2以上です。日本の高校の評定に直すと、コア科目の評定の平均でD1は3.3以上、D2は3.2以上にあたります。調査書の評定平均値とは別の数字です。D3は、各大学が決めます。",["g-elig","出場資格"])}
${fqS("いつの成績から見られる？","D1とD2では、中学3年生から高校3年生までの4年分です。中学生のうちから、主要5教科の評定が関係します。",["g-junior","中学生のうちにできること"],["g-elig","出場資格"],["g-road","道のり"])}
${fqS("英語の試験の点数は必要？","NCAAの出場資格に、英語の試験はありません。ただし、大学に入学するときに、TOEFLなどの点数を大学から求められます。必要な点数は、大学ごとにちがいます。",["g-eng","大学ごとの英語の点数"])}
${fqS("高校からアメリカに行かないと、NCAAの選手になれない？","いいえ。日本の高校を卒業してから、アメリカの大学に入って選手になる道があります。高校から行くときは、ビザの種類で通える期間がちがい、学校の代表チームに出られるかは州ごとに決まりがあります。",["g-hs","高校から行く"])}
<h2 class="ab-h">お金</h2>
${fqS("1年間に、いくらかかる？",`このサイトで調べた${c.n}校では、学費・寮と食事・教科書・生活費を合わせた1年間の費用の真ん中の額は、約${(Math.round(c.m/100)*100).toLocaleString("en-US")}ドルです（2024-25年度の公表価格。奨学金をもらう前の額で、渡航費と保険は入っていません）。`,["m-calc","費用の計算"],["m-cost","大学ごとの学費"])}
${fqS("スポーツの奨学金で、全額まかなえる？","全額もらえる選手もいますが、多くは一部です。運動部の奨学金があるのはD1・D2・NAIAと、短大の1部・2部です。D3には運動部の奨学金がありません（成績などによる、ほかの奨学金はあります）。",["m-aid","奨学金"])}
${fqS("女子のほうが、奨学金は多い？","種目によります。サッカーやテニスなどでは、チームで出せる奨学金の上限が、男子より高く決められている大学があります。上限いっぱいまで出していない大学もあるので、金額は大学ごとに確かめてください。",["g-women","女子選手のスポーツ留学"])}
${fqS("留学がうまくいかなかったら、どうなる？","部をやめても、授業を続ければ学生として残れます。ほかの大学に移る道や、日本に戻る道もあります。やめる前、帰国する前に、大学の担当者に相談することが大事です。",["g-trouble","うまくいかないとき"])}
${fqS("寮には、必ず入る？","1年生に、寮に住むことを義務づけている大学があります。冬休みなどに閉まる寮もあるので、休みの間の過ごし方を、行く前に決めておきます。",["g-life","寮と生活"])}
${fqS("短期のスポーツ留学はできる？","できます。大学が開くキャンプは、参加費を払えば、だれでも申しこめます。14日以上の計画なら、返さなくてよい奨学金「トビタテ！留学JAPAN」に応募できることもあります。",["g-camp","短期留学・キャンプ"])}
${fqS("アスレティックトレーナーの資格は、アメリカの大学の4年間でとれる？","いまは、とれません。認定された大学院の修士を修了して、試験に合格する必要があります。大学の4年間では、大学院が求める科目をとっておきます。",["g-major","スポーツを学ぶ"])}
${fqS("スポーツ留学は、何歳まで？","決まっているのは、年齢ではなく、試合に出られる年数です。NCAAのD1とD2では、19歳の誕生日のあとの年度か、大学に入ったときの早いほうから5年、試合に出られます。NAIAでは、年齢では決まらず、大学に在籍した学期で数えます。",["g-late","卒業後・社会人から"])}
${fqS("日本の大学に行くのと、どちらがいい？","人によってちがいます。アメリカには競技の奨学金があり、英語でも学べますが、費用が高くなりやすく、次の年の約束が変わることもあります。競技ができなくなっても、その大学に残りたいかを考えてみてください。",["g-compare","日本の大学とくらべる"])}
${fqS("奨学金のオファーが来たら、すぐ返事をする？","先に書面を受け取り、期間、入っている費用、なくなる条件を、家族と読んでください。口での約束だけでは決まりません。D1とD2の書面に署名できるのは1校だけです。",["g-offer","オファーと署名"])}
${fqS("日本のかぜ薬やプロテインを、飲んでもいい？","飲む前に、大学のトレーナーに見せてください。日本のかぜ薬や漢方薬には、NCAAが禁止している成分が入っているものがあります。NCAAが認めたサプリは、1つもありません。治療の薬は、自分の判断でやめないでください。",["g-drug","薬とサプリ"])}
${fqS("英語が苦手でも、コーチとの面談はできる？","できます。自己紹介と、聞きたいことを3つ、英語で書いて準備します。聞き取れないときは、「Could you say that again?」と聞き直してください。保護者や、英語がわかる先生がいっしょに参加してもかまいません。",["g-call","コーチとの面談"])}
${fqS("英文の成績証明書は、どこでもらう？","通っている高校（卒業した高校）に頼みます。英語のものは時間がかかるので、早めに相談してください。卒業して5年たつと、成績の証明書は出せなくなる学校があります。本人や家族が訳したものは、使えないことが多いので、だれが訳せるかを大学に確かめます。",["g-docs","英文の書類"])}
${fqS("英語の点数が足りないと、留学できない？","方法はあります。もう一度受ける、求める点が低い大学も見る、英語コースから始める条件付きの入学を使う、短大から始める、などです。英語コースの間に練習や試合に出られるかは、必ず大学の規則の担当者に確かめてください。",["g-engup","英語が足りないとき"])}
${fqS("アメリカのどの地域に行くのがいい？","人によってちがいます。冬の寒さ、費用、空港からの行き方をくらべてください。ただし、先に地域でしぼると、合うチームに会う機会がへります。無理なことだけを決めて、大学ごとに見るのがおすすめです。",["g-area","地域と気候"])}
${fqS("大学の見学のお金は、だれが払う？","大学に招かれる「公式訪問」では、大学が交通費や宿泊費を出せます。ただし、必ず全部を出してもらえるわけではありません。自分で申しこむ「非公式訪問」は、自分で払います。飛行機を予約する前に、どちらなのかをメールで確かめてください。",["g-visit","大学の見学"])}
${fqS("アイビーリーグの大学に、スポーツで入れる？","コーチに出願を後押ししてもらえることはあります。でも、合格を決めるのは入学の審査をする部署です。運動部の奨学金はなく、家計にもとづく奨学金だけです。",["g-ivy","難関大学とスポーツ"])}
${fqS("留学の費用を、安くする方法はある？","あります。費用の安い大学も候補に入れ、成績の奨学金と運動部の奨学金、日本の奨学金を組み合わせます。短大から始めて、4年制の大学に移る方法もあります。くらべるときは、公表の費用ではなく、奨学金を引いたあとに自分で払う額を見てください。",["m-save","費用をおさえる"],["m-cost","大学ごとの学費"])}
${fqS("日本の奨学金は使える？","使えるものがあります。返さなくてよい奨学金と、借りるものがあり、大学に合格する前に締め切られるものが多くあります。運動部の奨学金といっしょに受けられるかは、団体ごとにちがいます。",["m-jpaid","日本の奨学金"])}
${fqS("留学中に、アルバイトはできる？","学生ビザ（F-1）では、学内の仕事ができます。授業期間は週20時間までです。許可なく学外で働くと、在留資格の違反になります。始める前に、必ず大学の留学生担当（DSO）に確かめてください。",["g-work","学生ビザで働く"])}
<h2 class="ab-h">コーチとの連絡</h2>
${fqS("高校生が、アメリカの大学のトライアウトを受けられる？","区分でちがいます。D2・NAIA・短大では受けられますが、D1とD3では原則できません。大学が開くキャンプには、参加費を払って申しこめます。",["g-tryout","トライアウトとキャンプ"])}
${fqS("自分から、大学のコーチに連絡していい？","はい。選手からの連絡は、いつでもできます。ただし、コーチが返事をできる日は、区分と種目ごとに決まっています。",["g-mail","英語のメールの例文"])}
${fqS("どの区分を選べばいい？","強さだけで決まるものではありません。奨学金があるか、学業の基準、出場できる期間、コーチと話せる時期がちがいます。D3は、学業と競技の両立を重んじる区分です。",["g-div","D1・D2・D3"])}
<h2 class="ab-h">進む道</h2>
${fqS("日本の大学に入ってからでも、行ける？","道はあります。ただし、D1とD2では、日本の大学にフルタイムで入学した時から5年の出場期間が始まります。移るのが遅いほど、プレーできる年数は短くなります。",["g-transfer","編入・単位"],["me-years","残りの出場期間"])}
${fqS("短大から4年制の大学に移る人もいる？",`います。このサイトの名鑑の日本出身の選手${all}人のうち、${jc}人が、アメリカの短大を経由していました（2026年12月、各大学の公式の名簿で調査）。`,["g-juco","短大から行く"])}
${fqS("卒業したあと、日本で就職できる？","応募できます。卒業の時期が日本の大学とずれますが、国は会社に、留学した人への機会を増やし、卒業してから少なくとも3年は新卒の枠で応募できるようにすることを求めています。応じるかは、会社ごとにちがいます。",["g-after","卒業したあと"])}
${fqS("合格したあと、渡米までに何をする？","学生ビザの申請、予防接種、運動部の健康診断の準備をします。予防接種は6か月かかるものもあるので、入学先が決まったら、すぐに始めてください。アメリカに入れるのは、入学の30日前からです。",["g-depart","合格してから渡米まで"])}
${fqS("エージェントに頼まないと、行けない？","いいえ。大学さがし、コーチへの連絡、NCAAへの登録、出願は、本人と家族でできます。頼むときは、料金、やめるときの決まり、何をしてくれるかを、契約の前に書面で確かめてください。",["g-agent","エージェントは必要？"])}
${fqS("この道を通れば、必ず入学できる？","いいえ。入学を決めるのは大学、出場の資格を決めるのはNCAAなどの団体、ビザを決めるのは米国政府です。このサイトは、特定の大学やエージェントを勧めていません。",["c-about","Nスポ留学とは"],["c-terms","免責・規約"])}
${gcite("cbsa","japan","lsdbi")}${gNext()}`};



const stP=(...L)=>L.map(t=>`<p class="body">${t}</p>`).join("");
const stSp=()=>["男子","女子","男女"].map(x=>`<h3>${x}</h3><p class="body st-sp">${SP4.filter(s=>s.x===x).map(s=>`<button class="lnk0" data-go="sp-${s.k}">${s.ja}</button>`).join("、")}</p>`).join("");
VIEWS["g-start"]=()=>{const c=fqMid(),R=Object.fromEntries(JSUM.route.map(x=>[x[0],x[1]])),all=JSUM.route.reduce((t,x)=>t+x[1],0);return `${gHead("進学ガイド｜はじめての方へ","アメリカのスポーツ留学とは？","アメリカの大学に入り、大学のチームで競技を続けながら、学位の取得をめざす留学のことです。どんな人が行けるのか、費用、奨学金、いつから準備するかを、はじめて調べる中学生・高校生と保護者の方に向けて、短くまとめました。")}
<h2 class="ab-h">アメリカの大学スポーツのしくみ</h2>
${stP(`アメリカの大学スポーツには、大学の集まりがいくつかあります。いちばん大きいのがNCAA（全米大学体育協会）で、D1・D2・D3の3つの区分に分かれています。${NCY}年度の選手は、3つを合わせて約${ncMan(TOT.all[TOT.all.length-1][1])}人。そのうち約${ncMan(TOT.all[TOT.all.length-1][0])}人が留学生です（種目ごとに数えた、延べの人数）。`,`ほかに、4年制大学のNAIAと、短大のNJCAAがあります。強さだけでなく、奨学金があるか、学業の基準、出場できる期間がちがいます。`)}
${fqR(["g-div","D1・D2・D3の違い"],["g-naia","NAIAとは"])}
<h2 class="ab-h">行くために必要なこと</h2>
<table class="stack st-t"><thead><tr><th>必要なこと</th><th>中身</th><th>くわしく</th></tr></thead><tbody>
<tr><th scope="row">学校の成績</th><td>NCAAのD1はGPA 2.3以上、D2は2.2以上。日本の評定に直すと、コア科目（主要な教科）の平均で3.3以上と3.2以上です。中学3年生の成績から見られます。</td><td><button class="lnk0" data-go="g-elig">出場資格</button></td></tr>
<tr><th scope="row">英語</th><td>NCAAの出場資格に英語の試験はありません。大学に入学するときに、TOEFLなどの点数を大学から求められます。必要な点数は大学ごとにちがいます。</td><td><button class="lnk0" data-go="g-eng">英語</button></td></tr>
<tr><th scope="row">競技の力</th><td>コーチが最初に見るのは、映像と記録です。必要なレベルは、大学と種目で大きくちがいます。</td><td><button class="lnk0" data-go="sp">種目一覧</button></td></tr>
<tr><th scope="row">学生ビザ</th><td>大学が出す書類（I-20）をもとに、F-1という学生ビザを申請します。</td><td><button class="lnk0" data-go="g-visa">ビザ・お金</button></td></tr></tbody></table>
<h2 class="ab-h">スポーツ推薦で入れる？</h2>
${stP("アメリカでは、大学のコーチが選手を探し、連絡を取り合って、奨学金のオファーを書面で出します。選手のほうから、映像と記録をコーチに送ることもできます。選手からの連絡は、いつでもかまいません。","ただし、コーチに選ばれるだけでは決まりません。入学を許可するのは大学、試合に出る資格を認めるのはNCAAなどの団体で、別々に審査があります。")}
${fqR(["g-suisen","スポーツ推薦のしくみ"],["g-cal","コーチと連絡できる日"],["g-elig","出場資格"])}
<h2 class="ab-h">費用と奨学金</h2>
${stP(`このサイトで調べた${c.n}校では、学費・寮と食事・教科書・生活費を合わせた1年間の費用の真ん中の額は、約${(Math.round(c.m/100)*100).toLocaleString("en-US")}ドルです（2024-25年度の公表価格。奨学金をもらう前の額で、渡航費と保険は入っていません）。`,"運動部の奨学金は、D1・D2・NAIAと、短大の1部・2部にあります。D3にはありません。全額もらえる選手もいますが、多くは一部です。")}
${fqR(["m-calc","自分で払う額を計算する"],["m-aid","奨学金"],["m-jpaid","日本の奨学金"],["m-cost","大学ごとの学費"])}
<h2 class="ab-h">中学生・高校生は、いつ何をする？</h2>
<table class="stack st-t"><thead><tr><th>学年</th><th>すること</th></tr></thead><tbody>
<tr><th scope="row">中学生</th><td>主要5教科の評定を落とさない。中学3年生からの4年分の成績が見られます。</td></tr>
<tr><th scope="row">高校1年生</th><td>英語の勉強を続け、試合の映像と記録をためる。</td></tr>
<tr><th scope="row">高校2年生</th><td>大学のコーチに連絡する。6月15日から、D1の多くの種目で、コーチからメールや電話が来るようになります。</td></tr>
<tr><th scope="row">高校3年生</th><td>奨学金のオファーを書面で受け取り、大学に出願する。大学から書類（I-20）が届いたら学生ビザを申請し、多くは8月に入学します。</td></tr></tbody></table>
${fqR(["g-junior","中学生のうちにできること"],["g-road","進学までの道のり"],["me","自分の予定を出す"])}
<h2 class="ab-h">日本から行った先輩の道</h2>
${stP(`このサイトの名鑑には、NCAAでプレーする日本出身の選手が${all}人います。日本から直接入った人が${R["直接"]}人、アメリカの短大を経た人が${R["短大経由"]}人、アメリカのほかの大学から移った人が${R["他大学から"]}人、日本の大学から移った人が${R["日本の大学から"]}人でした（2026年12月、各大学の公式の名簿で調査）。`)}
${fqR(["j-people","選手名鑑"],["j-track","進学のルート"],["g-juco","アメリカの短大から行く"],["g-transfer","日本の大学から行く"])}
<h2 class="ab-h">業者に頼まないと、行けない？</h2>
${stP("いいえ。NCAAへの登録は、本人と家族が公式サイトで行うものです。大学探しやコーチへの連絡を手伝う有料のサービスもありますが、頼むかどうかは自由です。奨学金を出すか、いくら出すかを決めるのは、大学です。このサイトは、特定の大学やエージェントを勧めていません。")}
${fqR(["g-area","地域と気候"],["g-compare","日本の大学とくらべる"],["g-agent","エージェントは必要？"],["g-faq","よくある質問"])}
<h2 class="ab-h">次に読むページを、目的から選ぶ</h2>
${gMap()}
<h2 class="ab-h">種目からさがす</h2>
${stP("種目ごとに、留学生の割合と、日本出身の選手がいる大学を見られます。")}
${stSp()}
${cite("demo")}${gcite("cbsa","japan","saf","naia","lsdbi")}${gNext()}`};



const EGT=[["ibt","TOEFL iBT",1,"0〜120点",80],["ie","IELTS",3,"0〜9点",6],["de","Duolingo",4,"",105]];
const EGD=[["","すべて"],["D1","D1"],["D2","D2"],["D3","D3"],["NAIA","NAIA"],["JC","短大"]];
const EG={t:"ibt",v:"",d:"",q:"",lim:30};
const egDiv=u=>{const a=u&&u.as||"";return/NCAA D([123])/.test(a)?"D"+RegExp.$1:/^NAIA/.test(a)?"NAIA":/短大/.test(a)?"JC":""};
let EGA=null;
const egAll=()=>EGA||(EGA=Object.entries(ENG).filter(([k])=>UNIX[k]).map(([k,e])=>({k,e,u:UNIX[k],d:egDiv(UNIX[k])})).sort((a,b)=>a.u.n.localeCompare(b.u.n)));
const egQ=(a,p)=>{const s=[...a].sort((x,y)=>x-y),i=(s.length-1)*p,l=Math.floor(i);return s[l]+((s[l+1]??s[l])-s[l])*(i-l)};
const egVals=(i,d)=>egAll().filter(x=>x.e[0]==="f"&&x.e[i]!=null&&(!d||x.d===d)).map(x=>x.e[i]);
const egN=(v,i)=>i===3?(Math.round(v*2)/2).toFixed(1):Math.round(v);
function egBars(){const V=egVals(1),B=[["60点以下",0,60],["61〜69点",61,69],["70〜79点",70,79],["80〜89点",80,89],["90〜99点",90,99],["100点以上",100,120]].map(([t,a,b])=>[t,V.filter(v=>v>=a&&v<=b).length]),m=Math.max(...B.map(b=>b[1]));
 return `<div class="eg-b" role="img" aria-label="TOEFL iBTの最低点ごとの大学の数：${B.map(b=>`${b[0]} ${b[1]}校`).join("、")}">${B.map(([t,n])=>`<div aria-hidden="true"><span>${t}</span><i><em style="width:${(n/m*100).toFixed(1)}%"></em></i><b>${n}<small>校</small></b></div>`).join("")}</div>`}
function egTbl(){return `<div class="tw"><table class="eg-t"><thead><tr><th>区分</th>${EGT.map(t=>`<th>${t[1]}</th>`).join("")}</tr></thead><tbody>${EGD.slice(1).map(([d,t])=>`<tr><th scope="row">${t}</th>${EGT.map(([, ,i])=>{const v=egVals(i,d);return `<td>${v.length<5?"—":`<b>${egN(egQ(v,.5),i)}</b>点<small>${v.length}校</small>`}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`}
function egList(){const t=EGT.find(x=>x[0]===EG.t),i=t[2],p=EG.v===""?null:+EG.v,q=EG.q.trim().toLowerCase();
 const A=egAll().filter(x=>(!EG.d||x.d===EG.d)&&(!q||uniHit(q,x.u.n,x.u.loc||"")));
 const S=A.filter(x=>x.e[0]==="f"&&x.e[i]!=null),ok=p==null?S:S.filter(x=>x.e[i]<=p);
 const L=[...ok].sort((a,b)=>p==null?a.e[i]-b.e[i]||a.u.n.localeCompare(b.u.n):b.e[i]-a.e[i]||a.u.n.localeCompare(b.u.n)),V=L.slice(0,EG.lim);
 return `<p class="mq-n" aria-live="polite">${p==null?`${t[1]}の最低点を確かめられた大学は、${S.length}校です。点の低い順に並べています。`:`${t[1]}の最低点を確かめられた${S.length}校のうち、<b>${ok.length}校</b>が${p}点以下です。最低点の高い順に並べています。`}</p>
 ${V.length?`<table class="mq-t"><thead><tr><th>大学</th><th>区分</th><th>TOEFL iBT</th><th>IELTS</th><th>Duolingo</th><th>出典</th></tr></thead><tbody>${V.map(({k,e,u,d})=>`<tr><td data-l="大学"><button type="button" class="mq-u" data-uni="${k}">${u.n}</button>${u.loc?`<small>${u.loc}</small>`:""}</td><td data-l="区分">${d==="JC"?"短大":d||"—"}</td><td data-l="TOEFL iBT">${e[1]??"—"}</td><td data-l="IELTS">${e[3]!=null?(+e[3]).toFixed(1):"—"}</td><td data-l="Duolingo">${e[4]??"—"}</td><td><a href="${e[6]}" target="_blank" rel="noopener">大学の公式ページ</a></td></tr>`).join("")}</tbody></table>`:`<p class="mq-hint">見つかりませんでした。大学名は英語（例：Stanford）で入れてください。</p>`}
 ${L.length>V.length?`<button type="button" class="mq-more" data-egmore>もっと見る（あと${L.length-V.length}校）</button>`:""}`}
const egRe=()=>{const el=document.getElementById("egl");if(el)el.innerHTML=egList()};
document.addEventListener("input",e=>{if(e.target.id==="egv"){EG.v=e.target.value;EG.lim=30;egRe()}else if(e.target.id==="egq"){EG.q=e.target.value;EG.lim=30;egRe()}});
document.addEventListener("change",e=>{if(e.target.id!=="egt")return;EG.t=e.target.value;EG.v="";EG.lim=30;const n=document.getElementById("egv"),t=EGT.find(x=>x[0]===EG.t);n.value="";n.step=EG.t==="ie"?.5:1;n.placeholder="例："+t[4];egRe()});
document.addEventListener("click",e=>{const d=e.target.closest("[data-egd]");if(d){EG.d=d.dataset.egd;EG.lim=30;d.parentElement.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===d));egRe();return}
 if(e.target.closest("[data-egmore]")){EG.lim+=60;egRe()}});
VIEWS["g-eng"]=()=>{const A=egAll(),F=A.filter(x=>x.e[0]==="f"),V=egVals(1),n=s=>A.filter(x=>x.e[0]===s).length,cd=A.filter(x=>x.e[5]&&x.e[6]).length,sb=F.filter(x=>x.e[7].includes("s")).length,ek=A.filter(x=>x.e[7].includes("e")).length,ns=F.filter(x=>x.e[2]!=null).length,t=EGT.find(x=>x[0]===EG.t);
 return `${gHead("進学ガイド｜英語","英語は、どのくらい必要？","アメリカの大学に入るときに求められる英語の点数を、大学の公式ページで1校ずつ確かめて、まとめました。NCAAの出場資格に英語の試験はなく、点数を決めているのは大学です。")}
<p class="ans7"><b>答え</b><span>点数を確かめられた${V.length}校では、TOEFL iBTの最低点は<b>真ん中が${egN(egQ(V,.5),1)}点</b>、半分の大学が${egN(egQ(V,.25),1)}〜${egN(egQ(V,.75),1)}点に入ります。</span></p>
<h2 class="ab-h">何点を求める大学が多い？</h2>
<p class="body">留学生が1年生で入学するときの、TOEFL iBT（120点満点）の最低点です。</p>
${egBars()}
<h2 class="ab-h">区分ごとの、真ん中の点</h2>
<p class="body">点の低い順に並べたとき、ちょうど真ん中にくる大学の点です。同じ区分の中でも、大学によって大きくちがいます。</p>
${egTbl()}
<h2 class="ab-h">自分の点で、最低点に届く大学は？</h2>
<div class="mq-f eg-f"><label class="sel mq-so"><span>試験</span><select id="egt">${EGT.map(x=>`<option value="${x[0]}"${EG.t===x[0]?" selected":""}>${x[1]}</option>`).join("")}</select></label>
<label class="mq-s"><span>自分の点（目標の点でも）</span><input type="number" inputmode="decimal" id="egv" min="0" step="${EG.t==="ie"?.5:1}" value="${EG.v}" placeholder="例：${t[4]}"></label>
<label class="mq-s"><span>大学名で探す</span><input type="search" id="egq" value="${EG.q.replace(/"/g,"&quot;")}" placeholder="例：ハワイ、テネシー、UCLA" autocomplete="off"></label></div>
<div class="chips mq-fd" role="group" aria-label="区分で絞る">${EGD.map(([v,x])=>`<button type="button" data-egd="${v}" aria-pressed="${EG.d===v}">${x}</button>`).join("")}</div>
<div id="egl">${egList()}</div>
<p class="mq-hint">最低点に届いても、合格が決まるわけではありません。入れた点は、どこにも送りません。</p>
<h2 class="ab-h">点数を見るときの注意</h2>
<ul class="ab-u">
<li><b>技能ごとの点</b>：合計点のほかに、読む・聞く・話す・書くの点にも条件がある大学が、${sb}校ありました。</li>
<li><b>点が足りないとき</b>：大学の英語の授業を受けることなどを条件に入学できる制度が、${cd}校で見つかりました。その間に試合に出られるかは、大学と所属する団体に確かめてください。</li>
<li><b>最低点を決めていない大学</b>：${n("n")}校は、ほかの書類と合わせて判断する、または試験を求めないと書いています。</li>
<li><b>英検</b>：受け付けると書いている大学は${ek}校でした。多くはないので、出願の前に確かめてください。</li>
<li><b>TOEFLの新しい点数</b>：2026年1月21日からの試験は、1〜6点の新しい形になりました。はじめの2年間は、0〜120点も成績表にのります。新しい形の最低点も出している大学は、${ns}校でした。</li>
<li><b>期限</b>：TOEFLの成績は、受けた日から2年間です。早く受けすぎると、出願のときに使えません。</li></ul>
${fqR(["g-engup","英語が足りないとき"],["g-road","いつ何をするか"],["g-elig","出場資格（成績）"],["g-start","はじめての方へ"])}
<p class="cite nokp">出典：各大学の公式ページ（${A.length}校を調べ、最低点があったのは${F.length}校、見つからなかったのは${n("x")}校。2026年12月5日に確認。「目安」としている点もふくむ）／<a href="https://www.ets.org/toefl/test-takers/ibt/scores/understand-scores.html" target="_blank" rel="noopener">ETS「Understanding Your TOEFL iBT Scores」</a>（2026年12月31日に確認）。調べたのは、このサイトに出てくる大学で、アメリカのすべての大学ではありません。点は年によって変わります。出願の前に、必ず大学の公式ページで確かめてください。</p>${gNext()}`};



const PA_SRC=[["NCAA「New NIL, health and academic benefits take effect」（2024年8月1日）","https://www.ncaa.org/media-center-new-nil-health-and-academic-benefits-take-effect-for-ncaa-student-athletes-aug-1/"],["NCAA「Post-Eligibility Insurance Program」","https://www.ncaa.org/student-athletes/insurance-and-medical-coverage/post-eligibility-insurance-program/"],["米国教育省「What is FERPA?」","https://studentprivacy.ed.gov/faq/what-ferpa"],["連邦規則 34 CFR 99.31","https://www.law.cornell.edu/cfr/text/34/99.31"],["米国国土安全保障省「Financial Ability」","https://studyinthestates.dhs.gov/students/prepare/financial-ability"],["外務省「オンライン在留届」","https://www.ezairyu.mofa.go.jp/RRnet/index.html"]];
VIEWS["g-parent"]=()=>{const c=fqMid();return `${gHead("進学ガイド｜保護者の方へ","保護者の方へ：はじめに確かめること","お子さんに「アメリカの大学で競技を続けたい」と言われたら、何から確かめればよいか。お金、けが、成績、連絡、業者との契約の順にまとめました。")}
<h2 class="ab-h">お金は、いくら用意する？</h2>
${stP(`このサイトで調べた${c.n}校では、1年間の費用の真ん中の額は、約${(Math.round(c.m/100)*100).toLocaleString("en-US")}ドルです（2024-25年度の公表価格。奨学金をもらう前の額で、渡航費と保険は入っていません）。スポーツの奨学金は、全額とはかぎらず、多くは一部です。`,"学生ビザの申請に使う書類（I-20）を出す前に、大学は、学費と生活費を払えることの証拠を集めます。家族の銀行の明細や、奨学金の通知などです。何が認められるかは大学でちがうので、早めに留学生の担当に聞いてください。","アメリカ政府の学生への援助は、留学生は受けられません。")}
${fqR(["m-calc","自分で払う額を計算する"],["m-aid","奨学金"],["m-jpaid","日本の奨学金"],["m-cost","大学ごとの学費"])}
<h2 class="ab-h">けがをしたら、治療費はだれが払う？</h2>
${stP("D1の大学には、競技でのけがについて、次の2つが決められています（2024年8月1日から。D1の種目を持つD2・D3の大学も同じ）。")}
<ul class="ab-u"><li>選手でいるあいだ、保険でまかなえない自己負担の分を大学が払う</li><li>卒業してから少なくとも2年間、そのけがの医療を保障する</li></ul>
${stP("このほかにNCAAには、D1・D2・D3のすべての選手が入る保険があります。大学の競技から離れたあと、最長2年間、ほかの保険で足りない分を、1つのけがにつき9万ドルまで補うものです。大学に届け出て、記録されたけがだけが対象です。","競技と関係のない病気やけがは、この決まりに入りません。ふだんの医療の保険は、別に確かめてください。")}
${fqR(["g-care","けがと医療保険のしくみ"])}
<h2 class="ab-h">成績や学校での様子は、親に知らせてもらえる？</h2>
${stP("自動では届かない、と考えておくのが安全です。アメリカでは、大学に入ると、年齢に関係なく、成績などの記録を見る権利が親から本人に移ります（FERPAという法律）。大学が本人の同意なしに親に見せてよいのは、健康や安全の緊急のときなど、かぎられた場合です。","渡米の前に、成績をどう共有するか、親が大学に問い合わせてよいかを、お子さんと決めておきましょう。")}
<h2 class="ab-h">本人が、自分ですること</h2>
<ul class="ab-u"><li><b>在留届</b>：日本国籍の人が海外に3か月以上住むときは、出す義務があります。現地に着く90日前から、オンラインで出せます。大きな事件や災害のとき、大使館や総領事館からの連絡や支援に使われます。</li>
<li><b>コーチや大学との連絡</b>：親が代わりに書くより、本人が書いた文を一緒に見直すほうが、入学のあとにも役立ちます。</li></ul>
${fqR(["g-visa","学生ビザ"],["g-cal","コーチと連絡できる日"])}
<h2 class="ab-h">業者と契約する前に</h2>
${stP("大学探しやコーチへの連絡を手伝う、有料のサービスがあります。頼むかどうかは自由です。奨学金を出すか、いくら出すかを決めるのは大学なので、「奨学金を保証する」という約束は、だれにもできません。","料金の総額、返金の条件、何をしてくれるかを、書面で受け取ってください。約束とちがう、おかしいと感じたら、消費生活センター（消費者ホットライン188）に相談できます。")}
${fqR(["g-agent","エージェントは必要？"])}
<h2 class="ab-h">オファーが来たら、大学に聞くこと</h2>
<ul class="ab-u"><li>奨学金の額と、何年分か。続けるための条件はあるか</li><li>奨学金に入っていない費用は、1年でいくらか</li><li>医療の保険は、だれが入り、だれが払うか</li><li>けがで競技ができなくなったとき、奨学金はどうなるか</li><li>留学生の担当と、勉強を手伝う担当は、だれか</li><li>休みの間、寮に住めるか</li></ul>
${stP("答えは、メールなど、あとに残る形で受け取ってください。")}
<h2 class="ab-h">家からできること</h2>
${stP("ニュージーランドに渡った日本からの留学生35人を、1年間追った研究では、慣れることの難しさは、着いた直後がいちばん大きいという結果でした。はじめの数か月は、連絡を多めにとれるようにしておくと安心です。日本との時差も、先に確かめておきましょう。")}
${fqR(["g-junior","お子さんが中学生のとき"],["g-women","女子選手の体のことと相談先"],["g-depart","合格してから渡米まで"],["l-cope","備えと対処（研究）"],["l-time","時差"])}
<h2 class="ab-h">卒業したあとは？</h2>
${stP("日本で就職する、アメリカで働く、大学院に進む、競技を続ける、という道があります。日本での就職は、卒業の時期が日本の大学とずれます。アメリカで働ける期間は、専攻によって変わります。")}
${fqR(["g-after","卒業したあと"])}
<h2 class="ab-h">いつまでに、何を？</h2>
${stP("出場の資格には、中学3年生からの成績が関わります。高校3年生で気づいても、直せないことがあります。早めに一度、成績の条件だけでも見ておいてください。")}
${fqR(["g-visit","大学の見学"],["g-area","地域と気候"],["g-engup","英語が足りないとき"],["g-docs","英文の書類"],["g-call","コーチとの面談"],["m-save","費用をおさえる"],["g-offer","オファーと署名"],["g-compare","日本の大学とくらべる"],["g-life","寮と生活"],["g-trouble","うまくいかないとき"],["g-week","選手の1週間"],["g-road","高1から渡米まで"],["g-elig","出場資格（成績）"],["g-eng","英語の点数"],["g-faq","よくある質問"])}
<p class="cite nokp">出典：${PA_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。留学生35人の研究は、<button type="button" class="lnk0" data-go="l-papers">論文の一覧</button>のWardほか（1998）。「オファーが来たら、大学に聞くこと」と、連絡のしかたの提案は、このサイトが考えたものです。</p>${gNext()}`};



const SU_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA「Initial Eligibility」（説明会の資料、2026年）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/Presentations/Initial_Eligibility_PSA.pdf"],["NCAA「Scholarships and Grants」","https://www.ncaa.org/student-athletes/scholarships-and-grants/"],["ブラウン大学 入学事務局「Athletics」","https://admission.brown.edu/ask/athletics"],["文部科学省「令和9年度大学入学者選抜実施要項」","https://www.mext.go.jp/content/20260529-mxt_daigakuc02-100001251_1.pdf"]];
VIEWS["g-suisen"]=()=>`${gHead("進学ガイド｜スポーツ推薦","アメリカの大学に、スポーツ推薦で入れる？","近い道はあります。大学のコーチに選ばれ、奨学金のオファーを受けて入る道です。ただし、高校の推薦で決まるのではなく、コーチに選ばれただけでも決まりません。だれが、何を決めるのかを順に説明します。")}
<h2 class="ab-h">日本の推薦と、どこがちがう？</h2>
<table class="stack st-t"><thead><tr><th></th><th>日本の学校推薦型選抜</th><th>アメリカのリクルート</th></tr></thead><tbody>
<tr><th scope="row">始まり</th><td data-l="日本">高校の校長が推薦する</td><td data-l="アメリカ">コーチが選手をさがす。選手から売り込んでもよい</td></tr>
<tr><th scope="row">見られるもの</th><td data-l="日本">高校の調査書と、面接など</td><td data-l="アメリカ">コーチは映像と記録、大学は成績と英語</td></tr>
<tr><th scope="row">時期</th><td data-l="日本">出願は11月1日から、結果は12月1日から</td><td data-l="アメリカ">D1の多くの種目で、高校2年生の6月15日からコーチの連絡が来る</td></tr></tbody></table>
<p class="mut2">日本の列は、国が決めた「学校推薦型選抜」のきまりです。「スポーツ推薦」と呼ばれる入試の中身は、大学ごとにちがいます。</p>
<h2 class="ab-h">入学して試合に出るまでに、だれが決める？</h2>
<table class="stack st-t"><thead><tr><th>決める人</th><th>決めること</th><th>くわしく</th></tr></thead><tbody>
<tr><th scope="row">コーチ</th><td>チームにほしい選手かどうか</td><td><button class="lnk0" data-go="g-cal">コーチと連絡できる日</button></td></tr>
<tr><th scope="row">大学</th><td>入学を許可するかどうか。成績や英語の点数などを見る</td><td><button class="lnk0" data-go="g-eng">英語の点数</button></td></tr>
<tr><th scope="row">NCAAなどの団体</th><td>試合に出る資格があるかどうか。成績と、これまでの競技の活動を見る</td><td><button class="lnk0" data-go="g-elig">出場資格</button></td></tr></tbody></table>
${stP("この3つは別々です。NCAAは、資格の認定に大学の合格は含まれない、と説明しています。認定とは別に、大学に出願して、合格しなければなりません。","コーチが、入学を審査する部署に「この選手に来てほしい」と伝える大学もあります。たとえばアイビー・リーグの大学では、コーチは出願を後押しできますが、合格を決めて知らせることができるのは、入学事務局だけです。")}
<h2 class="ab-h">「来てほしい」と言われたら、決まり？</h2>
${stP("口約束だけでは、決まりではありません。NCAAは、口頭での約束（Verbal Commitment）は、選手も大学もしばらないものだと説明しています。","正式に決まるのは、D1かD2の大学と、運動部の奨学金の書面に署名したときです（Official Commitment）。署名すると、その大学に進むことに同意したことになります。奨学金は、少なくとも1つの学年度のあいだ出ます。それでも、大学に合格することが条件です。")}
<ul class="ab-u"><li>書面のオファーが出せるのは、高校3年生の8月1日から（D1。アメリカンフットボールは11月15日から）</li><li>奨学金の多くは、費用の全部ではなく一部</li><li>D3の大学には、運動部の奨学金がない</li></ul>
${fqR(["g-offer","オファーと署名"],["m-aid","奨学金のしくみ"],["g-parent","オファーが来たら、大学に聞くこと"])}
<h2 class="ab-h">声がかからなかったら、入れない？</h2>
${stP("入れないとはかぎりません。スカウトされず、運動部の奨学金もなしでチームに入る選手がいて、ウォークオン（Walk-On）と呼ばれます。")}
<ul class="ab-u"><li><b>ウォークオン</b>：ふつうはスカウトを受けず、大学の奨学金もなしで、チームの一員になった選手</li><li><b>プリファード・ウォークオン</b>：コーチに来てほしいと言われているが、出せる奨学金がない選手。チームの枠は約束される</li></ul>
${stP("ウォークオンで入る場合も、NCAAへの登録と出場資格の審査は必要です。運動部の奨学金がないので、自分で払う額を先に確かめてください。")}
${fqR(["g-tryout","トライアウト"],["m-calc","自分で払う額を計算する"],["g-elig","出場資格"])}
<h2 class="ab-h">コーチに見つけてもらうには？</h2>
${stP("待つだけでなく、自分から連絡できます。選手からコーチへのメールは、いつ送ってもかまいません。NCAAは、メールに次のことを書くようすすめています。")}
<ul class="ab-u"><li>名前、ポジション、高校を卒業する年</li><li>NCAA ID（NCAAに登録するともらえる10けたの番号）</li><li>これまでの成績や記録と、その大学に関心があること</li></ul>
${stP("映像と、学校の成績もすぐ見せられるようにしておきましょう。コーチから返事が来ないうちに、大学に出願する準備も進めておくと安心です。")}
${fqR(["g-call","コーチとの面談"],["g-compare","日本の大学とくらべる"],["g-major","スポーツを学ぶ"],["g-ivy","アイビーリーグなどの難関大学"],["g-choose","大学の選び方"],["g-mail","英語のメールの例文"],["g-video","プレー動画の作り方"],["g-tryout","トライアウトとキャンプ"],["g-apply","大学への出願"],["g-road","高1から渡米まで"],["sp","種目ごとの大学と選手"],["j-people","日本出身の選手"],["g-start","はじめての方へ"])}
<p class="cite nokp">出典：${SU_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。コーチの連絡とオファーの日付は、<button type="button" class="lnk0" data-go="g-cal">コーチと連絡できる日</button>のページの出典によります。「コーチに見つけてもらうには？」の最後の段落は、このサイトの提案です。</p>${gNext()}`;



const JU_SRC=[["NJCAA「Handbook：Bylaws 2026-27」","https://ardor-prod-media.s3.us-east-2.amazonaws.com/files/404933495157163011/6b815aea7cf842719e5deeefd7dc9310-NJCAA-Handbook---Bylaws---2026-27-9-9-26.pdf"],["NCAA 改正案 2026-40（2026年6月24日採択）","https://web3.ncaa.org/lsdbi/search/proposalView?id=109325"],["NCAA「Two-Year College Transfers」","https://www.ncaa.org/eligibility-center/transfer-rules-and-eligibility/two-year-college-transfers/"]];
const juMid=t=>{const v=Object.values(MU1()).filter(u=>(u[15]==="2-year")===t).map(muCoa).filter(Boolean).sort((a,b)=>a-b),n=v.length;return{n,m:Math.round((n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2)/100)*100}};
VIEWS["g-juco"]=()=>{const a=juMid(true),b=juMid(false),d=x=>x.toLocaleString("en-US"),all=JSUM.route.reduce((t,x)=>t+x[1],0),jc=(JSUM.route.find(x=>x[0]==="短大経由")||[])[1];return `${gHead("進学ガイド｜短大から行く","アメリカの短大から、NCAAの大学に進める？","進めます。アメリカの短大（ジュニアカレッジ、JUCO）で競技と勉強をしてから、4年制の大学に移る道です。短大のスポーツのしくみ、費用、奨学金、移るときの条件をまとめました。")}
<h2 class="ab-h">どのくらいの人が、この道で行った？</h2>
${stP(`このサイトの名鑑には、NCAAでプレーする日本出身の選手が${all}人います。そのうち${jc}人が、アメリカの短大を経た人でした（2026年12月、各大学の公式の名簿で調査）。`,"この道が使えるのは、アメリカの短大に入った場合です。日本の短大からNCAAに移るときは、アメリカの短大ではなく、4年制大学からの転校と同じ扱いになります。")}
${fqR(["j-track","進学のルート"],["g-transfer","日本の大学・短大から行く"])}
<h2 class="ab-h">短大のスポーツは、どんなしくみ？</h2>
${stP("短大の運動部の団体でいちばん大きいのが、NJCAA（全米短期大学体育協会）です。1部・2部・3部に分かれています。学校ごとではなく種目ごとに決まるので、同じ短大でも、サッカーは1部、野球は2部ということがあります。カリフォルニア州や北西部の短大には、別の団体があり、規則もちがいます。")}
<table class="stack st-t"><thead><tr><th>NJCAAの区分</th><th>運動部の奨学金で出せるもの</th></tr></thead><tbody>
<tr><th scope="row">1部</th><td>授業料、寮と食事、授業の教科書、必要な教材（年250ドルまで）、家との往復の交通費（年1回分）</td></tr>
<tr><th scope="row">2部</th><td>授業料、授業の教科書、必要な教材（年250ドルまで）。寮と食事、交通費は出せない</td></tr>
<tr><th scope="row">3部</th><td>運動部の奨学金はない</td></tr></tbody></table>
${stP("上の表は、出してよい上限です。全員がこの額をもらえるわけではありません。奨学金は1つの学年度ごとで、次の年も続くかどうかは、6月15日までに書面で知らされます。")}
${fqR(["m-aid","奨学金のしくみ"])}
<h2 class="ab-h">入るときの、成績の条件は？</h2>
${stP("NJCAAの規則では、高校を卒業したことの証明が必要です。留学生は、日本の成績や卒業の証明を英語に訳して出します。翻訳を用意するのは本人です。アメリカの高校卒業と同じだと認める、評価の会社の書類を出すことがすすめられています。","NCAAのD1やD2とちがい、高校のGPAが何点以上、という決まりは、この規則のなかにありません。ただし、短大に入学する条件は別です。英語の点数は、短大ごとに決まっています。","入学したあとは、成績が関わります。1学期を終えて次の学期に出るには、原則として、GPA 2.0以上と、決まった数の単位が必要です。")}
${fqR(["g-eng","英語の点数（短大でしぼれます）"],["g-elig","NCAAの出場資格"])}
<h2 class="ab-h">費用は、4年制の大学より安い？</h2>
${stP(`このサイトで調べた短大${a.n}校では、学費・寮と食事・教科書・生活費を合わせた1年間の費用の真ん中の額は、約${d(a.m)}ドルでした。4年制の大学${b.n}校では、約${d(b.m)}ドルです（2024-25年度の公表価格。奨学金をもらう前の額で、渡航費と保険は入っていません）。`,"学校によって大きくちがいます。寮がない短大もあるので、住むところと、大学までの行き方も先に確かめてください。")}
${fqR(["m-cost","学費の一覧（短大でしぼれます）"],["m-calc","自分で払う額を計算する"])}
<h2 class="ab-h">何年プレーできる？</h2>
${stP("NJCAAで試合に出られるのは、1つの種目につき2シーズンまでです。1試合に少し出ただけでも、1シーズンと数えます。日本の大学のリーグなどに出ていた人は、その分も1シーズンに数えられることがあります。","NCAAのD1とD2では、どこかの大学にフルタイムで入学すると、5年の出場期間が始まります。アメリカの短大への入学も、これに入ります。短大で2年プレーしてから移ると、残りは多くて3年です。19歳の誕生日のほうが先に数え始めになることもあります。")}
${fqR(["g-late","卒業後・社会人から"],["me-years","残りの出場期間を計算する"])}
<h2 class="ab-h">短大から、NCAAのD1に移る条件は？</h2>
${stP("高校までの成績が、D1の条件を満たしているかどうかで変わります。2026年6月の改正で、短大で必要なGPAは、2.5から2.0に下がりました（2026-27年度から）。")}
<table class="stack st-t"><thead><tr><th>高校までの成績</th><th>短大で必要なこと</th></tr></thead><tbody>
<tr><th scope="row">D1の条件を満たしている</th><td>フルタイムで1学期以上在籍（夏の学期は入らない）し、GPA 2.0以上</td></tr>
<tr><th scope="row">満たしていない</th><td>短大を卒業し、GPA 2.0以上。移った先で認められる英語6単位、数学3単位、自然科学3単位も必要</td></tr></tbody></table>
${stP("これは、試合に出る資格の条件です。入学の許可は、移る先の大学が別に決めます。D2やNAIAには、それぞれの条件があります。高校の成績がD1の条件に足りなかった人にも、やり直す道がある、ということです。")}
${fqR(["g-engup","英語が足りないとき"],["m-save","費用をおさえる"],["g-elig","高校の成績の条件"],["g-naia","NAIAの条件"],["g-suisen","コーチのスカウトのしくみ"])}
<h2 class="ab-h">短大を選ぶときに、聞いておくこと</h2>
<ul class="ab-u"><li>自分の種目は、何部か。奨学金はあるか</li><li>この数年で、4年制の大学に移った選手は何人いるか。どこに移ったか</li><li>取る授業の単位は、行きたい大学で認められるか</li><li>寮はあるか。なければ、どこから通うか</li><li>留学生の担当は、だれか</li></ul>
<p class="cite nokp">出典：${JU_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認。改正案は12月5日に確認）。日本の短大の扱いと、出場期間の数え方は、<button type="button" class="lnk0" data-go="g-transfer">編入・単位</button>のページの出典によります。「聞いておくこと」は、このサイトが考えたものです。</p>${gNext()}`};



const NA_SRC=[["NAIA「About」","https://www.naia.org/about/"],["NAIA「Prospective Student-Athletes」","https://www.naia.org/student-athletes/prospective/"],["NAIA「Parents」","https://www.naia.org/student-athletes/prospective/parents/"],["NAIA「International Students」","https://www.naia.org/student-athletes/prospective/international-students/"],["NAIA「Guide for the International Student-Athlete」","https://www.naia.org/wp-content/uploads/2026/05/naia_ec_guide_international_students.pdf"],["NAIA「Official Handbook 2025-26」","https://www.naia.org/wp-content/uploads/2026/05/2025_Official_Handbook.pdf"],["NAIA「5 Seasons of Competition FAQs」","https://www.naia.org/wp-content/uploads/2026/11/5-Seasons-of-Competition-FAQs.pdf"]];
const naMid=d=>{const v=Object.values(MU1()).filter(u=>MDV(u[1])===d).map(muCoa).filter(Boolean).sort((a,b)=>a-b),n=v.length;return{n,m:n?Math.round((n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2)/100)*100:0}};
VIEWS["g-naia"]=()=>{const c=naMid("NAIA"),c1=naMid("D1"),c2=naMid("D2"),d=x=>x.toLocaleString("en-US"),e=egVals(1,"NAIA"),lim=k=>(MSPK().find(s=>s.k===k)||{}).na;return `${gHead("進学ガイド｜NAIA","NAIAとは？ NCAAと何がちがう？","NAIAは、NCAAとは別の、アメリカの大学スポーツの団体です。運動部の奨学金があり、留学生も入れます。成績の条件、年数、登録のしかたを、NCAAとくらべながらまとめました。")}
<h2 class="ab-h">NAIAは、どんな団体？</h2>
${stP("NAIA（全米大学対抗運動協会）には、約250の大学が入っています。NAIAの発表では、選手は87,000人以上、全国選手権は31あります。","行きたい大学がどちらの団体かは、大学の運動部の公式サイトで確かめられます。","このサイトの選手名鑑は、NCAAの大学だけを調べたものです。NAIAでプレーする日本出身の選手の数は、調べられていません。")}
${fqR(["g-div","D1・D2・D3とのくらべ方"])}
<h2 class="ab-h">高校の成績は、どのくらい必要？</h2>
${stP("高校を卒業していて、下の①か②のどちらかを満たせば、1年目から試合に出られます。")}
<table class="stack st-t"><thead><tr><th>満たし方</th><th>条件</th></tr></thead><tbody>
<tr><th scope="row">① GPAだけ</th><td>高校の全体のGPAが2.3以上（4点満点）</td></tr>
<tr><th scope="row">② 3つのうち2つ</th><td>GPA 2.0以上／SAT 970点以上かACT 18点以上／卒業のときの成績が学年の上位半分</td></tr></tbody></table>
${stP("NCAAのD1やD2のように、16のコア科目だけでGPAを計算する決まりはありません。日本の評定をGPAにどう直すかは、NAIAの審査で決まります。学年の順位を使うときは、高校に、順位と学年の人数を書いた手紙を出してもらいます。","これは、試合に出るための条件です。大学に入学する条件は別で、英語の点数も大学ごとに決まっています。")}
${e.length>4?stP(`このサイトで調べたNAIAの大学のうち、TOEFL iBTの点数を公表している${e.length}校では、真ん中の点数は${egN(egQ(e,.5),1)}点でした。`):""}
${fqR(["g-eng","英語の点数（NAIAでしぼれます）"],["g-elig","NCAAの成績の条件"])}
<h2 class="ab-h">奨学金はある？ 費用は？</h2>
${stP(`運動部の奨学金があります。チーム全体で、全額なら何人分まで出せるかが、種目ごとに決まっています。たとえば、サッカーは${lim("m-soccer")}人分、野球は${lim("baseball")}人分、テニスは${lim("m-tennis")}人分です。この分を何人かで分けるので、全員が全額をもらえるわけではありません。`,`学費・寮と食事・教科書・生活費を合わせた1年間の費用の真ん中の額は、このサイトで調べたNAIAの大学${c.n}校で約${d(c.m)}ドルでした。D1は約${d(c1.m)}ドル、D2は約${d(c2.m)}ドルです（2024-25年度の公表価格。奨学金をもらう前の額で、渡航費と保険は入っていません）。`)}
${fqR(["m-aid","奨学金のしくみ"],["m-cost","学費の一覧（NAIAでしぼれます）"])}
<h2 class="ab-h">何年プレーできる？</h2>
${stP("フルタイムで在籍した学期10回のうちに、1つの種目で4シーズンまでです。2027年の秋からは、5シーズンまでになります。5シーズン目を認めるかどうかは、大学が決めます。","NCAAのD1とD2は、年齢や入学の年から5年を数えます。NAIAにはこの数え方がなく、在籍した学期だけを数えます。このため、NCAAの5年が終わった人でも、NAIAでは出られることがあります。","ただし、日本の大学に通った期間も数えます。1年通うと、学期2回分です。また、高校を卒業して1年がすぎたあとに、プロのリーグや大会に出ると、1シーズン使ったと数えられます。")}
${fqR(["me-years","残りの出場期間を計算する"])}
<h2 class="ab-h">日本の大学から移ることはできる？</h2>
${stP("できます。日本の大学に何学期か通った人は、直近の2学期で、アメリカの単位に直して24単位を取っていることと、大学のGPAが2.0以上あることが、おもな条件です。大学に通った期間や試合に出た回数によって、条件は変わります。")}
${fqR(["g-transfer","日本の大学から行く"],["g-juco","アメリカの短大から行く"])}
<h2 class="ab-h">コーチとは、いつから話せる？</h2>
${stP("NAIAは、高校生との連絡には時期の制限がなく、選手からもいつでも連絡できる、と説明しています。NCAAのD1のような、種目ごとの解禁日はありません。自分からメールを送って、返事をもらうこともできます。")}
${fqR(["g-late","卒業後・社会人から"],["g-mail","英語のメールの例文"],["g-cal","NCAAの解禁日"])}
<h2 class="ab-h">登録は、どうする？</h2>
${stP("NCAAに登録していても、NAIAには別の登録が必要です。審査が終わる前でも、奨学金の約束や練習はできますが、試合には出られません。")}
<ul class="ab-u"><li>PlayNAIA.org に登録し、170ドルを払う（留学生の額。返金はない）</li><li>InCred という成績の評価を申しこむ（別の料金がかかる）</li><li>高校の成績と卒業の証明を、日本語の原本の写しと、一語ずつ訳した英語の両方で出す</li><li>高校を卒業したあとに出た試合や大会を、すべて書く</li></ul>
${stP("秋に入学する人は、授業が始まる2か月前までに、書類をそろえるようにすすめられています。出した書類は返ってこないので、1つしかない原本は送らないでください。")}
<p class="cite nokp">出典：${NA_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。規則集は2025-26年度のもの、5シーズンの説明は2026年11月4日のものです。</p>${gNext()}`};



const CM_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA D1 規則 13.4.1（規則データベース）","https://web3.ncaa.org/lsdbi/search/bylawView?id=114036"],["NAIA「Parents」","https://www.naia.org/student-athletes/prospective/parents/"]];
const CM_EX={
first:["はじめて送るメール",`Subject: Class of [2028] – [Midfielder] from Japan – [Taro Yamada]

Dear Coach [Smith],

My name is [Taro Yamada]. I am a [second]-year student at [Sample High School] in [Osaka], Japan, and I will graduate in March [2028]. I play [soccer] as a [midfielder].

I am interested in [Sample University] because [I want to study biology, and I watched your team's matches online].

Here is some information about me:
- Height / weight: [175 cm / 66 kg]
- Team results: [Top 8 in the Osaka high school tournament, 2026]
- Grades: [4.2 on a 5-point scale]
- English test: [TOEFL iBT 65; I will take it again in June]
- NCAA ID: [1234567890]
- Video: [link]

Are you recruiting players for fall [2028]? I would be happy to send you my match schedule and transcript.

Thank you for your time.

Sincerely,
[Taro Yamada]
[Email address]`,"件名に、卒業する年・ポジション・日本出身であること・名前を入れます。本文は、自己紹介、その大学に関心がある理由、自分の情報、質問の順です。最後の質問は「2028年の秋に入る選手を探していますか。試合の予定と成績証明書を送れます」という意味です。"],
again:["返事がないとき、もう一度送るメール",`Subject: Update – Class of [2028] – [Midfielder] from Japan – [Taro Yamada]

Dear Coach [Smith],

I wrote to you on [May 10] about my interest in [Sample University]. I would like to share a short update.

- New result: [We won the city tournament in June]
- New video: [link]
- English test: [TOEFL iBT 72]

I am still very interested in your program. Please let me know if you need any other information.

Thank you for your time.

Sincerely,
[Taro Yamada]`,"前に送った日と、そのあと新しくなったことだけを短く書きます。「まだ関心があります。ほかに必要な情報があれば教えてください」と結びます。"],
reply:["返事をもらったときのメール",`Dear Coach [Smith],

Thank you for your reply. I am very happy to hear from you.

I would like to talk with you on a video call. Japan is [13] hours ahead of [New York]. I am free at these times (Japan time):
- [Saturday, June 20, 8:00–11:00 a.m.]
- [Sunday, June 21, 8:00–11:00 a.m.]

I am still learning English, so I may ask you to speak slowly. My [mother] would also like to join the call.

Thank you again.

Sincerely,
[Taro Yamada]`,"お礼を書き、ビデオ通話ができる日と時間を、日本時間だとわかるように書きます。日本との時差は、夏と冬で1時間変わる地域が多いので、送る前に確かめます。「英語は勉強中なので、ゆっくり話してもらうようお願いするかもしれません。母も参加したいです」と伝えています。"]};
const cmE=s=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
 
const cmBox=(t,x,lang)=>`<h3 class="cm-h">${t}</h3><div class="cm-m nokp" lang="${lang}"${lang==="en"?` translate="no"`:""}>${cmE(x).split("\n\n").map(p=>`<p>${p.replace(/\n/g,"<br>")}</p>`).join("")}</div><p class="cm-c"><button type="button" class="cm-b" data-copy="${cmE(x).replace(/\n/g,"&#10;")}" aria-label="${t}をコピーする">コピー</button></p>`;
const cmEx=k=>{const[t,x,j]=CM_EX[k];return cmBox(t,x,"en")+stP(j)};
VIEWS["g-mail"]=()=>`${gHead("進学ガイド｜コーチへのメール","コーチへの英語のメール、どう書く？","アメリカの大学のコーチには、選手から先にメールを送れます。書くこと、返事が来ない理由、そのまま使える英語の例文をまとめました。")}
<h2 class="ab-h">自分から送っていい？</h2>
${stP("はい。選手からコーチへのメールは、いつ送ってもかまいません。NCAAも、実績と映像、その大学に関心があることを、メールでコーチに伝えるようすすめています。","英語が完ぺきでなくても送れます。大切なのは、コーチが知りたいことが、短い文章で全部書いてあることです。")}
<h2 class="ab-h">何を書けばいい？</h2>
${stP("NCAAが、入れるように書いているのは、次のことです。")}
<ul class="ab-u"><li>名前</li><li>ポジション（個人の種目なら、専門の種目）</li><li>高校を卒業する年</li><li>NCAA ID（NCAAに登録するともらえる番号）</li><li>これまでの実績と、映像</li><li>その大学に関心があること</li></ul>
${stP("このサイトでは、学校の成績と英語の試験の点も書くことをすすめます。出場資格と入学の両方に関わるので、コーチが先に進めるかを考えやすくなります。陸上や水泳のように記録が出る種目は、記録と、出した日と大会の名前を書きます。")}
${fqR(["g-video","動画とプロフィールの作り方"],["g-reg","NCAA IDのもらい方"],["g-elig","成績の条件"],["g-eng","英語の点数"])}
<h2 class="ab-h">そのまま使える、英語の例文</h2>
${stP("[ ] の中を、自分のことに書きかえてください。例に出てくる人・学校・成績は、すべて架空のものです。NCAA IDや英語の点数がまだないときは、その行を消します。")}
${cmEx("first")}${cmEx("again")}${cmEx("reply")}
<h2 class="ab-h">返事が来ないのは、なぜ？</h2>
${stP("コーチの側に、返事をしてはいけない時期があるからかもしれません。D1では、種目ごとに決まった日より前は、コーチは勧誘にあたる返事ができません。多くの種目で、その日は高校2年の6月15日です。それより前に来た返事が、規則の説明や、入学の窓口の案内だけだったとしても、断られたわけではありません。","D2のコーチは、いつでもメールの返事ができます。NAIAも、高校生との連絡に時期の制限はないとしています。","返事ができる時期になっても来ないときは、2〜3週間ほどあけて、新しい結果や映像といっしょにもう一度送ってみましょう。1つの大学にしぼらず、何校かに送ることも大切です。")}
${fqR(["g-cal","種目ごとの解禁日"],["g-suisen","「来てほしい」と言われたら"])}
<h2 class="ab-h">送り先は、どこで見つける？</h2>
${stP("大学の運動部の公式サイトに、コーチの名前とメールアドレスがのっています。「Staff Directory」や「Coaches」というページです。選手が自分の情報を入れるフォーム（Recruiting Questionnaire など）がある大学では、フォームにも入れておきます。")}
${fqR(["sp","種目ごとの大学と選手"],["j-schools","日本出身の選手がいる大学"])}
<h2 class="ab-h">送る前に、確かめること</h2>
<ul class="ab-u"><li>コーチの名前と大学の名前は、合っているか。ほかの大学の名前が残っていないか</li><li>1校ずつ送っているか。何校もまとめて、あて先に入れていないか</li><li>映像のリンクは、ログインしなくても開けるか</li><li>住所、パスポートの番号、家のお金のことを書いていないか。はじめてのメールには要りません</li><li>保護者にも読んでもらったか</li></ul>
${stP("お金をはらうように言われたり、すぐに契約するようにせかされたりしたら、返事をする前に、保護者や学校の先生に相談してください。")}
${fqR(["g-call","コーチとの面談"],["g-offer","オファーと署名"],["g-parent","保護者の方へ"],["l-time","日本との時差"])}
<p class="cite nokp">出典：${CM_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認。NCAA D1の規則は12月5日に確認）。種目ごとの日付は、<button type="button" class="lnk0" data-go="g-cal">解禁日</button>のページの出典によります。英語の例文、もう一度送るまでの間、「送る前に、確かめること」は、このサイトが考えたものです。</p>${gNext()}`;



const ER_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA「2026-27 Guide to International Academic Standards」","http://fs.ncaa.org/Docs/eligibility_center/International_Information/International_Guide.pdf"],["NCAA「Japan」（2026年9月）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/Japan.pdf"],["NCAA「Register」","https://www.ncaa.org/eligibility-center/register/"],["登録の画面（2026年7月15日の記録）","http://web.archive.org/web/20260715201603/https://web3.ncaa.org/ecwr3/register/CERTIFICATION"]];
const ER_MEMO=`アメリカの大学で競技をするため、NCAA（全米大学体育協会）の審査を受けます。学校から、次の書類を送っていただけますか。

【書類】
・中学3年から今までの成績証明書（日本語）
・卒業証明書（日本語。卒業したあと）
・上の書類の、一語ずつの英訳（資格のある翻訳者が作ったもの）

【送り方】
・学校のメールアドレスから、ec-processing@ncaa.org へ
・PDFで添付（パスワードはつけない）
・件名に、生徒の名前（ローマ字）とNCAA IDを書く
・Gmailなどのアドレスからは、受け付けられないことがある

名前（ローマ字）：
NCAA ID：`;
VIEWS["g-reg"]=()=>`${gHead("進学ガイド｜NCAAへの登録","NCAAへの登録は、どうやってする？","NCAAの試合に出るには、NCAAの審査の窓口（Eligibility Center）への登録が必要です。アカウントの選び方、用意するもの、学校に頼む書類を、日本の高校生に合わせてまとめました。")}
<h2 class="ab-h">いつ、どのアカウントを作る？</h2>
${stP("アカウントは3種類あります。まだコーチから誘われていない人は、無料の Profile Page から始められます。D1かD2の大学に誘われたら、上の種類に切り替えます。アカウントは1人1つだけです。新しく作り直さないでください。")}
<table class="stack st-t"><thead><tr><th>アカウント</th><th>使う人</th><th>料金</th></tr></thead><tbody>
<tr><th scope="row">Profile Page</th><td>まだ誘われていない人、行きたい区分が決まっていない人</td><td>無料</td></tr>
<tr><th scope="row">Academic and Athletics Certification</th><td>D1・D2に入る人。D1の公式訪問、奨学金の署名、試合に出るために必要</td><td>留学生170ドル（2026年7月の時点）</td></tr>
<tr><th scope="row">Athletics Certification</th><td>日本の高校から、D3に入る人</td><td>75ドル（2025-26年度の時点）</td></tr></tbody></table>
${stP("NCAAは、中学3年になる前の登録をすすめています。過ぎてしまった人も、登録できます。2026-27年度のガイドには金額が書かれていないので、払う前に登録の画面で確かめてください。払ってから30日を過ぎると、返金はありません。")}
<h2 class="ab-h">登録するときに、用意するもの</h2>
<ul class="ab-u"><li>名前、生年月日、住所、連絡先</li><li>高校を卒業したあとも使えるメールアドレス。学校のアドレスは、卒業すると使えなくなることがあります。きょうだいが使ったものとは別にします</li><li>通った学校の名前。中学3年から、すべて</li><li>入っていたチーム、出た大会、もらった賞、競技のことで助言や売りこみをしてくれた人</li><li>料金を払うカード</li></ul>
${stP("Profile Page は15分、ほかの2つは30〜45分ほどかかります。途中で保存できますが、30日以内に終わらせます。登録すると、NCAA ID という番号がもらえます。コーチへのメールや、学校が書類を送るときに使います。")}
${fqR(["g-mail","コーチへの英語のメール"])}
<h2 class="ab-h">学校には、何を頼む？</h2>
${stP("D1・D2に入る人は、成績と卒業の証明が必要です。自分でメールで送ったものは、受け付けられません。学校から送ってもらいます。")}
<table class="stack st-t"><thead><tr><th>書類</th><th>決まり</th></tr></thead><tbody>
<tr><th scope="row">成績の証明</th><td>中学3年から高校3年まで。日本語のもの。中学校と高校が別なら、両方に頼む</td></tr>
<tr><th scope="row">卒業の証明</th><td>高校の卒業を示すもの。日本語のもの。中学校の卒業証明書では足りない</td></tr>
<tr><th scope="row">英語の訳</th><td>上の2つを、同じ形式で、一語ずつ訳したもの。日本語の書類といっしょに出す</td></tr></tbody></table>
${stP("高等専門学校の3年の修了や、専修学校の高等課程の修了も、卒業の証明として使えます。高校卒業程度認定試験は、卒業の証明の代わりにはなりますが、成績の代わりにはなりません。")}
${cmBox("先生に渡せる、お願いの文",ER_MEMO,"ja")}
${fqR(["g-teach","先生に見てもらうページ"])}
<h2 class="ab-h">英語の訳は、だれに頼む？</h2>
${stP("本人の家族や、入る予定の大学の運動部の人は、訳せません。NCAAは、大学の語学の先生か、資格のある翻訳者をすすめています。翻訳者には、資格を説明する手紙と、連絡先も出してもらいます。","翻訳者が送れるのは、訳だけです。日本語の書類は、学校から送ってもらいます。学校が発行する英語の成績証明書を、訳として使えるかどうかは、ガイドに書かれていません。NCAAの留学生用の問い合わせフォームか、大学の担当者に確かめてください。")}
<h2 class="ab-h">最後に、もう一度の手続きがある</h2>
${stP("書類を出しただけでは、審査は終わりません。入学の年の4月1日から、自分のアカウントで、競技の資格の最後の審査（final athletics certification）を申しこみます。冬か春に入学する人は、前の年の10月1日からです。出る種目ごとに必要です。","ほかの手続きが残っていても、先に申しこめます。足りない書類や質問は、アカウントのタスクの一覧とメールで知らされるので、こまめに見てください。")}
${fqR(["g-elig","成績とアマチュア資格の条件"],["g-road","高1から渡米まで"])}
<h2 class="ab-h">よくあるまちがい</h2>
<ul class="ab-u"><li>アカウントを2つ作ってしまう。ログインできないときは、パスワードの再設定を使います</li><li>1つしかない原本を送ってしまう。送った書類は返ってきません</li><li>NCAAに登録しただけで、大学に合格したと思ってしまう。大学への出願は別です</li><li>コーチに誘われていない人（ウォークオン）は、登録しなくてよいと思ってしまう。D1・D2では必要です</li><li>NAIAの大学も、これで大丈夫だと思ってしまう。NAIAには別の登録があります</li></ul>
${fqR(["g-docs","英文の書類"],["g-naia","NAIAの登録"],["g-suisen","合格までのしくみ"])}
<p class="cite nokp">出典：${ER_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認。75ドルは、2025-26年度のガイドによる）。「お願いの文」と「よくあるまちがい」の選び方は、このサイトが考えたものです。</p>${gNext()}`;



const WK_SRC=[["NCAA「Time Management」（2025年8月）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/Student_Resources/Time_Management_DI_DII_DIII.pdf"],["NCAA「2019 GOALS Study」（2019年の調査の速報）","https://ncaaorg.s3.amazonaws.com/research/goals/2020D1RES_GOALS2020con.pdf"],["ルイジアナ州立大学「Countable Athletically Related Activities」","https://www.compliance.lsu.edu/countable-athletically-related-activities"],["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["米国国土安全保障省「Full Course of Study」","https://studyinthestates.dhs.gov/students/study/full-course-of-study"]];
const WK_SP=[["野球・ソフトボール","42時間","38時間"],["アメリカンフットボール","FBS 40時間<br>FCS 37時間","—"],["ゴルフ","38時間","33時間"],["アイスホッケー","34時間","32時間"],["ラクロス","34時間","33時間"],["バスケットボール","32時間","35時間"],["テニス","31時間","32時間"],["レスリング","30時間","—"],["水泳・飛込","29時間","30時間"],["サッカー","27時間","30時間"],["陸上","27時間","27時間"],["バレーボール","—","34時間"],["フィールドホッケー","—","34時間"],["ボート","—","32時間"],["体操","—","28時間"]];
VIEWS["g-week"]=()=>`${gHead("進学ガイド｜選手の1週間","大学の選手は、どんな1週間を送る？","アメリカの大学の選手は、競技と同じくらいの時間を、勉強にも使っています。1週間の時間の使い方、練習時間の決まり、秋・冬・春のシーズンをまとめました。")}
<h2 class="ab-h">1週間の時間を、何に使っている？</h2>
${stP("NCAAが2019年に、選手に聞いた結果です。1週間（168時間）の使い方で、ちょうど真ん中の人の時間です。")}
<table class="st-t wk-n"><thead><tr><th>1週間の時間</th><th>D1</th><th>D2</th><th>D3</th></tr></thead><tbody>
<tr><th scope="row">競技</th><td>33時間</td><td>31時間</td><td>28時間</td></tr>
<tr><th scope="row">勉強</th><td>35.5時間</td><td>37時間</td><td>40時間</td></tr>
<tr><th scope="row">友だち・休む</th><td>14.5時間</td><td>15.5時間</td><td>15.5時間</td></tr>
<tr><th scope="row">そのほか（睡眠など）</th><td>85時間</td><td>84.5時間</td><td>84.5時間</td></tr></tbody></table>
${stP("どの区分でも、勉強の時間のほうが、競技の時間より長くなっています。シーズンが終わっても、ひまになるわけではありません。D1の選手の67%は、シーズン外でも、シーズン中と同じかそれ以上の時間を競技に使っていると答えました。")}
<h2 class="ab-h">種目によって、どのくらいちがう？</h2>
${stP("D1の選手が、シーズン中の1週間に競技に使っている時間です。同じ種目でも、大学や時期によって変わります。")}
<table class="st-t wk-n"><thead><tr><th>種目（D1）</th><th>男子</th><th>女子</th></tr></thead><tbody>${WK_SP.map(([t,m,w])=>`<tr><th scope="row">${t}</th><td>${m}</td><td>${w}</td></tr>`).join("")}</tbody></table>
<h2 class="ab-h">練習時間に、決まりはある？</h2>
${stP("あります。D1とD2では、チームの練習、試合、筋力トレーニング、映像を見る時間などを足した時間に、上限があります。D1の大学の説明では、次のとおりです。")}
<table class="st-t wk-n"><thead><tr><th>時期</th><th>1日の上限</th><th>週の上限</th><th>休みの日</th></tr></thead><tbody>
<tr><th scope="row">シーズン中</th><td>4時間</td><td>20時間</td><td>週1日以上</td></tr>
<tr><th scope="row">シーズン外</th><td>4時間</td><td>8時間</td><td>週2日以上</td></tr></tbody></table>
${stP("上限が20時間なのに、選手の答えが33時間なのは、数えない時間もあるためと考えられます。けがの治療や予防、取材、勉強の打ち合わせ、自分で選んでする練習は、上限に数えません。試合の日は、実際の長さに関係なく3時間と数えます。","授業が始まる前の合宿の時期や、授業のない休みの期間には、この上限はありません。D3は、決められたシーズンの間だけ、チームで活動できます。")}
<h2 class="ab-h">シーズンは、いつ？</h2>
${stP("NCAAの選手権は、種目ごとに秋・冬・春に分かれています。アメリカの大学は8月ごろに始まるので、秋の種目の人は、入学してすぐにシーズンが始まります。")}
<table class="stack st-t"><thead><tr><th>時期</th><th>おもな種目</th></tr></thead><tbody>
<tr><th scope="row">秋</th><td>サッカー、アメリカンフットボール、女子バレーボール、クロスカントリー、フィールドホッケー、男子水球、テニス（個人）</td></tr>
<tr><th scope="row">冬</th><td>バスケットボール、水泳・飛込、レスリング、体操、アイスホッケー、室内陸上、フェンシング、スキー</td></tr>
<tr><th scope="row">春</th><td>野球、ソフトボール、テニス（団体）、ゴルフ、屋外陸上、ラクロス、男子バレーボール、ビーチバレー、ボート、女子水球</td></tr></tbody></table>
${fqR(["sp","種目ごとのページ"],["g-road","高1から渡米まで"])}
<h2 class="ab-h">授業は、どのくらい取る？</h2>
${stP("学生ビザ（F-1）の学部生は、1学期に12単位以上を取らなければなりません。これは最低の数です。オンラインの授業は、1学期に1科目か3単位までしか、この数に入れられません。練習が忙しくても、勝手に授業を減らすと、ビザの問題になります。減らしたいときは、先に大学の留学生担当に相談してください。","成績が決まりを下回ると、試合に出られなくなります。遠征で授業を休む日もあるので、早めに先生に伝えて、課題の出し方を相談しておくことが大切です。")}
${fqR(["g-work","学生ビザで働く"],["l-cope","渡る前からできる準備"])}
<h2 class="ab-h">今からできること</h2>
<ul class="ab-u"><li>部活のある日の、勉強の時間を記録してみる</li><li>英語で授業を受ける練習を始める。同じ量の宿題でも、英語だと時間がかかります</li><li>行きたい大学の試合日程を見て、平日の遠征がどのくらいあるかを確かめる</li><li>コーチに「シーズン中の、ふつうの1週間」を聞く</li></ul>
${stP("コーチには、What does a typical week look like during the season? と聞けます。「シーズン中の、ふつうの1週間はどんな様子ですか」という意味です。")}
${fqR(["g-drug","薬とサプリ"],["g-life","寮と生活"],["g-trouble","うまくいかないとき"],["g-mail","コーチへの英語のメール"],["l-top","留学生の選手が感じる壁"])}
<p class="cite nokp">出典：${WK_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。時間の数字は、選手が自分で答えた2019年の調査の中央値で、留学生だけの数字ではありません。「今からできること」は、このサイトが考えたものです。</p>${gNext()}`;



const VD_SRC=[["全米ジュニアゴルフ協会（AJGA）「Getting started with your recruiting video」（2020年6月）","https://www.ajga.org/news/getting-started-with-your-recruiting-video"],["米国陸上競技連盟（USATF）「Recruiting and Education」","https://usatf.org/programs/youth/recruiting-and-education"],["USA Football「12 tips for making a recruiting video for your athlete」（2017年2月、保護者による記事）","https://blogs.usafootball.com/blog/2782/12-tips-for-making-a-recruiting-video-for-your-athlete"],["YouTube ヘルプ「動画の公開設定」","https://support.google.com/youtube/answer/157177"],["YouTube ヘルプ「著作権のよくある質問」","https://support.google.com/youtube/answer/2797449"]];
const VD_PF=`[Taro Yamada]
Class of [2028] | [Midfielder] | [Osaka], Japan

CONTACT
Email: [email address]
Parent's email: [email address]

ATHLETICS
Sport / position: [Soccer / Midfielder]
Height / weight: [175 cm (5'9") / 66 kg (146 lb)]
Dominant foot or hand: [Right]
School team: [Sample High School], [2026 – present]
Club team: [Sample FC U-18], [2025 – present]
Results: [Top 8, Osaka high school tournament, 2026]
Video: [link]
Full match: [link]

ACADEMICS
High school: [Sample High School], graduating March [2028]
Grades: [4.2 on a 5-point scale]
English test: [TOEFL iBT 65, June 2026]
Intended major: [Biology]
NCAA ID: [1234567890]

COACH
Name: [Coach's name], [Sample High School]
Email: [email address]`;
VIEWS["g-video"]=()=>`${gHead("進学ガイド｜動画とプロフィール","コーチに送る動画は、どう作る？","日本にいる選手のプレーを、アメリカの大学のコーチが見る手がかりになるのが動画です。長さ、最初に入れるもの、送り方と、いっしょに送る英語のプロフィールの見本をまとめました。")}
<h2 class="ab-h">長さは、どのくらい？</h2>
${stP("3分くらいを目安にして、長くても5分までにおさめます。アメリカの競技団体の説明は、次のとおりです。")}
<table class="st-t vd-n"><thead><tr><th>競技団体の説明</th><th>長さの目安</th></tr></thead><tbody>
<tr><th scope="row">ゴルフ（AJGA）</th><td>3分以内</td></tr>
<tr><th scope="row">陸上（USATF）</th><td>長くても3〜5分</td></tr>
<tr><th scope="row">アメフト（USA Football）</th><td>7分未満</td></tr></tbody></table>
<h2 class="ab-h">何を、どの順に入れる？</h2>
<table class="stack st-t"><thead><tr><th>順番</th><th>入れるもの</th><th>気をつけること</th></tr></thead><tbody>
<tr><th scope="row">1 自己紹介</th><td>名前、出身地、卒業する年、ポジション、背番号、連絡先</td><td>15〜30秒。英語の文字を画面に出すだけでも伝わります</td></tr>
<tr><th scope="row">2 いちばん良いプレー</th><td>自分の強みがわかる場面</td><td>良いものを後に取っておかず、先に見せます</td></tr>
<tr><th scope="row">3 ほかのプレー</th><td>種目に必要な技術が、ひととおりわかる場面</td><td>自分がどの選手か、矢印や丸で示します</td></tr>
<tr><th scope="row">4 試合全体の動画</th><td>1試合をまるごと写した、別の動画のリンク</td><td>「見たければあります」と伝えます。失敗した場面も、消さなくてかまいません</td></tr></tbody></table>
<h2 class="ab-h">撮るときと、編集するときのコツは？</h2>
<ul class="ab-u"><li>カメラを固定して、ぶれないようにする</li><li>自分だけでなく、まわりの動きも入るように写す</li><li>ゴルフのように道具を使う種目は、道具の全体が画面に入るようにする</li><li>移動や待ち時間、円陣、観客の場面は切る</li><li>音楽や、派手な場面の切りかえは入れない</li></ul>
${stP("特別なカメラや、有料の編集を頼む必要はありません。スマートフォンを三脚にのせて撮れば、始められます。")}
<h2 class="ab-h">種目によって、ちがう？</h2>
${stP("タイムや距離、スコアで決まる種目では、公式の記録も大切です。陸上や水泳、ゴルフの人は、大会の名前・日付・記録がわかるページのリンクも、動画といっしょに送りましょう。チームで戦う種目では、試合の中でどう動いているかがわかる動画が役に立ちます。","どんな動画がほしいかは、コーチによってちがいます。大学の公式ページに書かれていることがあるので、送る前に確かめてください。")}
${fqR(["sp","種目ごとのページ"],["g-suisen","スポーツ推薦"])}
<h2 class="ab-h">動画は、どうやって送る？</h2>
${stP("動画のファイルは重いので、メールにつけません。YouTubeなどに上げて、リンクをメールに書きます。YouTubeの公開のしかたは3つあります。")}
<table class="stack st-t"><thead><tr><th>設定</th><th>見られる人</th><th>検索</th></tr></thead><tbody>
<tr><th scope="row">公開</th><td>だれでも</td><td>出る</td></tr>
<tr><th scope="row">限定公開</th><td>リンクを知っている人。Googleのアカウントがなくても見られます</td><td>出ない</td></tr>
<tr><th scope="row">非公開</th><td>自分と、自分が選んだ人だけ</td><td>出ない</td></tr></tbody></table>
${stP("コーチに送るなら、限定公開が使いやすい設定です。13〜17歳の人は、はじめは「非公開」になっているので、そのままリンクを送ると、コーチは見られません。送る前に、ログインしていない別の端末で開いて確かめましょう。","限定公開でも、リンクを知っている人は、ほかの人にも送れます。住所、電話番号、学校の時間割など、知らない人に見られて困るものは、動画に入れないでください。")}
<h2 class="ab-h">上げる前に、確かめること</h2>
<ul class="ab-u"><li>保護者に、動画を見せて了解をもらう</li><li>試合や学校で撮った動画は、使ってよいかを学校やチームに聞く</li><li>ほかの選手の名前や顔が、必要以上に大きく写っていないかを見る</li><li>好きな曲を入れない。他人の曲は、数秒でも、許可がなければ著作権の問題になることがあります。会場で流れていた曲も同じです</li></ul>
<h2 class="ab-h">英語のプロフィールは、何を書く？</h2>
${stP("動画といっしょに、1枚にまとめた英語のプロフィールを送ります。コーチは、動画のほかに成績もよく見ます。名前、卒業する年、ポジション、体のサイズ、記録、成績を、短く書きます。角かっこの中を、自分のことに書きかえてください。関係のない行は消します。")}
${cmBox("英語のプロフィールの見本",VD_PF,"en")}
<ul class="ab-u"><li>数字は、うそを書かない。わからないものは空けておかずに、行ごと消す</li><li>身長と体重は、アメリカの単位（フィート・ポンド）もそえると伝わりやすい</li><li>日本の大会の名前は、「大阪の高校の大会でベスト8」のように、規模がわかる言い方にする</li><li>コーチの連絡先は、本人に聞いてから書く</li><li>連絡先や成績が入っているので、SNSなど、だれでも見られる所にはのせない</li></ul>
${fqR(["g-call","コーチとの面談"],["g-mail","コーチへの英語のメール"],["g-cal","コーチと話せる日"],["g-reg","NCAAへの登録"])}
<p class="cite nokp">出典：${VD_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。NCAAが動画の作り方を決めているわけではありません。「3分くらい」の目安、プロフィールの見本、「上げる前に、確かめること」、種目ごとの説明は、このサイトが考えたものです。</p>${gNext()}`;



const CR_SRC=[["NCAA「Insurance Certification」","https://www.ncaa.org/governance/legislation-policy/insurance-certification/"],["NCAA「Catastrophic Injury Insurance Program」","https://www.ncaa.org/student-athletes/insurance-and-medical-coverage/catastrophic-injury-insurance-program/"],["NCAA「Post-Eligibility Insurance Program」","https://www.ncaa.org/student-athletes/insurance-and-medical-coverage/post-eligibility-insurance-program/"],["NCAA「New NIL, health and academic benefits take effect」（2024年8月1日）","https://www.ncaa.org/media-center-new-nil-health-and-academic-benefits-take-effect-for-ncaa-student-athletes-aug-1/"],["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["セントラルアーカンソー大学の留学生の選手の保険（2026-27年度）","https://uca.edu/global/lewermark-student-insurance-international-athletes/"],["コー大学の留学生の保険","https://www.coe.edu/student-life/student-life-resources/international-student-affairs/health-insurance-international-students"],["ハワイ大学ヒロ校の留学生の保険（2026-27年度）","https://hilo.hawaii.edu/international/insurance.php"],["ネバダ大学ラスベガス校の留学生の保険","https://www.unlv.edu/international-students-scholars/resources/health-insurance"],["HealthCare.gov「Deductible」","https://www.healthcare.gov/glossary/deductible/"],["HealthCare.gov「Network」","https://www.healthcare.gov/glossary/network/"],["協会けんぽ「海外療養費」","https://www.kyoukaikenpo.or.jp/benefit/overseas_medical_expenses/"]];
const CR_ASK=`Subject: Question about insurance – [Taro Yamada], Class of [2028]

Dear Coach [Smith],

My parents and I have some questions about health insurance for international student-athletes.

1. Do I have to buy the university's health insurance plan? How much is it per year?
2. Does that plan cover injuries from varsity practice and games?
3. If not, does the athletic department have another policy that covers them?
4. What costs would my family have to pay if I am injured?
5. Who should we contact about insurance?

Thank you for your help.

Sincerely,
[Taro Yamada]`;
VIEWS["g-care"]=()=>`${gHead("進学ガイド｜けがと保険","けがをしたら、治療費はだれが払う？","アメリカの大学の選手は、いくつかの保険を重ねて、けがに備えます。留学生が入る保険のしくみ、大学とNCAAが払う分、日本の健康保険が使える場合をまとめました。")}
<h2 class="ab-h">保険は、いくつある？</h2>
${stP("大きく分けて3つあります。上から順に使い、足りない分を次の保険や大学が受け持つのが、よくある形です。")}
<table class="stack st-t"><thead><tr><th>保険</th><th>だれが用意する</th><th>何に使う</th></tr></thead><tbody>
<tr><th scope="row">1 自分の医療保険</th><td>自分と家族。留学生は、大学が決めた保険に入ることが多い</td><td>ふだんの病気やけが。部活動のけがが入らないものもある</td></tr>
<tr><th scope="row">2 大学の保険や負担</th><td>大学の運動部</td><td>競技でのけが。どこまで払うかは、大学と区分でちがう</td></tr>
<tr><th scope="row">3 NCAAの保険</th><td>NCAA。選手の負担はない</td><td>競技での大きなけがと、競技から離れたあとの治療</td></tr></tbody></table>
<h2 class="ab-h">留学生の保険だけで、足りる？</h2>
${stP("足りないことがあります。留学生向けの保険には、大学の部活動でのけがが入っていないものがあるからです。大学によって、こんなにちがいます。")}
<table class="stack st-t"><thead><tr><th>大学の例</th><th>留学生の選手の決まり</th></tr></thead><tbody>
<tr><th scope="row">セントラル<wbr>アーカンソー大学（D1）</th><td>選手は大学の保険に自動で入り、自分の保険には代えられません。部活動のけがは1万ドルまで。秋と春の2学期で2,365.20ドル（2026-27年度）</td></tr>
<tr><th scope="row">ハワイ大学<wbr>ヒロ校（D2）</th><td>学生ビザ（F-1）の留学生は、大学が決めた保険に入ります。1学期852.75ドル（2026-27年度）。部活動のけがの扱いは、このページには書かれていません</td></tr>
<tr><th scope="row">コー大学（D3）</th><td>留学生は大学の保険に入ります。ただし、部活動のけがは対象外です。選手は、NCAAに認められた保険にも入ります</td></tr></tbody></table>
${stP("日本で入る海外旅行保険を、認めない大学もあります。ネバダ大学ラスベガス校は、旅行保険では決まりを満たせないと書いています。日本で保険を買う前に、大学に確かめてください。")}
<h2 class="ab-h">練習に出る前に、大学が確かめることは？</h2>
${stP("NCAAの大学は、選手が練習や試合に出る前に、競技でのけがを補う保険があることを確かめます。D1・D2・D3のどれも同じです。本人の保険、保護者の保険、大学の保険のどれでもかまいませんが、9万ドルまでの治療費に備えるものでなければなりません。","保険証の写しや、いくらまで払われるか、大学の部活動でも使えるかがわかる書類を求められることがあります。渡米の前に、英語で用意しておきましょう。")}
<h2 class="ab-h">大学とNCAAは、どこまで払う？</h2>
<table class="stack st-t"><thead><tr><th>いつ</th><th>だれが</th><th>どこまで</th></tr></thead><tbody>
<tr><th scope="row">選手でいるあいだ</th><td>D1の大学</td><td>競技でのけがについて、保険でまかなえない自己負担の分を払う</td></tr>
<tr><th scope="row">治療費が9万ドルを超えたとき</th><td>NCAAの保険</td><td>ほかの保険を使ったあとで、足りない分を補う</td></tr>
<tr><th scope="row">卒業したあと</th><td>D1の大学</td><td>少なくとも2年間、競技でのけがの医療を保障する</td></tr>
<tr><th scope="row">競技から離れたあと</th><td>NCAAの保険（D1・D2・D3）</td><td>最長2年間、1つのけがにつき9万ドルまで</td></tr></tbody></table>
${stP("D1の大学の決まりは、2024年8月1日に始まりました。D2とD3の大学が、在学中の自己負担をどこまで払うかは、大学に聞く必要があります。競技と関係のない病気やけがは、この表に入りません。")}
${fqR(["g-trouble","うまくいかないとき"],["g-parent","保護者の方へ"],["m-aid","けがをしたときの奨学金"])}
<h2 class="ab-h">日本の健康保険は、使える？</h2>
${stP("海外で急な病気やけがの治療を受けたとき、あとから一部が戻る「海外療養費」というしくみがあります。協会けんぽの説明では、日本で同じ治療をした場合の金額をもとに計算し、自己負担の分を引いた額です。アメリカで払った額が、そのまま戻るわけではありません。","日本の保険で認められていない治療と、治療を受けるために渡航した場合は、対象になりません。払った日の翌日から2年を過ぎると、申しこめなくなります。留学中も日本の健康保険に入っていられるかは、家族の働き方や住民票によって変わるので、保護者の勤め先か、市区町村に聞いてください。")}
<h2 class="ab-h">保険の書類に出てくる英語</h2>
<table class="stack st-t"><thead><tr><th>英語</th><th>意味</th></tr></thead><tbody>
<tr><th scope="row" lang="en">Deductible</th><td>保険が払い始める前に、自分で払う金額</td></tr>
<tr><th scope="row" lang="en">Copayment（Copay）</th><td>治療のたびに、自分で払う決まった金額</td></tr>
<tr><th scope="row" lang="en">Network</th><td>保険会社と契約している病院や医師。それ以外の病院では、自分で払う額がふえることがある</td></tr></tbody></table>
<h2 class="ab-h">けがをしたら、どうする？</h2>
<ul class="ab-u"><li>命にかかわるときは、すぐに911に電話する</li><li>それ以外は、まずチームのアスレティックトレーナーに伝える。軽いけがでも、記録に残してもらう</li><li>病院に行く前に、どの病院なら保険が使えるかを聞く</li><li>請求書と領収書、診断の書類を、すべてとっておく</li><li>日本の家族と、大学の留学生担当にも知らせる</li></ul>
${stP("競技から離れたあとの保険は、大学に届け出て、記録されたけがだけが対象です。試合に出たいからと、痛みをかくすと、あとで困ることになります。")}
<h2 class="ab-h">大学に、英語で聞くには？</h2>
${stP("コーチから誘いがあったら、入学を決める前に聞いておきましょう。大学の保険に入るか、部活動のけがも入るか、入らないなら運動部の保険があるか、家族が払う額、担当の人をたずねる文です。角かっこの中を書きかえてください。")}
${cmBox("保険について聞くメール",CR_ASK,"en")}
${fqR(["g-women","女子選手の体のことと相談先"],["g-depart","渡米前の予防接種と健康診断"],["g-drug","薬とサプリ"],["g-mail","コーチへの英語のメール"],["m-calc","費用の計算"],["g-visa","ビザ・お金"])}
<p class="cite nokp">出典：${CR_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。大学の名前は、決まりのちがいを見せるための例で、勧めるものではありません。金額と決まりは毎年変わるので、必ず大学に確かめてください。「けがをしたら、どうする？」と英語のメールは、このサイトが考えたものです。</p>${gNext()}`;



const AP_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["Common App「First-year students」","https://www.commonapp.org/apply/first-year-students"],["College Board「Early Decision and Early Action」","https://counselors.collegeboard.org/college-application/early-decision-action"],["アイビーリーグ「Information for prospective student-athletes」","https://ivyleague.com/sports/2017/7/28/information-psa-index.aspx"],["ジョージア工科大学（留学生）","https://admission.gatech.edu/international/first-year"],["同（締め切り）","https://admission.gatech.edu/first-year/deadlines"],["同（出願料）","https://admission.gatech.edu/first-year/application-fees"],["コロラド大学ボルダー校（出願）","https://www.colorado.edu/admissions/process/international/apply"],["同（よくある質問）","https://www.colorado.edu/admissions/faqs/international"],["フロリダ州立大学（出願）","https://admissions.fsu.edu/first-year/apply"],["同（留学生）","https://admissions.fsu.edu/node/331"],["ヒューストン大学（留学生）","https://www.uh.edu/undergraduate-admissions/apply/international/international-freshman/international-freshman-process/index.php"],["米国国土安全保障省「Students and the Form I-20」","https://studyinthestates.dhs.gov/students/prepare/students-and-the-form-i-20"]];
const AP_ASK=`Subject: Question about my application – [Taro Yamada], Class of [2028]

Dear Coach [Smith],

I am getting ready to apply to [Sample University], and I have a few questions.

1. Which deadline should I use to apply?
2. Should I tell the admissions office that you are recruiting me?
3. Do I need SAT or ACT scores for admission or for a scholarship?
4. When will I know if I am admitted?
5. Who can answer questions about my Japanese transcripts?

Thank you for your help.

Sincerely,
[Taro Yamada]`;
VIEWS["g-apply"]=()=>`${gHead("進学ガイド｜大学への出願","アメリカの大学に、どうやって出願する？","コーチに誘われても、NCAAに登録しても、大学に合格したことにはなりません。自分で出願して、合格する必要があります。出願の順番、用意する書類、締め切りの種類をまとめました。")}
<h2 class="ab-h">コーチに誘われたら、もう合格？</h2>
${stP("合格ではありません。NCAAのガイドは、「NCAAの認定に、大学の合格はふくまれない。自分で出願して、合格しなければならない」と説明しています。手続きは3つに分かれていて、決める人もちがいます。")}
<table class="stack st-t"><thead><tr><th>手続き</th><th>決める人</th><th>決まること</th></tr></thead><tbody>
<tr><th scope="row">運動部の勧誘</th><td>コーチ</td><td>チームに入れたいか、奨学金を出すか</td></tr>
<tr><th scope="row">大学への出願</th><td>大学の入試の担当</td><td>学生として入学できるか</td></tr>
<tr><th scope="row">NCAAへの登録</th><td>NCAAの資格センター</td><td>試合に出られるか（D1・D2の全員と、D3の留学生）</td></tr></tbody></table>
${stP("たとえばアイビーリーグは、入学を認められるのは入試の担当だけで、コーチの口約束は合格ではない、とはっきり書いています。コーチが入試の担当に、応援していると伝えることはあります。")}
${fqR(["g-ivy","アイビーリーグなどの難関大学"],["g-reg","NCAAへの登録"],["g-suisen","スポーツ推薦のちがい"])}
<h2 class="ab-h">どこから出願する？</h2>
${stP("大学ごとの出願のサイトか、いくつもの大学にまとめて出願できる「Common App（コモンアップ）」を使います。大学によって使えるサイトがちがうので、大学の入試のページで確かめてください。Common Appのアカウントは、いつでも作れます。早めに作って、どんなことを聞かれるかを見ておくと安心です。")}
<h2 class="ab-h">何を用意する？</h2>
<table class="stack st-t"><thead><tr><th>用意するもの</th><th>気をつけること</th></tr></thead><tbody>
<tr><th scope="row">成績証明書</th><td>英語の訳がいります。訳せる人は大学ごとに決まっています。中学3年の成績を求める大学もあります</td></tr>
<tr><th scope="row">活動の一覧</th><td>部活動、大会の結果、委員会、アルバイト、家の手伝いなど</td></tr>
<tr><th scope="row">エッセイ</th><td>自分のことを書く英語の作文。いるかどうかと長さは、大学ごとに確かめる</td></tr>
<tr><th scope="row">推薦状</th><td>学校の先生やコーチに書いてもらう。何通いるかは大学ごとにちがう</td></tr>
<tr><th scope="row">英語の試験</th><td>TOEFL、IELTS、Duolingoなど。最低点は大学ごとにちがう</td></tr>
<tr><th scope="row">SAT・ACT</th><td>NCAAの資格にはいりません。大学の合格や奨学金に必要なことがある</td></tr>
<tr><th scope="row">出願料</th><td>下の表の3つの大学では30〜90ドル</td></tr></tbody></table>
${stP("アメリカの高校は4年制なので、3年制の日本の高校の成績だけでは、1年分足りないと見られることがあります。ジョージア工科大学は、4年より短い高校の人に、4年目の分の成績も出すように求めています。合格のあと、入学の前に出してもかまいません。フロリダ州立大学のように、成績を外部の評価会社に見てもらう大学もあります。")}
${fqR(["g-engup","英語が足りないとき"],["g-teach","先生が書く推薦状の見本"],["g-eng","大学ごとの英語の点数"],["g-elig","NCAAの成績の条件"])}
<h2 class="ab-h">締め切りには、種類がある？</h2>
${stP("あります。特に、合格したら必ず入学する約束の「Early Decision」には注意してください。")}
<table class="stack st-t"><thead><tr><th>種類</th><th>出願の時期</th><th>合格したら</th></tr></thead><tbody>
<tr><th scope="row"><span lang="en">Early Decision</span></th><td>11月ごろ。1校だけ</td><td>必ず入学する約束</td></tr>
<tr><th scope="row"><span lang="en">Early Action</span></th><td>早めに出す</td><td>入学するかは、ふつう5月1日までに決める</td></tr>
<tr><th scope="row"><span lang="en">Regular Decision</span></th><td>上の2つより遅い</td><td>入学するかを、あとで決められる</td></tr>
<tr><th scope="row"><span lang="en">Rolling</span></th><td>大学が決めた期間のあいだ</td><td>返事の期限は、大学ごとに確かめる</td></tr></tbody></table>
${stP("Early Decisionで合格すると、ほかの大学の奨学金と比べられません。コーチにすすめられても、費用の見通しが立つまで、家族とよく相談してください。留学生は使えない大学もあります。")}
<h2 class="ab-h">締め切りと出願料の例</h2>
${stP("2027年の秋に入学する留学生の、出願の締め切りです。年を書いていない日付は、大学のページにも年がありません。大学によって、半年近くちがいます。")}
<table class="stack st-t"><thead><tr><th>大学の例</th><th>締め切り</th><th>出願料</th></tr></thead><tbody>
<tr><th scope="row">ジョージア工科大学</th><td>Early Action 2026年11月2日、Regular Decision 2027年1月6日</td><td>85ドル</td></tr>
<tr><th scope="row">コロラド大学ボルダー校</th><td>Early Action 11月15日、Regular Decision 1月15日</td><td>読んだページには書かれていません</td></tr>
<tr><th scope="row">フロリダ州立大学</th><td>Regular Decision 12月1日、Rolling 3月1日。Early Decisionは留学生は使えません</td><td>30ドル（Common Appからは、ほかに5ドル）</td></tr>
<tr><th scope="row">ヒューストン大学</th><td>2027年5月3日</td><td>90ドル</td></tr></tbody></table>
${stP("締め切りの時刻が、アメリカの時刻か日本の時刻かは、大学の案内で確かめてください。時差があるので、何日か前に出しておくと安心です。書類や点数の締め切りは、出願の締め切りと別の日になっていることもあります。")}
${fqR(["l-time","アメリカの時差"],["m-calc","費用の計算"])}
<h2 class="ab-h">合格したら、次は？</h2>
<table class="stack st-t"><thead><tr><th>順番</th><th>すること</th></tr></thead><tbody>
<tr><th scope="row">1 お金の証明</th><td>入学すると返事をして、学費と生活費を払えることの証明を出す。例：ヒューストン大学は、43,110ドル以上の銀行の残高の証明（6か月以内のもの）</td></tr>
<tr><th scope="row">2 I-20</th><td>大学の留学生担当から、I-20という書類を受け取る</td></tr>
<tr><th scope="row">3 学生ビザ</th><td>SEVISの費用を払い、学生ビザを申請する</td></tr>
<tr><th scope="row">4 最後の成績</th><td>高校を卒業したら、最後の成績証明と卒業証明を、大学とNCAAの両方に送る</td></tr></tbody></table>
${fqR(["g-depart","合格してから渡米まで"],["g-visa","ビザ・お金"],["g-road","高1から渡米まで"],["g-care","けがと保険"])}
<h2 class="ab-h">コーチに、英語で聞くには？</h2>
${stP("コーチから誘いがあったら、どの締め切りで出すか、入試の担当に勧誘のことを伝えるか、SATやACTがいるか、合格がいつわかるか、日本の成績証明のことをだれに聞くかをたずねましょう。角かっこの中を書きかえてください。")}
${cmBox("出願について聞くメール",AP_ASK,"en")}
${fqR(["g-docs","英文の書類"],["g-choose","大学の選び方"],["g-mail","コーチへの英語のメール"],["g-video","動画とプロフィール"])}
<p class="cite nokp">出典：${AP_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。大学の名前は、ちがいを見せるための例で、勧めるものではありません。締め切りと金額は毎年変わるので、必ず大学の公式ページで確かめてください。英語のメールは、このサイトが考えたものです。</p>${gNext()}`;



const TE_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA「2026-27 Guide to International Academic Standards」","http://fs.ncaa.org/Docs/eligibility_center/International_Information/International_Guide.pdf"],["NCAA「Japan」（2026年9月）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/Japan.pdf"],["NCAA「Resources for High Schools」","https://www.ncaa.org/eligibility-center/resources-for-high-schools/"],["Common App「First-year students」","https://www.commonapp.org/apply/first-year-students"],["Common App「Recommender guide」","https://www.commonapp.org/counselors-and-recommenders/recommender-guide"]];
const TE_REC=`[Date]

To the Admissions Committee:

I am pleased to recommend [Taro Yamada] for admission to your university. I have taught [English] at [Sample High School] in [Osaka], Japan, for [ten] years, and I have been [Taro]'s [homeroom teacher and soccer coach] for [two] years.

[Taro] is a hard-working student. [Although the soccer team practices six days a week, he has never missed an assignment in my class.]

[Taro] is also a trusted member of our team. [As vice-captain, he helped first-year players who were having a hard time, and stayed after practice to talk with them.]

I believe [Taro] will do well in a new country, because [he asks for help when he needs it and keeps working until he understands].

Please contact me if you have any questions.

Sincerely,
[Hanako Suzuki]
[Teacher and soccer coach], [Sample High School]
[School email address]`;
VIEWS["g-teach"]=()=>`${gHead("進学ガイド｜先生・指導者の方へ","生徒に「アメリカで競技を続けたい」と言われたら","学校にしか出せない書類、先生が書く推薦状、部活動で気をつけることを、高校の先生と指導者の方に向けてまとめました。英語が得意でなくても、手伝えることがあります。")}
<h2 class="ab-h">先生には、何を頼まれる？</h2>
${stP("大きく分けて3つです。このうち成績と卒業の証明は、生徒が自分でメールで送っても受け付けられないので、学校の協力が欠かせません。")}
<table class="stack st-t"><thead><tr><th>頼まれること</th><th>いつ</th><th>送る先</th></tr></thead><tbody>
<tr><th scope="row">成績と卒業の証明</th><td>高校の途中と、卒業したあと</td><td>NCAAの資格センターと、出願する大学</td></tr>
<tr><th scope="row">推薦状</th><td>高校3年生の秋から冬が多い</td><td>出願する大学</td></tr>
<tr><th scope="row">試合の記録や動画</th><td>高校1年生から</td><td>生徒本人へ。生徒が大学のコーチに送る</td></tr></tbody></table>
<h2 class="ab-h">成績と卒業の証明は、どう送る？</h2>
${stP("NCAAのD1・D2の大学に入る生徒は、中学3年から高校3年までの成績と、高校の卒業の証明が必要です。日本語の書類と、一語ずつの英語の訳の両方を出します。")}
<ul class="ab-u"><li>学校のメールアドレスから、<span class='nw'>ec-processing@ncaa.org</span> に送る。Gmailなどからでは、受け付けられないことがある</li><li>PDFで、パスワードをつけずに添付する</li><li>件名に、生徒の名前（ローマ字）とNCAA IDを書く</li><li>成績のつけ方（何段階で、どこから合格か）の説明を、求められることがある</li><li>1つしかない原本は送らない。送った書類は返ってこない</li></ul>
${stP("英語の訳は、大学の語学の先生か、資格のある翻訳者に頼むようすすめられています。生徒の家族や、入る予定の大学の運動部の人は訳せません。学校が発行する英語の成績証明書を、訳として使えるかどうかは、NCAAの資料に書かれていないので、NCAAか大学に確かめてください。","中学校と高校が別のときは、中学3年の成績を中学校に頼む必要があります。早めに準備するよう、生徒に伝えてください。")}
${fqR(["g-reg","NCAAへの登録（生徒に渡されるお願いの文）"],["g-elig","成績の条件"])}
<h2 class="ab-h">推薦状は、何を書く？</h2>
${stP("推薦状がいるかどうか、だれが何通書くかは、大学ごとに決まっています。先生だけでなく、部活動の指導者に頼める大学もあります。Common Appという出願のサイトでは、生徒が先生を招待してから、先生が自分のアカウントを作って出します。","競技の成績だけでなく、授業での様子や、まわりの人との関わりが伝わる出来事を1つか2つ書くと、人がらが伝わります。下の見本の角かっこの中を書きかえてください。")}
${cmBox("推薦状の見本（英語）",TE_REC,"en")}
<ul class="ab-u"><li>事実だけを書く。順位や記録は、確かめてから書く</li><li>病気や家庭の事情は、本人と保護者の了解なしに書かない</li><li>学校の用紙と、学校のメールアドレスを使う</li></ul>
<h2 class="ab-h">部活動や大会で、気をつけることは？</h2>
${stP("NCAAは、選手がプロのような扱いを受けていないかを審査します。次のことは、審査で聞かれます。すべてが禁止というわけではありませんが、内容によっては、出られる期間がへることがあります。")}
<ul class="ab-u"><li>大会で賞金を受け取った</li><li>プロのチームと契約した、練習や試験に参加した</li><li>プロの選手といっしょに試合に出た</li><li>代理人（エージェント）と書面で契約した</li><li>競技をすることで、お金や特別な扱いを受けた</li><li>高校を卒業したあと、大学に入らずに試合に出つづけた</li></ul>
${stP("こうした話が来たら、返事をする前に、NCAAか、志望する大学の担当者に確かめるよう、生徒と保護者に伝えてください。大会の名前、日付、結果、チームの名前を記録しておくと、登録のときに役に立ちます。")}
${fqR(["g-elig","アマチュア資格のくわしい説明"],["g-parent","保護者の方へ"])}
<h2 class="ab-h">学年ごとに、手伝えること</h2>
<table class="stack st-t"><thead><tr><th>学年</th><th>生徒がすること</th><th>先生ができること</th></tr></thead><tbody>
<tr><th scope="row">高校1年生</th><td>成績と英語の勉強を始める。試合の記録を残す</td><td>試合の動画をとる場所や時間を用意する</td></tr>
<tr><th scope="row">高校2年生</th><td>大学のコーチにメールを送る。NCAAに登録する</td><td>英語のメールやプロフィールの記録に、まちがいがないかを見る</td></tr>
<tr><th scope="row">高校3年生</th><td>大学に出願する</td><td>推薦状を書く。成績の証明を送る</td></tr>
<tr><th scope="row">卒業したあと</th><td>4月1日から、NCAAの最後の審査を申しこむ。学生ビザをとり、多くは8月に入学する</td><td>卒業の証明と、最後の成績を送る</td></tr></tbody></table>
${fqR(["g-road","高1から渡米まで"],["g-video","動画とプロフィール"],["g-apply","大学への出願"])}
<h2 class="ab-h">生徒を守るために</h2>
<ul class="ab-u"><li>「必ず奨学金がとれる」とうたう業者の話は、その場で決めさせず、保護者といっしょに確かめる</li><li>試合の動画を生徒に渡すときは、ほかの選手や相手の学校の了解をどうとるかを、学校で決めておく</li><li>大学のコーチとのやりとりは、保護者も知っている形にする</li><li>成績や連絡先を、本人と保護者の了解なしに、ほかの人に渡さない</li></ul>
${fqR(["g-docs","英文の書類"],["g-drug","薬とサプリ"],["g-compare","日本の大学とくらべる"],["g-major","スポーツを学ぶ"],["g-camp","短期留学・キャンプ"],["g-agent","エージェントは必要？"],["g-start","はじめての方へ"])}
<p class="cite nokp">出典：${TE_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。推薦状の見本、学年ごとの表、「生徒を守るために」は、このサイトが考えたものです。</p>${gNext()}`;



const CH_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["米国国土安全保障省「The Basics of School Accreditation」","https://studyinthestates.dhs.gov/schools/apply/the-basics-of-school-accreditation"],["同「School Search」","https://studyinthestates.dhs.gov/school-search"],["米国教育省「College Scorecard Glossary」","https://collegescorecard.ed.gov/data/glossary/"],["NCAA「Membership Directory」","https://www.ncaa.org/about-us/membership-directory"]];
const CH_Q=`Dear Coach [Last name],

Thank you for your interest in me. Before I decide, I would like to ask a few questions.

1. How do you see my role on the team in my first year?
2. What does a normal week look like during the season and in the off-season?
3. How much would the scholarship cover, and for how many years? What do I need to do to have it renewed?
4. What happens to my scholarship if I am injured?
5. Who pays for medical care and insurance if I get injured in practice or a game?
6. What academic support do athletes receive? Do you have support for international students?
7. How many players on your team finish their degrees?

Thank you for your time.

Sincerely,
[Taro Yamada]`;
const CH_M=`【大学をくらべるメモ】
大学の名前：
区分（D1・D2・D3・NAIA・短大）：
学びたい専攻があるか：
英語の点数の条件：
1年間の費用の合計：
奨学金の額と、何年分か：
自分で払う額：
チームの人数と、自分と同じポジションの人数：
コーチからの返事（日付と内容）：
留学生を手伝う担当の人：
気になること・まだ聞いていないこと：`;
VIEWS["g-choose"]=()=>`${gHead("進学ガイド｜大学の選び方","アメリカの大学は、どうやって選ぶ？","競技の強さだけで選ぶと、入ってから困ることがあります。勉強、お金、チーム、暮らしを同じ表でくらべて、志望校をしぼる方法をまとめました。")}
<h2 class="ab-h">何をくらべる？</h2>
${stP("次の5つを、どの大学についても同じように調べます。1つでも合わないと、入学や生活が難しくなるものから並べました。")}
<table class="stack st-t"><thead><tr><th>くらべること</th><th>確かめること</th><th>どこで見る</th></tr></thead><tbody>
<tr><th scope="row">入れるか</th><td>英語の点数、高校の成績、出願の締め切り</td><td>大学の留学生向けの入学案内</td></tr>
<tr><th scope="row">払えるか</th><td>1年間の費用の合計から、奨学金を引いた額</td><td>大学の「Cost of Attendance」のページ</td></tr>
<tr><th scope="row">学べるか</th><td>学びたい専攻があるか。練習と授業が両立できるか</td><td>大学の専攻の一覧と、コーチへの質問</td></tr>
<tr><th scope="row">試合に出られそうか</th><td>チームの人数、同じポジションの人数と学年</td><td>運動部の公式サイトの選手名簿（Roster）</td></tr>
<tr><th scope="row">暮らせるか</th><td>寮、食事、気候、空港からの行き方、留学生の担当</td><td>大学の公式サイト、オンラインの見学</td></tr></tbody></table>
${fqR(["g-eng","大学ごとの英語の点数"],["m-cost","大学ごとの学費"],["m-calc","自分で払う額を計算する"])}
<h2 class="ab-h">どうやって、しぼっていく？</h2>
<ol class="ab-u ch-o"><li><b>区分を決めすぎない。</b>D1だけでなく、D2・D3・NAIA・短大も見る。奨学金の出し方も、成績の条件もちがう</li><li><b>費用と英語で、行けない大学を外す。</b>競技がうまくても、ここが合わないと入れないので、先に見る</li><li><b>名簿を見て、チームをえらぶ。</b>自分の記録やポジションと、今の選手をくらべる</li><li><b>コーチにメールを送る。</b>返事の速さや中身も、くらべる材料になる</li><li><b>残った大学を、下のメモで横に並べる。</b>わからない所を質問する</li></ol>
${fqR(["g-ivy","アイビーリーグなどの難関大学"],["g-div","区分のちがい"],["sp","種目ごとの大学と選手"],["g-mail","コーチへのメール"])}
${cmBox("大学をくらべるメモ",CH_M,"ja")}
<h2 class="ab-h">留学生を受け入れられる大学か、確かめる</h2>
${stP("学生ビザ（F-1）で通えるのは、アメリカ政府の留学生の制度（SEVP）の認定を受けた学校です。国土安全保障省のサイトで、学校の名前から検索できます。","もう1つ、学校の教育の質を外の団体が確かめる「accreditation（適格認定）」があります。SEVPの認定とは別のもので、これがない大学の学位は、その後の進学や仕事で認められないことがあります。大学の公式サイトで「accreditation」を探して、確かめてください。")}
<p class="cite nokp">調べる場所：<a href="https://studyinthestates.dhs.gov/school-search" target="_blank" rel="noopener">国土安全保障省 School Search</a>／<a href="https://ope.ed.gov/dapip/" target="_blank" rel="noopener">米国教育省 認定校のデータベース（DAPIP）</a>／<a href="https://www.ncaa.org/about-us/membership-directory" target="_blank" rel="noopener">NCAA 加盟校の一覧</a></p>
<h2 class="ab-h">アメリカの大学検索サイトの、費用の数字に注意</h2>
${stP("アメリカ政府の「College Scorecard」では、大学ごとの卒業率や費用を見られます。ただし「平均の年間の費用（Average Annual Cost）」は、政府の援助を受けた学生が、奨学金などを引いたあとに払う額です。州立大学では、その州に住む学生だけの数字です。","留学生は政府の援助を受けられないので、この額は当てはまりません。大学の留学生向けのページにある、1年間の費用の合計を見てください。")}
<h2 class="ab-h">コーチに、何を聞く？</h2>
${stP("NCAAは、コーチに聞くとよいこととして、試合に出る機会、チームに使う時間、けがの治療と費用、奨学金の更新、勉強の手伝い、卒業への支え、心の相談などをあげています。それをもとに、英語の質問の例文を作りました。全部を一度に送らず、知りたいものを選んでください。")}
${cmBox("コーチに聞く質問の例文（英語）",CH_Q,"en")}
<p class="body">日本語の意味は、次のとおりです。</p>
<ul class="ab-u"><li>1年目に、チームでどんな役割になると考えていますか</li><li>シーズン中とシーズン外の、ふつうの1週間を教えてください</li><li>奨学金はどこまで出て、何年分ですか。続けてもらうには、何が必要ですか</li><li>けがをしたら、奨学金はどうなりますか</li><li>練習や試合でけがをしたとき、治療費と保険はだれが払いますか</li><li>選手への勉強の手伝いと、留学生への手伝いはありますか</li><li>チームの選手のうち、何人が大学を卒業しますか</li></ul>
${fqR(["g-cal","コーチが返事をできる日"],["g-video","動画とプロフィール"])}
<h2 class="ab-h">大学の入試の担当には、何を聞く？</h2>
${stP("NCAAの資格の審査に通っても、大学に合格したことにはなりません。コーチとは別に、入試の担当にも確かめます。")}
<ul class="ab-u"><li>留学生の入学の条件と、締め切り</li><li>1年間の費用の合計と、留学生が受けられる奨学金</li><li>運動部の選手の卒業率と、ほかの学生の卒業率</li><li>寮に入れるか。休みの間も住めるか</li><li>日本の高校の成績証明書を、どう送るか</li></ul>
${fqR(["g-docs","英文の書類"],["g-apply","大学への出願"],["g-reg","NCAAへの登録"])}
<h2 class="ab-h">決める前に、もう一度</h2>
<ul class="ab-u"><li>奨学金の書面で、何が入っていて、何が入っていないかを見る。1年ごとの約束か、何年分かの約束かも書いてある</li><li>D1・D2の奨学金の書面に署名できるのは、1校だけ。署名すると、奨学金を出すほかのNCAAの大学は連絡できなくなる</li><li>D1・D2の大学が奨学金を減らす、続けない、取り消すときは、7月1日までに書面で知らせることになっている</li><li>コーチがほかの大学に移っても、その大学で学びたいかを考える</li><li>現地に行けないときは、オンラインの見学を使い、在学中の選手に話を聞けるかをコーチにたずねる</li></ul>
${fqR(["g-visit","大学の見学"],["g-area","地域と気候"],["g-engup","英語が足りないとき"],["g-call","コーチとの面談"],["m-save","費用をおさえる"],["g-offer","オファーと署名"],["g-major","スポーツを学ぶ"],["g-life","寮と生活"],["g-trouble","うまくいかないとき"],["m-aid","奨学金のしくみ"],["m-jpaid","日本の奨学金"],["g-parent","保護者が確かめること"],["g-week","選手の1週間"])}
<p class="cite nokp">出典：${CH_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。しぼり方の順番、くらべるメモ、質問の例文は、このサイトが作ったものです。</p>${gNext()}`;



const TR_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["リンデンウッド大学 規則担当「Tryouts」（D1）","https://lindenwoodlions.com/sports/2024/12/11/tryouts-home-page-compliance.aspx"],["ノバサウスイースタン大学「Tryout Information」（D2、2026年5月）","https://nsusharks.com/sports/2026/5/21/tryout-information.aspx"],["ウースター大学「Prospective Student-Athletes」（D3、2025年6月）","https://woosterathletics.com/sports/2025/6/24/compliance-prospective-student-athletes.aspx"],["ジョージア大学 規則担当「NCAA Bylaws Concerning Camps」","https://compliance.sports.uga.edu/camps/ncaa-bylaws-concerning-camps/"],["NAIA「Official Handbook 2025-26」（49ページ）","https://www.naia.org/wp-content/uploads/2026/05/2025_Official_Handbook.pdf"],["NJCAA「Handbook：Bylaws 2026-27」（53〜54ページ）","https://ardor-prod-media.s3.us-east-2.amazonaws.com/files/404933495157163011/6b815aea7cf842719e5deeefd7dc9310-NJCAA-Handbook---Bylaws---2026-27-9-9-26.pdf"]];
const TR_M=`Subject: [2028] [Midfielder] from Japan – question about tryouts

Dear Coach [Last name],

My name is [Taro Yamada]. I am a [midfielder] at [Sample High School] in [Osaka], Japan, and I will graduate in March [2028].

I plan to be in the United States from [August 1] to [August 10], [2027]. Do you hold tryouts or camps that a high school student from Japan can attend during that time? If so, could you tell me what I need to prepare, such as a medical examination?

If I cannot attend in person, I would be happy to send you more video.

My highlight video: [link]

Thank you for your time.

Sincerely,
[Taro Yamada]`;
VIEWS["g-tryout"]=()=>`${gHead("進学ガイド｜トライアウト・キャンプ","アメリカの大学に、トライアウトはある？","あります。ただし、高校生が参加できるかどうかは、大学の区分でちがいます。トライアウト、キャンプ、ウォークオンのちがいと、日本から行く前に確かめることをまとめました。")}
<h2 class="ab-h">高校生は、トライアウトを受けられる？</h2>
${stP("ここでいうトライアウトは、大学のコーチの前で実際にプレーして、力を見てもらうことです。NCAAのD1とD3では、大学が高校生にさせることは、原則としてできません。D2と、NAIA、短大ではできますが、回数や時間に決まりがあります。")}
<table class="stack st-t"><thead><tr><th>区分</th><th>高校生のトライアウト</th><th>おもな決まり</th></tr></thead><tbody>
<tr><th scope="row">D1</th><td>原則できない</td><td>高校生に、競技の力を見るための運動をさせてはいけない</td></tr>
<tr><th scope="row">D2</th><td>できる</td><td>高校2年生の6月15日から。高校にいる間は、1つの大学の1種目につき1回、2時間まで（ゴルフは5時間まで）。1年以内の健康診断が必要</td></tr>
<tr><th scope="row">D3</th><td>原則できない</td><td>練習への参加や体力テストも、トライアウトにあたる</td></tr>
<tr><th scope="row">NAIA</th><td>できる</td><td>1つの大学につき2日まで。大学によっては行っていない</td></tr>
<tr><th scope="row">短大（NJCAA）</th><td>できる</td><td>高校2年生を終えてから。1年に1回、2時間まで。13か月以内の健康診断が必要。場所は大学か、ふだん使う会場だけ</td></tr></tbody></table>
<p class="mut2">D1とD3にも、細かい例外があります。D2の数字は、D2の大学1校の規則担当の説明によります。参加する前に、その大学に確かめてください。</p>
${fqR(["g-div","区分のちがい"],["g-naia","NAIA"],["g-juco","短大から行く"])}
<h2 class="ab-h">大学のキャンプは、トライアウトとどうちがう？</h2>
${stP("キャンプ（camp・clinic）は、大学のコーチなどが開く練習会で、ふつうは参加費がかかります。NCAAは、できれば強いチームで試合をしたり、キャンプやショーケースに参加したりして、見てもらう機会を作るようすすめています。")}
<ul class="ab-u"><li>大学が開くキャンプは、だれでも申しこめる形でなければならない。人数・年齢・学年・性別で分けることはできる</li><li>競技がうまいからという理由で、高校生の参加費を無料にしたり、安くしたりしてはいけない</li><li>キャンプに呼ばれただけでは、スカウトされたことにはならない。NCAAの説明では「リクルートされた」とは、コーチが大学の外で会いに来た、大学がお金を出して見学に招いた、D1・D2の大学が奨学金などの書面のオファーを出した、のどれかがあったこと</li></ul>
${fqR(["g-suisen","スカウトされてから入学まで"],["g-cal","コーチと連絡できる日"])}
<h2 class="ab-h">入学してから受けるトライアウトもある</h2>
${stP("スカウトされずに入学し、チームに加わる選手を、ウォークオン（Walk-On）といいます。大学に入ったあとの学生を対象に、トライアウトを開くチームがあります。開くかどうか、何人とるかは、チームごとにちがいます。","合格できる保証はありません。運動部の奨学金もふつうは出ないので、競技ができなくても通いたい大学かを、先に考えてください。D1・D2では、ウォークオンの選手もNCAAへの登録と資格の審査が必要です。")}
${fqR(["g-reg","NCAAへの登録"],["g-choose","大学の選び方"],["m-calc","自分で払う額を計算する"])}
<h2 class="ab-h">日本から行く前に、コーチに聞く</h2>
${stP("日本からの旅費は大きいので、まず動画を送り、関心があると言われてから考えるのが安全です。行く日が決まっているときは、下のようなメールで、参加できるものがあるかを聞けます。")}
${cmBox("トライアウトやキャンプについて聞くメール（英語）",TR_M,"en")}
<ul class="ab-u"><li>健康診断の書類は、どの用紙で、いつまでに出すか（英語で書いてもらう必要があるか）</li><li>けがをしたとき、治療費はだれが払うか。海外旅行保険が、競技中のけがに使えるか</li><li>交通費と宿泊費はだれが払うか。NAIAと短大では、大学は原則として払えない</li><li>入国の手続き（ESTAやビザ）は、どれが必要か。目的によって変わるので、アメリカ大使館の案内で確かめる</li></ul>
${fqR(["g-camp","短期留学・キャンプ"],["g-video","動画の作り方"],["g-mail","はじめて送るメール"],["g-care","けがと保険"])}
<h2 class="ab-h">日本で開かれるセレクションに、申しこむ前に</h2>
${stP("留学の会社などが、日本で「セレクション」や「ショーケース」を開くことがあります。大学が開くトライアウトとは別のものです。お金を払う前に、次のことを書面で確かめてください。")}
<ul class="ab-u"><li>だれが開いているか。来るコーチの名前と大学は、決まっているか</li><li>参加費のほかに、あとからかかるお金はあるか。返金の条件は何か</li><li>合格すると、何が決まるのか。大学の合格や奨学金を決められるのは、大学だけ</li><li>とった動画や成績を、だれに渡すのか</li></ul>
${stP("プロのチームの練習やテストに参加したことは、NCAAの審査で聞かれます。参加した日、チームの名前、受け取ったお金を記録しておいてください。")}
${fqR(["g-visit","大学の見学"],["g-call","コーチとの面談"],["g-late","卒業後・社会人から"],["g-agent","エージェントは必要？"],["g-elig","アマチュア資格"],["g-parent","保護者の方へ"])}
<p class="cite nokp">出典：${TR_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。NCAAの規則の原文は確かめられなかったので、D1・D2・D3とキャンプの決まりは、大学の規則担当の説明によります。メールの例文と、行く前・申しこむ前に確かめることは、このサイトが作ったものです。</p>${gNext()}`;



const JA_SRC=[["JASSO「2027年度 海外留学支援制度（学部学位取得型）募集要項」","https://www.jasso.go.jp/ryugaku/scholarship_a/gakubu/__icsFiles/afieldfile/2026/07/15/2027g_youkou_kojin.pdf"],["JASSO「第二種奨学金（海外）」の申込資格","https://www.jasso.go.jp/shogakukin/about/kaigai/2shu_kaigai/yoyaku/shikaku_daigaku.html"],["柳井正財団「応募要項」","https://www.yanaitadashi-foundation.or.jp/application/"],["笹川平和財団「笹川奨学金 応募について」","https://scholarship.spf.org/application-guide/"],["同 募集要項","https://scholarship.spf.org/wp-content/themes/sasakawa_2405/pdf/document/application-guide.pdf"],["孫正義育英財団「募集要項」","https://masason-foundation.org/requirements/"],["東京都「都立高校等海外大学進学支援制度」","https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052908"],["日本政策金融公庫「教育一般貸付」","https://www.jfc.go.jp/n/finance/search/ippan.html"],["NCAA「Summary of NCAA Regulations 2025-26」D2","https://ncaaorg.s3.amazonaws.com/compliance/d2/2025-26/2025-26D2Comp_SummaryofNCAARegulations.pdf"],["同 D3","https://ncaaorg.s3.amazonaws.com/compliance/d3/2025-26/2025-26D3Comp_SummaryofNCAARegulations.pdf"]];
VIEWS["m-jpaid"]=()=>`${gHead("お金｜日本の奨学金","日本の奨学金で、アメリカの大学に行ける？","行けます。運動部の奨学金が出ない、または一部だけのとき、日本の奨学金や教育ローンで足りない分をおぎなう方法があります。ただし、大学に合格する前に締め切られるものが多いので、高校3年生の夏までに調べておきましょう。")}
<h2 class="ab-h">返さなくてよい奨学金には、何がある？</h2>
${stP("海外の大学の学部に4年間通う人が応募できる、おもな例です。どれも選考があり、希望した人が全員もらえるわけではありません。")}
<table class="stack st-t"><thead><tr><th>名前</th><th>応募できる人</th><th>出るお金</th></tr></thead><tbody>
<tr><th scope="row">JASSO 海外留学支援制度（学部学位取得型）</th><td>日本国籍か永住の許可がある人。高校の評定平均3.7以上、TOEFL iBT 80点（2026年1月21日からの新しい点数では4.0）以上かIELTS 6.0以上。家計の所得2,000万円以下。2026年度の採用は140人</td><td>アメリカは月35万2,000円（2026年度の額）。原則4年間</td></tr>
<tr><th scope="row">柳井正財団</th><td>日本国籍で、原則20歳以下。家計の所得2,700万円以下。アメリカでは、おおむね上位50校に入る大学が対象。学校の推薦がいらない「合格型」と、推薦で応募する「予約型」がある。それぞれ年に20人ほど</td><td>アメリカは年11万5,000ドルまで</td></tr>
<tr><th scope="row">笹川奨学金（笹川平和財団）</th><td>日本国籍。所得の制限はない。財団が決めた大学だけが対象（アメリカは42校）</td><td>授業料、寮費と食費、健康保険料に加えて、アメリカは年1万5,000ドル</td></tr>
<tr><th scope="row">孫正義育英財団</th><td>22歳以下で、大会の入賞や研究などの実績がある人。財団生は30人ほど</td><td>必要と認められた額。海外留学の費用もふくむ</td></tr>
<tr><th scope="row">東京都の制度（自治体の例）</th><td>都立高校などの生徒と、卒業して3年以内の人。世界のランキングで100位以内の大学など。10人ほど</td><td>授業料から130万円を引いた額の全部か半分。年800万円まで</td></tr></tbody></table>
<p class="mut2">ここにのせたのは一部です。すすめる順ではありません。住んでいる都道府県や市区町村、通っている高校にも制度があるかを、学校の先生に聞いてください。</p>
<h2 class="ab-h">いつ応募する？</h2>
${stP("2027年に入学する人の日程です。2028年から先に入学する人は、同じころに募集があるとはかぎらないので、入学の1年半前から公式サイトを見てください。")}
<table class="stack st-t"><thead><tr><th>名前</th><th>2027年に入学する人の応募</th><th>大学の合格は</th></tr></thead><tbody>
<tr><th scope="row">東京都の制度</th><td>2026年7月1日〜8月19日（受付は終了）</td><td>合格の前に応募</td></tr>
<tr><th scope="row">笹川奨学金（秋）</th><td>2026年7月17日〜8月17日（受付は終了）</td><td>出願の前に応募</td></tr>
<tr><th scope="row">JASSO</th><td>2026年9月1日〜10月1日（先に、9月24日までの登録が必要。受付は終了）</td><td>合格の前に応募</td></tr>
<tr><th scope="row">柳井正財団（合格型）</th><td>2026年12月3日〜2027年1月7日16時</td><td>応募のあと、4月2日正午までに合格した大学を登録</td></tr>
<tr><th scope="row">笹川奨学金（春）</th><td>A日程：2026年12月17日〜2027年2月8日正午<br>B日程：2027年3月18日〜4月3日15時</td><td>合格してから応募</td></tr>
<tr><th scope="row">孫正義育英財団</th><td>2027年1月15日〜3月2日10時</td><td>要項に説明がない</td></tr></tbody></table>
${fqR(["g-road","高1から渡米まで"],["g-apply","大学への出願"],["g-eng","英語の点数"])}
<h2 class="ab-h">スポーツで行く人が、先に見ておくこと</h2>
<ul class="ab-u"><li><b>行きたい大学は対象か</b>：対象の大学が決まっている奨学金では、コーチから声がかかった大学が入っていないことがある</li><li><b>短大から始めるとき</b>：JASSOの海外留学支援制度は、短大（コミュニティカレッジ）に入ってから4年制に編入する進み方は対象外。笹川奨学金も、編入する人は対象外</li><li><b>途中で大学を変えるとき</b>：同じ制度では、支援の途中で別の大学に移ることも、原則として認められない</li><li><b>専攻は自由か</b>：JASSOと笹川奨学金は、専攻の指定がない</li></ul>
${fqR(["g-juco","短大から行く"],["g-transfer","編入・単位"],["g-choose","大学の選び方"])}
<h2 class="ab-h">運動部の奨学金と、いっしょにもらえる？</h2>
${stP("日本の団体の決まりと、アメリカの大学の決まりの、両方を確かめる必要があります。どちらかに伝えないまま受け取ると、あとで返すことになったり、試合に出る資格に関わったりするおそれがあります。")}
<table class="stack st-t"><thead><tr><th>確かめる相手</th><th>決まり</th></tr></thead><tbody>
<tr><th scope="row">JASSO</th><td>ほかの奨学金といっしょに受けてよい</td></tr>
<tr><th scope="row">柳井正財団</th><td>日本のほかの給付型奨学金とは、原則いっしょに受けられない。国や自治体の奨学金と、海外の給付型奨学金はよい</td></tr>
<tr><th scope="row">笹川奨学金</th><td>ほかの奨学金は、借りるものもふくめて、財団の承認がなければいっしょに受けられない。給付型は、その額が授業料より少ないときに、足りない分だけ受けられる</td></tr>
<tr><th scope="row">アメリカの大学</th><td>D2では、外の団体の奨学金に条件がある。D3では、家族以外から受けるお金を大学に報告する義務がある。どの区分でも、受け取る前に運動部の規則担当（compliance）に伝える</td></tr></tbody></table>
<p class="mut2">日本の団体の要項には、運動部の奨学金についての説明は見つかりませんでした。オファーをもらったら、金額と名前を伝えて、それぞれの団体に聞いてください。</p>
${fqR(["m-aid","運動部の奨学金のしくみ"],["g-parent","オファーが来たら、大学に聞くこと"])}
<h2 class="ab-h">借りる方法もある</h2>
<table class="stack st-t"><thead><tr><th>名前</th><th>借りる人</th><th>額</th><th>申しこみ</th></tr></thead><tbody>
<tr><th scope="row">JASSO 第二種奨学金（海外）</th><td>学生本人。卒業したあと、利子をつけて返す。成績と家計の基準がある</td><td>月2万〜12万円。入学のときに10万〜50万円を足せる</td><td>入学する前の年度の8月ごろから、高校を通して。期限は学校ごとにちがう。入学してから申しこむ方法もある</td></tr>
<tr><th scope="row">国の教育ローン（日本政策金融公庫）</th><td>おもに保護者。世帯の年収に上限がある（子ども1人なら790万円、海外留学の資金なら990万円まで）</td><td>海外留学は子ども1人につき450万円まで。利率は年4.60％（2026年11月の時点）。20年以内に返す</td><td>1年中いつでも。合格の前でもよい</td></tr></tbody></table>
${stP("JASSOの第二種奨学金は、入学したあとに振り込まれます。ビザの手続きや最初の学費には間に合わないので、その分は別に用意してください。借りる前に、毎月いくら、何年間返すのかを、家族で計算しておきましょう。")}
${fqR(["m-save","費用をおさえる"],["g-late","卒業後・社会人から"],["g-camp","短期留学・キャンプ"],["m-calc","自分で払う額を計算する"],["m-cost","大学ごとの学費"],["g-visa","ビザ・お金"])}
<p class="cite nokp">出典：${JA_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。金額や日程は年度ごとに変わります。応募の前に、必ず公式の要項で確かめてください。</p>${gNext()}`;



const HS_SRC=[["国土安全保障省「Grade 9 to Grade 12 Public Schools」","https://studyinthestates.dhs.gov/schools/get-started/grade-9-to-grade-12-public-schools"],["同「F-1 Kindergarten through Grade 12」","https://studyinthestates.dhs.gov/guide/f-1/f-1-kindergarten-through-grade-12"],["連邦規則 22 CFR 62.25（コーネル大学の法令サイト）","https://www.law.cornell.edu/cfr/text/22/62.25"],["テキサス州の連盟（UIL）","https://www.uiltexas.org/foreign-exchange-waiver"],["フロリダ州の連盟（FHSAA）「2026-27 Handbook」","https://s3.amazonaws.com/fhsaa.org/documents/2026/10/5/2627_handbook_digital.pdf"],["ウィスコンシン州の連盟（WIAA）「Bulletin」2026年9月","https://www.wiaawi.org/sites/default/files/2026-09/bulletin_vol-103_1_august-2026.pdf"],["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["文部科学省「高等学校学習指導要領解説 総則編」（2024年12月の改訂）","https://www.mext.go.jp/content/20250213-mxt_kyoiku01-100002620_1.pdf"]];
const HS_M=`Subject: Question about athletic eligibility for a student from Japan

Dear Athletic Director,

My name is [Taro Yamada]. I am a [first-year high school] student in [Osaka], Japan, and I am interested in attending your school from [August 2027] on an [F-1] visa.

Could you please tell me the following?

1. Would I be eligible to play varsity [soccer] in my first year? If not, could I play on the junior varsity team?
2. How many years could I play under your state association's rules?
3. Are your courses on the NCAA's list of approved core courses?
4. In what month and year would I be expected to graduate?

Thank you for your help.

Sincerely,
[Taro Yamada]`;
VIEWS["g-hs"]=()=>`${gHead("進学ガイド｜高校から行く","高校からアメリカに行って、スポーツはできる？","できます。ただし、ビザの種類で通える期間がちがい、学校の代表チームに出られるかは州ごとの決まりで変わります。大学でNCAAの選手になるときに関わることもまとめました。")}
<h2 class="ab-h">高校から行くのは、必要？</h2>
${stP("必要ではありません。日本の高校を卒業してから、アメリカの大学に入って選手になる道があります。このサイトの進学ガイドも、多くはその道を説明しています。高校から行くと、英語に早く慣れ、アメリカのコーチの近くでプレーできます。その分、費用がかかる年数が長くなり、卒業の時期や成績の数え方も変わります。")}
${fqR(["g-road","日本の高校から行くときの道のり"],["j-orgs","先輩の出身の高校・クラブ"])}
<h2 class="ab-h">どんな行き方がある？</h2>
<table class="stack st-t"><thead><tr><th>行き方</th><th>通える期間</th><th>おもな決まり</th></tr></thead><tbody>
<tr><th scope="row">私立の高校（F-1ビザ）</th><td>国の決まりでは、期間の上限がない</td><td>留学生を受け入れる認定（SEVP）を受けた学校だけ</td></tr>
<tr><th scope="row">公立の高校（F-1ビザ）</th><td>公立の高校をすべて合わせて12か月まで</td><td>税金の補助がない学費の全額を、ビザを申請する前に払う。公立の中学（8年生まで）には入れない。公立から私立には移れる</td></tr>
<tr><th scope="row">交換留学（J-1ビザ）</th><td>1学期か2学期</td><td>始まる日に15歳から18歳6か月まで。前にF-1かJ-1でアメリカの学校に通った人は使えない。競技の力で受け入れ先を決めてはいけない</td></tr></tbody></table>
${stP("交換留学は、文化と教育の交流のための制度です。スポーツをするために学校を選ぶ方法としては使えません。運動部に入るには、受け入れる学区と、州の連盟の許可が必要です。")}
<h2 class="ab-h">学校の代表チームに出られる？</h2>
${stP("高校の運動部には、代表チーム（varsity）と、その下のチーム（junior varsityなど）があります。留学生が代表チームに出られるかは、州の連盟が決めていて、全国で同じ決まりはありません。2026-27年度の3つの州の例です。")}
<table class="stack st-t"><thead><tr><th>州</th><th>留学生の決まり（2026-27年度）</th></tr></thead><tbody>
<tr><th scope="row">テキサス</th><td>交換留学生が代表チームに出るための特別な許可が、この年度からなくなった。下のチームには出られる</td></tr>
<tr><th scope="row">フロリダ</th><td>交換留学（J-1）は1年まで。F-1の学生も、連盟への登録が毎年必要。競技のために勧誘されて入った人は出られない。コーチの家にホームステイしてはいけない</td></tr>
<tr><th scope="row">ウィスコンシン</th><td>条件に合う交換留学生は、学校が申請すれば1年間出られる。それ以外の留学生は、下のチームだけになることがある</td></tr></tbody></table>
<p class="mut2">州の連盟に入っていない私立の学校もあり、決まりがちがいます。決まりは毎年変わるので、入学を決める前に、必ずその学校に確かめてください。</p>
<h2 class="ab-h">大学でNCAAの選手になるときの注意</h2>
<ul class="ab-u"><li><b>日本の成績も見られる</b>：NCAAのD1・D2は、中3から高校卒業までの成績を審査する。日本の中学・高校の成績と、その英訳も必要になる</li><li><b>科目は学校の一覧で確かめる</b>：アメリカの高校の授業は、NCAAが認めたコア科目の一覧にあるものだけが数えられる</li><li><b>学年をやり直すとき</b>：D1で数えられるのは、中3の始まりから続けて4年間（8学期）にとった科目だけ。学年を下げて入り、卒業がおくれると、最後の年の科目は使えない</li><li><b>高3になる前に10科目</b>：D1では、7学期目までに、16のコア科目のうち10科目を終えていなければならない。海外の成績だけの人にはない決まりなので、アメリカの高校に通うと当てはまることがある</li><li><b>19歳の誕生日</b>：D1・D2では、試合に出られる5年間が、19歳の誕生日のあとの年度から動き始める。卒業がおくれるほど、短くなることがある</li></ul>
${fqR(["g-elig","成績と出場資格"],["me-years","残りの出場期間を調べる"],["g-reg","NCAAへの登録"])}
<h2 class="ab-h">日本の高校に、もどれる？</h2>
${stP("日本の高校に入学してから、校長の許可を受けて留学すると、アメリカの高校で学んだことを、36単位まで日本の高校の単位として認めてもらえます。いつも36単位が認められるわけではなく、必ず学ぶ科目は別に必要です。留学の前に、もどったときの学年と、卒業の時期を、担任の先生に確かめてください。")}
${fqR(["g-teach","先生・指導者の方へ"])}
<h2 class="ab-h">学校を決める前に、聞くこと</h2>
<ul class="ab-u"><li>1年目から代表チームに出られるか。出られる年数は何年か</li><li>何年生に入り、何年何月に卒業するか</li><li>授業がNCAAのコア科目に認められているか</li><li>学費、寮、保険、遠征費をふくめて、1年でいくらかかるか</li><li>けがをしたとき、だれが病院に連れていき、費用はだれが払うか</li><li>寮やホームステイの大人は、だれが選び、困ったときはだれに連絡できるか</li></ul>
${cmBox("高校の運動部の責任者に聞くメール（英語）",HS_M,"en")}
${stP("高校を紹介する会社を使うときは、「代表チームに必ず出られる」「大学の奨学金がもらえる」という約束をそのまま信じないでください。決めるのは、州の連盟と大学です。")}
${fqR(["g-camp","短期留学・キャンプ"],["g-agent","エージェントは必要？"],["g-care","けがと保険"],["g-parent","保護者の方へ"])}
<p class="cite nokp">出典：${HS_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。メールの例文と、学校に聞くことは、このサイトが作ったものです。</p>${gNext()}`;



const AF_SRC=[["NCAA「Estimated Probability of Competing in College Athletics」（2026年3月更新）","https://ncaaorg.s3.amazonaws.com/research/pro_beyond/RES_ProbabilityBeyondHSFiguresMethod.pdf"],["NCAA「Trends in NCAA Division I Graduation Rates」（2025年11月）","https://ncaaorg.s3.amazonaws.com/research/gradrates/2025/2025D1RES_GSRTrends.pdf"],["NCAA「2026-27 Divisional Facts and Figures」","https://ncaaorg.s3.amazonaws.com/ncaa/common/2026-27_NCAADivisionalFactsandFigures.pdf"],["厚生労働省「大学等卒業・修了予定者の就職・採用活動時期について」","https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000184189_00002.html"],["政府「新卒就職・採用活動ガイドライン」（2026年12月15日）","https://www.mhlw.go.jp/content/11800000/001780983.pdf"],["文部科学省「大学院への入学資格」","https://www.mext.go.jp/a_menu/koutou/shikaku/07111316.htm"],["アメリカ移民局「H-1B Specialty Occupations」","https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"]];
VIEWS["g-after"]=()=>`${gHead("進学ガイド｜卒業したあと","卒業したあと、どうなる？","日本で就職する、アメリカで働く、大学院に進む、競技を続ける、という道があります。プロになれる人は少ないので、行く前から、競技のあとのことも考えておきましょう。")}
<h2 class="ab-h">どんな道がある？</h2>
<table class="stack st-t"><thead><tr><th>道</th><th>知っておくこと</th></tr></thead><tbody>
<tr><th scope="row">日本で就職する</th><td>卒業の時期が、日本の大学とずれる。卒業してから少なくとも3年は、新卒の枠で応募できるように、国が会社に求めている</td></tr>
<tr><th scope="row">アメリカで働く</th><td>学生ビザのまま働けるのは、専攻に関係する仕事で12か月まで（理系などは延長できる）。そのあとは、働くためのビザが必要</td></tr>
<tr><th scope="row">大学院に進む</th><td>日本の大学院には、外国で16年の学校教育を終えた人などが出願できる</td></tr>
<tr><th scope="row">競技を続ける</th><td>アメリカの主なプロリーグにドラフトで選ばれる人は、種目によって1〜8%くらい</td></tr></tbody></table>
${fqR(["j-careers","競技以外の道に進んだ先輩"],["j-people","先輩をさがす"])}
<h2 class="ab-h">プロになれる人は、どのくらい？</h2>
${stP("NCAAが出している、アメリカの主なプロリーグにドラフトで選ばれる人の割合です。その年にドラフトの対象になる選手の数は、NCAAが推定したものです。")}
<table class="stack st-t"><thead><tr><th>種目</th><th>ドラフトで選ばれる割合</th></tr></thead><tbody>
${[["野球","9,240","452","4.9%"],["バスケットボール男子","4,359","43","1.0%"],["バスケットボール女子","3,738","30","0.8%"],["アメリカンフットボール","18,621","257","1.4%"],["アイスホッケー男子","1,013","76","7.5%"],["アイスホッケー女子","683","43","6.3%"],["ラクロス男子","3,709","31","0.8%"]].map(r=>`<tr><th scope="row">${r[0]}</th><td><b>${r[3]}</b>（約${r[1]}人のうち${r[2]}人）</td></tr>`).join("")}</tbody></table>
<p class="mut2">D1・D2・D3を合わせた数字で、日本出身の選手だけの数字ではありません。ドラフトで選ばれても、試合に出るとはかぎりません。</p>
${stP("海外のリーグなどもふくめると、バスケットボールでプロになった人は、男子で21.8%、女子で9.1%です。サッカーは、男子はプロになる道がいろいろあるため、女子のリーグはドラフトをやめたため、この表に入っていません。ほかの種目の数字は、この資料にはありません。")}
<h2 class="ab-h">ちゃんと卒業できる？</h2>
${stP("NCAAの計算では、入学してから6年以内に卒業した選手は、D1で90%、D2で77%です（2015〜2018年に入学した人）。ほかの大学に移って卒業した人も数える計算です。D1で、国の決まった計算のしかたにすると、選手は68%、学生全体は70%で、ほとんど同じです。どれも、留学生だけの数字ではありません。")}
${fqR(["g-week","選手の1週間"],["g-transfer","編入・単位"])}
<h2 class="ab-h">日本で就職するとき</h2>
${stP("日本の会社の多くは、新卒の人をまとめて採用しています。政府は2026年12月に、2028年度からの卒業生の就職活動について、新しいガイドラインを出しました。対象は日本の大学などの学生ですが、日本の会社の動きを知る目安になります。")}
<table class="stack st-t"><thead><tr><th>すること</th><th>時期</th></tr></thead><tbody>
<tr><th scope="row">会社の説明や情報</th><td>時期の決まりはない</td></tr>
<tr><th scope="row">面接や試験</th><td>卒業する年度の、前の年度の3月1日から</td></tr>
<tr><th scope="row">正式な内定</th><td>卒業する年度の7月1日から</td></tr></tbody></table>
<ul class="ab-u"><li><b>留学した人への配慮</b>：ガイドラインは、海外に留学した人や、もう卒業した人に、1年を通した採用もふくめて、いろいろな機会を出すように、会社に求めている</li><li><b>卒業してから3年</b>：卒業してから少なくとも3年以内の人は、新卒の枠に応募できるようにすることも求めている</li><li><b>会社ごとにちがう</b>：どちらも会社へのお願いで、すべての会社が同じようにするわけではない。応募できるかは、会社の募集のページで確かめる</li></ul>
${stP("5月に卒業して、次の年の4月に入社すると、およそ11か月あきます。その間にアメリカでOPT（専攻に関係する仕事ができる仕組み）を使うか、日本にもどって就職活動をするかを、卒業する前に決めておきます。秋に採用したり、1年を通して採用したりする会社があるかも、調べておきます。")}
<h2 class="ab-h">アメリカで働くとき</h2>
<ul class="ab-u"><li><b>はじめの12か月</b>：OPTを使う。専攻に直接関係する仕事だけで、卒業の90日前から、卒業後60日以内に申請する。仕事のない日は、合わせて90日まで。大学が払う<button type="button" class="lnk0" data-go="g-work" data-sec="OPTの手数料">手数料を設ける国の案</button>も出ているが、まだ決まっていない</li><li><b>理系などの延長</b>：STEMに指定された分野の学位なら、24か月延ばせる</li><li><b>そのあと</b>：よく使われるのはH-1Bビザ。専攻に直接関係する、学士以上の学位が必要な仕事が対象で、会社が申請する。1年に出る数は65,000（アメリカの修士以上の人には、別に20,000）で、希望しても取れるとはかぎらない。はじめは3年まで、延長して合わせて6年まで</li></ul>
${stP("つまり、何を専攻するかで、アメリカで働ける仕事と期間が変わります。H-1Bでは、会社が払う手数料の決まりをめぐって、裁判が続いています。申しこむ前に、移民局のページと、大学の留学生担当（DSO）で確かめてください。プロの選手として契約するときも、どのビザで働くのかを、先にチームとDSOに確かめてください。")}
${fqR(["g-work","学生ビザで働く"])}
<h2 class="ab-h">大学院に進むとき</h2>
${stP("日本の大学院は、外国で16年の学校教育の課程を終えた人の出願を認めています。日本の小学校から高校までの12年と、アメリカの大学の4年を合わせると16年です。ほかの条件で認められることもあるので、出願の前に、必ずその大学院に確かめてください。アメリカの大学院に進むときは、試合に出られる期間が残っているかで、選手を続けられるかが変わります。")}
${fqR(["me-years","残りの出場期間を調べる"])}
<h2 class="ab-h">大学にいる間に、すること</h2>
<table class="stack st-t"><thead><tr><th>時期</th><th>すること</th></tr></thead><tbody>
<tr><th scope="row">入学する前</th><td>学びたい専攻があるか、選手がその専攻を選べるかを、コーチに聞く</td></tr>
<tr><th scope="row">1年生</th><td>大学の就職の相談室（Career Center）の場所と、使い方を知る</td></tr>
<tr><th scope="row">2〜3年生</th><td>休みの期間に、仕事の体験（インターンシップ）ができるかを調べる。学外で働くには、始める前に大学か移民局の許可が必要</td></tr>
<tr><th scope="row">卒業の1年前</th><td>日本とアメリカのどちらで働くかを考え、会社の募集の時期を調べる</td></tr>
<tr><th scope="row">卒業の90日前から</th><td>アメリカで働くなら、DSOに相談してOPTを申請する</td></tr></tbody></table>
${stP("コーチには、What do your players usually do after graduation? と聞けます。「選手は、卒業したあと、どんな道に進むことが多いですか」という意味です。")}
${fqR(["g-major","スポーツを学ぶ"],["g-choose","大学の選び方"],["g-mail","コーチへの英語のメール"],["g-parent","保護者の方へ"])}
<p class="cite nokp">出典：${AF_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。プロの割合は2024-25年度の選手数と、2024年か2025年のドラフトの数字です。OPTの決まりの出典は「学生ビザで働く」のページにあります。「大学にいる間に、すること」は、このサイトが考えたものです。</p>${gNext()}`;



const AG_SRC=[["日本学生支援機構（JASSO）「留学あっせん業者（留学エージェント）の利用について」（2025年7月更新）","https://ryugaku.jasso.go.jp/oversea_info/basic/agency.html"],["国民生活センター 紛争解決委員会の公表資料（2022年6月、事案15）","https://www.kokusen.go.jp/pdf/n-20220623_1.pdf"],["国民生活センター「狙われる！？18歳・19歳」（2021年4月）","https://www.kokusen.go.jp/pdf/n-20210408_1.pdf"],["NCAA「Recruiting and Scouting Service」","https://www.ncaa.org/eligibility-center/recruiting/recruiting-and-scouting-service/"],["NCAA D2の規則集（2013-14年度、12.3.3）","https://tamiu.edu/athleticscompliance/documents/Division22013-14Manual.pdf"]];
VIEWS["g-agent"]=()=>`${gHead("進学ガイド｜エージェント","スポーツ留学に、<br>エージェントは必要？","必ず必要なものではありません。手続きのほとんどは、本人と家族でできます。頼むかどうかを決める前に、自分でできること、頼むときに確かめること、実際にあったトラブルを読んでください。")}
<h2 class="ab-h">エージェントに頼まないと、行けない？</h2>
${stP("いいえ。このページの「エージェント」は、大学さがしや手続きを手伝う留学の会社や個人のことです（プロの契約を交渉する、選手の代理人のことではありません）。","日本学生支援機構（JASSO）は、留学の手続きを自分で進めることをすすめています。英語で書類を作るのが難しい、時間がないなど、自分ではできないところだけを頼む方法もあります。入学を決めるのは大学、奨学金を決めるのも大学、出場の資格を決めるのはNCAAなどの団体、ビザを決めるのはアメリカ政府です。どの会社に頼んでも、これは変わりません。")}
<h2 class="ab-h">自分でできることは？</h2>
<table class="stack st-t"><thead><tr><th>すること</th><th>自分でするときのやり方</th></tr></thead><tbody>
${[["大学をさがす","名鑑と大学の一覧から、種目・学費・場所でくらべる","g-choose","大学の選び方"],["コーチに連絡する","英語のメールの例文を、自分の内容に直して送る","g-mail","コーチへのメール"],["動画を作る","スマホの映像を3分くらいにまとめ、リンクで送る","g-video","動画とプロフィール"],["NCAAに登録する","本人と家族が、公式サイトで登録する","g-reg","NCAAへの登録"],["大学に出願する","大学のページから申しこみ、成績の英訳をそえる","g-apply","大学への出願"],["ビザをとる","大学からI-20という書類を受け取ってから、申しこむ","g-visa","ビザ・お金"],["日本の奨学金をさがす","大学に合格する前に締め切られるものがある","m-jpaid","日本の奨学金"]].map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}<span class="nw">（<button class="lnk0" data-go="${r[2]}">${r[3]}</button>）</span></td></tr>`).join("")}</tbody></table>
<h2 class="ab-h">頼む前に、知っておくこと</h2>
<ul class="ab-u"><li><b>国の許可や登録はいらない仕事</b>：留学を手伝う仕事全体をまとめて決めた法律はなく、だれでも始められる（旅行の手配などは別の決まりがある）</li><li><b>クーリングオフは、基本的に使えない</b>：会社が自分で決めて契約書に書いているときだけ使える</li><li><b>サインだけで契約になることがある</b>：お金を払う前でも、申込書にサインしただけで契約が成り立つことがある</li><li><b>18歳になると、取り消せない</b>：未成年の人が親の同意なしに結んだ契約は、取り消せる。18歳になってから結んだ契約には、この決まりは使えない</li></ul>
${stP("業界の団体が会社を審査して、認証する仕組みもあります。JASSOは、会社の経営が健全かを判断する目安になるが、プログラムの内容を保証するものではないと説明しています。")}
<h2 class="ab-h">料金の決め方が、出場資格に関わる？</h2>
${stP("関わることがあります。NCAAの規則には、選手の成績や記録を大学に送ってもらう会社を使ってもよいが、その料金が「奨学金をもらって大学に入ること」を条件に決まるものではいけない、という決まりがあります。奨学金が決まったら払う、奨学金の額の何%を払う、という契約をすすめられたら、サインをする前に、志望する大学の規則の担当者（compliance office）かNCAAに確かめてください。")}
<p class="mut2">条文を読めたのは、D2の2013-14年度の規則集です。NCAAのいまのページにも、同じ番号の規則がのっていますが、いまの条文は読めていません。</p>
<h2 class="ab-h">どんなトラブルがあった？</h2>
${stP("留学を手伝うサービスについて、全国の消費生活センターなどに寄せられた相談は、2021〜2024年度の4年間で約1,300件です。スポーツ留学だけの数字ではありません。国民生活センターが2022年に公表した、サッカー留学の例を紹介します。")}
<table class="stack st-t"><thead><tr><th>場面</th><th>本人の側の話</th><th>会社の側の話</th></tr></thead><tbody>
<tr><th scope="row">契約の前</th><td>電話で「全額奨学金で行けるよ」と言われ、<span class="nw">1万円</span>を払ってトライアウトに出た</td><td>サッカーの力を評価しただけで、英語の点数やお金も必要だと説明した</td></tr>
<tr><th scope="row">契約のとき</th><td>先に払わないと、オファーをくれた大学の名前を教えられないと言われ、急いで約46万円を払った</td><td>説明の資料や規約をわたしている</td></tr>
<tr><th scope="row">契約のあと</th><td>紹介された大学は、奨学金が費用の半分だけで、チームの強さも聞いていた話とちがった</td><td>奨学金の条件を保証したことはない</td></tr>
<tr><th scope="row">やめるとき</th><td>受けていないサービスの分を返してほしい</td><td>規約のとおり、50%のキャンセル料をもらう</td></tr></tbody></table>
${stP("話し合いの結果、会社が30万円を返すことで解決しました。間に入った委員は、未成年の契約なので早くから親に説明するべきだったことと、50%のキャンセル料は法律の上で問題になるかもしれないことを、会社に伝えています。電話で話した内容には証拠がなく、「奨学金で行ける」と約束したかどうかは、確かめられませんでした。")}
<h2 class="ab-h">契約の前に、聞くこと</h2>
<ul class="ab-u"><li>何をしてくれて、何は自分でするのか</li><li>料金は全部でいくらか。学費・保険・渡航費は入っているか。あとから増えることはあるか</li><li>いつまでなら、いくらでやめられるか</li><li>オファーが来なかったとき、入学できなかったとき、ビザがおりなかったとき、お金はどうなるか</li><li>大学からもお金を受け取っているか。紹介する大学は、どうやって選ぶか</li><li>これまでに、どの種目の選手が、どの大学に、どんな条件で入ったか</li><li>大学やコーチからのメールを、本人にもそのまま見せてくれるか</li></ul>
${stP("答えは、メールなど、あとに残る形で受け取ってください。電話で聞いたことは、日時、相手の名前、内容を書いて、「この内容で合っていますか」とメールで送っておくと、記録になります。1社だけで決めず、いくつかをくらべてください。")}
<h2 class="ab-h">こう言われたら、その場で決めない</h2>
<ul class="ab-u"><li>「必ず奨学金がとれます」「必ず試合に出られます」</li><li>「英語ができなくても、大丈夫です」</li><li>「今日申しこめば、安くなります」「急がないと、枠がなくなります」</li><li>「お金を払うまで、大学の名前は教えられません」</li><li>「足りないお金は、アメリカで働けばいい」</li></ul>
${stP("おかしいと感じたら、契約の前でも、消費生活センター（消費者ホットライン188）に相談できます。もう契約したあとでも、早めに相談してください。")}
${fqR(["g-parent","保護者の方へ"],["g-tryout","トライアウトとキャンプ"],["m-aid","運動部の奨学金"],["g-faq","よくある質問"])}
<p class="cite nokp">出典：${AG_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。このサイトは、特定の大学やエージェントを勧めていません。「契約の前に、聞くこと」と「こう言われたら、その場で決めない」は、JASSOの資料と上の事例をもとに、このサイトがまとめたものです。</p>${gNext()}`;



const DP_SRC=[["アメリカ国土安全保障省「はじめて渡米する留学生へ」（2026年7月）","https://studyinthestates.dhs.gov/2026/07/first-time-arrival-key-information-for-new-students-traveling-to-the-us"],["同「I-20について」","https://studyinthestates.dhs.gov/students/prepare/students-and-the-form-i-20"],["同「留学生の流れ」","https://studyinthestates.dhs.gov/students/get-started/international-student-life-cycle"],["アメリカ移民・関税執行局「I-901 SEVIS費用」","https://www.ice.gov/sevis/i901"],["日本学生支援機構（JASSO）「海外留学 健康の手引き」（2025年4月）","https://ryugaku.jasso.go.jp/content/000012350.pdf"],["カリフォルニア大学バークレー校「予防接種の条件」","https://uhs.berkeley.edu/requirements"],["同「運動部の選手の健康診断」","https://uhs.berkeley.edu/node/493"],["ヒューストン大学「髄膜炎菌の予防接種」","https://www.uh.edu/one-stop/courses-enrollment/policies/immunization/"],["NCAA「鎌状赤血球形質」","https://www.ncaa.org/what-we-do/health-safety-and-performance/sickle-cell-trait/"],["NCAA「禁止されている物質」","https://www.ncaa.org/what-we-do/health-safety-and-performance/anti-doping-and-substance-misuse-prevention/banned-substances/"],["NCAA「治療で使うときの例外」","https://www.ncaa.org/what-we-do/health-safety-and-performance/anti-doping-and-substance-misuse-prevention/banned-substances/medical-exceptions/"],["アメリカ税関・国境警備局「持ち込みの決まり」","https://www.cbp.gov/travel/us-citizens/know-before-you-go/prohibited-and-restricted-items"]];
const DP_MAIL=`Subject: Health forms for incoming student-athlete - [Taro Yamada]

Dear [Mr. / Ms. Last name],

My name is [Taro Yamada]. I will join the [men's soccer] team in [August 2027]. I live in Japan.

Could you please tell me:

1. Which vaccinations do I need, and when is the deadline?
2. Do I need a physical exam before I arrive, or can I have it on campus?
3. Can I take the sickle cell test after I arrive?
4. I take [name of medicine] for [condition]. What documents do you need?

Thank you for your help.

Best regards,
[Taro Yamada]`;
VIEWS["g-depart"]=()=>`${gHead("進学ガイド｜渡米の準備","合格してから、<br>渡米するまで","入学先が決まったら、ビザ、予防接種、健康診断、薬の準備を進めます。時間がかかるのは予防接種です。入学先が決まったら、すぐに始めてください。")}
<h2 class="ab-h">いつ、何をする？</h2>
${stP("8月に入学する人の、おおよその順番です。締め切りは大学ごとにちがうので、大学から届く案内を先に見てください。")}
<table class="stack st-t"><thead><tr><th>時期の目安</th><th>すること</th></tr></thead><tbody>
<tr><th scope="row">入学先が決まったら</th><td>大学にお金の証明を出し、I-20を受け取る。母子健康手帳で、受けた予防接種を確かめる</td></tr>
<tr><th scope="row">I-20が届いたら</th><td>SEVISの費用を払い、学生ビザを申しこむ</td></tr>
<tr><th scope="row">遅くとも、出発の3か月前</th><td>足りない予防接種を受けはじめる（B型肝炎は、もっと早く）。虫歯を治す</td></tr>
<tr><th scope="row">大学の締め切りまでに</th><td>予防接種の証明と、運動部の健康の書類を、英語で送る</td></tr>
<tr><th scope="row">出発の前</th><td>薬と、医師の英語の手紙を用意する。手荷物に入れる書類をそろえる</td></tr>
<tr><th scope="row">入学の30日前から</th><td>アメリカに入国できる</td></tr></tbody></table>
<h2 class="ab-h">I-20とビザの順番は？</h2>
<ul class="ab-u"><li><b>I-20を受け取る</b>：入学を認めた大学が出す書類。名前やつづりが、パスポートと同じかを見る。本人がサインし、18歳未満なら、親がかわりにサインする</li><li><b>SEVISの費用を払う</b>：留学生を管理する仕組みの費用で、<span class="nw">350ドル</span>。ビザの申請料とは別にかかる。ビザが出る前に払う</li><li><b>学生ビザを申しこむ</b>：日本にあるアメリカ大使館・領事館に申しこむ。申請料や面接の決まりは変わるので、大使館の案内で確かめる</li></ul>
${fqR(["g-apply","大学への出願"],["g-visa","ビザ・お金"])}
<h2 class="ab-h">予防接種は、何が必要？</h2>
${stP("アメリカの大学は、決めた予防接種がすんでいることを、入学の条件にしています。日本学生支援機構（JASSO）の手引きは、足りないと原則として入学が認められない、と説明しています。何が必要かは、州と大学でちがいます。大学のページで「immunization」と検索してください。")}
<table class="stack st-t"><thead><tr><th>予防接種</th><th>アメリカの標準</th><th>日本で育った人が気をつけること</th></tr></thead><tbody>
<tr><th scope="row">はしか・風しん・おたふくかぜ<span class="nw">（MMR）</span></th><td>それぞれ2回</td><td>おたふくかぜは、日本では希望した人だけが受けるので、足りないことが多い</td></tr>
<tr><th scope="row">水ぼうそう</th><td>2回</td><td>「かかったことがある」だけでは、認めない大学がある</td></tr>
<tr><th scope="row">B型肝炎</th><td>3回</td><td>3回目まで6か月かかる。間に合わないときも、2回目までは受けていく</td></tr>
<tr><th scope="row">破傷風・ジフテリア・百日せき<span class="nw">（Tdap）</span></th><td>10年ごとに追加</td><td>日本のワクチンでは、代わりにならないことが多い。Tdapは日本では承認されておらず、輸入して扱う病院で受ける</td></tr>
<tr><th scope="row">髄膜炎菌</th><td>1回</td><td>日本では希望した人だけが受ける。アメリカでは、多くの州で必須とされている</td></tr></tbody></table>
<p class="mut2">JASSOの手引きの表を、短くまとめました。B型肝炎と水ぼうそうは、必要としない大学もあります。</p>
<h3 class="pr-h3">実際の大学の例</h3>
<ul class="ab-u"><li><b>カリフォルニア大学バークレー校</b>：MMR2回、水ぼうそう2回、Tdap、髄膜炎菌（21歳以下）の証明が必要。証明は英語で出す。結核についての質問にも答える。出さないと、授業の登録ができなくなる</li><li><b>ヒューストン大学</b>：22歳未満の新入生は、髄膜炎菌の予防接種が必要（テキサス州の法律）。入学の前の5年以内で、学期が始まる10日前までに受ける</li></ul>
<h3 class="pr-h3">どこで受ける？</h3>
${stP("渡航者向けの外来（トラベルクリニック）がある病院に、母子健康手帳を持って相談します。厚生労働省の検疫所のページでは、英文の証明書を出す病院をさがせます。留学のための予防接種には、健康保険が使えません。日本の結核の予防接種（BCG）を受けた人は、結核の検査で陽性と出ることがあるので、BCGを受けたことを伝えてください。血液で調べる方法（IGRA）は、BCGの影響を受けません。")}
<p><a href="https://www.forth.go.jp/moreinfo/vaccination.html" target="_blank" rel="noopener">検疫所の「予防接種実施機関」の検索</a></p>
<h2 class="ab-h">運動部の選手に、必要なことは？</h2>
<ul class="ab-u"><li><b>健康診断</b>：練習に参加する前に受ける。大学の医師が、着いてから行う大学もある</li><li><b>鎌状赤血球形質の検査</b>：血液の検査。激しい運動で体に負担がかかることがある、生まれつきの体質を調べる。NCAAは、前に受けた検査の結果を出すか、健康診断のときに検査を受けることを求めている</li><li><b>けがと病気の記録</b>：高校で練習を休んだけがや病気の記録を求める大学もあるので、英語で用意しておく</li></ul>
${stP("バークレー校では、鎌状赤血球形質の検査の結果が出るまで、練習に参加できません。結果が出るまで、数日から1週間かかることがあります。日本で受けておくほうがよいか、着いてから受けられるかを、先にチームのトレーナーに聞いてください。")}
<h2 class="ab-h">飲んでいる薬は、持っていける？</h2>
<ul class="ab-u"><li>もとの容器に入れたまま、英語の処方せんか、医師の英語の手紙と一緒に持っていく</li><li>量は、90日分までが目安</li><li>2週間分くらいは、手荷物に入れる。預けた荷物は、なくなることがある</li></ul>
<h3 class="pr-h3">NCAAが禁止している薬もある</h3>
${stP("注意欠如・多動症（ADHD）の薬、ぜんそくの薬の一部、利尿薬などには、NCAAが禁止している成分のものがあります。治療に必要な薬なら、例外を認める仕組みがあり、手続きは大学がします。薬によっては、練習に参加する前に許可が必要です。自分の判断でやめず、入学の前に、薬の名前と診断の記録をトレーナーに送ってください。")}
${stP("サプリメントにも注意が必要です。NCAAが認めたサプリメントは、1つもありません。表示にない禁止物質が入っていることもあるので、日本から持っていく前に、トレーナーに確かめてください。")}
<h2 class="ab-h">トレーナーに聞くメール</h2>
${stP("[ ] の中を、自分の内容に直して使ってください。飲んでいる薬がない人は、4を消します。宛先は、大学の運動部のページにある「Sports Medicine」や「Athletic Trainer」の担当者です。")}
${cmBox("健康の書類を聞くメール（英語）",DP_MAIL,"en")}
<p class="mut2">聞いている内容：必要な予防接種と締め切り、健康診断を日本で受けるか大学で受けるか、鎌状赤血球形質の検査を着いてから受けられるか、薬に必要な書類。</p>
<h2 class="ab-h">いつから、アメリカに入れる？</h2>
${stP("I-20に書かれた「Program Start Date」の、30日前からです。それより早くは入れません。夏の練習が早く始まる種目では、とくに気をつけてください。コーチに早く来るように言われたら、航空券を買う前に、大学の留学生の担当（DSO）に確かめます。そして、Program Start Dateまでに、大学に着いたことを届け出ます。")}
<h3 class="pr-h3">手荷物に入れる書類</h3>
<ul class="ab-u"><li>パスポートと、学生ビザ</li><li>サインをしたI-20</li><li>大学の合格の通知</li><li>SEVISの費用を払った証明</li><li>学費と生活費を払えることの証明</li><li>大学の留学生の担当（DSO）の名前と電話番号。夜や休みの日の連絡先も</li></ul>
${stP("入国の審査は、預けた荷物を受け取る前にあります。スーツケースに入れると、見せられません。書類が足りないと、入国を断られたり、30日以内に書類を出すように言われたりすることがあります。")}
<h2 class="ab-h">出発の前に、もう一度</h2>
<ul class="ab-u"><li>高校の最後の成績と卒業の証明を、大学とNCAAに送ったか</li><li>医療保険は、いつから使えるか</li><li>寮には、何日から入れるか。早く着いたときは、どこに泊まるか</li><li>空港から大学まで、だれと、どうやって行くか</li><li>予防接種の証明と、医師の手紙の写しを、家族も持っているか</li></ul>
${fqR(["g-area","地域と気候"],["g-drug","薬とサプリ"],["g-life","寮と生活"],["g-care","けがと保険"],["g-parent","保護者の方へ"],["l-time","アメリカの時差"],["g-week","選手の1週間"])}
<p class="cite nokp">出典：${DP_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2026年12月31日に確認）。大学の例は、このサイトが調べた例で、勧めているものではありません。体や薬のことは、必ず医師に相談してください。「出発の前に、もう一度」と英語のメールは、このサイトが作ったものです。</p>${gNext()}`;



const WO_SRC=[["NCAA「Sports Sponsorship and Participation Rates Report」（2025-26年度）","https://ncaaorg.s3.amazonaws.com/research/sportpart/RES_SportsSponsorshipParticipationRatesReport.xlsx"],["NCAA.com「NCAA to add 4 new championships」（2026年1月）","https://www.ncaa.com/news/ncaa/article/2026-01-21/ncaa-add-4-new-championships"],["NCAA「2027 Division II Official Notice」（議案2027-1、妊娠の例外）","https://ncaaorg.s3.amazonaws.com/governance/d2/legislation/2027/2027D2Gov_OfficialNotice.pdf"],["NCAA「2027 Division III Official Notice」（議案2027-5）","https://ncaaorg.s3.amazonaws.com/governance/d3/legislation/2027/2027D3Gov_OfficialNotice.pdf"],["アメリカ議会調査局「Title IX and Athletics: Legal Basics」（2025年3月）","https://www.congress.gov/crs_external_products/IF/PDF/IF12325/IF12325.2.pdf"],["連邦の規則 34 CFR 106.41（スポーツの平等）","https://www.law.cornell.edu/cfr/text/34/106.41"],["同 106.8（担当者）","https://www.law.cornell.edu/cfr/text/34/106.8"],["同 106.12（宗教団体の大学の例外）","https://www.law.cornell.edu/cfr/text/34/106.12"],["同 106.30（supportive measures の意味）","https://www.law.cornell.edu/cfr/text/34/106.30"],["同 106.40（妊娠）","https://www.law.cornell.edu/cfr/text/34/106.40"],["同 106.44（相談を受けた大学の対応）","https://www.law.cornell.edu/cfr/text/34/106.44"],["同 106.71（仕返しの禁止）","https://www.law.cornell.edu/cfr/text/34/106.71"],["日本スポーツ振興センター「月経と上手につき合っていますか」","https://pathway.jpnsport.go.jp/sports/pdf/column08.pdf"]];
 
const WO_SP=[["バスケットボール",363,293,410,"w-basketball"],["バレーボール",348,282,412,"w-volleyball"],["クロスカントリー",362,283,396,"w-xc"],["サッカー",349,255,411,"w-soccer"],["ソフトボール",308,270,390,"softball"],["陸上（屋外）",354,257,353,"w-track"],["テニス",306,190,323,"w-tennis"],["ゴルフ",286,187,243,"w-golf"],["水泳・飛込",200,98,249,"w-swim"],["ラクロス",134,111,275,"w-lacrosse"],["フィールドホッケー",83,34,163,"w-fieldhockey"]];
const WO_PAIR=[["サッカー","soccer"],["バレーボール","volleyball"],["テニス","tennis"],["ゴルフ","golf"],["水泳・飛込","swim"],["陸上","track"]];
const WO_MAIL=`1. How many players are on the team, and how many in my position will graduate before I arrive?
2. Can I see a female doctor or athletic trainer if I want to?
3. Who can I talk to about my period or other health concerns?
4. Where do first-year players live? Is there women-only housing?
5. How do players get home after night practice or late trips?
6. Who can players talk to, outside the team, if something makes them uncomfortable?`;
VIEWS["g-women"]=()=>{const mo=k=>MONEY_SP.find(x=>x.k===k),jw=JSUM.sport.filter(x=>x[0].startsWith("女子")).slice(0,6);
return `${gHead("進学ガイド｜女子選手の方へ","女子選手の<br>スポーツ留学","アメリカの大学では、女子のチームの数が、男子より多くなっています。種目、奨学金、男女の平等の決まり、体のこと、困ったときの相談先をまとめました。")}
<h2 class="ab-h">女子のチームは、いくつある？</h2>
${stP(`NCAAの大学には、2025-26年度に、女子のチームが1万888あります。男子は9,171です。選手の数は、女子が23万7,486人、男子が31万4,460人です。2つの種目に出る人は、2人と数えています。`)}
<table class="st-t wo-n"><thead><tr><th>種目</th><th>D1</th><th>D2</th><th>D3</th><th>合計</th></tr></thead><tbody>${WO_SP.map(([n,a,b,c,k])=>`<tr><th scope="row"><button class="lnk0" data-go="sp-${k}">${n}</button></th><td>${a}</td><td>${b}</td><td>${c}</td><td>${n0(a+b+c)}</td></tr>`).join("")}</tbody></table>
<p class="mut2">女子のチームの数（2025-26年度）。D3には、運動部の奨学金がありません。種目の名前を押すと、その種目のページに進みます。</p>
<h3 class="pr-h3">日本から行っている人は？</h3>
${stP(`このサイトの名鑑で数えた日本出身の選手${JSUM.records}人のうち、女子は${JSUM.sex["女子"]}人でした（2026年12月）。多いのは、${jw.map(x=>`${x[0].replace("女子","")}（${x[1]}人）`).join("、")}です。`)}
${fqR(["j-track","どんな道を通って入学した？"],["g-div","D1・D2・D3のちがい"])}
<h2 class="ab-h">新しく増えている種目は？</h2>
${stP("NCAAには、女子の新しい種目を育てる仕組み（Emerging Sports for Women）があります。部をもつ大学が増えると、全米選手権の種目になります。")}
<table class="stack st-t"><thead><tr><th>種目</th><th>チーム</th><th>いまの状態</th></tr></thead><tbody>
<tr><th scope="row"><button class="lnk0" data-go="sp-w-wrestling">レスリング</button></th><td>106</td><td>2025-26年度から、全米選手権の種目。D3だけの選手権も、できることが決まった</td></tr>
<tr><th scope="row">スタント<span class="nw">（STUNT）</span></th><td>52</td><td>チアの技で競う種目。2027年の春に、はじめての全米選手権がある</td></tr>
<tr><th scope="row">アクロバティクス＆タンブリング</th><td>48</td><td>組み体操と床の技で競う種目。スタントと同じく、2027年の春に、はじめての全米選手権がある</td></tr>
<tr><th scope="row"><button class="lnk0" data-go="sp-w-flag">フラッグフットボール</button></th><td>45</td><td>2026年1月に、育てる種目に加わった。全米選手権をつくる案を、D2とD3が2027年1月の総会で決める</td></tr>
<tr><th scope="row">トライアスロン</th><td>38</td><td>育てる種目</td></tr>
<tr><th scope="row">ラグビー</th><td>31</td><td>育てる種目</td></tr>
<tr><th scope="row">馬術</th><td>21</td><td>育てる種目</td></tr></tbody></table>
<p class="mut2">チームは2025-26年度の、D1・D2・D3の合計です。部があっても、奨学金を出すかどうかは大学ごとにちがいます。</p>
<h2 class="ab-h">女子のほうが、奨学金は多い？</h2>
${stP("種目によります。D2と、2025年の和解に参加していないD1の大学では、出せる奨学金の上限が種目ごとに決まっています。同じ種目で比べると、女子の上限のほうが高いものがあります。")}
<table class="st-t wo-n"><thead><tr><th>種目</th><th>D1女子</th><th>D1男子</th><th>D2女子</th><th>D2男子</th></tr></thead><tbody>${WO_PAIR.map(([n,k])=>{const w=mo("w-"+k),m=mo("m-"+k);return `<tr><th scope="row">${n}</th><td>${w.d1o}</td><td>${m.d1o}</td><td>${w.d2}</td><td>${m.d2}</td></tr>`}).join("")}</tbody></table>
<p class="mut2">数字は、1チームで出せる、全額の奨学金の上限（何人分か）です。多くの種目では、この分をチームの中で分けます。D1の数字は、和解に参加していない大学のものです。参加した大学は、奨学金の上限がなくなり、部員の数の上限だけになりました。その上限は、この6種目では男女で同じです。</p>
${stP("上限が高いことと、もらいやすいことは、同じではありません。上限いっぱいまで出していない大学もあります。1年間にいくら払うのかを、大学ごとに書面で確かめてください。")}
${fqR(["m-aid","運動部の奨学金"],["m-calc","自分で払う額を計算する"])}
<h2 class="ab-h">男女の平等は、法律で決まっている？</h2>
${stP("はい。タイトル・ナイン（Title IX）という法律があり、国のお金を受ける学校が、性別を理由に差別することを禁じています。ほとんどの大学が対象です。アメリカにいる人が対象なので、留学生もふくまれます。スポーツでは、次の3つを見ます。")}
<ul class="ab-u"><li><b>奨学金</b>：男女の選手の数の割合に合わせて、奨学金の合計を出す。選手の6割が女子なら、奨学金もおよそ6割になる</li><li><b>環境</b>：用具、練習の時間、遠征、コーチ、施設、治療などを、男女の全体で同じ水準にする</li><li><b>出場の機会</b>：女子の関心と力に合わせて、種目やチームを用意する</li></ul>
${stP("種目ごとに、同じ金額を使うという決まりではありません。宗教団体が運営する大学では、教えに合わない部分が対象から外れることがあります。")}
<h2 class="ab-h">月経や体のことは、だれに相談する？</h2>
${stP("日本スポーツ振興センターは、月経が始まった日と終わった日、量、体調を記録することをすすめています。次のようなときは、渡米の前に婦人科で相談してください。")}
<ul class="ab-u"><li>月経が、3か月以上来ていない</li><li>15歳になっても、月経が始まらない</li><li>痛みが強く、痛み止めを飲んでも効かない</li><li>量がとても多い。月経の時期でないのに、おなかが痛い</li></ul>
${stP("アメリカでは、まずチームのアスレティックトレーナーか、大学の保健センターに話します。女性の担当者に話したいときは、そう伝えてかまいません。英語では「I would like to talk to a female doctor.」と言います。","ピルなどの薬を飲んでいる人は、薬の英語名と、医師の英語の手紙を用意します。")}
${fqR(["g-drug","薬とサプリ"],["g-depart","薬と健康の書類の準備"],["g-care","けがと保険"])}
<h3 class="pr-h3">妊娠したときの決まり</h3>
${stP("国の規則は、妊娠や出産を理由に、学生を授業や部活動から外すことを禁じています。D1とD2の5年の出場期間にも、妊娠の例外があります。D2では、大学が認めれば、2学期までのばせます。医師の書類が必要です。")}
<h2 class="ab-h">いやなことがあったら、どこに言う？</h2>
${stP("コーチや部員から、体にさわられる、性的なことを言われる、しつこく連絡が来る。こうしたことは、がまんしなくてかまいません。チームの外に、相談できる人がいます。")}
<ul class="ab-u"><li><b>危ないとき</b>：<span class="nw">911</span>に電話する。警察と救急につながる</li><li><b>大学の担当者</b>：大学は、性別による差別やハラスメントの担当者（Title IX Coordinator）を、必ず置く。名前と連絡先は、大学のページで「Title IX」と検索すると見つかる</li><li><b>正式に訴えなくても</b>：大学は、訴えを出すかどうかに関係なく、本人を助ける方法（supportive measures）があることを伝えなければならない。授業や寮の変更などを相談できる</li><li><b>言ったあとのこと</b>：相談した人への仕返しは禁じられている。大学は、相談した人の名前を、原則として秘密にする</li></ul>
${stP("何があったか、日時、場所、見ていた人を書きとめ、メッセージは消さずに残します。家族にも話してください。入学する前に、この担当者のページを親子で見つけておくと安心です。")}
<h2 class="ab-h">入学を決める前に、コーチに聞くことは？</h2>
${stP("ビデオ通話や大学の見学のときに、そのまま使える質問です。全部を聞かなくてもかまいません。")}
${cmBox("コーチへの質問（英語）",WO_MAIL,"en")}
<ol class="ab-u"><li>部員は何人ですか。同じポジションで、入学の前に卒業する人は何人ですか</li><li>希望したら、女性の医師やトレーナーにみてもらえますか</li><li>月経や体の心配は、だれに相談できますか</li><li>1年生はどこに住みますか。女子だけの寮はありますか</li><li>夜の練習や、遅い遠征のあと、どうやって帰りますか</li><li>いやなことがあったとき、チームの外では、だれに相談できますか</li></ol>
${fqR(["g-area","地域と気候"],["g-choose","大学の選び方"],["g-mail","コーチへのメール"],["g-parent","保護者の方へ"])}
<p class="cite nokp">出典：${WO_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。奨学金の上限の出典は「運動部の奨学金」のページにあります。この内容は、医療や法律の助言ではありません。体のことは医師に、相談の手続きは大学の担当者に確かめてください。コーチへの質問は、このサイトが作ったものです。</p>${gNext()}`};



const JR_SRC=[["NCAA「Guide for the College-Bound Student-Athlete 2026-27」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA「Guide to International Academic Standards 2026-27」","http://fs.ncaa.org/Docs/eligibility_center/International_Information/International_Guide.pdf"],["NCAA「Japan」（2026年9月）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/Japan.pdf"],["NCAA「Summary of NCAA Regulations」D2（2025-26年度）","https://ncaaorg.s3.amazonaws.com/compliance/d2/2025-26/2025-26D2Comp_SummaryofNCAARegulations.pdf"],["同 D3（2025-26年度）","https://ncaaorg.s3.amazonaws.com/compliance/d3/2025-26/2025-26D3Comp_SummaryofNCAARegulations.pdf"],["文部科学省「令和7年度 英語教育実施状況調査」","https://www.mext.go.jp/a_menu/kokusai/gaikokugo/1415043_0007.htm"],["スポーツ庁「部活動の地域展開等」","https://www.mext.go.jp/sports/content/20260219-spt_oripara-000028262_00.pdf"],["Jayanthi ほか（2015）American Journal of Sports Medicine 43(4), 794–801","https://pubmed.ncbi.nlm.nih.gov/25646361/"]];
VIEWS["g-junior"]=()=>`${gHead("進学ガイド｜中学生の方へ","中学生のうちに<br>できること","アメリカの大学でスポーツを続けたい中学生に向けて、いますることをまとめました。コーチとのやりとりは、多くの人が高校生になってからです。中学生のうちは、成績、英語、競技の記録の3つを進めます。")}
<h2 class="ab-h">学年ごとに、何をする？</h2>
<table class="stack st-t"><thead><tr><th>学年</th><th>すること</th></tr></thead><tbody>
<tr><th scope="row">中学1年生</th><td>英語の勉強を続ける。試合の記録を残しはじめる</td></tr>
<tr><th scope="row">中学2年生</th><td>5教科の苦手をなくしておく。春休みまでに、NCAAの無料の登録（Profile Page）をする</td></tr>
<tr><th scope="row">中学3年生</th><td>国語・英語・数学・理科・社会の評定を落とさない。この年から、NCAAの審査に入る。高校を選ぶ</td></tr></tbody></table>
${stP("もう中学3年生や高校生の人は、「道のり」のページで、いまの学年からすることを確かめてください。")}
${fqR(["g-road","高校から渡米までの道のり"],["g-start","スポーツ留学とは"])}
<h2 class="ab-h">中学の成績も、見られる？</h2>
${stP("はい。NCAAのD1とD2では、中学3年生から高校3年生までの4年分の成績を審査します。中学2年生の成績は、求められることがある、という扱いです。")}
<ul class="ab-u"><li><b>見られる教科</b>：中学3年生では、国語・英語・数学・理科・社会の5教科。体育や音楽などは入らない</li><li><b>どのくらい大事か</b>：必要な16単位のうち、中学3年生の5教科で、多くて4単位。全体の4分の1にあたる</li><li><b>めやす</b>：審査される科目の評定の平均で、D1は3.3以上、D2は3.2以上</li></ul>
${stP("中学3年生で評定が低くても、それだけで道がなくなるわけではありません。高校の成績と合わせて計算します。ただしD1で数えられるのは、中学3年生の始まりから続けて4年間の科目だけです。あとから年を足して、取り直すことはできません。","D3には、共通の成績の基準がありません。入学できるかどうかは、どの区分でも大学が決めます。必要な成績は、上のめやすより高いことがあります。")}
${fqR(["g-elig","自分の評定で計算する"],["g-choose","大学の選び方"])}
<h2 class="ab-h">高校は、どう選ぶ？</h2>
${stP("日本の高校を卒業して、アメリカの大学に入る道があります。アメリカに行くために、決まった高校を選ぶ必要はありません。学校の見学や説明会で、次のことを聞いておくと安心です。")}
<ul class="ab-u"><li><b>5教科の授業</b>：国語・英語・数学・理科・社会を、3年間でどれだけ学べるか。専門の学科やコースでは、NCAAが数える科目が足りなくなることがある</li><li><b>勉強と練習の両立</b>：練習の時間、遠征の日数、テスト前の休み</li><li><b>英語</b>：英語を話す授業、TOEFLなどの試験の準備</li><li><b>海外の大学への進学</b>：卒業生がいるか。英語の成績証明書と推薦状を出してもらえるか</li><li><b>卒業の資格</b>：高校の卒業証書がもらえるか。通信制の学校は、NCAAでの扱いが資料に書かれていないので、早めにNCAAか大学に確かめる</li></ul>
${stP("高校からアメリカに行く道もあります。費用が高く、ビザや試合に出る条件の決まりもあるので、必ず比べてから決めてください。")}
${fqR(["g-hs","アメリカの高校から行く"],["j-orgs","先輩の出身の高校・クラブ"],["g-teach","先生に見せるページ"])}
<h2 class="ab-h">英語は、どこまで必要？</h2>
${stP("中学校を卒業するまでの国の目標は、CEFRのA1（英検3級くらい）以上の生徒を、6割以上にすることです。2025年度の調査では、公立の中学生の54.6%が、この力があるとされました。","アメリカの大学の授業に出るには、これよりずっと高い英語の力が必要です。高校を卒業するころに、TOEFLやIELTSの点数を大学に出します。中学生のうちは、学校の英語をしっかり身につけ、聞くことと話すことにも慣れておきます。")}
<ul class="ab-u"><li>教科書の文を、音声に合わせて声に出して読む</li><li>自分の種目の英語の試合中継やインタビューを、短い時間でも聞く</li><li>自分の名前、学年、種目、ポジションを、英語で言えるようにする</li></ul>
${fqR(["g-eng","大学ごとの英語の点数"])}
<h2 class="ab-h">競技では、何を残しておく？</h2>
${stP("NCAAに登録するときは、入っていたチームや、出た大会を書きます。あとから思い出すのは大変なので、いまから表かノートに残しておきます。")}
<ul class="ab-u"><li>チームの名前と、入っていた期間</li><li>大会の名前、日付、結果、自分の記録</li><li>もらった賞や賞金、払ってもらった費用</li><li>身長、体重、ポジション</li><li>試合の映像。顔や名前がわかるほかの選手がいるときは、ネットに公開しない</li></ul>
${stP("コーチに送る動画は、高校生になってから作れます。中学生のうちは、きれいに編集しなくても、残しておくだけで十分です。")}
<h3 class="pr-h3">部活動がなくなったら？</h3>
${stP("国は、公立の中学校の休日の部活動を、地域のクラブなどの活動に移すことを進めています。2026年度からの6年間で、原則としてすべての部活動の休日の活動を移すことをめざしています。NCAAの登録では、学校の部でもクラブでも、入っていたチームを書きます。クラブで続けても、不利になるという決まりは見つかりませんでした。")}
${fqR(["g-video","動画とプロフィールの作り方"])}
<h2 class="ab-h">1つの種目だけに、しぼったほうがいい？</h2>
${stP("急ぐ必要はありません。アメリカの病院で、7〜18歳の1,190人を調べた研究があります。1つの種目に集中している人は、年齢と運動の時間をそろえて比べても、けがをしている人が多いという結果でした。1週間にスポーツをする時間の数が、自分の年齢の数より多い人には、重い使いすぎのけがが多く見られました。","たとえば13歳なら、週に13時間がひとつのめやすです。ただし、この研究は、練習がけがの原因だと証明したものではありません。痛みが続くときは、休んで、病院でみてもらってください。")}
${fqR(["g-care","けがと保険"],["sp","種目の一覧"])}
<h2 class="ab-h">中学生から、コーチに連絡していい？</h2>
${stP("自分からメールを送ることはできます。ただし、D1の多くの種目では、コーチから返事を出せるのは、高校2年生の6月15日からです。返事がなくても、興味がないとは限りません。NCAAも、選手をさがす動きは、多くの場合、アメリカの11年生（日本の高校2年生）のころに始まると説明しています。","アメリカの大学のキャンプに参加するときは、決まった料金を払います。D2とD3の書類には、中学3年生になってから、大学に無料や割引でキャンプに入れてもらうと、その大学で試合に出られなくなると書かれています。")}
${fqR(["g-camp","短期留学・キャンプ"],["g-cal","種目ごとの解禁日"],["g-tryout","トライアウトとキャンプ"],["g-mail","コーチへのメール"])}
<h2 class="ab-h">NCAAの登録は、もう必要？</h2>
${stP("NCAAは、中学3年生になる前の登録をすすめています。高校に入る前の人は、無料の Profile Page で足ります。15分ほどで終わります。名前や生年月日を入れるので、保護者といっしょに登録してください。","早く登録しないと出られなくなる、ということではありません。お金がかかる登録は、D1やD2に進むことが見えてきてからでかまいません。")}
${fqR(["g-reg","NCAAへの登録のしかた"])}
<h2 class="ab-h">気をつけることは？</h2>
<ul class="ab-u"><li><b>お金と契約</b>：賞金、プロのチームからのお金、代理人との契約は、大学で試合に出る資格に関わることがある。受け取ったり署名したりする前に、保護者と決まりを確かめる</li><li><b>「必ず行ける」という話</b>：中学生の時点で、入学や奨学金を約束できる人はいない</li><li><b>入学を遅らせること</b>：D1とD2で出られるのは5年間。大学に入っていなくても、19歳の誕生日のあとの年度から、年数が減りはじめる。高校を1年長く通うときは、先に計算する</li><li><b>SNS</b>：学校名、住所、毎日の練習場所がわかる投稿はしない。知らない大人から連絡が来たら、返事をする前に保護者に見せる</li></ul>
${fqR(["me-years","残りの出場期間を計算する"],["g-agent","エージェントは必要？"])}
<h2 class="ab-h">保護者の方が、いま確かめることは？</h2>
${stP("費用です。1年間の費用と、奨学金をもらったあとに家庭で払う額を、早いうちに見ておくと、大学と区分を選びやすくなります。奨学金だけで全額をまかなえる人は、多くありません。")}
${fqR(["g-engup","英語が足りないとき"],["m-save","費用をおさえる"],["g-drug","薬とサプリ"],["g-compare","日本の大学とくらべる"],["m-calc","自分で払う額を計算する"],["m-jpaid","日本の奨学金"],["g-parent","保護者の方へ"])}
<p class="cite nokp">出典：${JR_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。評定のめやすと、中学3年生の単位は、NCAAの換算表と数え方をもとに、このサイトが計算したものです。学年は、日本の中学3年生をアメリカの9年生として置き換えています。高校選び、英語の練習、SNSの項目は、このサイトからの提案です。体のことは、医師に相談してください。</p>${gNext()}`;



const IV_SRC=[["アイビーリーグ「Prospective Athlete Information」","https://ivyleague.com/sports/2017/7/28/information-psa-index.aspx"],["コーネル大学「Joint Ivy Statement」","https://admissions.cornell.edu/policies/joint-ivy-statement"],["NESCAC「Admissions Statement」","https://nescac.com/sports/2020/7/14/admissions-admissions.aspx"]];
 
const IV_AID=[["ハーバード大学","D1・アイビー","n","https://college.harvard.edu/financial-aid/how-aid-works"],["イェール大学","D1・アイビー","n","https://admissions.yale.edu/financial-aid-international-applicants"],["プリンストン大学","D1・アイビー","n","https://admission.princeton.edu/apply/international-students"],["ブラウン大学","D1・アイビー","n","https://www.brown.edu/news/2026-12-21/international-financial-aid-need-blind"],["ダートマス大学","D1・アイビー","n","https://financialaid.dartmouth.edu/apply-aid/international-students"],["コーネル大学","D1・アイビー","y","https://finaid.cornell.edu/apply-aid/prospective-international-applicants"],["コロンビア大学","D1・アイビー","y","https://undergrad.admissions.columbia.edu/apply/international"],["ペンシルベニア大学","D1・アイビー","u",""],["スタンフォード大学","D1","y","https://admission.stanford.edu/apply/international/index.html"],["アマースト大学","D3・NESCAC","n","https://www.amherst.edu/admission/apply/international"],["ボウディン大学","D3・NESCAC","n","https://www.bowdoin.edu/admissions/apply/international-students/index.html"]];
const IV_MAIL=`1. Will you support my application with the admissions office?
2. When can the admissions office review my grades? What documents do you need?
3. How many players do you support each year, and where am I on your list?
4. Can I get a financial aid estimate before I apply?
5. Does applying for financial aid affect my chance of admission as an international student?
6. Can players in your team take lab classes and study in any major?`;
VIEWS["g-ivy"]=()=>{const co=Object.values(MU()).filter(u=>IVY.has(u[0])).map(muCoa).filter(Boolean).sort((a,b)=>a-b),r=v=>n0(Math.round(v/1000)*1000),cf=k=>ATH.filter(a=>a.c===k).length;
return `${gHead("進学ガイド｜難関大学","アイビーリーグなど、<br>難関大学とスポーツ","ハーバードやイェールなどのアイビーリーグは、NCAAのD1で競技をする大学の集まりです。運動部の奨学金がなく、合格を決めるのはコーチではありません。奨学金と合格のしくみ、時期をまとめました。")}
<h2 class="ab-h">アイビーリーグとは？</h2>
${stP("アメリカの北東部にある、8つの私立大学のリーグです。ブラウン、コロンビア、コーネル、ダートマス、ハーバード、ペンシルベニア、プリンストン、イェールが入っています。スポーツの区分は、どれもD1です。",`このサイトの名鑑で数えた日本出身の選手${JSUM.records}人のうち、アイビーリーグの大学にいるのは${cf("Ivy")}人でした（2026年12月）。`)}
${fqR(["g-div","D1・D2・D3のちがい"],["j-schools","日本出身の選手がいる大学"])}
<h2 class="ab-h">運動部の奨学金は、もらえる？</h2>
${stP("もらえません。アイビーリーグには、運動部の奨学金も、成績による奨学金もありません。あるのは、家計にもとづく奨学金です。選手かどうかで、金額は変わりません。",co.length?`費用は高めです。このサイトで調べた${co.length}校では、学費・寮と食事・教科書・生活費を合わせて、1年間に約${r(co[0])}〜${r(co[co.length-1])}ドルでした（2024-25年度の公表価格。奨学金をもらう前の額）。ただし、家庭の収入によっては、払う額が大きく下がります。`:"")}
<h3 class="pr-h3">奨学金を申しこむと、合格しにくくなる？</h3>
${stP("大学によって、ちがいます。留学生が奨学金を申しこんでも、合否に影響しない大学があります。英語で「<span class='nw'>need-blind</span>」と言います。申しこんだことが判断の材料になる大学は「<span class='nw'>need-aware</span>」と言います。")}
<table class="stack st-t"><thead><tr><th>大学</th><th>区分</th><th>留学生の申しこみは、合否に影響する？</th></tr></thead><tbody>${IV_AID.map(([n,d,a,u])=>`<tr><th scope="row">${n}</th><td>${d}</td><td>${a==="n"?"影響しない":a==="y"?"影響することがある":"確かめられていない。大学に聞いてください"}${u?` <a href="${u}" target="_blank" rel="noopener">大学の説明</a>`:""}</td></tr>`).join("")}</tbody></table>
<p class="mut2">2027年1月1日に、各大学のページで確かめました。ほかにも、影響しない大学があります。方針は変わることがあるので、出願する年のページを見てください。</p>
<ul class="ab-u"><li><b>金額の決め方</b>：家庭の収入や財産の書類を出し、大学が「家庭で払える額」を計算する。足りない分を奨学金で出す。大学の計算が、家庭の感覚と合わないこともある</li><li><b>申しこむ時期</b>：出願と同じころに申しこむ。スタンフォードでは、出願のときに希望しなかった留学生は、在学中に申しこめない</li><li><b>見積もり</b>：アイビーリーグでは、コーチを通して、奨学金の見積もりを頼める。正式な金額を決めるのは、奨学金の担当の部署だけ</li></ul>
${fqR(["m-jpaid","日本の奨学金"],["m-calc","自分で払う額を計算する"])}
<h2 class="ab-h">コーチに誘われたら、合格？</h2>
${stP("いいえ。アイビーリーグでは、合格を決めて知らせることができるのは、入学の審査をする部署だけです。コーチが約束できるのは「出願を後押しすること」までです。審査では、成績のほかに、競技や課外活動、人がらも見られます。")}
<table class="stack st-t"><thead><tr><th>時期</th><th>できること</th></tr></thead><tbody>
<tr><th scope="row">高3の7月1日から</th><td>コーチが審査の部署に、成績や試験の点数を見てもらえる。見込みを、コーチから聞けることがある</td></tr>
<tr><th scope="row">高3の10月1日から</th><td>書類がすべてそろった選手に、審査の部署が「合格の見込み」の手紙（likely letter）を出せる。成績などを保てば、あとで正式な合格が届く。選手に出せるのは3月15日まで</td></tr>
<tr><th scope="row">高3の11月ごろ</th><td>早い出願の締め切り。結果は12月。アイビーリーグの中で、早い出願ができるのは1校だけ</td></tr>
<tr><th scope="row">高3の3月の終わり</th><td>ふつうの出願の結果が出る。返事の締め切りは5月1日</td></tr></tbody></table>
${stP("早い出願には、2つの種類があります。ブラウン、コロンビア、コーネル、ダートマス、ペンシルベニアは、合格したら入学する約束の出願です（Early Decision）。必要な奨学金が出ないときは、断れます。ハーバード、プリンストン、イェールは、入学の約束がいりません（Early Action）。","コーチは「第一志望ですか」と聞くことはできます。でも、後押しの条件として、ほかの大学への出願や見学をやめさせることはできません。")}
${fqR(["g-suisen","スポーツ推薦とのちがい"],["g-apply","大学への出願"])}
<h2 class="ab-h">ほかの難関大学は？</h2>
<ul class="ab-u"><li><b>D1で、運動部の奨学金がある大学</b>：たとえばスタンフォード大学。人数は限られる。家計にもとづく奨学金もあるが、留学生の分には限りがある</li><li><b>D3の大学</b>：運動部の奨学金はない。たとえばNESCAC（ネスカック）は、アマースト、ウィリアムズ、タフツなど、北東部の11校のリーグ。コーチは選手を探し、審査の部署に推すが、合格は約束できない</li></ul>
${stP(`NESCACの大学にいる日本出身の選手は、名鑑で${cf("NESCAC")}人でした（2026年12月）。D3は、試合に出るためのNCAA共通の成績の基準がありません。そのぶん、大学の入学の審査がとても大切になります。`)}
<h2 class="ab-h">どんな準備がいる？</h2>
<ul class="ab-u"><li><b>成績</b>：アイビーリーグは、高校の毎年、英語・数学・理科・外国語・歴史や社会から、少なくとも4科目、できれば5科目をとることをすすめている。NCAAの出場資格の基準に届くだけでは、足りない</li><li><b>SAT・ACT</b>：大学と年によってちがう。ハーバードは必要。プリンストンは、2027年の秋に入学する人までは、出さなくてもよい</li><li><b>英語の試験</b>：プリンストンは、英語で授業を受けていない人に、TOEFLなどを求める。ハーバードは求めていないが、SATかACTは必要</li><li><b>競技</b>：D1で通用する力があることを、記録と動画で示す</li></ul>
${stP("競技の力だけでも、成績だけでも、入学は決まりません。合格する人は少ないので、ほかの大学にも必ず出願してください。")}
${fqR(["g-eng","大学ごとの英語の点数"],["g-video","動画とプロフィール"],["g-choose","大学の選び方"])}
<h2 class="ab-h">コーチに聞くことは？</h2>
${stP("そのまま使える質問です。必要なものだけを選んでください。")}
${cmBox("コーチへの質問（英語）",IV_MAIL,"en")}
<ol class="ab-u"><li>入学の審査の部署に、わたしの出願を後押ししてくれますか</li><li>審査の部署は、いつ成績を見てくれますか。どんな書類が必要ですか</li><li>毎年、何人の選手を後押ししますか。わたしは何番目くらいですか</li><li>出願の前に、奨学金の見積もりをもらえますか</li><li>留学生が奨学金を申しこむと、合否に影響しますか</li><li>部員は、実験のある授業や、好きな専攻を選べますか</li></ol>
${fqR(["g-major","スポーツを学ぶ"],["g-mail","コーチへの英語のメール"],["g-cal","種目ごとの解禁日"])}
<p class="cite nokp">出典：${IV_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}／<a href="https://college.harvard.edu/admissions/apply/international-applicants" target="_blank" rel="noopener">ハーバード大学「International Applicants」</a>／<a href="https://admission.princeton.edu/apply/standardized-testing" target="_blank" rel="noopener">プリンストン大学「Standardized Testing」</a>／<a href="https://financialaid.stanford.edu/undergrad/how/international.html" target="_blank" rel="noopener">スタンフォード大学「International Students」</a>／表の各大学のページ（2027年1月1日に確認）。大学の名前は、しくみを説明するための例です。特定の大学をすすめるものではありません。時期は、アメリカの最終学年を日本の高校3年生に置き換えています。コーチへの質問は、このサイトが作ったものです。</p>${gNext()}`};



const TB_SRC=[["NCAA「Guide for the College-Bound Student-Athlete 2026-27」（24・32ページ）","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["キャンベル大学「Reduction or Cancellation of Athletic Financial Aid」（D1の規則15.3、2025-26年度）","https://www.campbell.edu/?p=40048"],["国土安全保障省「Full Course of Study」","https://studyinthestates.dhs.gov/students/study/full-course-of-study"],["同「Maintaining Status」","https://studyinthestates.dhs.gov/students/study/maintaining-status"],["同「Instructions for Transferring to Another School as an F-1 Student」（2026年12月）","https://studyinthestates.dhs.gov/students/study/instructions-for-transferring-to-another-school-as-an-f-1-student"],["同「Terminate a Student」","https://studyinthestates.dhs.gov/sevis-help-hub/student-records/completions-and-terminations/terminate-a-student"],["NCAA「Mental Health Best Practices」","https://ncaaorg.s3.amazonaws.com/ssi/mental/SSI_MentalHealthBestPractices.pdf"],["988 Suicide &amp; Crisis Lifeline","https://988lifeline.org/"],["文部科学省「大学への編入学について」","https://www.mext.go.jp/a_menu/koutou/shikaku/07111315.htm"],["大学設置基準 第30条","https://laws.e-gov.go.jp/law/331M50000080028"]];
const TB_MAIL=`Hello,

My name is [Your Name]. I am an international student on the [sport] team.
I am having trouble with [classes / my scholarship / my team / my health].
I would like to understand my options before I make a decision.
Could I meet with you this week?

Thank you,
[Your Name]
Student ID: [number]`;
VIEWS["g-trouble"]=()=>`${gHead("進学ガイド｜うまくいかないとき","留学が<br>うまくいかないとき","試合に出られない、奨学金が減る、授業がつらい、大学を移りたい、日本に戻りたい。そうなったときの決まりと、相談する人をまとめました。行く前に、親子で一度読んでおくと安心です。")}
<h2 class="ab-h">まず、何をすればいい？</h2>
${stP("大きな決断を、1人で急いでしないことです。部をやめる、授業をやめる、飛行機に乗る。この3つは、先に相談すれば守れたものを、失うことがあります。")}
<table class="stack st-t"><thead><tr><th>困っていること</th><th>先に話す人</th></tr></thead><tbody>
<tr><th scope="row">ビザ、授業を減らす、休む、帰国する</th><td>留学生の担当者（DSO）</td></tr>
<tr><th scope="row">出場の資格、大学を移る、部をやめる</th><td>運動部の規則の担当者（compliance）</td></tr>
<tr><th scope="row">奨学金が減る、なくなる</th><td>奨学金の担当の部署（financial aid office）</td></tr>
<tr><th scope="row">授業がむずかしい、単位がとれない</th><td>履修の相談員（academic advisor）</td></tr>
<tr><th scope="row">体や心がつらい</th><td>アスレティックトレーナー、大学の保健センターやカウンセリングの窓口</td></tr>
<tr><th scope="row">暴力、いやがらせ、差別</th><td>大学の担当者（Title IX Coordinator など）。危ないときは<span class="nw">911</span></td></tr></tbody></table>
<h2 class="ab-h">試合に出られないときは？</h2>
${stP("まずコーチに時間をとってもらい、「試合に出るために、何を伸ばせばいいですか」と聞きます。答えはメモに残し、数週間後にもう一度確かめます。","D1とD2では、出られる期間は5年間です。けがや、試合に出なかった年の分も、原則として年数は進みます。待つのか、移るのかを、残りの年数を見て考えます。")}
${fqR(["me-years","残りの出場期間を計算する"],["g-week","選手の1週間"])}
<h2 class="ab-h">奨学金は、急になくなる？</h2>
${stP("D1の規則では、約束した期間の途中に、次の理由で奨学金を減らしたり、取り消したりすることはできません。")}
<ul class="ab-u"><li>競技の成績や、チームへの貢献が足りない</li><li>けが、病気、心や体の不調</li></ul>
${stP("一方で、次のときは、減らされたり、なくなったりすることがあります。")}
<ul class="ab-u"><li>自分の都合で、部をやめた</li><li>成績などで、試合に出る資格を失った</li><li>大きな規則違反や、うその申告をした</li><li>大学を移りたいと、書面で届け出た（その学期が終わるまでは続く。休みの間に届け出ると、すぐに止まることがある）</li></ul>
${stP("大学は、減らす前に、意見を言える場（hearing）があることを書面で知らせます。次の年度の奨学金を減らす、続けない、というときは、7月1日までに書面で知らせ、不服の申し立てのしかたも伝えます。この期限は、D1とD2で同じです。書面が届いたら、申し立ての締め切りをすぐに確かめてください。","1年ごとの約束か、何年分かの約束かで、次の年の守られ方がちがいます。サインした書面は、いつでも見られるように保存しておきます。")}
${fqR(["m-aid","運動部の奨学金"],["g-care","けがと保険"])}
<h2 class="ab-h">授業がつらいときは？</h2>
${stP("学生ビザ（F-1）の大学生は、1学期に12単位以上をとる必要があります。つらいからと、自分だけの判断で授業をやめると、学生ビザの決まりに違反することがあります。","先に留学生の担当者に相談すると、限られた場合に、単位を減らすことが認められます。英語や授業の進め方に慣れないとき、病気やけがのときなどです。試合に出る資格にも関わるので、運動部の担当者にも話してください。")}
${fqR(["g-visa","学生ビザでできること"],["g-eng","英語の準備"])}
<h2 class="ab-h">心がつらいときは？</h2>
${stP("NCAAは、すべての選手に、少なくとも年に1回、心の健康を確かめることを大学にすすめています。多くの大学に、カウンセリングの窓口があります。日本語で話せる人がいるか、通訳を使えるかも、聞いてかまいません。")}
<ul class="ab-u"><li><b>すぐに助けが必要なとき</b>：<span class="nw">988</span>に電話するか、メッセージを送る。アメリカの相談の窓口で、24時間、無料で使える（英語・スペイン語）。命の危険があるときは<span class="nw">911</span></li><li><b>話すのがこわいとき</b>：英語で「I am not okay. Can you help me find someone to talk to?」（大丈夫ではありません。話せる人を探すのを手伝ってください）と、トレーナーや寮の担当者に見せる</li><li><b>家族の方へ</b>：連絡がへった、眠れていない、食べていない、というときは、競技の話より先に、体調を聞く</li></ul>
${stP("D1の留学生の選手15人に話を聞いた研究では、着いたばかりのころに心の状態がゆらぎ、その後は全体によくなっていました。はじめの数か月がつらいのは、あなただけではありません。")}
${fqR(["l-cope","行く前にできる心の準備"],["l-top","留学生選手の研究"])}
<h2 class="ab-h">ほかの大学に移れる？</h2>
${stP("移れます。ただし、順番が大事です。ほかのNCAAの大学のコーチは、決められた届け出がすむまで、あなたを勧誘できません。")}
<ol class="ab-u"><li>規則の担当者に、届け出ができる時期、残りの出場年数、移った先ですぐ試合に出られるかを聞く</li><li>奨学金の担当に、届け出たあと、いまの奨学金がどうなるかを聞く</li><li>履修の相談員に、単位がどれだけ移せるかを聞く</li><li>書面で届け出る。大学が、転校を希望する選手の一覧（Transfer Portal）に名前をのせる</li><li>新しい大学の合格と、奨学金の書面をもらう</li><li>留学生の担当者に合格の書類を出し、記録を移す日を決める。新しい大学から、新しいI-20をもらう</li><li>新しい課程が始まってから15日以内に、新しい大学の留学生の担当者に連絡する</li></ol>
${stP("届け出れば、必ず次が見つかるわけではありません。2024-25年度に一覧に入ったD1の選手のうち、NCAAの別の大学に移ったのは68%でした。残りの32%は、競技をやめたか、NCAAではない大学に移った可能性があります。","転校の決まりは、変わろうとしています。大学スポーツ法案が成立すると、2回目の転校では、次の1年は試合に出られなくなる見込みです（まだ成立していません）。また、留学生が1年目に移ることを制限する国の規則は、2026年11月に裁判所が無効にしました。動く前に、いまの決まりを担当者に確かめてください。")}
${fqR(["g-transfer","編入と単位"],["u-rules","規則の改正"],["g-juco","短大に移る道"])}
<h2 class="ab-h">部をやめても、大学に残れる？</h2>
${stP("入学の資格は、運動部とは別です。授業を続け、学費を払えれば、学生として残れます。ただし、自分からやめると、運動部の奨学金はなくなることがあります。家計や成績による奨学金に申しこめるかを、やめる前に聞いてください。")}
<h2 class="ab-h">休学したり、日本に戻ったりするときは？</h2>
${stP("飛行機を予約する前に、必ず留学生の担当者に話してください。認められた退学や休学の手続きをすると、手続きの日から15日以内にアメリカを出ます。手続きをしないで授業に出なくなると、違反として記録され、次にアメリカに行くときに困ることがあります。")}
<ul class="ab-u"><li><b>また戻りたいとき</b>：アメリカの外にいる期間が5か月より短いかどうかで、手続きが変わる。戻る予定を先に伝える</li><li><b>持ち帰るもの</b>：成績証明書、授業の内容がわかる書類（シラバス）、I-20、奨学金の書面、けがや治療の記録</li><li><b>寮と保険</b>：寮の契約の解約金、学費が返ってくる期限、保険が切れる日を確かめる</li></ul>
<h3 class="pr-h3">日本の大学に入れる？</h3>
${stP("道はあります。アメリカの短大を卒業した人は、日本の大学に編入（途中の学年に入学）する資格があります。4年制大学を途中でやめた人の受け入れは、大学によってちがいます。編入、転入、帰国生の入試、1年生からの入学のどれに当てはまるかを、大学の入試の担当に聞いてください。","アメリカの大学でとった単位は、日本の大学が認めれば、入学したあとの単位に数えられます。学期の途中でやめると、その学期の単位は残らないことがあります。できれば、学期を終えてから移ります。")}
<h2 class="ab-h">行く前に、親子で決めておくことは？</h2>
<ul class="ab-u"><li>奨学金がなくなったら、家庭で何年、いくらまで払えるか</li><li>「ここまで来たら相談する」という合図（眠れない日が続く、成績が落ちた、など）</li><li>1学期が終わったときに、続けるかどうかを話し合う日</li><li>競技をやめても、その大学で学びたいか</li><li>急に帰国するときの、飛行機の費用</li></ul>
${stP("途中で道を変えることは、失敗とはかぎりません。とった単位と英語、身についたことは、次の場所でも使えます。")}
${fqR(["g-offer","オファーと署名"],["m-calc","奨学金がないときの費用"],["g-choose","大学の選び方"],["g-parent","保護者の方へ"])}
<h2 class="ab-h">相談の予約は、英語でどう頼む？</h2>
${stP("大学の担当者に送るメールの例文です。[ ] の中を、自分のことに変えてください。くわしい事情は、会ってから話してかまいません。")}
${cmBox("相談の予約のメール（英語）",TB_MAIL,"en")}
<p class="mut2">日本語の意味：[名前]です。[種目]の部の留学生です。[授業・奨学金・チーム・健康]のことで困っています。決める前に、どんな方法があるかを知りたいです。今週、お会いできますか。</p>
<p class="cite nokp">出典：${TB_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。心の研究は、Hayashi ほか（2026）Journal of Clinical Sport Psychology。くわしくは「論文の一覧」にあります。奨学金の規則は2025-26年度の条文で、2026-27年度の条文は読めていません。この内容は、法律や医療の助言ではありません。ビザは留学生の担当者に、体や心のことは医師や専門家に確かめてください。例文と、親子で決めておくことは、このサイトが作ったものです。</p>${gNext()}`;



const LF_SRC=[["外務省 海外安全ホームページ「アメリカ合衆国 安全対策基礎データ」（2026年5月）","https://www.anzen.mofa.go.jp/info/pcsafetymeasure_221.html"],["外務省「在留届」","https://www.ezairyu.mofa.go.jp/RRnet/index.html"],["アメリカ国土安全保障省「Driving in the United States」","https://studyinthestates.dhs.gov/students/study/driving-in-the-united-states"],["同「Obtaining a Social Security Number」","https://studyinthestates.dhs.gov/students/work/obtaining-a-social-security-number"],["大学の安全の報告書を定めた法律（合衆国法典 第20編1092条(f)）","https://www.law.cornell.edu/uscode/text/20/1092"],["タルサ大学「Housing Requirement」","https://utulsa.edu/housing/requirement/"],["ケース・ウェスタン・リザーブ大学「Winter Break Housing」","https://case.edu/housing/application-process/first-year-second-year-and-greek-students-winter-break-housing"],["ノースカロライナ大学シャーロット校「Meal Plans」","https://dining.charlotte.edu/meal-plans/"],["ジェームズ・マディソン大学「Additional Meals」","https://www.jmu.edu/athleticsbusinessoffice/travel/team-travel/additional-meals.shtml"],["バージニア・コモンウェルス大学「Rules Education」（賭けの規則）","https://athleticscompliance.vcu.edu/student-athletes/rules-education/"],["南カリフォルニア大学「Setting up a Bank Account」","https://ois.usc.edu/living-in-la/money/u-s-bank-account"],["ワシントン大学タコマ校「Banking」","https://www.tacoma.uw.edu/node/3622"]];
const LF_MAIL=`Subject: Housing and meals - [Your Name], incoming student-athlete

Hello,

My name is [Your Name]. I am from Japan, and I will join the [sport] team in [August 2027].
I have a few questions about living on campus.

1. Do first-year students have to live in a residence hall?
2. When can I move in? My team may start practice before classes begin.
3. Can I stay in my room during Thanksgiving, winter break, and summer?
4. Which meal plan do you recommend, and when are the dining halls closed?
5. Can I choose a roommate, or will you choose one for me?

Thank you,
[Your Name]`;
VIEWS["g-life"]=()=>{const rb=Object.values(MU()).map(u=>u[5]).filter(Boolean).sort((a,b)=>a-b),md=rb.length?rb[Math.floor(rb.length/2)]:0;
return `${gHead("進学ガイド｜寮と生活","アメリカの大学で、<br>どんな生活をする？","寮、食事、お金、車、安全。日本とちがうところと、行く前に大学に聞いておくことをまとめました。大学の名前は、実際の決まりの例として出しています。")}
<h2 class="ab-h">どこに住む？</h2>
${stP("寮は、大学の中にあります（residence hall、dorm）。1年生に、寮に住むことを義務づけている大学もあります。たとえばタルサ大学では、1年生は寮に、2年生も大学の中に住み、食事のプランにも入ります（家族と住む人などは例外）。","2人部屋で、シャワーやトイレを何人かで使う寮もあります。ルームメイトは、申しこむときの質問への答えをもとに決まることも、自分で相手を選べることもあります。")}
<ul class="ab-u"><li><b>入れる日</b>：運動部の練習は、授業より早く始まることがある。その日から寮に入れるかを、先に聞く</li><li><b>申しこみ</b>：合格しただけでは、部屋は決まらない。寮の申しこみの締め切りと、申込金を確かめる</li><li><b>ルームメイトとの約束</b>：寝る時間、友だちを呼ぶ日、そうじを、はじめの週に話して決める。合わないときは、寮の担当の学生（RA）に相談する</li></ul>
${fqR(["g-depart","合格してから渡米するまで"],["l-cope","新しい環境への準備"])}
<h2 class="ab-h">休みの間、寮は閉まる？</h2>
${stP("閉まる大学があります。ケース・ウェスタン・リザーブ大学では、1・2年生の寮は冬休みに閉まります。2026年は12月17日から1月7日までで、残りたい人は、別に申しこんでお金を払います。その間は、食堂も閉まります。","日本に帰らない人は、11月の感謝祭、冬休み、春休み、夏休みにどこで過ごすかを、航空券を買う前に決めておきます。シーズン中の運動部には、別の決まりがあることもあるので、コーチに聞いてください。")}
<h2 class="ab-h">食事は、どうする？</h2>
${stP("食堂で食べられる回数などを、学期のはじめにまとめて買います。これを「meal plan」といいます。回数が決まったものと、毎日使えるものがあります。寮の種類によって、買うことが決まりになっている大学もあります。"+(md?`寮と食事の1年間の費用は、このサイトで調べた${rb.length}校の真ん中で、約${n0(Math.round(md/100)*100)}ドルでした（2024-25年度）。`:""))}
<ul class="ab-u"><li><b>食堂が閉まる日</b>：ノースカロライナ大学シャーロット校では、2027年の春休み（3月6日〜13日）に、すべての食堂が閉まる。休みの間の食事を考えておく</li><li><b>選手の食事</b>：D1の大学は、ふつうの食事のほかに、選手に食事や軽食を出すことができる。どれだけ出るかは、大学の予算でちがう</li><li><b>アレルギー</b>：食べられないものは、食堂の担当者とトレーナーに、入学の前に英語で伝える</li></ul>
${fqR(["m-cost","大学ごとの学費と寮・食事の費用"],["m-aid","奨学金に入っているもの"])}
<h2 class="ab-h">お金と電話は？</h2>
<ul class="ab-u"><li><b>銀行の口座</b>：着いてから作れる。社会保障番号（SSN）がなくても作れる銀行があるが、断られることもあるので、先に電話などで聞く。パスポート、学生ビザ、I-20、I-94（入国の記録）を持っていく</li><li><b>社会保障番号（SSN）</b>：許可をもらって働く学生がとる番号。働かない学生は、ふつうはとれない。人に見せたり、メールで送ったりしない</li><li><b>電話</b>：着いた日から使えるようにしておく。日本の銀行などの確認の番号がSMSで届く人は、日本の電話番号をどう残すかを、出発の前に決める</li><li><b>あやしい連絡</b>：警察や大使館を名のって、お金を求める電話の詐欺がふえている。いったん切って、人に相談する</li></ul>
${fqR(["g-work","学生ビザで働く"],["g-visa","ビザ・お金"])}
<h2 class="ab-h">車は必要？</h2>
${stP("大学の中の寮に住み、食堂を使うなら、毎日の授業と食事に車はいりません。買い物や空港への行き方は、町や大学でちがいます。大学のバスがないかを、大学のページで「shuttle」「transportation」と検索して調べてください。","運転するには、免許が必要です。決まりは州ごとにちがいます。国土安全保障省は、留学生の担当者に州の決まりを聞き、入国してから10日待って申しこむように説明しています。友だちの車を借りるときは、保険が使えるかを必ず確かめてください。お酒を飲んだ人の車には、乗りません。")}
<h2 class="ab-h">治安は、だいじょうぶ？</h2>
${stP("外務省は、アメリカの犯罪は、人口のちがいを考えても日本よりずっと多いと説明しています。同じ町の中でも、安全とされる場所と、近づかないほうがよい場所があります。","国の奨学金などの制度に入っている大学は、犯罪の件数と安全の取り組みを、毎年の報告書で公開しています。大学名と「annual security report」で検索すると、読むことができます。")}
<ul class="ab-u"><li>夜は1人で歩かない。大学の人が一緒に歩いてくれたり、送ってくれたりするサービスがないかを調べる</li><li>寮の入口で、知らない人を一緒に入れない。部屋のかぎをかける</li><li>大学の緊急の知らせ（メールやSMS）に登録する</li><li>緊急のときは<span class="nw">911</span>。警察も、消防も、救急車も同じ番号。救急車は、ほとんどの地域でお金がかかる</li><li>銃の事件にあったときは「逃げる、隠れる、最後の手段として戦う」。大学の訓練や説明会に出ておく</li></ul>
${fqR(["g-care","けがと保険"],["g-women","女子選手の相談先"],["g-trouble","うまくいかないとき"])}
<h2 class="ab-h">日本とちがう、法律は？</h2>
<table class="stack st-t"><thead><tr><th>こと</th><th>決まり</th></tr></thead><tbody>
<tr><th scope="row">お酒</th><td>21歳になるまで、飲むことも買うことも、すべての州で禁止。日本で20歳になっていても、飲めない</td></tr>
<tr><th scope="row">大麻</th><td>みとめている州でも、手を出さない。アメリカの国の法律では禁止で、日本の法律で罪に問われることもある。大学や運動部の決まりもある</td></tr>
<tr><th scope="row">賭け</th><td>許可された場所のほかでは禁止。NCAAの選手は、大学のスポーツに賭けることを規則で禁じられている。友だちに、チームのけが人などの情報を話すのもいけない</td></tr>
<tr><th scope="row">夜の外出</th><td>18歳になる前などの若い人に、夜の外出を禁じている町が多い。時間と年齢は町ごとにちがう</td></tr>
<tr><th scope="row">身分の証明</th><td>18歳以上の外国人は、登録の証明（I-94など）をいつも持ち歩く</td></tr>
<tr><th scope="row">引っこし</th><td>住所が変わったら、10日以内に届け出る。寮を移るときも、留学生の担当者に伝える</td></tr></tbody></table>
<h2 class="ab-h">着いたら、はじめにすることは？</h2>
<ol class="ab-u"><li>留学生の担当者（DSO）に、着いたことを知らせる</li><li>家族に、寮の住所と、部屋の番号を伝える</li><li>日本の外務省に「在留届」を出す。3か月以上住む人は、出すことになっている。ネットで出せる</li><li>電話、銀行の口座、学生証を用意する</li><li>保健センター、カウンセリングの窓口、大学の警察の場所と番号を、電話に登録する</li><li>インターネットでI-94を印刷するか、保存する</li></ol>
<h2 class="ab-h">出発の前に、大学に聞くことは？</h2>
${stP("寮の担当の部署（Housing）に送るメールの例文です。コーチにも、同じ内容を送っておくと安心です。[ ] の中を、自分のことに変えてください。")}
${cmBox("寮と食事について聞くメール（英語）",LF_MAIL,"en")}
<p class="mut2">日本語の意味：1. 1年生は寮に住まなければなりませんか　2. いつ入れますか。練習は授業の前に始まるかもしれません　3. 感謝祭、冬休み、夏休みの間も部屋にいられますか　4. どの食事のプランがよいですか。食堂はいつ閉まりますか　5. ルームメイトは自分で選べますか</p>
${fqR(["g-area","地域と気候"],["g-drug","薬とサプリ"],["g-week","選手の1週間"],["l-time","時差と家族との連絡"],["g-parent","保護者の方へ"])}
<p class="cite nokp">出典：${LF_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。選手の食事は、ジェームズ・マディソン大学がのせている2015-16年度のNCAAの規則によります。寮、食堂、銀行の決まりは、大学や銀行でちがい、年ごとに変わります。暮らしの工夫と例文は、このサイトが作ったものです。</p>${gNext()}`};



const CP_SRC=[["ジョージア大学 規則担当「NCAA Bylaws Concerning Camps」","https://compliance.sports.uga.edu/camps/ncaa-bylaws-concerning-camps/"],["Indiana Soccer Camp「Summer Camp FAQ」（2027年夏）","https://indianasoccercamp.com/summer-camp/summer-camp-faq/"],["アメリカ国務省「9 FAM 402.5」（学生ビザの審査の手引き）","https://fam.state.gov/FAM/09FAM/09FAM040205.html"],["同「9 FAM 402.2」（観光などのビザの審査の手引き）","https://fam.state.gov/FAM/09FAM/09FAM040202.html"],["外務省 海外安全ホームページ「アメリカ合衆国 安全対策基礎データ」（2026年5月）","https://www.anzen.mofa.go.jp/info/pcsafetymeasure_221.html"],["ESTAの公式サイト","https://esta.cbp.dhs.gov/"],["トビタテ！留学JAPAN 新・日本代表プログラム【高校生等対象】2027年度募集要項","https://tobitate-mext.jasso.go.jp/newprogram/assets/pdf/2027_12th_hs_applicant_guidelines.pdf"]];
const CP_MAIL=`Subject: Question about your [2027] summer camp - camper from Japan

Hello,

My name is [Taro Yamada]. I am a [16]-year-old [soccer] player from Japan.
I am interested in your camp from [July 1] to [July 4]. I have a few questions.

1. Can a player who lives in Japan join the camp?
2. What is included in the fee? Are housing and meals included?
3. Can I stay the night before and the night after the camp?
4. Is there someone who can meet me at the airport?
5. What kind of health insurance and medical forms do I need?
6. My English is limited. Is that a problem?

Thank you,
[Taro Yamada]`;
VIEWS["g-camp"]=()=>`${gHead("進学ガイド｜短期留学・キャンプ","短期のスポーツ留学は、<br>どうやって行く？","夏休みなどに、数日から数か月だけアメリカで練習する方法です。大学のキャンプのしくみ、費用、ビザ、高校生が使える奨学金をまとめました。")}
<h2 class="ab-h">短期で行くには、どんな方法がある？</h2>
<table class="stack st-t"><thead><tr><th>方法</th><th>長さの目安</th><th>向いている人</th></tr></thead><tbody>
<tr><th scope="row">大学のキャンプ</th><td>1日〜1週間</td><td>大学の施設とコーチを、自分の目で見たい</td></tr>
<tr><th scope="row">民間のアカデミーなどのキャンプ</th><td>1週間〜数か月</td><td>練習の量をふやしたい</td></tr>
<tr><th scope="row">語学学校と練習の組み合わせ</th><td>2週間〜数か月</td><td>英語を主に伸ばしたい</td></tr>
<tr><th scope="row">高校の留学</th><td>1学期〜1年</td><td>アメリカの高校生活と、部活動を経験したい</td></tr></tbody></table>
<p class="mut2">長さの目安は、このサイトがまとめたものです。プログラムによってちがいます。</p>
${fqR(["g-hs","高校からアメリカに行く"],["g-eng","英語は、どのくらい必要？"])}
<h2 class="ab-h">大学のキャンプは、だれでも参加できる？</h2>
${stP("大学が開くキャンプは、だれでも申しこめる形でなければならない、とNCAAの規則で決まっています。分けてよいのは、人数、年齢、学年、性別だけです。ただし、外国に住む人の受け入れや、保険の条件は、キャンプごとに確かめてください。")}
<ul class="ab-u"><li>運動部の選手として期待されている高校生だけを、無料にしたり、安くしたりすることはできない。早く申しこんだ人の割引など、競技の力と関係のない割引はある</li><li>「Elite Camp」「ID Camp」という名前でも、力で選ばれたとはかぎらない</li></ul>
<h3 class="pr-h3">実際のキャンプの例</h3>
${stP("インディアナ大学で開かれる、男子のサッカーキャンプ（11〜18歳）の、2027年の夏の例です。")}
<table class="stack st-t"><thead><tr><th>こと</th><th>内容</th></tr></thead><tbody>
<tr><th scope="row">日程</th><td>7月1日〜4日、7月8日〜11日の2回</td></tr>
<tr><th scope="row">費用</th><td>730ドル（寮と食事をふくむ）。日本からの飛行機代、空港からの交通費、保険は別</td></tr>
<tr><th scope="row">支払い</th><td>申しこむときに300ドル、残りは3月1日まで</td></tr>
<tr><th scope="row">取り消し</th><td>30日より前なら、75ドルを引いて返金。始まる前の1週間は、返金なし</td></tr>
<tr><th scope="row">書類</th><td>医療の同意書と、責任についての書類。健康診断はいらない</td></tr>
<tr><th scope="row">空港</th><td>送り迎えはない</td></tr></tbody></table>
<p class="mut2">すすめるために選んだものではありません。費用と決まりの例として出しています。</p>
<h2 class="ab-h">キャンプに行けば、スカウトされる？</h2>
${stP("約束はされません。キャンプの案内のメールが届いても、選手としてほしい、という意味とはかぎりません。大学は、多くの人に案内を送ります。","進学のために行くなら、先にコーチへ動画を送り、「キャンプで見てもらえますか」と聞きます。コーチが自分の種目と学年の選手をさがしていて、キャンプの間ずっといることがわかってから、飛行機を予約してください。")}
${fqR(["g-tryout","トライアウトとキャンプのちがい"],["g-cal","コーチと話せる時期"],["g-video","動画の作り方"])}
<h2 class="ab-h">ビザは必要？</h2>
${stP("アメリカの国務省の手引きでは、高校生や大学生向けの夏のプログラムは、多くの場合、学生ビザではなく、観光などのビザ（B-2）でできる活動だとされています。日本の国籍の人は、90日までの観光などなら、ビザのかわりにESTA（電子渡航認証）で行けます。")}
<ul class="ab-u"><li><b>ESTA</b>：出発の72時間前までに申しこむことがすすめられている。手数料は<span class="nw">40.27ドル</span>（2026年5月）。高い手数料をとる代行のサイトがあるので、公式サイトから申しこむ。滞在はのばせない</li><li><b>学生ビザがいるとき</b>：フルタイムの授業を受けるとき、大学や高校の単位をとるとき。学校からI-20をもらう。語学学校は、授業の時間によって変わるので、学校に確かめる</li><li><b>お金をもらわない</b>：ESTAや観光のビザで、コーチの手伝いなどの仕事をして、お金を受け取ることはできない</li></ul>
${stP("どれに当てはまるかを決めるのは、アメリカの大使館と、入国のときの審査官です。キャンプの主催者に「I-20を出すプログラムですか」と聞き、迷うときは大使館の案内で確かめてください。キャンプの申込書、宿泊先、帰りの航空券は、すぐに見せられるようにしておきます。")}
<h2 class="ab-h">高校生が1人で行くときは？</h2>
<ul class="ab-u"><li>保護者の同意書を、英語で作って持っていく。アメリカの入国に必ずいるものではないが、外務省は、正当な旅行だと自分で説明できるようにしておくことを案内している</li><li>航空会社によって、子どもが1人で乗るときの決まりがちがう。乗りつぎの空港で夜を明かさない便を選ぶ</li><li>空港からの行き方、前の日と後の日の宿を決める。18歳になる前の人だけでは泊まれないホテルもある</li><li>海外旅行保険が、競技中のけがに使えるかを、申しこむ前に書面で確かめる。アメリカの治療費は高い</li><li>主催者の緊急の電話番号と、日本の家族への連絡の順番を、紙に書いて持つ</li></ul>
${fqR(["g-care","けがと保険"],["g-life","治安と、日本とちがう法律"],["g-parent","保護者の方へ"])}
<h2 class="ab-h">高校生が使える奨学金はある？</h2>
${stP("文部科学省と日本学生支援機構などの「トビタテ！留学JAPAN 新・日本代表プログラム」は、返さなくてよい奨学金です。高校生向けに「スポーツ・芸術探究コース」があり、競技の実績がなくても応募できます。練習するだけではなく、自分で問いを決めて調べる「探究活動」の計画が必要です。")}
<table class="stack st-t"><thead><tr><th>こと</th><th>2027年度（第12期）の内容</th></tr></thead><tbody>
<tr><th scope="row">対象</th><td>2027年4月に高校1〜3年生になる人。日本の国籍か、永住の許可がある人</td></tr>
<tr><th scope="row">留学の長さ</th><td>14日から365日まで。数日のキャンプだけでは、足りない</td></tr>
<tr><th scope="row">始まる日</th><td>2027年7月10日〜2028年3月31日</td></tr>
<tr><th scope="row">金額（アメリカ）</th><td>31日までなら16万円（家計の基準をこえる人は6万円）と、準備のお金35万円</td></tr>
<tr><th scope="row">スポーツ・芸術の人数</th><td>120人の予定</td></tr>
<tr><th scope="row">締め切り</th><td>学校から機構への申請は、2027年1月21日まで（学校のアカウントの申請は1月15日まで）。新しく高校1年生になる人は、4月21日までの日程もある</td></tr></tbody></table>
${stP("応募は、高校を通して行います。学校の中の締め切りは、もっと早くなります。応募したい人は、すぐに先生に相談してください。今年まにあわない人は、次の年の募集を待って、計画を作っておきます。")}
${fqR(["m-jpaid","大学の留学に使える日本の奨学金"],["g-teach","先生の方へ"])}
<h2 class="ab-h">申しこむまでの順番は？</h2>
<ol class="ab-u"><li>目的を1つ決める（大学を見る、英語、練習、コーチに会う）</li><li>自分の高校の大会と、テストの日を確かめる</li><li>大学の運動部のページで「camp」を探す。種目の名前と「camp 2027」でも検索する</li><li>主催者に、下のメールで質問する</li><li>費用の合計を出す（参加費、飛行機、宿、交通、保険、ESTA）</li><li>取り消しの決まりを読んでから、申しこむ</li><li>パスポート、ESTA、保険、航空券を用意する</li></ol>
${stP("留学の会社のツアーに入るときも、参加費の中身、だれが教えるか、取り消しの決まりを、書面でくらべてください。")}
${cmBox("キャンプの主催者に聞くメール（英語）",CP_MAIL,"en")}
<p class="mut2">日本語の意味：1. 日本に住む選手も参加できますか　2. 参加費に何が入っていますか。寮と食事は入っていますか　3. 前の日と後の日も泊まれますか　4. 空港で迎えてくれる人はいますか　5. どんな保険と健康の書類が必要ですか　6. 英語があまり話せませんが、問題ありませんか</p>
${fqR(["g-late","卒業後・社会人から"],["g-agent","エージェントは必要？"],["g-choose","大学の選び方"])}
<p class="cite nokp">出典：${CP_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。ビザの説明は一般的な情報で、法律の助言ではありません。キャンプの規則は、大学の規則担当の説明によります。くらべ方、順番、例文は、このサイトが作ったものです。</p>${gNext()}`;



const MJ_SRC=[["NATA「Obtain Certification」","https://www.nata.org/about/athletic-training/obtain-certification"],["CAATE「Professional Programs」","https://caate.net/Programs/Professional/Professional-Programs"],["BOC「Steps to Becoming Certified」","https://bocatc.org/candidates/steps-to-become-certified"],["国土安全保障省「STEM Designated Degree Program List」（2024年7月）","https://www.ice.gov/doclib/sevis/pdf/stemList2024.pdf"],["教育省の統計センター「CIP 31.0505」","https://nces.ed.gov/ipeds/cipcode/cipdetail.aspx?y=56&cip=31.0505"],["ボウリンググリーン州立大学「Sport Management」","https://www.bgsu.edu/education-and-human-development/applied-human-development/sport-management.html"],["イーロン大学「Sport Management」","https://www.elon.edu/u/academics/communications/sport-management/"],["日本スポーツ協会「アスレティックトレーナー」","https://www.japan-sports.or.jp/coach/tabid218.html"],["NSCAジャパン「CSCSの学位の条件」（2024年、英語）","https://nsca-japan.or.jp/cms/wp-content/uploads/2024/07/CSCS_Degree-Requirements.pdf"]];
const MJ_MAIL=`Subject: Question about the [Sport Management] major - student from Japan

Hello,

My name is [Taro Yamada]. I am a high school student in Japan, and I am interested in the [Sport Management] major. I have a few questions.

1. What is the CIP code of this major? Is it on the STEM list for the OPT extension?
2. Is an internship required? Can international students do it?
3. Can students on a varsity team complete this major in four years?
4. Do I apply to this major when I apply to the university, or after I enroll?
5. What jobs or graduate schools do your graduates go to?

Thank you,
[Taro Yamada]`;
VIEWS["g-major"]=()=>`${gHead("進学ガイド｜スポーツを学ぶ","アメリカの大学で、<br>スポーツを学ぶには？","スポーツマネジメント、運動科学、アスレティックトレーナー。スポーツに関わる専攻のちがいと、資格、卒業後の仕事につながる選び方をまとめました。選手にならない人も読めます。")}
<h2 class="ab-h">どんな専攻がある？</h2>
<table class="stack st-t"><thead><tr><th>専攻</th><th>学ぶこと</th><th>つながる仕事の例</th></tr></thead><tbody>
<tr><th scope="row">スポーツマネジメント（Sport Management）</th><td>チームや大会の運営、チケット、広告、法律、お金</td><td>球団、リーグ、大学の体育局、イベントの会社</td></tr>
<tr><th scope="row">運動科学・キネシオロジー（Exercise Science / Kinesiology）</th><td>体のしくみ、動き、運動の効果</td><td>体力づくりの指導、研究。医療の大学院に進む人もいる</td></tr>
<tr><th scope="row">アスレティックトレーニング（Athletic Training）</th><td>けがの予防、手当て、回復の手伝い</td><td>チームや学校のアスレティックトレーナー</td></tr>
<tr><th scope="row">スポーツメディア（Sports Media / Journalism）</th><td>記事、映像、放送、広報</td><td>記者、映像の制作、チームの広報</td></tr>
<tr><th scope="row">体育の教育（Physical Education）</th><td>体育の教え方</td><td>学校の先生、コーチ</td></tr></tbody></table>
<p class="mut2">同じ名前でも、中身は大学によってちがいます。反対に、中身が近くても、名前がちがうことがあります。</p>
<p>専攻をスポーツにしなくても、スポーツの仕事はできます。経営、統計、コンピューター、会計を学んで、チームで働く道もあります。</p>
${fqR(["g-after","卒業したあと、どうなる？"],["j-careers","スポーツの仕事などに進んだ先輩"])}
<h2 class="ab-h">スポーツマネジメントでは、何をする？</h2>
${stP("ボウリンググリーン州立大学の例では、施設と大会の運営、収入と支出、宣伝と販売、スポーツの法律、スポーツ心理学、eスポーツなどの授業があります。現場での実習が、2回必要です。イーロン大学でも、インターンシップが必修です。")}
<ul class="ab-u"><li>専門の団体COSMAが、基準を満たした課程を認定している。認定がない大学が、悪いという意味ではない</li><li>留学生が学校の外で実習をするには、始める前に、国際課の許可（CPTなど）がいる。許可の前に始めると、ビザの条件に反する</li></ul>
<p class="mut2">2つの大学は、授業の例として出しています。すすめるために選んだものではありません。</p>
${fqR(["g-work","学生ビザで、どんな仕事ならできる？"])}
<h2 class="ab-h">トレーナーの資格は、どうやってとる？</h2>
${stP("アメリカの資格「ATC」をとるには、いまは大学院の修士が必要です。認定を受けた課程を修了し、BOCという団体の試験に合格します。大学の4年間だけで資格をとる課程は、2022年の秋のあと、新しい学生を受け入れていません。古い記事には「大学の4年でとれる」と書いてあるものがあるので、注意してください。")}
<ol class="ab-u"><li>大学で、解剖学、生理学、化学など、大学院が求める科目をとる（専攻は、運動科学でなくてもよい大学院がある。条件は大学院ごとに確かめる）</li><li>認定された修士の課程に出願する。CAATEのサイトで、認定された大学院を探せる</li><li>修士を修了して、BOCの試験を受ける</li><li>働く州の免許や登録の条件を満たす</li></ol>
${stP("日本で同じ仕事をするときの資格は、別にあります。日本スポーツ協会の「公認アスレティックトレーナー」は、協会の講習会か、協会が課程を認めた日本の大学や専門学校などでとります。アメリカの資格を持つ人の扱いは、このページでは確認できていません。日本で働きたい人は、先に協会に確かめてください。理学療法士は日本の国家資格で、アスレティックトレーナーとは別の資格です。")}
<h3 class="pr-h3">体力づくりの専門家（CSCS）</h3>
${stP("筋力トレーニングなどの指導の資格「CSCS」は、いまは大学を卒業した人か、4年生が受けられ、専攻は問われません。決まった学位だけに変える計画があり、始まる年は変わることがあります。受ける年の条件を、NSCAジャパンで確かめてください。")}
<h2 class="ab-h">専攻の名前で、アメリカで働ける期間が変わる？</h2>
${stP("変わることがあります。学生ビザの人は、卒業のあと、専攻に関係する仕事を12か月までできます（OPT）。国が決めた理系（STEM）の一覧に入っている専攻なら、24か月のばせます。一覧に入っているかは、専攻の名前ではなく「CIPコード」という番号で決まります。")}
<table class="stack st-t"><thead><tr><th>専攻の番号</th><th>理系の一覧</th></tr></thead><tbody>
<tr><th scope="row">26.0908 運動生理学とキネシオロジー</th><td>入っている</td></tr>
<tr><th scope="row">26.0913 バイオメカニクス（体の動きの力学）</th><td>入っている</td></tr>
<tr><th scope="row">31.0505 運動科学とキネシオロジー</th><td>入っていない</td></tr>
<tr><th scope="row">31.0504 スポーツとフィットネスの運営（スポーツマネジメント）</th><td>入っていない</td></tr></tbody></table>
${stP("「Kinesiology」という同じ名前でも、大学が26.0908で登録しているか、31.0505で登録しているかで、結果が変わります。出願の前に、専攻の番号を大学に聞いてください。番号は、入学のあとにもらうI-20にも書いてあります。")}
<p class="mut2">一覧は2024年7月に新しくなったものです。一覧も、働ける期間の決まりも、変わることがあります。</p>
<h2 class="ab-h">競技をしながら、学べる？</h2>
${stP("学べますが、実習が多い専攻は、練習や遠征と重なることがあります。とくにアスレティックトレーニングの実習は、チームの活動と同じ時間になりやすいです。コーチには「この専攻を選んだ部員はいますか」と聞いてください。")}
<ul class="ab-u"><li>必修の授業が、練習の時間と重ならないか</li><li>実習を、シーズンではない学期や夏にできるか</li><li>専攻を変えると、卒業に必要な単位の進み方が足りなくなり、試合に出られなくなることがある。変える前に、学業の担当者に相談する</li></ul>
${fqR(["g-elig","試合に出るための条件"],["g-week","選手の1週間"],["g-choose","大学の選び方"])}
<h2 class="ab-h">選手にならなくても、チームに関われる？</h2>
${stP("関われる大学があります。多くの大学の運動部では、学生のマネージャー、映像の撮影、データの分析、試合の運営などを、学生が手伝っています。募集は、体育局のページや、学内の仕事の案内で探します。給料が出る仕事は、留学生の学内の仕事の決まりに入るので、始める前に国際課に聞いてください。")}
<h2 class="ab-h">出願の前に、大学に聞くメールは？</h2>
${cmBox("専攻について聞くメール（英語）",MJ_MAIL,"en")}
<p class="mut2">日本語の意味：1. この専攻のCIPコードは何ですか。OPTをのばせるSTEMの一覧に入っていますか　2. インターンシップは必修ですか。留学生もできますか　3. 運動部の学生が、4年でこの専攻を卒業できますか　4. 専攻は、出願のときに選びますか、入学のあとですか　5. 卒業生は、どんな仕事や大学院に進みますか</p>
${fqR(["g-apply","出願の方法"],["g-eng","英語は、どのくらい必要？"])}
<p class="cite nokp">出典：${MJ_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。仕事の例、両立の確かめ方、例文は、このサイトがまとめたものです。</p>${gNext()}`;



const LT_SRC=[["NCAA「Division I and II Age-Based Eligibility Rules」","https://www.ncaa.org/eligibility-center/division-i-and-division-ii-age-based-eligibility-rules/"],["NCAA「Summary of NCAA Regulations – Division III」（2025-26年度）","https://ncaaorg.s3.amazonaws.com/compliance/d3/2025-26/2025-26D3Comp_SummaryofNCAARegulations.pdf"],["NCAA「2027 Division III Official Notice」（議案2027-3）","https://ncaaorg.s3.amazonaws.com/governance/d3/legislation/2027/2027D3Gov_OfficialNotice.pdf"],["NAIA「5 Seasons of Competition FAQs」（2026年11月）","https://www.naia.org/wp-content/uploads/2026/11/5-Seasons-of-Competition-FAQs.pdf"],["NAIA「Official Handbook 2025-2026」","https://www.naia.org/wp-content/uploads/2026/05/2025_Official_Handbook.pdf"],["NJCAA「Handbook：Bylaws 2026-27」","https://ardor-prod-media.s3.us-east-2.amazonaws.com/files/404933495157163011/6b815aea7cf842719e5deeefd7dc9310-NJCAA-Handbook---Bylaws---2026-27-9-9-26.pdf"]];
const LT_MAIL=`Subject: [Soccer] player from Japan - finished high school in [March 2025]

Dear Coach [Last name],

My name is [Taro Yamada]. I am a [20]-year-old [midfielder] from Japan.
I finished high school in [March 2025], and I would like to enroll in [August 2027].

Since high school, I have [worked full time and played for a local amateur club].
I have never enrolled in a college or university.
I have not signed a professional contract or been paid to play.

My date of birth is [June 2006]. Could you tell me how many seasons I could play for your team?
Here is my video: [link]

Thank you,
[Taro Yamada]`;
VIEWS["g-late"]=()=>`${gHead("進学ガイド｜卒業後・社会人から","高校を卒業したあとでも、<br>スポーツ留学できる？","できます。ただし、NCAAのD1とD2では、入学がおそくなるほど、試合に出られる年数がへります。何歳まで出られるかと、働いてから行く人、日本の大学から行く人の注意をまとめました。")}
<h2 class="ab-h">何歳まで、試合に出られる？</h2>
${stP("NCAAなどの規則で決まっているのは、入学する年齢ではなく、試合に出られる年数です。数え方は、大学が入っている団体によってちがいます。")}
<table class="stack st-t"><thead><tr><th>団体</th><th>数え方</th><th>年齢の影響</th></tr></thead><tbody>
<tr><th scope="row">NCAA D1・D2</th><td>大学にフルタイムで入学したときか、19歳の誕生日のあとの年度の始まりの、早いほうから5年</td><td>大きい。入学していなくても、年数がへる</td></tr>
<tr><th scope="row">NCAA D3</th><td>大学に在籍した学期10回のうちに、4シーズンまで</td><td>いまは、年齢では決まらない。D1と同じ数え方にする案を、2027年1月の総会で決める</td></tr>
<tr><th scope="row">NAIA</th><td>大学に在籍した学期10回のうちに、4シーズンまで。2027年の秋からは5シーズンまで</td><td>年齢では決まらない</td></tr>
<tr><th scope="row">短大（NJCAA）</th><td>1つの種目で2シーズンまで</td><td>入学がおくれた人は、その間にしていたことを書いて出す</td></tr></tbody></table>
${fqR(["g-div","D1・D2・D3のちがい"],["g-naia","NAIAとは？"],["g-juco","短大から行く"])}
<h2 class="ab-h">D1・D2では、あと何年出られる？</h2>
${stP("3月に日本の高校を卒業して、大学にはまだ入っていない人のめやすです。秋（8月ごろ）に入学するときの年数です。")}
<table class="stack st-t"><thead><tr><th>入学する秋</th><th>4〜8月生まれ</th><th>9〜3月生まれ</th></tr></thead><tbody>
<tr><th scope="row">卒業した年</th><td>5年</td><td>5年</td></tr>
<tr><th scope="row">1年後</th><td>4年</td><td>5年</td></tr>
<tr><th scope="row">2年後</th><td>3年</td><td>4年</td></tr>
<tr><th scope="row">3年後</th><td>2年</td><td>3年</td></tr>
<tr><th scope="row">4年後</th><td>1年</td><td>2年</td></tr>
<tr><th scope="row">5年後</th><td>なし</td><td>1年</td></tr></tbody></table>
<p class="mut2">NCAAの説明をもとに、このサイトが計算したものです${conf("","d")}。18歳で卒業した人の場合です。自分の年数は、NCAAのEligibility Centerに確かめてください。</p>
${stP("例外は、妊娠、兵役、宗教の活動だけです。けが、仕事、お金の準備、受験のやり直しでは、のびません。1年おくれるだけで変わるので、「英語を勉強してから」「お金をためてから」と考えている人は、先にこの表を見てください。")}
${fqR(["me-years","生年月日から、くわしく計算する"],["g-elig","出場資格と、5年の数え方"])}
<h2 class="ab-h">働いてから行く人は、何に気をつける？</h2>
<ul class="ab-u"><li><b>お金をもらってプレーした人</b>：プロの契約、給料、実際の費用より多いお金を受け取ったことがあると、出場の資格に関わる。会社のチームでプレーしていた人も、仕事の給料と競技のお金の区別を、書類で説明できるようにする</li><li><b>D3</b>：高校を卒業して1年がすぎたあとに、お金をもらう試合や練習に参加すると、1年ごとに1シーズンを使ったと数えられる。入学したあとの1年間、試合に出られなくなることもある</li><li><b>NAIA</b>：高校を卒業して13か月目からあとに、プロのリーグや大会に出ると、1シーズンを使ったと数えられる</li><li><b>記録を残す</b>：入ったチーム、出た大会、受け取ったお金を、年と月がわかるように書いておく</li></ul>
${stP("お金をもらっていない活動でも、迷うものは、始める前に、行きたい大学の規則の担当者（Compliance）に聞いてください。")}
<h2 class="ab-h">日本の大学を出てから行く人は？</h2>
${stP("日本の大学に入学した時点で、D1とD2の5年が始まります。4年通って卒業すると、残りは多くて1年です。大学院生として、その1年を使う道があります。","NAIAは在籍した学期を数えるので、日本の大学の8学期も入ります。残りは2学期です。日本の大学の試合に出た年も、シーズンに数えられることがあります。4年制の途中で移りたい人は、早く動くほど、残りが多くなります。")}
${fqR(["g-compare","日本の大学とくらべる"],["g-transfer","日本の大学から行く"])}
<h2 class="ab-h">高校の成績や書類は、古くても使える？</h2>
<ul class="ab-u"><li>高校の成績証明書には、発行できる期間がある。卒業から年数がたっている人は、先に母校に、英語の成績証明書と卒業証明書が出せるかを聞く</li><li>D1とD2は、高校の科目と成績の審査がある。働いていた期間があっても、審査はなくならない</li><li>英語の試験の点数は、有効な期間が決まっていることが多い。出願の時期に合わせて受ける</li><li>先生の推薦状がいるときは、いまのコーチや上司に頼んでよいかを、大学に聞く</li></ul>
${fqR(["g-docs","英文の書類"],["g-apply","出願の方法"],["g-reg","NCAAへの登録"],["g-eng","英語は、どのくらい必要？"])}
<h2 class="ab-h">お金は、どう準備する？</h2>
${stP("学生ビザの手続きでは、1年目の費用を払えることを、残高証明などで示します。自分の貯金でも、家族の支援でもかまいません。日本の奨学金には、年齢や、高校を卒業してからの年数に条件があるものがあります。募集要項の「応募資格」を、最初に読んでください。会社をやめる前に、入学の許可と、競技の奨学金の書面を受け取っておきます。")}
${fqR(["m-jpaid","日本の奨学金"],["m-calc","自分で払う額を計算する"],["g-visa","学生ビザ"])}
<h2 class="ab-h">出場期間が残っていないときは？</h2>
<ul class="ab-u"><li>NAIAや短大を調べる。D1・D2の5年が終わっていても、出られることがある</li><li>大学のクラブチーム（Club Sports）や、学内の大会（Intramurals）で続ける。NCAAの出場期間とは関係がない</li><li>学生コーチ、マネージャー、分析などで、チームに関わる</li></ul>
<h2 class="ab-h">コーチには、何を伝える？</h2>
${stP("年齢をかくさずに、最初のメールで伝えます。生まれた年と月、高校を卒業した年と月、大学に在籍したことがあるか、お金をもらってプレーしたことがあるか、の4つがあれば、コーチは残りの年数を確かめられます。例文のうち、自分に当てはまらない文は、必ず書きかえてください。")}
${cmBox("コーチに送るメール（英語）",LT_MAIL,"en")}
<p class="mut2">日本語の意味：高校を[2025年3月]に卒業し、[2027年8月]に入学したいです。高校のあとは[働きながら、地域のアマチュアのクラブでプレー]しました。大学に在籍したことはありません。プロの契約をしたことも、お金をもらってプレーしたこともありません。生まれたのは[2006年6月]です。そちらのチームで、何シーズン出られるか教えてください。</p>
${fqR(["g-engup","英語が足りないとき"],["g-mail","コーチへの英語のメール"],["g-video","動画の作り方"])}
<p class="cite nokp">出典：${LT_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。表の年数、準備の順番、例文は、このサイトがまとめたものです。</p>${gNext()}`;



const CPR_SRC=[["文部科学省「令和7年度 私立大学入学者に係る初年度学生納付金等」","https://www.mext.go.jp/a_menu/koutou/shinkou/07021403/1412031_00006.htm"],["「国立大学等の授業料その他の費用に関する省令」","https://laws.e-gov.go.jp/law/416M60000080016"],["日本学生支援機構「令和6年度 学生生活調査」","https://www.jasso.go.jp/statistics/gakusei_chosa/2024.html"]];
VIEWS["g-compare"]=()=>{const c=fqMid(),d=Math.round(c.m/100)*100,y=Math.round(d*150/10000);return `${gHead("進学ガイド｜日本の大学とくらべる","スポーツ留学と日本の大学、<br>何がちがう？","スポーツ留学には、よい点も、大変な点もあります。日本の大学で競技を続ける道とくらべて、自分と家族で決めるための材料をまとめました。どちらがよい、という答えはありません。")}
<h2 class="ab-h">いちばん大きなちがいは？</h2>
<table class="stack st-t"><thead><tr><th>こと</th><th>アメリカの大学</th><th>日本の大学</th></tr></thead><tbody>
<tr><th scope="row">入り方</th><td>コーチに自分から連絡できる。入学の審査と、出場資格の審査は別</td><td>一般の入試、スポーツ推薦など。条件は大学ごとにちがう</td></tr>
<tr><th scope="row">始まる時期</th><td>多くは8月</td><td>多くは4月</td></tr>
<tr><th scope="row">授業の言葉</th><td>英語</td><td>多くは日本語</td></tr>
<tr><th scope="row">競技の奨学金</th><td>D1・D2・NAIAと、短大の1部・2部にある。多くは一部の額</td><td>大学ごとにちがう。大学に聞く</td></tr>
<tr><th scope="row">試合に出られる期間</th><td>NCAAのD1とD2では5年。年齢や入学の年から数える</td><td>連盟や種目ごとにちがう</td></tr>
<tr><th scope="row">成績の条件</th><td>成績や単位が足りないと、試合に出られない</td><td>大学や連盟ごとにちがう</td></tr>
<tr><th scope="row">チームの人数</th><td>登録できる人数に上限がある大学があり、毎年選び直されることもある</td><td>大学や部ごとにちがう</td></tr></tbody></table>
${fqR(["g-suisen","スポーツ推薦のしくみ"],["g-elig","出場資格"],["m-aid","奨学金"])}
<h2 class="ab-h">お金は、どのくらいちがう？</h2>
${stP(`このサイトで調べたアメリカの大学${c.n}校では、学費・寮と食事・教科書・生活費を合わせた1年間の費用の真ん中の額は、約${d.toLocaleString("en-US")}ドルです。1ドルを150円として計算すると、約${y}万円です（2024-25年度の公表価格。奨学金をもらう前の額で、渡航費と保険は入っていません）。`,"日本の大学生が1年間に使うお金は、学費と生活費を合わせて、平均で約202万円です（2024年度の調査）。")}
<table class="stack st-t"><thead><tr><th>日本の大学（昼間）</th><th>1年間の学費と生活費の平均</th></tr></thead><tbody>
<tr><th scope="row">国立・自宅から通う</th><td>約120万円</td></tr>
<tr><th scope="row">国立・アパートなど</th><td>約180万円</td></tr>
<tr><th scope="row">私立・自宅から通う</th><td>約191万円</td></tr>
<tr><th scope="row">私立・アパートなど</th><td>約269万円</td></tr></tbody></table>
<p class="mut2">調査の学費には、授業料のほかに、教科書、通学、課外活動のお金も入っています。入学した年には、入学料もかかります。国立大学の標準の授業料は年535,800円、入学料は282,000円。私立大学の平均は、授業料が年968,069円、入学料が240,365円です（2025年度）。部費、遠征費、用具のお金は、部に聞いてください。</p>
${stP("競技の奨学金がないままだと、アメリカのほうが高くなりやすいです。反対に、奨学金が大きければ、日本の大学より安くなる人もいます。大事なのは、大学の値段ではなく、奨学金を引いたあとに自分で払う額です。")}
${fqR(["m-calc","自分で払う額を計算する"],["m-jpaid","日本の奨学金"],["m-cost","大学ごとの学費"])}
<h2 class="ab-h">スポーツ留学の、よい点は？</h2>
<ul class="ab-u"><li>競技の力が、学費をへらすことにつながる場合がある</li><li>成績が足りないと試合に出られないので、競技をしながら、勉強も続けることになる</li><li>英語で学び、いろいろな国の選手と生活する</li><li>日本の高校で目立った実績がなくても、映像と記録を送って、自分から大学をさがせる</li><li>合わなかったときに、別の大学に移る道がある</li></ul>
<h2 class="ab-h">大変な点は？</h2>
<ul class="ab-u"><li><b>お金</b>：奨学金は一部のことが多く、円安になると負担がふえる</li><li><b>英語</b>：授業、レポート、チームの話し合いが、すべて英語になる</li><li><b>立場が変わりやすい</b>：コーチの交代や、チームの人数の都合で、次の年の約束が変わることがある</li><li><b>けが</b>：治療費が高く、保険の確認がいる</li><li><b>仕事の制限</b>：学生ビザでは、アルバイトができる場所と時間が決まっている</li><li><b>就職</b>：卒業の時期が日本とちがう。日本で就職する人は、早くから準備がいる</li><li><b>家族</b>：すぐには会えない。つらいときに、時差もある</li></ul>
${fqR(["g-trouble","うまくいかないとき"],["g-care","けがと保険"],["g-after","卒業したあと"])}
<h2 class="ab-h">自分には、どちらが合っている？</h2>
${stP("次の質問に、自分の言葉で答えてみてください。「はい」の数で決めるものではありません。答えられない質問が、これから調べることです。")}
<ol class="ab-u"><li>競技ができなくなっても、その大学に残って勉強したいですか</li><li>試合に出られない年があっても、続けられますか</li><li>1年目に、毎日英語で授業を受ける準備を、いまから始められますか</li><li>奨学金がへったとき、家族は何年目まで払えますか</li><li>日本の大学に、行きたい部や、学びたいことはありませんか</li><li>卒業したあと、どこで何をしたいですか</li></ol>
<h2 class="ab-h">日本の大学に入ってから、行くこともできる？</h2>
${stP("できます。ただし、NCAAのD1とD2では、日本の大学に入学したときから、試合に出られる5年が始まります。「まず日本の大学に入って、あとで考える」と、残りの年数がへっていきます。迷っている人は、入学の前に計算しておいてください。","競技のためではなく、学ぶために行く方法もあります。日本の大学の交換留学や、卒業したあとの大学院です。短い期間だけ行って、確かめてから決めることもできます。")}
${fqR(["g-transfer","日本の大学から行く"],["g-late","卒業後・社会人から行く"],["g-camp","短期留学・キャンプ"])}
<h2 class="ab-h">両方を、同時に準備できる？</h2>
<ul class="ab-u"><li>学校の成績と英語は、どちらの道でも役に立つ。高校1年生から続ける</li><li>映像と記録は、日本の大学の部にも、アメリカのコーチにも使える</li><li>日本の推薦入試には、合格したら必ず入学する約束のものがある。アメリカの返事を待っている間に申しこむときは、条件を先生と確かめる</li><li>締め切りを1枚の紙に並べて書く。返事の時期がちがうので、いつまでにどちらかを決めるかを、家族で話しておく</li></ul>
${fqR(["m-save","費用をおさえる"],["g-road","進学までの道のり"],["g-parent","保護者の方へ"],["g-choose","大学の選び方"])}
<p class="cite nokp">出典：${CPR_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。アメリカの大学の費用と規則の出典は、それぞれのページにあります。よい点、大変な点、質問は、このサイトがまとめたものです。</p>${gNext()}`};



const OFR_SRC=[["NCAA「Guide for the College-Bound Student-Athlete 2026-27」（23〜25ページ）","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA「Division II Recruiting Guide 2026-27」","https://ncaaorg.s3.amazonaws.com/compliance/recruiting/calendar/2026-27/2026-27D2REC_RecGuide.pdf"],["NCAA「Official and Unofficial Visits 101」（D1、2026年2月）","https://ncaaorg.s3.amazonaws.com/compliance/d1/D1Comp_Visits101.pdf"],["NCAA「Athletic Financial Aid Agreement」（D2の見本）","https://ncaaorg.s3.amazonaws.com/about/d2/ed_res/D2Ed_SampFinAidAgreement.pdf"],["バージニア・コモンウェルス大学「Athletically Related Financial Aid」（D1）","https://athleticscompliance.vcu.edu/prospective-student-athletes/athletically-related-financial-aid/"],["ノバ・サウスイースタン大学「Athletics Aid」（D2）","https://nsusharks.com/sports/2026/4/21/athletics-aid.aspx"],["北イリノイ大学「Athletic Financial Aid Award」（D1）","https://www.niu.edu/financial-aid/_pdf/forms/athletic-aid-award.docx"]];
VIEWS["g-offer"]=()=>`${gHead("進学ガイド｜オファーと署名","奨学金のオファーが来たら、<br>何を確かめる？","コーチから「奨学金を出したい」と言われてから、書面に署名するまでの順番と、確かめることをまとめました。口で聞いた約束と、署名した書面は、重さがちがいます。")}
<h2 class="ab-h">声がかかってから、署名までの順番は？</h2>
<ol class="ab-u"><li><b>コーチと話す</b>：メール、電話、ビデオ通話で、チームと大学のことを聞く</li><li><b>大学を見に行く</b>：行けないときは、オンラインの見学を頼む</li><li><b>口での約束</b>：「オファーする」「行きます」と言い合う段階。選手も大学も、まだしばられない</li><li><b>書面のオファー</b>：奨学金の中身が書かれた書面を受け取る</li><li><b>大学に合格する</b>：出願と審査は、コーチの誘いとは別に進む</li><li><b>署名する</b>：決められた日から、書面に名前を書いて返す</li></ol>
${stP("大学によって、合格してから署名することも、合格を条件にして先に署名することもあります。どちらの順番かを、コーチに聞いてください。")}
${fqR(["g-suisen","スポーツ推薦のしくみ"],["g-cal","コーチと連絡できる日"],["g-apply","大学への出願"])}
<h2 class="ab-h">コーチとの通話で、何を聞く？</h2>
${stP("NCAAの手引きは、コーチに聞くこととして、勉強の支援、治療とリハビリ、指導の考え方、試合に出る機会、奨学金の更新、練習などで使う時間などをあげています。全部を1回で聞く必要はありません。大事な順に3つほど選び、英語で書いておきます。")}
${cmBox("通話で使える質問（英語）","What position do you see me playing?\nHow many players in my position will be on the team next year?\nWhat does a normal week look like during the season?\nIs the scholarship for one year or for more than one year?\nWhat costs are not covered by the scholarship?\nWho pays if I get injured?\nWhat academic support do international athletes get?\nWhat are the next steps, and when do you need my answer?","en")}
<p class="mut2">日本語の意味：どのポジションで考えていますか／来年、同じポジションの選手は何人いますか／シーズン中のふつうの1週間は、どんな予定ですか／奨学金は1年ですか、2年以上ですか／奨学金に入っていない費用は何ですか／けがをしたら、だれが払いますか／留学生の選手には、どんな勉強の支援がありますか／次に何をしますか。いつまでに返事が必要ですか</p>
<ul class="ab-u"><li>聞き取れなかったら、<span class="nw">「Could you say that again?」</span>と聞き直す</li><li>話したあとに、聞いた内容をメールで送って確かめる。金額と期限は、かならず文字で残す</li><li>日本とアメリカの時差を確かめ、どちらの時間かを書いて約束する</li></ul>
${fqR(["g-call","コーチとの面談"],["g-choose","大学の選び方と質問"],["l-time","日本との時差"],["g-mail","コーチへの英語のメール"])}
<h2 class="ab-h">大学に招かれたら、だれがお金を払う？</h2>
<table class="stack st-t"><thead><tr><th>こと</th><th>公式訪問（Official Visit）</th><th>非公式訪問（Unofficial Visit）</th></tr></thead><tbody>
<tr><th scope="row">お金</th><td>大学が払える。払える中身は、区分と大学の予算でちがう</td><td>自分と家族が払う</td></tr>
<tr><th scope="row">回数</th><td>1つの大学につき、原則1回</td><td>回数の上限はない</td></tr>
<tr><th scope="row">先にすること</th><td>D1とD2では、NCAAへの登録と、成績の提出がいる</td><td>日程をコーチに聞く</td></tr></tbody></table>
${stP("規則では、D1の大学は、本人と家族2人までの交通費を払えます。D2とD3で払える交通費は、本人の分です。「払える」という決まりなので、日本からの航空券を出してくれるかは、大学に聞いてください。招かれたことは、奨学金の約束ではありません。")}
${fqR(["g-reg","NCAAへの登録"],["g-cal","訪問できる日"])}
<h2 class="ab-h">書面の、どこを見る？</h2>
${stP("書面の名前は、Athletics Aid Agreement、Athletic Financial Aid Agreementなど、大学でちがいます。次の8つを、家族といっしょに確かめてください。")}
<table class="stack st-t"><thead><tr><th>見るところ</th><th>確かめること</th></tr></thead><tbody>
<tr><th scope="row">期間</th><td><span lang="en">Period of Award</span>：何年の、何学期から何学期までか。1年か、2年以上か</td></tr>
<tr><th scope="row">中身</th><td><span lang="en">Tuition, Fees, Room, Board, Books</span>：授業料、諸費用、寮、食事、教科書のうち、どれが入っているか。留学生の保険は入っているか</td></tr>
<tr><th scope="row">額</th><td><span lang="en">Amount / Percent</span>：ドルの額か、割合か。割合なら、何に対する割合か</td></tr>
<tr><th scope="row">条件</th><td><span lang="en">Conditions</span>：大学の合格、出場資格の認定、成績など、何を満たせば受け取れるか</td></tr>
<tr><th scope="row">ほかの奨学金</th><td><span lang="en">Other Aid</span>：日本の奨学金や、学業の奨学金をもらうと、減らされるか。届け出がいるか</td></tr>
<tr><th scope="row">減る・なくなる理由</th><td><span lang="en">Reduction / Cancellation</span>：部をやめる、成績が足りない、規則違反など、何が理由になるか</td></tr>
<tr><th scope="row">夏の授業</th><td><span lang="en">Summer School</span>：夏学期の費用が入っているか。入っていないことがある</td></tr>
<tr><th scope="row">署名と期限</th><td><span lang="en">Signature</span>：だれの署名がいるか。いつまでに、どうやって返すか</td></tr></tbody></table>
${stP("D2のノバ・サウスイースタン大学は、書面が約束するのは奨学金だけで、試合に出られることではないと説明しています。コーチがほかの大学に移っても、署名した書面はそのまま有効です。")}
${fqR(["m-aid","奨学金に入っているもの"],["g-care","けがと保険"],["m-jpaid","日本の奨学金"])}
<h2 class="ab-h">いつ、署名できる？</h2>
${stP("D1の書面のオファーは、高校3年生の8月1日から受け取れます（アメリカンフットボールは11月15日から）。署名できるのは、もっとあとです。2027年の秋に入学する人がD1で署名できる最初の日は、多くの種目で2026年11月11日でした。","11月に間に合わなくても、終わりではありません。D1のバージニア・コモンウェルス大学の案内では、バスケットボール以外は2027年8月24日まで署名できます。ただし、学生ビザの手続きには時間がかかります。8月に入学する人は、春のうちに決めるつもりで進めてください。")}
${fqR(["g-visit","大学の見学"],["g-cal","署名とオファーの日付"],["g-depart","合格してから渡米するまで"])}
<h2 class="ab-h">署名すると、どうなる？</h2>
<ul class="ab-u"><li>署名できるのは、1校だけ</li><li>奨学金を出すほかのNCAAの大学は、本人にも家族にも連絡できなくなる</li><li>ほかの大学と話したくなったら、署名した大学から、連絡の禁止を解いてもらう必要がある</li><li>合格や出場資格の条件を満たせないと、奨学金を受け取れないことがある</li></ul>
${stP("NCAAの書面の見本には、本人が未成年のときに保護者が署名する欄があります。何歳まで保護者の署名がいるかは、大学に聞いてください。","D1の大学からは、奨学金とは別に、NILや収益分配の契約を示されることもあります。学生ビザとの関係がむずかしいので、署名する前に、大学の留学生担当と、移民法の弁護士に確かめてください。")}
${fqR(["g-nil","留学生のNIL"],["m-pay","収益分配とNIL"],["g-trouble","奨学金がへるとき"])}
<h2 class="ab-h">急いで返事をするように言われたら？</h2>
${stP("コーチは、ほかの選手とも話しています。席がうまるのは、本当のこともあります。それでも、中身を読まないで返事をすることはありません。理由と、返事をする日を伝えて、待ってもらえるかを聞きます。")}
${cmBox("返事を待ってもらうメール（英語）","Dear Coach [Last name],\n\nThank you very much for the scholarship offer. I am very interested in [University].\n\nMy family and I would like to read the written agreement carefully before I answer. Could you please send it to us by email?\n\nI also have three questions:\n1. Is the scholarship for one year or for more than one year?\n2. What costs will my family need to pay each year?\n3. Does the offer depend on my admission to the university?\n\nMay I give you my answer by [January 20, Japan time]?\n\nThank you,\n[Taro Yamada]","en")}
<p class="mut2">日本語の意味：奨学金のオファーをありがとうございます。[大学名]にとても興味があります。返事の前に、家族と書面をよく読みたいので、メールで送ってもらえますか。質問が3つあります。奨学金は1年ですか、2年以上ですか。家族が毎年払う費用はいくらですか。オファーは、大学の合格が条件ですか。[日本時間の1月20日]までにお返事してもよいですか。</p>
<h2 class="ab-h">断るときは、どうする？</h2>
${stP("決めたら、早めに、短いお礼のメールを送ります。理由をくわしく書く必要はありません。コーチはほかの大学に移ることもあり、あとでまた会うかもしれません。")}
${cmBox("断るメール（英語）","Dear Coach [Last name],\n\nThank you for your offer and for the time you spent with me. After talking with my family, I have decided to attend another university.\n\nI am grateful for your interest in me. I wish you and your team all the best.\n\nSincerely,\n[Taro Yamada]","en")}
<p class="mut2">日本語の意味：オファーと、時間をとってくださったことに感謝します。家族と話して、別の大学に進むことに決めました。関心を持ってくださり、ありがとうございました。チームのご活躍をお祈りします。</p>
<h2 class="ab-h">D3・NAIA・短大でも、同じ？</h2>
<ul class="ab-u"><li><b>D3</b>：運動部の奨学金がない。競技の奨学金に署名することもない。学業や家計による奨学金の知らせは、大学の奨学金の担当から届く</li><li><b>NAIA・短大</b>：NCAAとは別の団体なので、書面の名前も、署名の決まりもちがう。コーチに「どの書面に、いつ署名しますか」と聞く</li></ul>
${fqR(["g-naia","NAIAとは？"],["g-juco","短大から行く"],["g-div","D1・D2・D3のちがい"])}
<p class="cite nokp">出典：${OFR_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。大学の名前は、実際の決まりの例として出しています。D1の書面のオファーの日付の出典は、<button type="button" class="lnk0" data-go="g-cal">コーチと連絡できる日</button>のページにあります。通話の質問、メールの例文、急いで返事を求められたときの進め方は、このサイトがまとめたものです。</p>${gNext()}`;



const DRG_SRC=[["NCAA「2026-27 Banned Substances」","https://ncaaorg.s3.amazonaws.com/ssi/substance/2026-27/2026-27NCAA_BannedSubstances.pdf"],["NCAA「Drug-Testing Manual 2026-27」","https://ncaaorg.s3.amazonaws.com/ssi/substance/SSI_DrugTestingManual.pdf"],["NCAA「Drug-Testing: A Fact Sheet for Student-Athletes」（2026-27年度）","https://ncaaorg.s3.amazonaws.com/ssi/substance/SSI_DrugPoliciesFactSheet.pdf"],["NAIA「Drug-Testing Site Coordinator Manual」（2024-25年度）","https://www.naia.org/wp-content/uploads/2026/06/NAIA_Championship_Drug-Testing_Site_Coordinator_Manual-2024-2025.pdf"],["日本薬剤師会「薬剤師のためのアンチ・ドーピングガイドブック 2026年版」","https://nichiyaku.or.jp/files/co/activities/guidebook_2026.pdf"],["関東信越厚生局「麻薬、向精神薬及び医薬品である覚醒剤原料の携帯輸出入許可申請について」","https://kouseikyoku.mhlw.go.jp/kantoshinetsu/shinsei/matori/keitai.html"],["厚生労働省 麻薬取締部「麻薬等の携帯輸出入許可申請を行う方へ」","https://www.ncd.mhlw.go.jp/shinsei6.html"],["厚生労働省「医薬品である覚醒剤原料の携帯輸出入の手引き」（2024年12月）","https://www.ncd.mhlw.go.jp/dl_data/keitai/guide_srm_jp20241212.pdf"],["厚生労働省「海外渡航先への医薬品の携帯による持ち込み・持ち出しの手続きについて」","https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/yakubuturanyou/index_00005.html"]];
VIEWS["g-drug"]=()=>`${gHead("進学ガイド｜薬とサプリ","いつもの薬やサプリを、<br>アメリカでも飲んでいい？","飲む前に、大学のトレーナーに見せてください。日本の薬局で買えるかぜ薬や漢方薬にも、NCAAが禁止している成分が入っていることがあります。治療の薬は、自分の判断でやめないでください。")}
<h2 class="ab-h">まず、何をすればいい？</h2>
<ol class="ab-u"><li>いま飲んでいる薬、サプリ、プロテイン、エナジードリンクを、全部書き出す</li><li>入学の前に、大学のアスレティックトレーナーに、その一覧を送る</li><li>治療の薬は、医師に、病名・薬の成分名・量を英語で書いた手紙を頼む</li><li>新しい薬やサプリは、返事が来るまで飲まない。急な病気のときは、先に治療を受け、あとで必ず伝える</li></ol>
${stP("NCAAは、口に入れるものの責任は選手にあるとしています。「知らなかった」「お店で売っていた」は、理由になりません。")}
${fqR(["g-depart","薬と健康の書類の準備"],["g-care","けがと保険"])}
<h2 class="ab-h">NCAAは、何を禁止している？</h2>
${stP("2026-27年度は、次の8つの種類です。例にのっていなくても、同じ種類の成分は禁止です。NCAAも、全部をのせた一覧はないと説明しています。")}
<table class="stack st-t"><thead><tr><th>種類</th><th>身近なところでは</th></tr></thead><tbody>
<tr><th scope="row">興奮薬</th><td>注意欠如・多動症（ADHD）の薬の一部、エフェドリン、多すぎるカフェイン</td></tr>
<tr><th scope="row">ベータ2作用薬</th><td>ぜんそくの薬の一部。医師が処方した吸入の薬だけ、使える</td></tr>
<tr><th scope="row">利尿薬・隠ぺい薬</th><td>血圧やむくみの薬の一部</td></tr>
<tr><th scope="row">麻薬性の鎮痛薬</th><td>手術やけがのあとに出る、強い痛み止めの一部</td></tr>
<tr><th scope="row">ベータ遮断薬</th><td>心臓や血圧の薬の一部。ゴルフとライフル射撃だけで禁止</td></tr>
<tr><th scope="row">蛋白同化薬</th><td>筋肉をふやす薬（ステロイドなど）。サプリに混ざっていることがある</td></tr>
<tr><th scope="row">ペプチドホルモンなど</th><td>成長ホルモン、エリスロポエチン（EPO）など</td></tr>
<tr><th scope="row">ホルモン調節薬など</th><td>女性ホルモンのはたらきを変える薬の一部など</td></tr></tbody></table>
${stP("カフェインは、尿の中の濃さが1ミリリットルあたり15マイクログラム以上だと、違反になります。何杯までなら安全とは言えません。エナジードリンク、眠気ざましの薬、運動前に飲む粉などを重ねないでください。")}
<p class="mut2">オリンピックなどで使う世界アンチ・ドーピング機構（WADA）の表と、NCAAの表は同じではありません。日本で「使える」と言われた薬も、NCAAの表で確かめ直します。日本代表などの大会に出る人は、両方を守ります。</p>
<h2 class="ab-h">日本の薬で、気をつけるものは？</h2>
<ul class="ab-u"><li><b>かぜ薬・せき止め</b>：エフェドリンやメチルエフェドリンが入っているものが多い。エフェドリンは、NCAAの禁止の例にのっている</li><li><b>漢方薬</b>：葛根湯や麻黄湯、小青竜湯などに入っている「麻黄」は、エフェドリンをふくむ。やせる目的で売られている漢方薬にも、入っていることがある</li><li><b>のどあめ・せき止めの生薬</b>：「南天実」は、NCAAの禁止の例にあるヒゲナミンをふくむ</li><li><b>滋養強壮の薬・サプリ</b>：成分が全部は書かれていないことがある</li></ul>
${stP("名前が似ていても、成分がちがう薬があります。箱や説明書の「成分」の写真をとり、英語の成分名を調べて、トレーナーに送ってください。日本にいる間は、スポーツの薬にくわしい「公認スポーツファーマシスト」の資格を持つ薬剤師に聞けます。そのとき、「NCAAの表で見てください」と伝えます。")}
<h2 class="ab-h">サプリやプロテインは、だいじょうぶ？</h2>
${stP("NCAAが認めたサプリは、1つもありません。ビタミンやミネラルもふくめて、表示にない禁止の成分が混ざっていることがあり、サプリで違反になって試合に出られなくなった選手がいます。","第三者の検査を受けた印がついた商品でも、危険はゼロにならないと、NCAAは説明しています。飲むなら、商品の写真を見せて、トレーナーに確かめてからです。まずは、ふだんの食事を整えるほうが安全です。")}
${fqR(["g-life","寮の食事"],["g-week","選手の1週間"])}
<h2 class="ab-h">治療の薬が、禁止の種類だったら？</h2>
${stP("治療に必要なら、例外を認める仕組みがあります（Medical Exception）。申請するのは大学です。薬の種類で、時期がちがいます。")}
<table class="stack st-t"><thead><tr><th>薬の種類</th><th>いつ、何をする</th></tr></thead><tbody>
<tr><th scope="row">蛋白同化薬、ペプチドホルモンなど、ホルモン調節薬など</th><td>練習や試合に出る前に、許可をもらう</td></tr>
<tr><th scope="row">興奮薬、ベータ2作用薬、ベータ遮断薬、利尿薬、麻薬性の鎮痛薬</th><td>検査で陽性になったあとに申請する。そのために、診断と治療の記録を、先に大学に渡しておく</td></tr></tbody></table>
${stP("ADHDの薬では、診断の根拠になった検査や記録も求められます。日本の病院の記録は英訳に時間がかかるので、高校3年生のうちに主治医に相談してください。")}
<h2 class="ab-h">検査は、どんなふうに行われる？</h2>
<ul class="ab-u"><li>1年を通して行われ、全国大会でも行われる。けがで休んでいる選手や、移籍の手続き中の選手も、対象になる</li><li>大学で行う検査は、選ばれたことを、直接か電話で知らされる</li><li>尿を出すときは、係の人が確認のために立ち会う</li><li>行かない、断る、尿をすりかえるのも違反になる</li><li>大学や、所属するリーグが、別の検査をすることもある。大麻やお酒の決まりも、大学ごとにある</li></ul>
${stP("違反になると、試合に出る資格を失います。次に出るには、検査で陰性になることも条件です。大学が代わりに、不服を申し立てることはできます。知らせが来たら、ひとりで答えず、トレーナーと規則の担当者（Compliance）にすぐ相談してください。","NCAAは、大麻を禁止の種類から外しています。それでも、留学生は手を出さないでください。アメリカの国の法律では禁止されていて、ビザにも、日本に帰ったときにも関わります。")}
${fqR(["g-life","大麻とお酒の決まり"],["g-trouble","困ったときの相談先"])}
<h2 class="ab-h">日本から、薬を持っていける？</h2>
<ul class="ab-u"><li>薬は、もとの箱や包装のまま、自分で持っていく。別の入れ物に移さない</li><li>英語の医師の手紙には、商品名ではなく、成分名を書いてもらう</li><li><b>医療用の麻薬、覚醒剤の原料になる成分の薬</b>：日本を出る前に、地方厚生局の許可がいる。ADHDの薬の一部も、これに当たる。申請は、原則として出発の2週間前まで</li><li><b>向精神薬</b>：決められた量をこえるときは、処方せんの写しや診断書を持つ</li><li>これは日本を出るための決まり。アメリカに持ちこめるかは、別に確かめる</li></ul>
${stP("帰るときは、もっと注意がいります。アメリカでADHDの治療によく使われるアンフェタミンの薬は、日本では覚醒剤に当たり、医師の処方があっても日本に持ち帰れません。一時帰国の前に、大学の医師に「日本に持って帰れる薬ですか」と聞き、厚生労働省の麻薬取締部にも確かめてください。家族に郵便で送ってもらうのも、やめてください。")}
<h2 class="ab-h">NAIAや短大でも、同じ？</h2>
${stP("団体ごとに、表も検査もちがいます。NAIAは、全国大会で検査をします。NAIAにも、認められたサプリはありません。短大に行く人は、大学のトレーナーに「どの団体の表を見ればよいですか」と聞いてください。")}
<h2 class="ab-h">トレーナーに、英語でどう聞く？</h2>
${cmBox("薬とサプリを確かめるメール（英語）","Subject: Medicine and supplement check - [Taro Yamada]\n\nDear [Mr. / Ms. Last name],\n\nMy name is [Taro Yamada]. I will join the [men's soccer] team in [August 2027]. I live in Japan.\n\nCould you please check these products for NCAA banned substances?\n\n1. [Generic name of medicine, amount], for [condition], every day\n2. [Product name], a cold medicine sold in Japan\n3. [Product name], a protein powder\n\nI have attached photos of the labels.\n\nI also have two questions:\n- Do I need a medical exception for any of them? What records do you need from my doctor in Japan?\n- Who should I ask before I take a new medicine?\n\nI will not take any new product until I hear from you.\n\nThank you,\n[Taro Yamada]","en")}
<p class="mut2">日本語の意味：NCAAの禁止物質が入っていないか、次の商品を見てもらえますか。1. [薬の成分名と量]、[病名]の治療で毎日。2. 日本で売っているかぜ薬。3. プロテイン。ラベルの写真をつけました。例外の申請がいる薬はありますか。日本の医師から、どんな記録が必要ですか。新しい薬を飲む前に、だれに聞けばよいですか。お返事があるまで、新しいものは飲みません。</p>
<p class="cite nokp">出典：${DRG_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。禁止の表は、年度の途中でも変わることがあります。このページは、薬を使ってよいかを判断するものではありません。体と薬のことは、医師、薬剤師、大学のトレーナーに相談してください。最初にすること、英語のメールは、このサイトがまとめたものです。</p>${gNext()}`;



const SAV_SRC=[["米国教育省「IPEDS」（2024-25年度の費用）","https://nces.ed.gov/ipeds/"],["University of Alabama in Huntsville「Freshman International Student Academic Scholarships」（2027-28年度）","https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships/international-student-scholarships"],["南フロリダ大学「International Scholarships」（2027年入学）","https://www.usf.edu/admissions/international/admission-information/cost-of-attendance/scholarships.aspx"],["米国国土安全保障省「Working in the United States」","https://studyinthestates.dhs.gov/students/working"],["米国国土安全保障省「Financial Ability」","https://studyinthestates.dhs.gov/students/prepare/financial-ability"],["コロラド州立大学「Employment for F-1 and J-1 Students」","https://international.colostate.edu/isss/resources/employment/employment-for-f-1-and-j-1-students/"],["タウソン大学「Types of Student Employment」","https://www.towson.edu/careercenter/campus-jobs/types.html"]];
 
const svS=()=>{const L=Object.values(MU1()).filter(u=>muCoa(u)),md=a=>{const b=a.map(muCoa).sort((x,y)=>x-y);return Math.round(b[b.length>>1]/100)*100},n=x=>x.toLocaleString("en-US");
 const two=L.filter(u=>u[15]==="2-year"),four=L.filter(u=>u[15]!=="2-year"),pub=four.filter(u=>u[3]==="pub"),np=four.filter(u=>u[3]==="np"),st={};
 four.forEach(u=>{(st[u[2]]=st[u[2]]||[]).push(u)});
 const S=Object.entries(st).filter(([,v])=>v.length>=10).map(([k,v])=>[k,md(v),v.length]).sort((a,b)=>a[1]-b[1]);
 return{n,S,two:[two.length,md(two)],four:[four.length,md(four)],pub:[pub.length,md(pub)],np:[np.length,md(np)],low:four.filter(u=>muCoa(u)<30000).length}};
const SAV_ST={AL:"アラバマ州",WV:"ウェストバージニア州",GA:"ジョージア州",OK:"オクラホマ州",FL:"フロリダ州",KY:"ケンタッキー州",MO:"ミズーリ州",TN:"テネシー州",TX:"テキサス州",KS:"カンザス州",WI:"ウィスコンシン州",OH:"オハイオ州",NC:"ノースカロライナ州",VA:"バージニア州",IL:"イリノイ州",CO:"コロラド州",SC:"サウスカロライナ州",IA:"アイオワ州",OR:"オレゴン州",IN:"インディアナ州",PA:"ペンシルベニア州",NY:"ニューヨーク州",WA:"ワシントン州",CA:"カリフォルニア州",MA:"マサチューセッツ州"};
VIEWS["m-save"]=()=>{const s=svS(),n=s.n,sn=k=>SAV_ST[k]||k;return`${gHead("お金｜費用をおさえる","アメリカ留学の費用を、<br>おさえるには？","いちばん大きいのは、どの大学を選ぶかと、奨学金をいくつ組み合わせられるかです。入学してからの節約より、出願の前に決まる額のほうが、ずっと大きくなります。")}
<h2 class="ab-h">どんな方法がある？</h2>
<table class="stack st-t"><thead><tr><th>方法</th><th>いつ決まるか</th><th>することと注意</th></tr></thead><tbody>
<tr><th scope="row">費用の安い大学も候補に入れる</th><td>高校2年〜3年の夏</td><td>州と、公立か私立かで、大きくちがう</td></tr>
<tr><th scope="row">成績の奨学金をもらう</th><td>出願のとき</td><td>高校の成績で決まる大学がある。締切が早い</td></tr>
<tr><th scope="row">運動部の奨学金をもらう</th><td>コーチと話すとき</td><td>一部だけの人が多い。D3にはない</td></tr>
<tr><th scope="row">日本の奨学金に応募する</th><td>高校3年の春〜秋</td><td>返さなくてよいものから調べる</td></tr>
<tr><th scope="row">短大から始める</th><td>進路を決めるとき</td><td>2年後に、4年制の大学に移る</td></tr>
<tr><th scope="row">学内で働く</th><td>入学のあと</td><td>学費を払う計画には入れない</td></tr></tbody></table>
${fqR(["m-calc","自分で払う額を計算する"],["m-jpaid","日本の奨学金"],["m-aid","運動部の奨学金"])}
<h2 class="ab-h">費用は、どこでもこんなに高い？</h2>
${stP(`いいえ。このサイトで調べた大学の、1年間の費用の真ん中の額は、次のとおりです。学費、寮と食事、教科書、生活費を合わせた2024-25年度の公表価格で、奨学金をもらう前の額です。渡航費と保険は入っていません。`)}
<table class="stack st-t"><thead><tr><th>種類</th><th>調べた数</th><th>1年間の費用（真ん中の額）</th></tr></thead><tbody>
${[["短大",s.two],["4年制の公立（州立など）",s.pub],["4年制の私立",s.np]].map(([t,x])=>`<tr><th scope="row">${t}</th><td>${x[0]}校</td><td>約${n(x[1])}ドル</td></tr>`).join("")}</tbody></table>
${stP(`4年制でも、1年間の費用が3万ドルより少ない大学が、${s.low}校あります。州でもちがいます。10校以上を調べた州で、真ん中の額が低いのは、${s.S.slice(0,4).map(x=>`${sn(x[0])}（約${n(x[1])}ドル）`).join("、")}です。高いのは、${s.S.slice(-3).reverse().map(x=>`${sn(x[0])}（約${n(x[1])}ドル）`).join("、")}です。`,"同じ州の中でも、大学によって大きくちがいます。州の数字だけで決めず、大学ごとの表で、1校ずつ見てください。")}
${fqR(["m-cost","大学ごとの学費"],["g-choose","大学の選び方"])}
<h2 class="ab-h">値段が高い大学は、あきらめる？</h2>
${stP("まだ、あきらめないでください。くらべるのは、公表の費用ではなく、奨学金を引いたあとに自分で払う額です。次は、仮の数字で作った例です。")}
<table class="stack st-t"><thead><tr><th>仮の例</th><th>1年間の費用</th><th>奨学金の合計</th><th>自分で払う額</th></tr></thead><tbody>
<tr><th scope="row">A大学（私立）</th><td>60,000ドル</td><td>35,000ドル</td><td><b>25,000ドル</b></td></tr>
<tr><th scope="row">B大学（州立）</th><td>32,000ドル</td><td>4,000ドル</td><td><b>28,000ドル</b></td></tr></tbody></table>
${stP("この例では、公表の費用が高いA大学のほうが、自分で払う額は少なくなります。奨学金は、毎年同じ額とはかぎりません。2年目からの条件と、学費が上がったときにどうなるかも聞いてください。")}
<h2 class="ab-h">成績で、どのくらい安くなる？</h2>
${stP("留学生にも、高校の成績で奨学金を出す大学があります。金額や条件は、大学ごとにちがいます。次の2校は、制度の例です。勧めているわけではありません。")}
<ul class="ab-u"><li><b>成績で金額が決まる例</b>：<a href="https://www.uah.edu/admissions/undergraduate/financial-aid/scholarships/international-student-scholarships" target="_blank" rel="noopener">アラバマ大学ハンツビル校</a>の2027-28年度は、高校の成績の平均（GPA）が3.0〜3.49で年5,000ドル、3.5以上で年10,000ドル。別の申しこみはいらない</li><li><b>州外の学生向けの学費を減らす例</b>：南フロリダ大学は、1月15日までに出願の書類をそろえた人を、自動で審査する。もらえる人数にはかぎりがあり、寮や食事には使えない</li></ul>
${stP("公立の大学は、州の外から来る学生の学費を高くしていることが多く、留学生もふつう、その高い額になります。大学のサイトで「international」「merit scholarship」「out-of-state tuition waiver」という言葉をさがしてください。","運動部の奨学金と、成績の奨学金をいっしょにもらえるかは、団体と大学の決まりによります。コーチに、合計でいくらになるかを書面で出してもらってください。")}
${fqR(["g-elig","成績と出場資格"],["g-offer","オファーと署名"])}
<h2 class="ab-h">短大から始めると、いくらちがう？</h2>
${stP(`上の表の真ん中の額で計算すると、4年制の大学に4年間通うと、約${n(s.four[1]*4)}ドルです。短大に2年、そのあと4年制に2年なら、約${n(s.two[1]*2+s.four[1]*2)}ドルです。差は、約${n((s.four[1]-s.two[1])*2)}ドルです。`,"これは、奨学金も値上がりも入れていない、目安の計算です。短大でとった単位が認められずに、卒業が1年のびると、差はほとんどなくなります。移りたい大学に、どの授業の単位が認められるかを、先に聞いてください。")}<p class="mut2">計算は${conf("","d")}です。4年制の額は、公立と私立を合わせた${s.four[0]}校の真ん中の額（約${n(s.four[1])}ドル）を使っています。</p>
${fqR(["g-juco","短大から始める"],["g-transfer","大学を移る"])}
<h2 class="ab-h">大学で働いて、学費を払える？</h2>
${stP("学費を払う計画には、入れないでください。F-1ビザの学生が働けるのは、ふつう学校の中だけで、授業がある間は週20時間までです。練習と試合がある選手は、その時間をとるのもむずかしくなります。ビザのための書類でも、入学の前に、お金が用意できていることを見せます。","寮の学生をまとめる係（Resident Assistant）になると、部屋代や食事代がかからない大学があります。たとえばタウソン大学は、部屋と食事のほかに、週25ドルを出します。ただし、これも「働くこと」に数えられ、週20時間の中に入ります。")}
<ul class="ab-u"><li>お金の代わりに、部屋や食べ物をもらうのも、働くことになる</li><li>始める前に、大学の留学生担当に必ず確かめる。許可なく学校の外で働くと、ビザの資格を失うおそれがある</li><li>選手は、コーチと規則の担当者にも聞く。奨学金の上限に関わることがある</li></ul>
${fqR(["g-visa","ビザ・お金"],["g-week","選手の1週間"])}
<h2 class="ab-h">入学してから、減らせるものは？</h2>
<ul class="ab-u"><li><b>4年で卒業する</b>：いちばん大きい。1学期のびるだけで、その分の学費と生活費がかかる。毎学期、卒業に必要な単位を担当の先生と確かめる</li><li><b>教科書</b>：図書館で借りる、中古や電子版、レンタルを使う。授業の初日に、どの版がいるかを聞いてから買う</li><li><b>食事のプラン</b>：合宿や遠征でどのくらい食堂を使わないかを先輩に聞き、合う回数を選ぶ</li><li><b>保険</b>：大学の保険に入るのが決まりの大学と、ほかの保険でもよい大学がある。安さだけで選ばず、競技のけがに使えるかを見る</li><li><b>帰国の回数</b>：冬休みに帰るか、寮に残れるかを、入学の前に聞く</li></ul>
${fqR(["g-life","寮と生活"],["g-care","けがと保険"])}
<h2 class="ab-h">大学に、英語でどう聞く？</h2>
${cmBox("奨学金と費用を聞くメール（英語）","Subject: Scholarships for international students - [Taro Yamada]\n\nDear Admissions Office,\n\nMy name is [Taro Yamada]. I am a high school student in Japan, and I plan to start in [August 2028]. I also hope to play [men's soccer].\n\nI have a few questions about cost:\n\n1. Which merit scholarships are open to international students? Do I need a separate application?\n2. What is the deadline to be considered?\n3. Is there an out-of-state tuition waiver for international students?\n4. Can I combine a merit scholarship with an athletic scholarship?\n5. Can each scholarship be renewed every year? What GPA do I need to keep it?\n6. What is the total cost of attendance for an international student, including health insurance?\n\nThank you for your help.\n\nBest regards,\n[Taro Yamada]","en")}
<p class="mut2">日本語の意味：1. 留学生がもらえる成績の奨学金はどれですか。別の申しこみがいりますか。2. 審査の締切はいつですか。3. 州外の学費を減らす制度は、留学生にもありますか。4. 成績の奨学金と運動部の奨学金を、いっしょにもらえますか。5. 毎年続けてもらえますか。続けるのに必要な成績は。6. 健康保険もふくめて、留学生の1年間の費用は全部でいくらですか。</p>
<p class="cite nokp">出典：${SAV_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。費用の真ん中の額は、IPEDSの数字からこのサイトが計算しました。奨学金の条件と金額は毎年変わります。出願の前に、大学のページで確かめてください。方法の順番、入学してから減らせるもの、英語のメールは、このサイトがまとめたものです。</p>${gNext()}`};



const CALL_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"]];
const CALL_PH=[["聞き取れなかった","Sorry, could you say that again?"],["もっとゆっくり話してほしい","Could you speak a little more slowly, please?"],["言葉の意味がわからない","What does “[word]” mean?"],["合っているか確かめたい","Do you mean that [I need a higher test score]?"],["書いて送ってほしい","Could you write that in the chat, please?"],["考える時間がほしい","Let me think for a moment."],["いまは答えられない","I’m not sure. May I email you the answer?"],["家族と相談したい","I need to talk with my family first."],["音が聞こえない","I can’t hear you. Can you hear me?"]];
const CALL_A=`Tell me about yourself.
My name is [Taro Yamada]. I am a [second]-year student at [Sample High School] in [Osaka]. I play [soccer] as a [midfielder], and I have played for [ten] years.

Why are you interested in our school?
I want to study [biology], and I like [the way your team plays]. I also want to [improve my English].

What are your strengths as a player?
I am good at [passing] and [working hard for the team]. I want to get better at [playing with my left foot].

How are your grades and English?
My grades are [4.2 on a 5-point scale]. My [TOEFL iBT] score is [65], and I will take the test again in [June].

Are you talking with other schools?
Yes, I am talking with [three] other schools. I hope to decide by [December].

What is your budget?
I need to talk with my parents about that. Could you tell me the total cost for one year and how much the scholarship would cover?`;
const CALL_T=`Dear Coach [Smith],

Thank you for talking with me today. I enjoyed learning about [your team and the biology program].

I would like to check that I understood correctly:

- You see me as a [midfielder].
- The scholarship would cover [tuition] for [one year].
- I need [a TOEFL iBT score of 70] by [January 15].
- Next, I will send you [my transcript] by [June 30].

Please let me know if anything is different.

Thank you again for your time.

Sincerely,
[Taro Yamada]`;
VIEWS["g-call"]=()=>`${gHead("進学ガイド｜コーチとの面談","コーチとのオンライン面談、<br>何を話す？","英語が上手でなくても、準備すれば話せます。よく聞かれること、答え方の例、聞き取れないときの一言、終わったあとのメールをまとめました。")}
<h2 class="ab-h">いつから話せる？</h2>
${stP("NCAAのD1では、コーチが電話やビデオ通話をしてよい日が、種目ごとに決まっています。多くの種目では、高校2年の6月15日からです。勧誘をいっさい休む期間（Recruiting Shutdown）には、その日を過ぎていても電話はできません。","D2のコーチは、いつでも連絡できます。D1でまだ話せない時期でも、選手からメールを送ることはできます。")}
${fqR(["g-cal","種目ごとの解禁日"],["g-mail","面談の日を決めるメール"])}
<h2 class="ab-h">前の日までに、何を準備する？</h2>
<ol class="ab-u"><li>コーチの名前と、メールアドレスが、大学の公式サイトにのっているものと同じかを確かめる</li><li>約束の時刻を、日本時間とアメリカの時間の両方で紙に書く。アメリカは、日本の前の日の夕方や夜になることが多い</li><li>大学のサイトで、チームの成績、自分のポジションの選手、学びたい専攻を見ておく</li><li>自分の紹介を、30秒くらいの英語にして、声に出して練習する</li><li>聞きたいことを、大事な順に3つ書く</li><li>通話のアプリを開いて、音と画面を試す。画面に出る自分の名前を、ローマ字にする</li></ol>
${fqR(["l-time","アメリカとの時差を見る"],["g-choose","大学の選び方"])}
<h2 class="ab-h">コーチは、何を聞いてくる？</h2>
${stP("次のようなことを聞かれると考えて、答えを用意しておきましょう。答えは短くてかまいません。長い文をおぼえるより、自分の言葉で2〜3文話すほうが、伝わります。")}
${cmBox("よくある質問と、答えの例（英語）",CALL_A,"en")}
<p class="mut2">日本語の意味：自己紹介をしてください／なぜこの大学に関心がありますか／選手としての強みは何ですか（伸ばしたいことも言う）／成績と英語はどうですか／ほかの大学とも話していますか（本当のことを言う。大学の名前は言わなくてもよい）／予算はいくらですか（親と相談すると答え、1年間の費用の合計と、奨学金で出る額を聞く）</p>
${stP("成績、英語の点数、けが、ほかの大学のことは、うそをつかず、本当のことを話してください。あとで出す書類と食いちがうと、信用をなくします。")}
<h2 class="ab-h">こちらからは、何を聞く？</h2>
${stP("NCAAの手引きは、コーチに聞くこととして、次のようなことをあげています。1回の面談で、全部を聞く必要はありません。")}
<ul class="ab-u"><li>試合に出る機会と、チームでの役割</li><li>指導の考え方</li><li>練習や遠征に使う時間</li><li>勉強の支援と、卒業までの支援</li><li>けがをしたときの治療と費用、心の健康の支援</li><li>奨学金の更新</li></ul>
${stP("はじめての面談なら、「自分をどのポジションで考えているか」「ふつうの1週間の予定」「次に何をすればよいか」の3つがおすすめです。お金のくわしい話は、2回目からでも遅くありません。")}
${fqR(["g-offer","通話で使える質問（英語）"],["g-women","女子選手が聞いておくこと"])}
<h2 class="ab-h">聞き取れなかったら、どうする？</h2>
${stP("わかったふりをしないで、聞き直してください。次の文を紙に書いて、画面の横に置いておきます。")}
<table class="stack st-t"><thead><tr><th>こんなとき</th><th>英語の一言</th></tr></thead><tbody>${CALL_PH.map(([j,e])=>`<tr><th scope="row">${j}</th><td><span lang="en" translate="no">${e}</span></td></tr>`).join("")}</tbody></table>
${stP("録音や録画をしたいときは、始める前に「May I record this call?」と聞いて、よいと言われてからにします。だまって録音してはいけません。")}
<h2 class="ab-h">保護者は、いっしょに出ていい？</h2>
${stP("はい。前もって「母も参加します」とメールで伝えておきます。ただし、コーチが知りたいのは選手本人のことです。あいさつと競技の話は本人がして、保護者は、お金、安全、健康のことを聞くときに話すと、役割が分かれます。","英語がわかる先生や知り合いに、そばで助けてもらうのもよい方法です。だれが参加しているかは、始めにコーチに伝えてください。")}
<ul class="ab-u"><li>高校生がひとりで話すときも、保護者に、相手と時間を伝えておく</li><li>大学と関係のないアドレスやSNSから急に通話に誘われたら、出る前に、大学の公式サイトの連絡先に確かめる</li><li>その場でお金を払う約束や、契約の約束をしない。返事は「家族と相談します」でよい</li></ul>
${fqR(["g-parent","保護者の方へ"],["g-agent","エージェントは必要？"])}
<h2 class="ab-h">終わったら、何をする？</h2>
${stP("その日か次の日に、お礼のメールを送ります。聞いた内容を短く書いておくと、聞きまちがいに気づけて、金額や期限を文字で残せます。")}
${cmBox("お礼と、聞いた内容を確かめるメール（英語）",CALL_T,"en")}
<p class="mut2">日本語の意味：今日はお話しいただき、ありがとうございました。正しく理解できているか、確かめさせてください。私をミッドフィールダーとして考えている。奨学金は1年間の授業料。1月15日までにTOEFL iBTで70点が必要。次に、6月30日までに成績証明書を送る。ちがうところがあれば教えてください。</p>
${stP("面談でよい話が出ても、まだ決まりではありません。奨学金は、書面のオファーを受け取って、中身を確かめるまで、決まったと考えないでください。")}
${fqR(["g-visit","大学の見学"],["g-offer","オファーと署名"],["me-board","進み具合を記録する"],["g-apply","大学への出願"])}
<p class="cite nokp">出典：${CALL_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。種目ごとの日付とD2の決まりは、解禁日のページの出典によります（2026年12月5日に確認）。準備すること、コーチが聞くこと、答えの例、英語の一言、メールは、このサイトが考えたものです。</p>${gNext()}`;



const DCS_SRC=[["NCAA「2026-27 Guide to International Academic Standards」","http://fs.ncaa.org/Docs/eligibility_center/International_Information/International_Guide.pdf"],["NCAA「Japan」（2026年9月）","https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/Japan.pdf"],["コロラド大学ボルダー校（よくある質問）","https://www.colorado.edu/admissions/faqs/international"],["フロリダ州立大学（留学生）","https://admissions.fsu.edu/node/331"],["ハーバード大学「International Applicants」","https://college.harvard.edu/admissions/apply/international-applicants"],["Common App「International Supplement」（2026年）","https://college.harvard.edu/sites/default/files/2026-08/FY_SR_international%20supplement.pdf"],["学校教育法施行規則 第28条","https://laws.e-gov.go.jp/law/322M40000080011"],["長野県教育委員会「県立高等学校の証明書発行について」","https://www.pref.nagano.lg.jp/kyoiku/koko/shomeishohakko.html"]];
const DCS_ASK=`[担任の先生・事務室] へ

アメリカの大学への出願に使うため、次の証明書をお願いします。

・成績証明書（日本語） [2] 通
・成績証明書（英語） [2] 通
・卒業見込証明書（日本語と英語） 各 [1] 通
・成績のつけ方の説明（何段階か、いくつから合格か。英語）

名前（パスポートと同じローマ字）： [YAMADA Taro]
使いはじめる日： [10月1日]

教えていただきたいこと
・英語の証明書は、申しこんでから何日かかりますか
・学校から大学へ、メールで直接送っていただけますか
・校長先生の名前、印かサイン、発行日は入りますか`;
const DCS_GR=`Grading scale
5 = Excellent (highest grade)
4 = Very good
3 = Good
2 = Passing
1 = Failing

Lowest passing grade: [2]
School year: April to March
Years of study in high school: three (Grades 10 to 12)`;
const DCS_Q=`Subject: Question about transcripts from Japan - [Taro Yamada]

Dear Admissions Office,

My name is [Taro Yamada]. I am a student at [Sample High School] in Japan, and I am applying for [fall 2028].

My school can issue transcripts in Japanese and in English. I have a few questions:

1. Is the English transcript from my school enough, or do I also need the Japanese one?
2. If I need a translation, who can translate it? Can a teacher at my school do it?
3. Should my school send the documents directly? Is email OK?
4. Do you need my grades from ninth grade (junior high school in Japan)?
5. Do I need a credential evaluation?

Thank you for your help.

Best regards,
[Taro Yamada]`;
VIEWS["g-docs"]=()=>`${gHead("進学ガイド｜英文の書類","英文の成績証明書は、<br>どうやって用意する？","まず、通っている高校の事務室か担任の先生に頼みます。英語の証明書は、日本語のものより時間がかかります。訳していい人は、大学とNCAAでちがうので、頼む前に確かめてください。")}
<h2 class="ab-h">どんな書類がいる？</h2>
<table class="stack st-t"><thead><tr><th>書類</th><th>英語の名前の例</th><th>頼む相手</th></tr></thead><tbody>
${[["成績証明書","Academic Transcript","高校。中学3年の分は、中学校"],["卒業見込証明書（在学中）","Certificate of Expected Graduation","高校"],["卒業証明書（卒業したあと）","Certificate of Graduation","高校"],["成績のつけ方の説明","Grading Scale","高校"],["推薦状","Letter of Recommendation","先生、部活動の指導者"],["お金の証明","Bank Statement","銀行（合格したあとが多い）"]].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td><span lang="en" translate="no">${b}</span></td><td>${c}</td></tr>`).join("")}</tbody></table>
${stP("どれがいるかは、大学ごとにちがいます。NCAAのD1・D2の審査では、中学3年から高校3年までの成績と、高校の卒業の証明を出します。日本の国内の大学に出す「調査書」でよいかどうかは、大学かNCAAに聞いてください。")}
${fqR(["g-apply","大学への出願"],["g-reg","NCAAへの登録"],["g-teach","推薦状の見本"])}
<h2 class="ab-h">学校には、いつ、どう頼む？</h2>
${stP("高校3年の夏休みの前に、先生に相談しておくと安心です。英語の証明書を作ったことがない学校もあります。たとえば長野県は、県立高校の英文の証明書について、特に日数がかかるので早めに申請するように案内しています。次の文を、そのまま使えます。")}
${cmBox("学校に渡す、お願いの文",DCS_ASK,"ja")}
<ul class="ab-u"><li>名前のローマ字は、パスポートとまったく同じにする。まだパスポートがない人は、先にとる</li><li>日本語の証明書と英語の証明書で、科目の数、成績、日付が同じかを見る</li><li>封をした封筒は、開けないほうがよいことがある。中を見たいときは、もう1通頼む</li><li>1つしかない原本は送らない。大学やNCAAに送った書類は、ふつう返ってこない</li></ul>
<h2 class="ab-h">卒業したあとでも、もらえる？</h2>
${stP("卒業証明書はもらえますが、成績の証明書は、出せる期間にかぎりがあります。国の決まりでは、学校が成績などの記録を保存する期間は5年間、入学や卒業の記録は20年間です。長野県の県立高校の例は、次のとおりです。")}
<table class="stack st-t"><thead><tr><th>証明書</th><th>卒業してから出せる期間（長野県の県立高校）</th></tr></thead><tbody><tr><th scope="row">卒業証明書</th><td>ずっと</td></tr><tr><th scope="row">単位取得証明書</th><td>20年</td></tr><tr><th scope="row">成績証明書、調査書</th><td>5年</td></tr></tbody></table>
${stP("中学校の成績も同じです。中学3年の成績は、高校を卒業して2年ほどで、出せなくなるかもしれません。留学を考えている人は、日本の大学や会社に進む前に、英語のものもふくめて何通かもらっておきましょう。","期間を過ぎたときは、出せないことを説明する書類を作ってくれる学校があります。それを持って、大学やNCAAに、代わりに何を出せばよいかを聞いてください。")}
${fqR(["g-late","卒業後・社会人から行く"],["g-transfer","日本の大学から行く"])}
<h2 class="ab-h">英語の訳は、だれが作る？</h2>
${stP("ここが、いちばんまちがえやすいところです。同じ訳でも、受け取ってもらえる所と、もらえない所があります。次は、2027年1月1日に確かめた例です。")}
<table class="stack st-t"><thead><tr><th>出す相手</th><th>訳していい人・訳し方</th></tr></thead><tbody>
<tr><th scope="row">NCAA（D1・D2の審査）</th><td>大学の語学の先生か、資格のある翻訳者をすすめている。家族と、入る予定の大学の運動部の人は、訳せない。日本語の書類も出す</td></tr>
<tr><th scope="row">コロラド大学ボルダー校</th><td>言葉どおりの、正式な訳。成績をアメリカ式に直さない。公証人（Notary Public）が証明したものは、正式なものと認めない</td></tr>
<tr><th scope="row">フロリダ州立大学</th><td>成績の書類にくわしい教育の担当者が、サインと日付を入れたもの。公証人のサインでは受け付けない。外部の評価会社の評価もいる</td></tr>
<tr><th scope="row">ハーバード大学</th><td>本人が訳してはいけない。翻訳の会社でなくてもよく、英語の先生でもよい。訳した人の名前、本人との関係、連絡先、資格を書き、原本のコピーをつける</td></tr></tbody></table>
<ul class="ab-u"><li>本人と家族は、訳さない</li><li>5段階の成績を、自分でA・B・CやGPAに直さない。つけ方の説明を別につける</li><li>お金を払って公証や翻訳を頼む前に、出す相手に「この形でよいですか」と聞く</li><li>自動翻訳だけで作らない。ハーバード大学は、AIの道具を使ったときは、その名前と、人が原本と見くらべたことを書くように求めている</li></ul>
${stP("学校が出す英語の成績証明書があれば、訳がいらない大学もあります。NCAAの審査で、それを訳として使えるかは、NCAAの資料に書かれていません。NCAAに問い合わせてください。")}
<h2 class="ab-h">成績のつけ方は、どう説明する？</h2>
${stP("アメリカの大学の人は、日本の5段階の成績を見なれていないことがあります。出願のサイトのCommon Appには、学校の成績のつけ方を、アメリカのA〜Fと見くらべて書く用紙があり、大学によっては、学校の先生に書いてもらいます。学校に説明の用紙がないときは、次の見本を先生に見せて、学校の決まりに合わせて直してもらってください。")}
${cmBox("成績のつけ方の説明の見本（英語）",DCS_GR,"en")}
<p class="mut2">日本語の意味：5＝とてもよい（いちばん上）、4＝かなりよい、3＝よい、2＝合格、1＝不合格。合格のいちばん低い成績は [2]。学年は4月から3月。高校は3年間（10〜12年生）。見本の言葉と合格の線は、学校によってちがいます。</p>
${fqR(["g-elig","NCAAの成績の条件"],["m-save","成績でもらえる奨学金"])}
<h2 class="ab-h">だれが、どうやって送る？</h2>
<ul class="ab-u"><li><b>NCAA</b>：日本語の成績と卒業の証明は、生徒がメールで送っても受け付けられない。学校のメールアドレスから送ってもらう</li><li><b>大学</b>：学校から直接、出願のサイトから、本人が出してあとで正式なものを送る、など、大学ごとにちがう</li><li><b>送る形</b>：カラーで、ページの端まで入ったPDFにする。写真でとると、字が読めないことがある</li><li><b>送ったあと</b>：大学の出願者用のページで、「届いた」になっているかを見る。1週間たっても変わらなければ、問い合わせる</li></ul>
<h2 class="ab-h">大学に、英語でどう聞く？</h2>
${cmBox("成績証明書について聞くメール（英語）",DCS_Q,"en")}
<p class="mut2">日本語の意味：学校は、日本語と英語の成績証明書を出せます。1. 英語のものだけで足りますか。日本語のものもいりますか。2. 訳がいるときは、だれが訳せますか。学校の先生でもよいですか。3. 学校から直接送りますか。メールでよいですか。4. 中学3年の成績はいりますか。5. 成績を外部の会社に評価してもらう必要がありますか。</p>
${fqR(["g-mail","コーチへの英語のメール"],["g-road","高1から渡米まで"])}
<p class="cite nokp">出典：${DCS_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認。NCAAの2つの資料は2026年12月31日に確認）。大学と県の名前は、ちがいを見せるための例で、勧めるものではありません。書類の英語の名前、お願いの文、成績の説明の見本、送るときの工夫、英語のメールは、このサイトが考えたものです。</p>${gNext()}`;



const EUP_SRC=[["ETS「2026-2027 TOEFL iBT Information Bulletin」","https://www.ets.org/content/dam/ets-india/pdfs/toefl/toefl-ibt-bulletin.pdf"],["コロラド州立大学「Conditional Admission」","https://international.colostate.edu/iec/international-admissions/conditional-admission"],["シラキュース大学「Conditional Admission Pathway」","https://eli.syr.edu/programs/cap"],["モンタナ大学「Conditional Admission」","https://www.umt.edu/admissions/admission-requirements/international/conditional_admission.php"]];
const EUP_Q=`Subject: English requirement and playing eligibility - [Taro Yamada]

Dear Coach [Smith],

Thank you for your interest in me. My [TOEFL iBT] score is [62], and I know your university asks for [72]. I will take the test again on [October 10].

May I ask a few questions?

1. What is the last date I can send a new score for [fall 2028]?
2. If I do not reach the score, does the university offer conditional admission?
3. If I start in the English program, can I practice and travel with the team? Can I play in games?
4. Does my NCAA five-year period start while I am in the English program?
5. Can I receive my athletic scholarship during that time? If not, what would it cost?

Could you also ask the admissions and compliance offices? I would like to have the answers by email.

Thank you very much.

Sincerely,
[Taro Yamada]`;
const eupD=d=>egAll().filter(x=>x.e[5]&&x.e[6]&&x.d===d);
const eupL=()=>[...EGD.slice(1),["","区分の情報なし"]].map(([d,t])=>{const L=eupD(d);return L.length?`<details class="mv-tbl"><summary>${t}（${L.length}校）</summary><table class="mq-t"><thead><tr><th>大学</th><th>ふつうの入学に必要な TOEFL iBT</th><th>出典</th></tr></thead><tbody>${L.map(({k,e,u})=>`<tr><td data-l="大学"><button type="button" class="mq-u" data-uni="${k}">${u.n}</button>${u.loc?`<small>${u.loc}</small>`:""}</td><td data-l="TOEFL iBT">${e[1]!=null?e[1]+"点":"—"}</td><td><a href="${e[6]}" target="_blank" rel="noopener">大学の公式ページ</a></td></tr>`).join("")}</tbody></table></details>`:""}).join("");
VIEWS["g-engup"]=()=>{const A=egAll(),C=A.filter(x=>x.e[5]&&x.e[6]);return`${gHead("進学ガイド｜英語が足りないとき","英語の点数が足りないとき、<br>どうする？","あきらめる前に、できることが4つあります。もう一度受ける、別の試験にする、求める点が低い大学も候補に入れる、条件付きの入学を使う、の4つです。")}
<h2 class="ab-h">どの順番で考える？</h2>
<table class="stack st-t"><thead><tr><th>方法</th><th>向いている人</th><th>気をつけること</th></tr></thead><tbody>
<tr><th scope="row">もう一度受ける</th><td>あと少しで届く人</td><td>締め切りまでに点が届くように、逆算する</td></tr>
<tr><th scope="row">別の試験にする</th><td>話すのが得意、短い試験が合うなど</td><td>行きたい大学が、その試験を受け付けるかを先に見る</td></tr>
<tr><th scope="row">求める点が低い大学も見る</th><td>時間があまりない人</td><td>入学してからの授業も英語。点だけで決めない</td></tr>
<tr><th scope="row">条件付きの入学を使う</th><td>成績はよいが、英語だけ足りない人</td><td>費用がふえる。すぐに試合に出られないことがある</td></tr></tbody></table>
${fqR(["g-eng","大学ごとの最低点を見る"],["g-juco","短大から始める"])}
<h2 class="ab-h">もう一度受けるなら、いつまでに？</h2>
<ul class="ab-u"><li>TOEFL iBTは、受ける回数に制限がない。ただし、3日の間に2回は受けられない</li><li>点が使えるのは、受けた日から2年間</li><li>この2年間の、技能ごとのいちばんよい点を合わせた点（MyBest scores）も、成績表にのる。これを使うかどうかは、大学ごとにちがう</li></ul>
${stP("高校3年の秋に出願する人は、高校2年のうちに1回目を受けておくと、足りない点がわかり、2回目、3回目の時間がとれます。早く受けすぎると、入学の前に2年が過ぎることがあるので、気をつけてください。","合計点は足りていても、「話す」「書く」など、1つの技能の点が足りないことがあります。大学のページで、技能ごとの最低点も見てください。")}
${fqR(["g-road","高1から渡米まで"],["g-apply","出願の締め切り"])}
<h2 class="ab-h">条件付きの入学とは？</h2>
${stP("学校の成績などは足りているのに、英語の点だけが足りない人を、「英語の条件を満たしたら、正式に学部の授業を始める」という約束で受け入れる制度です。英語では Conditional Admission といいます。大学の英語コースに入り、決められたレベルを終えるか、試験で点をとると、学部に進みます。",`このサイトで調べた${A.length}校のうち、英語の授業を受けることなどを条件に入学できる制度が見つかったのは、${C.length}校です。制度がない大学のほうが多いので、先に確かめてください。`)}
<h3 class="pr-h3">3つの大学の例</h3>
<table class="stack st-t"><thead><tr><th>大学の例</th><th>どうすれば、学部に進めるか</th><th>知っておくこと</th></tr></thead><tbody>
<tr><th scope="row">コロラド州立大学</th><td>TOEFL iBTで72点、IELTSで6.0などをとる。または、大学の英語コースを終える</td><td>英語コースは、多くの人が1〜2学期で終える。卒業の単位にはならない</td></tr>
<tr><th scope="row">シラキュース大学</th><td>英語コースのいちばん上のレベルを終える。入るときの目安は、TOEFL iBTで50点から</td><td>途中のレベルから、単位になる授業もとれる。授業料などは、学部とは別に決まっている</td></tr>
<tr><th scope="row">モンタナ大学</th><td>決められた点をとる。または、英語コースの推薦をもらう</td><td>条件付きの間は、新入生向けの奨学金をすぐにはもらえない</td></tr></tbody></table>
<h3 class="pr-h3">制度が見つかった大学の一覧</h3>
${eupL()}
<p class="mut2">2026年12月5日に、各大学の公式ページで確かめたものです。制度の名前や条件は、大学ごとにちがいます。全員が使えるとはかぎりません。</p>
<h2 class="ab-h">英語コースの間も、練習や試合に出られる？</h2>
${stP("ここは、いちばん注意してください。出られるとは考えず、必ず先に確かめます。英語コースの学生が練習や試合に参加できるかは、NCAAが公開している資料では確かめられませんでした。","もう1つ、年数の問題があります。NCAAのD1とD2で試合に出られるのは5年間です。この5年は、大学にフルタイムで入ったときか、19歳の誕生日のあとの年度の始まりの、早いほうから動き出します。英語の勉強に1年使うと、試合に出られる年数がへることがあります。")}
<ul class="ab-u"><li>聞く相手は、コーチだけでなく、大学の規則の担当者（Compliance）</li><li>練習、遠征、試合、奨学金を、1つずつ分けて聞く</li><li>英語コースの間の費用を、だれが払うかを聞く。奨学金が出ないと、1年分の費用がふえる</li><li>答えは、メールで残す</li></ul>
${fqR(["me-years","残りの出場期間を計算する"],["g-elig","成績と出場資格"],["m-save","費用をおさえる"])}
<h2 class="ab-h">日本で英語をのばしてから行くのと、どちらがいい？</h2>
${stP("あと少しの点なら、日本で受け直すほうが、費用は少なくすみます。大きく足りないときは、アメリカの英語コースのほうがのびる人もいますが、生活費と授業料がかかります。","どちらの場合も、19歳からの数え始めを、先に計算してください。短大には、求める英語の点が低い学校や、英語の授業がある学校もあります。")}
${fqR(["g-late","卒業後・社会人から"],["g-juco","短大から始める"],["g-camp","短期留学・キャンプ"])}
<h2 class="ab-h">コーチに、英語でどう聞く？</h2>
${stP("点が足りないことは、かくさずに、早く伝えます。次に受ける日もいっしょに書くと、コーチは予定を立てやすくなります。")}
${cmBox("英語の点と、条件付きの入学について聞くメール（英語）",EUP_Q,"en")}
<p class="mut2">日本語の意味：私の点は62点で、大学は72点を求めていると知っています。10月10日にもう一度受けます。1. 新しい点は、いつまでに送ればよいですか。2. 届かないとき、条件付きの入学はありますか。3. 英語コースから始めると、練習や遠征に参加できますか。試合に出られますか。4. その間に、NCAAの5年の期間は始まりますか。5. その間も、運動部の奨学金をもらえますか。もらえないとき、費用はいくらですか。入試と規則の担当者にも聞いてもらえますか。答えをメールでいただきたいです。</p>
${fqR(["g-call","コーチとの面談"],["g-mail","コーチへの英語のメール"])}
<p class="cite nokp">出典：${EUP_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。大学の一覧と数は、各大学の公式ページ（2026年12月5日に確認）からこのサイトが数えました。大学の名前は、ちがいを見せるための例で、勧めるものではありません。考える順番、受ける時期の目安、英語のメールは、このサイトが考えたものです。</p>${gNext()}`};



const AREA_SRC=[["NOAA「U.S. Climate Normals 1991-2020」","https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals"],["気象庁「平年値（東京）」","https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=44&block_no=47662"],["同（札幌）","https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412"],["米国国勢調査局「Census Regions and Divisions」","https://www2.census.gov/geo/pdfs/maps-data/maps/reference/us_regdiv.pdf"]];
const AREA=[["NE","北東部","ニューヨーク、マサチューセッツ、ペンシルベニアなど9州","CT ME MA NH RI VT NJ NY PA"],["MW","中西部","イリノイ、オハイオ、カンザス、ミネソタなど12州","IL IN MI OH WI IA KS MN MO NE ND SD"],["SO","南部","テキサス、フロリダ、ノースカロライナなど16州と首都ワシントン","DE DC FL GA MD NC SC VA WV AL KY MS TN AR LA OK TX"],["WE","西部","カリフォルニア、コロラド、ワシントン、ハワイなど13州","AZ CO ID MT NV NM UT WY AK CA HI OR WA"]];
 
const AREA_T=[["ボストン","北東部",-1.2,9.2,23.4,12.7],["ニューヨーク","北東部",.9,12.1,25.3,14.4],["シカゴ","中西部",-3.8,9.8,24.1,12.2],["ミネアポリス","中西部",-8.8,8.4,23.5,9.7],["アトランタ","南部",7.1,17.3,27.2,18.2],["ヒューストン","南部",12.1,21.1,29.5,22.1],["マイアミ","南部",20.3,24.8,28.9,26.7],["デンバー","西部",-.2,8.8,23.9,10.6],["シアトル","西部",6,10.7,19.5,12.1],["ロサンゼルス","西部",14.4,16.2,20.9,19.5],["ホノルル","西部",23.1,24.8,27.6,26.9],["札幌","日本",-3.2,7.3,21.1,12.1],["東京","日本",5.4,14.3,25.7,18]];
const areaMid=a=>{const s=a.filter(Boolean).sort((x,y)=>x-y),n=s.length;return n?n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2:null};
const areaN=()=>{const by=Object.fromEntries(AREA.flatMap(([k,,,s])=>s.split(" ").map(x=>[x,k]))),nm={},r=Object.fromEntries(AREA.map(x=>[x[0],{m:[],p:0}]));let n=0;
 for(const k in UNIX)nm[UNIX[k].n]=k;
 for(const u of Object.values(MU1())){const g=by[u[2]];if(g&&u[15]==="4-year"&&muCoa(u))r[g].m.push(muCoa(u))}
 for(const a of ATH){const t=UTZ[nm[a.s]],g=t&&by[t[1]];if(g){r[g].p++;n++}}
 return{r,n}};
const AREA_Q=`Hi Coach [Smith],

I have a few questions about living and training at your school.

1. What is the weather like from November to March? Does the team train indoors in winter?
2. What is the nearest airport, and how do students usually get to campus from there?
3. Can I live on campus without a car? Is there a bus or a shuttle?
4. Where do international athletes stay during winter break?
5. How far does the team usually travel for away games?

Thank you,
[Taro Yamada]`;
VIEWS["g-area"]=()=>{const{r,n}=areaN(),d=v=>v<0?`−${Math.abs(v).toFixed(1)}`:v.toFixed(1);return`${gHead("進学ガイド｜地域と気候","アメリカの、<br>どの地域に行く？","1月の平均気温が−9℃近い町も、20℃をこえる町もあります。気温、費用、日本出身の選手の数を、4つの地域でくらべました。")}
<h2 class="ab-h">4つの地域は、どうちがう？</h2>
<table class="stack st-t"><thead><tr><th>地域</th><th>州の例</th><th>1年間の費用の真ん中の額</th><th>日本出身の選手</th></tr></thead><tbody>
${AREA.map(([k,t,s])=>`<tr><th scope="row">${t}</th><td>${s}</td><td>約${(Math.round(areaMid(r[k].m)/100)*100).toLocaleString("en-US")}ドル（${r[k].m.length}校）</td><td>${r[k].p}人</td></tr>`).join("")}</tbody></table>
${stP(`費用は、このサイトで調べた4年制大学の、学費・寮と食事・教科書・生活費を合わせた額です（2024-25年度。奨学金をもらう前の額で、渡航費と保険は入っていません）。選手の数は、このサイトの名鑑の${n}人を、大学のある州で分けたものです（カナダの大学にいる人をのぞく）。`,"同じ地域でも、大学によって大きくちがいます。公立か私立か、大きな町の近くかどうかでも変わります。地域で決めずに、大学ごとの額を見てください。")}
${fqR(["m-cost","大学ごとの学費"],["j-people","日本出身の選手名鑑"])}
<h2 class="ab-h">冬は、どのくらい寒い？</h2>
<div class="tw"><table class="eg-t"><thead><tr><th>平均気温（℃）</th><th>1月</th><th>4月</th><th>7月</th><th>10月</th></tr></thead><tbody>
${AREA_T.map(([c,g,...t])=>`<tr><th scope="row">${c}<small>${g}</small></th>${t.map(v=>`<td>${d(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<p class="mut2">1日の平均気温の、1991年から2020年までの平均です。朝と夜は、これより下がります。</p>
${stP("1月の平均で見ると、シカゴは札幌に近く、ミネアポリスは札幌より5℃以上低くなります。アトランタは東京に近い気温です。","同じ州でも、海の近くと山の上ではちがいます。行きたい大学のある町の名前で、気温を調べてください。")}
<h2 class="ab-h">気候は、競技に関係ある？</h2>
<ul class="ab-u"><li><b>外の競技</b>：野球、ソフトボール、テニス、ゴルフ、サッカーなどは、冬の練習の場所が大学によって変わる。屋内の練習場があるかを聞く</li><li><b>シーズンの時期</b>：秋、冬、春のどこで試合をするかは、種目で決まっている。その時期の気温を見る</li><li><b>遠征</b>：寒い地域のチームが、春のはじめに暖かい地域へ行くことがある。授業を休む日数を聞く</li><li><b>標高</b>：デンバーは、標高約1,600mの町。高い所の大学に行くときは、体を慣らす時間をとるかを、コーチとトレーナーに聞く</li></ul>
${fqR(["sp","種目の一覧"],["g-week","選手の1週間"],["g-care","けがと保険"])}
<h2 class="ab-h">くらしでは、何がちがう？</h2>
<table class="stack st-t"><thead><tr><th>くらべること</th><th>確かめること</th></tr></thead><tbody>
<tr><th scope="row">空港</th><td>日本から何回乗りつぐか。空港から大学まで、どうやって行くか。夜に着いたときはどうするか</td></tr>
<tr><th scope="row">車がないとき</th><td>買い物や病院に、バスや大学の車で行けるか</td></tr>
<tr><th scope="row">日本との時差</th><td>家族と話せる時間が変わる。西へ行くほど、日本との時差は小さくなる</td></tr>
<tr><th scope="row">服のお金</th><td>寒い地域では、冬の上着と靴がいる。現地で買うなら、その分も予算に入れる</td></tr>
<tr><th scope="row">災害</th><td>大雪、竜巻、ハリケーン、山火事など、地域でちがう。大学の緊急の知らせに、入学したらすぐ登録する</td></tr></tbody></table>
${fqR(["l-time","日本との時差"],["g-depart","渡米の準備"],["g-life","寮と生活"])}
<h2 class="ab-h">どうやって決める？</h2>
<ol class="ab-u"><li>ぜったいに無理なことを1つか2つ決める（例：とても寒い所、車がないとくらせない所）</li><li>それ以外は、地域でしぼらない。先にしぼると、合うチームに会う機会がへる</li><li>コーチから返事が来た大学について、町の気温、空港、バスを調べる</li><li>できれば冬に見学する。行けないときは、オンラインの見学で冬の写真や動画を見せてもらう</li></ol>
${fqR(["g-visit","大学の見学"],["g-choose","大学の選び方"],["g-call","コーチとの面談"])}
<h2 class="ab-h">コーチに、英語でどう聞く？</h2>
${cmBox("気候とくらしについて聞くメール（英語）",AREA_Q,"en")}
<p class="mut2">日本語の意味：1. 11月から3月の天気はどうですか。冬は屋内で練習しますか。2. いちばん近い空港はどこで、学生はふつう、どうやって大学まで行きますか。3. 車がなくても、大学の中でくらせますか。バスや送迎はありますか。4. 冬休みの間、留学生の選手はどこに泊まりますか。5. 遠征は、ふつうどのくらい遠くまで行きますか。</p>
<p class="cite nokp">出典：${AREA_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。アメリカの町の気温は、空港など（ニューヨークはセントラルパーク）で測った華氏の数字を、このサイトが℃に直しました。費用は米国教育省のIPEDS、選手の数は各大学の公式の選手名簿から、このサイトが数えました。決め方の順番と英語のメールは、このサイトが考えたものです。</p>${gNext()}`};



const VSIT_SRC=[["NCAA「2026-27 Guide for the College-Bound Student-Athlete」","http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf"],["NCAA「Official and Unofficial Visits 101」（D1、2026年2月）","https://ncaaorg.s3.amazonaws.com/compliance/d1/D1Comp_Visits101.pdf"],["NCAA「D2 Recruiting Guide 2026-27」","https://ncaaorg.s3.amazonaws.com/compliance/recruiting/calendar/2026-27/2026-27D2REC_RecGuide.pdf"]];
const VSIT_Q=`Subject: Campus visit - [Taro Yamada], [tennis], [Class of 2028]

Dear Coach [Smith],

Thank you for inviting me to visit your campus. I would be very happy to come. Because I live in Japan, I would like to ask a few questions first.

1. Is this an official visit or an unofficial visit?
2. Which costs will the university pay: my flights, hotel, meals, and the ride from the airport?
3. Can my parent come with me? Which of my parent's costs can you pay?
4. What do I need to send you before the visit? Is my NCAA account ready?
5. What is the schedule? Will I practice, try out, or play during the visit?
6. Can I meet the admissions office, an academic advisor, and the players?

Could you please send me the answers by email before I book my flight?

Sincerely,
[Taro Yamada]`;
VIEWS["g-visit"]=()=>`${gHead("進学ガイド｜大学の見学","大学の見学は、<br>だれがお金を払う？","大学がお金を出す見学を「公式訪問（オフィシャルビジット）」、自分で払う見学を「非公式訪問」といいます。先に登録や書類がいるので、飛行機を予約する前に確かめましょう。")}
<h2 class="ab-h">公式訪問と非公式訪問は、どうちがう？</h2>
<table class="stack st-t"><thead><tr><th>こと</th><th>公式訪問（Official Visit）</th><th>非公式訪問（Unofficial Visit）</th></tr></thead><tbody>
<tr><th scope="row">お金</th><td>大学が出す。どこまで出すかは、区分と大学でちがう</td><td>自分と家族が出す</td></tr>
<tr><th scope="row">回数</th><td>1つの大学に1回。行く大学の数に上限はない</td><td>何回でもよい</td></tr>
<tr><th scope="row">いつから</th><td>区分と種目で決まった日から</td><td>D1とD2では、種目で決まった日から</td></tr>
<tr><th scope="row">だれが決める</th><td>大学が招く</td><td>自分で申しこめる</td></tr></tbody></table>
${stP("D1とD2では、公式訪問のあとで監督が代わったとき、同じ大学から、もう一度招いてもらえることがあります。","コーチが選手と会ってはいけない期間（Dead Period）には、公式訪問も非公式訪問もできません。日にちはコーチに確かめてください。")}
${fqR(["g-cal","種目ごとの始まる日"],["g-offer","オファーと署名"])}
<h2 class="ab-h">公式訪問で、大学が出せるお金は？</h2>
<table class="stack st-t"><thead><tr><th>こと</th><th>D1</th><th>D2</th><th>D3</th></tr></thead><tbody>
<tr><th scope="row">交通費</th><td>本人と、家族2人まで</td><td>本人</td><td>本人</td></tr>
<tr><th scope="row">泊まる所</th><td>出せる。ふつうは2泊まで</td><td>出せる</td><td>出せる</td></tr>
<tr><th scope="row">食事</th><td>1日3回まで。本人と、家族4人まで</td><td>本人と、いっしょに来た人</td><td>1日3回まで。本人と、いっしょに来た人</td></tr></tbody></table>
${stP("これは「出してよい」という上限で、「必ず出してもらえる」という意味ではありません。日本からの飛行機代は高いので、大学の予算で出せないこともあります。","D1では、着くのがおそくて、その日に見学を始められないとき、始まる前にもう1泊分を出せます。日本から行く人は、時差もふくめて、着く日を相談しましょう。","NCAAに入っていない大学（NAIAや短大）には、別の決まりがあります。","招かれたことは、奨学金や入学の約束ではありません。")}
<h2 class="ab-h">公式訪問の前に、何がいる？</h2>
<ul class="ab-u"><li><b>NCAAへの登録</b>：D1とD2では、先に登録する。D1では、お金を払って申しこむ種類（Academic and Athletics Certification）がいる</li><li><b>大学の手続き</b>：D1とD2では、大学がNCAAに「この選手を調べてほしい」と届ける。コーチに、済んだかを聞く</li><li><b>成績証明書</b>：D1とD2では、高校の成績証明書を大学に渡しておく。英語の証明書は時間がかかる</li><li><b>パスポート</b>：本人と、いっしょに行く保護者の分</li><li><b>入国の手続き</b>：見学だけの短い旅行でも、ESTAかビザがいる。練習やトライアウトに出るなら、それでよいかを、大学とアメリカの大使館に確かめる</li></ul>
${fqR(["g-reg","NCAAへの登録"],["g-docs","英文の書類"],["g-camp","短期で行くときの手続き"])}
<h2 class="ab-h">見学で、何を見る？</h2>
<table class="stack st-t"><thead><tr><th>場所・人</th><th>見ること、聞くこと</th></tr></thead><tbody>
<tr><th scope="row">練習</th><td>コーチの声のかけ方。試合に出ていない選手のようす</td></tr>
<tr><th scope="row">選手</th><td>コーチがいない所で話す。勉強との両立、休みの日、けがをしたときのこと</td></tr>
<tr><th scope="row">授業</th><td>1つ受けてみる。英語がどのくらいわかるか</td></tr>
<tr><th scope="row">留学生の担当</th><td>入学してからの手伝い。いま、日本から来ている学生がいるか</td></tr>
<tr><th scope="row">寮と食堂</th><td>部屋、洗濯、食事の時間。冬休みにどうするか</td></tr>
<tr><th scope="row">町</th><td>空港からの道、買い物、病院、夜の帰り道</td></tr></tbody></table>
${fqR(["g-choose","大学の選び方"],["g-area","地域と気候"],["g-life","寮と生活"])}
<h2 class="ab-h">見学のとき、気をつけることは？</h2>
<ul class="ab-u"><li><b>その場で決めない</b>：「今日中に返事を」と言われても、家族と話してから答えると伝える</li><li><b>話したことを残す</b>：奨学金の額や年数を言われたら、メールでも送ってもらう</li><li><b>お酒と薬物は断る</b>：アメリカでは、お酒は21歳から。招いてくれた選手にすすめられても断る</li><li><b>1人にならない</b>：18歳未満の人は、保護者と行くか、夜にだれがいっしょにいるかを先に決める</li><li><b>けがの保険</b>：旅行の保険に入る。練習に出るなら、その間も使えるかを聞く</li></ul>
${fqR(["g-tryout","トライアウト"],["g-care","けがと保険"],["g-parent","保護者の方へ"])}
<h2 class="ab-h">行けないときは、どうする？</h2>
${stP("見学に行かないと入れない、という決まりはありません。NCAAの手引きも、行けない人には、大学のサイトやオンラインの見学を見るようにすすめています。","コーチにビデオ通話で、グラウンド、ロッカー、寮、食堂を映してもらう方法もあります。選手と話す時間も作ってもらいましょう。")}
${fqR(["g-call","コーチとの面談"])}
<h2 class="ab-h">招かれたら、英語でどう聞く？</h2>
${cmBox("見学に招かれたときのメール（英語）",VSIT_Q,"en")}
<p class="mut2">日本語の意味：招いてくださり、ありがとうございます。ぜひ行きたいです。日本に住んでいるので、先にいくつか聞かせてください。1. 公式訪問ですか、非公式訪問ですか。2. 飛行機、ホテル、食事、空港からの車のうち、大学が払うのはどれですか。3. 親もいっしょに行けますか。親の分は、どれを払えますか。4. 行く前に、何を送ればよいですか。NCAAの手続きは済んでいますか。5. 予定を教えてください。練習、トライアウト、試合はありますか。6. 入試の担当、勉強の相談の担当、選手に会えますか。飛行機を予約する前に、メールで答えをいただけますか。</p>
<p class="cite nokp">出典：${VSIT_SRC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("／")}（2027年1月1日に確認）。D1では、見学の費用の決まりを見直す案が出ています。行く前に、いまの決まりを大学に確かめてください。見ること、気をつけること、英語のメールは、このサイトが考えたものです。</p>${gNext()}`;



const SH_NET=[
 {k:"x",t:"X",c:"#000",g:"𝕏",u:(url,tx)=>`https://x.com/intent/tweet?text=${encodeURIComponent(tx)}&url=${encodeURIComponent(url)}`},
 {k:"facebook",t:"Facebook",c:"#0866ff",g:"f",u:url=>`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`},
 {k:"line",t:"LINE",c:"#06c755",g:'<b class="ln">LINE</b>',u:url=>`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`},
 {k:"threads",t:"Threads",c:"#000",g:"@",u:(url,tx)=>`https://www.threads.net/intent/post?text=${encodeURIComponent(tx+" "+url)}`},
 {k:"instagram",t:"Instagram",c:"linear-gradient(45deg,#f9a03f,#e1306c 45%,#833ab4)",g:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.9" cy="7.1" r=".9" class="f"/></svg>',native:1},
 {k:"tiktok",t:"TikTok",c:"#000",g:"♪",native:1}];
function shUrl(){const h=cur&&cur!=="home"?"#"+cur:"";
  
 const own=/^https?:/.test(location.href)&&!/claude|anthropic/.test(location.hostname);
 if(own)return location.href.replace(/[?#].*$/,"")+h;
 const base=(SITE_CFG&&SITE_CFG.url)||"";return base?base.replace(/#.*$/,"")+h:location.href}
function shText(){const t=(RT[cur]&&RT[cur].jp)||"";return cur&&cur!=="home"&&t?`${t}｜${SITE_NAME}`:SITE_NAME}
function shBlock(){const soc=(SITE_CFG&&SITE_CFG.social)||{};const F=[["x","X"],["instagram","Instagram"],["tiktok","TikTok"],["facebook","Facebook"],["line","LINE"],["youtube","YouTube"]].filter(([k])=>soc[k]);
 return`<section class="sh" aria-labelledby="sh-h"><h2 id="sh-h">このページをシェアする</h2><p class="sh-p">部活の仲間や、保護者の方にも。押すと、それぞれのアプリの投稿画面が開きます。</p>
 <ul class="sh-l">${SH_NET.map(n=>n.u?`<li><a class="sh-b" data-sh="${n.k}" href="${acEsc(n.u(shUrl(),shText()))}" target="_blank" rel="noopener" aria-label="${n.t}でシェアする（新しいタブで開く）"><i style="background:${n.c}" aria-hidden="true">${n.g}</i>${n.t}</a></li>`:`<li><button type="button" class="sh-b" data-sh="${n.k}" aria-label="${n.t}でシェアする"><i style="background:${n.c}" aria-hidden="true">${n.g}</i>${n.t}</button></li>`).join("")}<li><button type="button" class="sh-b" data-sh="copy"><i class="cp" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg></i>リンクをコピー</button></li></ul>
 <p class="sh-msg" id="sh-msg" role="status" aria-live="polite"></p>
 ${F.length?`<h2 class="sh-h2">運営者の公式アカウント</h2><ul class="sh-l">${F.map(([k,t])=>`<li><a class="sh-b" href="${acEsc(soc[k])}" target="_blank" rel="noopener">${t}をフォロー</a></li>`).join("")}</ul>`:""}</section>`}
async function shCopy(url){try{await navigator.clipboard.writeText(url);return true}catch(e){}
 try{const t=document.createElement("textarea");t.value=url;t.setAttribute("readonly","");t.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();return ok}catch(e){return false}}
const shMsg=h=>{const m=document.getElementById("sh-msg");if(m)m.innerHTML=h};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-sh]");if(!b)return;const k=b.dataset.sh,url=shUrl(),tx=shText(),n=SH_NET.find(x=>x.k===k);
 if(n&&n.u){b.href=n.u(url,tx);shMsg("");return}
 if(n&&n.native&&navigator.share){try{await navigator.share({title:tx,text:tx,url});shMsg("");return}catch(err){if(err&&err.name==="AbortError")return}}
 const ok=await shCopy(url);
 shMsg(ok?(n?`リンクをコピーしました。${n.t}のアプリを開いて、投稿やストーリー、メッセージに貼り付けてください。`:"リンクをコピーしました。"):`コピーできませんでした。次のリンクを長押しして、コピーしてください：<br><span class="sh-url">${acEsc(url)}</span>`)});



const AC_TV="2026-12-05",AC_PV="2026-12-05",AC_MINPW=15;
const ACC_ON=()=>!!(typeof SITE_CFG!=="undefined"&&SITE_CFG.sb&&SITE_CFG.sb.url&&SITE_CFG.sb.key&&window.SBJS);
const acEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const AC={sb:null,user:null,ready:false,needMfa:false,profile:null,consent:null,favs:[],msg:"",err:"",busy:false,tab:"in",mfaEnroll:null,factors:[]};
const AC_ROUTES=["a-acc","a-reset","a-newpw"];
const acRole={ms:"中学生",hs:"高校生",univ:"大学生・社会人",parent:"保護者",coach:"指導者・学校の先生",other:"その他"};

 
const FAV_KEY="beyond_fav";
const favLocal=()=>{try{return JSON.parse(localStorage.getItem(FAV_KEY)||"[]")||[]}catch(e){return[]}};
const favSaveLocal=L=>{try{localStorage.setItem(FAV_KEY,JSON.stringify(L.slice(0,500)))}catch(e){}};
const favHas=(k,r)=>favLocal().some(f=>f.kind===k&&f.ref===String(r));
function favBtn(kind,ref,label){const on=favHas(kind,ref);return`<button type="button" class="fav${on?" on":""}" data-fav="${kind}" data-ref="${acEsc(ref)}" data-lab="${acEsc(label)}" aria-pressed="${on}" aria-label="${on?"お気に入りから外す":"お気に入りに入れる"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg><span>${on?"お気に入り":"お気に入りに入れる"}</span></button>`}
async function favToggle(kind,ref,label){ref=String(ref);let L=favLocal();const i=L.findIndex(f=>f.kind===kind&&f.ref===ref),add=i<0;
 if(add)L.unshift({kind,ref,label:String(label||"").slice(0,120),at:new Date().toISOString()});else L.splice(i,1);favSaveLocal(L);
 document.querySelectorAll(`[data-fav="${kind}"][data-ref="${CSS.escape(ref)}"]`).forEach(b=>{b.classList.toggle("on",add);b.setAttribute("aria-pressed",add);b.setAttribute("aria-label",add?"お気に入りから外す":"お気に入りに入れる");const s=b.querySelector("span");if(s)s.textContent=add?"お気に入り":"お気に入りに入れる"});
 if(AC.user&&!AC.needMfa){try{if(add)await AC.sb.db.from("favorites").upsert({user_id:AC.user.id,kind,ref,label:String(label||"").slice(0,120)},{onConflict:"user_id,kind,ref"});else await AC.sb.db.from("favorites").delete().eq("user_id",AC.user.id).eq("kind",kind).eq("ref",ref)}catch(e){}}
 if(cur==="a-acc")paint()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;e.preventDefault();e.stopPropagation();favToggle(b.dataset.fav,b.dataset.ref,b.dataset.lab)},true);

 
function acInit(){if(!ACC_ON())return;
 try{AC.sb=SBJS.create(SITE_CFG.sb.url,SITE_CFG.sb.key)}catch(e){AC.err="アカウントの仕組みを読み込めませんでした。";AC.ready=true;return}
 AC.sb.auth.onAuthStateChange((ev,session)=>{setTimeout(()=>acOnAuth(ev,session),0)});
 AC.sb.auth.getSession().then(({data})=>acOnAuth("INIT",data&&data.session)).catch(()=>{AC.ready=true;acPaint()});
  
 if(/[?&]code=/.test(location.search))setTimeout(()=>history.replaceState(null,"",location.pathname+location.hash),1500)}
async function acOnAuth(ev,session){
 if(ev==="PASSWORD_RECOVERY"){AC.user=session&&session.user||null;AC.ready=true;if(cur!=="a-newpw")go("a-newpw");else acPaint();return}
 const prev=AC.user&&AC.user.id;AC.user=session&&session.user||null;AC.ready=true;
 if(!AC.user){AC.profile=AC.consent=null;AC.needMfa=false;acHdr();acPaint();return}
 try{const{data}=await AC.sb.auth.mfa.getAuthenticatorAssuranceLevel();AC.needMfa=!!(data&&data.nextLevel==="aal2"&&data.currentLevel!=="aal2")}catch(e){AC.needMfa=false}
 if(!AC.needMfa&&(prev!==AC.user.id||ev==="SIGNED_IN"||ev==="INIT"||ev==="MFA_CHALLENGE_VERIFIED"))await acLoad();
 acHdr();acPaint();if(ev==="SIGNED_IN"&&prev!==AC.user.id||ev==="MFA_CHALLENGE_VERIFIED")acTop()}
async function acLoad(){const db=AC.sb.db,id=AC.user.id;
 try{const[p,c,f,fa]=await Promise.all([db.from("profiles").select("*").eq("id",id).maybeSingle(),db.from("consents").select("*").eq("user_id",id).maybeSingle(),db.from("favorites").select("kind,ref,label,created_at").eq("user_id",id).order("created_at",{ascending:false}),AC.sb.auth.mfa.listFactors()]);
  AC.profile=p.data||{};AC.consent=c.data||{};AC.factors=(fa.data&&fa.data.totp||[]).filter(x=>x.status==="verified");
   
  const srv=(f.data||[]).map(x=>({kind:x.kind,ref:x.ref,label:x.label,at:x.created_at})),loc=favLocal(),key=x=>x.kind+"|"+x.ref,S=new Set(srv.map(key));
  const up=loc.filter(x=>!S.has(key(x)));if(up.length)await db.from("favorites").upsert(up.map(x=>({user_id:id,kind:x.kind,ref:x.ref,label:x.label})),{onConflict:"user_id,kind,ref"});
  const all=[...srv];up.forEach(x=>all.push(x));favSaveLocal(all);
  await acPull()}catch(e){AC.err="データを読み込めませんでした。時間をおいて、もう一度開いてください。"}}

 
const AC_SYNC=["beyond_gy","beyond_grades","beyond_money","beyond_prof","beyond_board"];
const acLocalData=()=>{const o={};AC_SYNC.forEach(k=>{const v=localStorage.getItem(k);if(v!=null)o[k]=v});return o};
let AC_PUSH_T=0,AC_SYNC_AT=+localStorage.getItem("beyond_sync_at")||0;
async function acPull(){const{data}=await AC.sb.db.from("plan_data").select("data,updated_at").eq("user_id",AC.user.id).maybeSingle();
 const srvT=data?Date.parse(data.updated_at):0,loc=acLocalData();
 if(data&&data.data&&srvT>AC_SYNC_AT&&Object.keys(data.data).length){  
  AC_SYNC.forEach(k=>{if(typeof data.data[k]==="string")acRawSet(k,data.data[k])});AC_SYNC_AT=srvT;localStorage.setItem("beyond_sync_at",String(srvT));
  if(Object.keys(loc).length&&JSON.stringify(loc)!==JSON.stringify(data.data))AC.msg="ほかの端末で保存した内容を読み込みました。";
  setTimeout(()=>location.reload(),400)}
 else if(Object.keys(loc).length&&!(data&&JSON.stringify(data.data)===JSON.stringify(loc)))acPush()}
async function acPush(){if(!AC.user||AC.needMfa)return;const d=acLocalData();
 const{data,error}=await AC.sb.db.from("plan_data").upsert({user_id:AC.user.id,data:d},{onConflict:"user_id"}).select("updated_at").maybeSingle();
 if(!error&&data){AC_SYNC_AT=Date.parse(data.updated_at);localStorage.setItem("beyond_sync_at",String(AC_SYNC_AT))}}
const AC_SETITEM=Storage.prototype.setItem,acRawSet=(k,v)=>AC_SETITEM.call(localStorage,k,v);
 
Storage.prototype.setItem=function(k,v){AC_SETITEM.call(this,k,v);if(this===localStorage&&AC_SYNC.includes(k)&&AC.user&&!AC.needMfa){clearTimeout(AC_PUSH_T);AC_PUSH_T=setTimeout(acPush,2000)}};

 
const AC_SID=(crypto.randomUUID&&crypto.randomUUID())||String(Date.now());let AC_EV=null,AC_Q=[],AC_QT=0;
const acDev=()=>innerWidth<700?"mobile":innerWidth<1100?"tablet":"desktop";
function acRoute(id){const now=Date.now();
 if(AC_EV){AC_EV.dwell_ms=Math.min(21600000,now-AC_EV.t);AC_Q.push(AC_EV)}
 AC_EV={route:id,prev_route:AC_EV?AC_EV.route:null,t:now};acFlushSoon()}
const acCanLog=()=>!!(AC.user&&!AC.needMfa&&AC.consent&&AC.consent.analytics);
function acFlushSoon(){clearTimeout(AC_QT);AC_QT=setTimeout(acFlush,8000)}
async function acFlush(){if(!AC_Q.length)return;const L=AC_Q.splice(0);if(!acCanLog())return;
 try{await AC.sb.db.from("events").insert(L.map(e=>({user_id:AC.user.id,session_id:AC_SID,route:e.route,prev_route:e.prev_route,entered_at:new Date(e.t).toISOString(),dwell_ms:e.dwell_ms,device:acDev()})))}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&AC_EV){AC_EV.dwell_ms=Date.now()-AC_EV.t;AC_Q.push(AC_EV);AC_EV={route:AC_EV.route,prev_route:AC_EV.route,t:Date.now()};acFlush()}else if(document.visibilityState==="visible"&&AC_EV)AC_EV.t=Date.now()});

 
function acPaint(){if(typeof cur!=="undefined"&&AC_ROUTES.includes(cur))paint()}
 
const AC_ICON=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>`;
function acHdr(){const b=document.getElementById("hacc");if(!b)return;const inn=AC.user&&!AC.needMfa;
 b.innerHTML=inn?`<button type="button" class="hacc-me" data-acgo="me">${AC_ICON}<span>マイページ</span></button>`
  :`<button type="button" class="hacc-in" data-acgo="in">ログイン</button><button type="button" class="hacc-up" data-acgo="up">アカウント作成<small>無料</small></button>`}
document.addEventListener("click",e=>{const b=e.target.closest("#hacc [data-acgo]");if(!b)return;const k=b.dataset.acgo;if(k!=="me"){AC.tab=k;AC.err=AC.msg=""}if(cur==="a-acc")acPaint();else go("a-acc");
 setTimeout(()=>{const f=document.querySelector(k==="up"?"#ac-up":"#ac-in");if(f){f.scrollIntoView({block:"start",behavior:"smooth"})}},80)});
const acNote=()=>AC.mrt&&AC.mrt!==cur?"":AC.err?`<p class="ac-err" role="alert">${acEsc(AC.err)}</p>`:AC.msg?`<p class="ac-ok" role="status">${acEsc(AC.msg)}</p>`:"";
const acPw=(id,lab,auto)=>`<label class="ac-f"><span>${lab}</span><span class="ac-pw"><input type="password" id="${id}" autocomplete="${auto}" required minlength="${auto==="current-password"?1:AC_MINPW}" maxlength="128" spellcheck="false"><button type="button" class="ac-eye" data-acpeek="${id}" aria-label="パスワードを表示する">表示</button></span></label>`;
const acMail=(v="")=>`<label class="ac-f"><span>メールアドレス</span><input type="email" id="ac-mail" autocomplete="username" inputmode="email" required maxlength="254" value="${acEsc(v)}"></label>`;
const acPwRule=`<p class="ac-hint">15文字以上。記号や数字の決まりはありません。<b>覚えやすい言葉を3〜4つ、つなげる</b>のがおすすめです（例：好きな言葉を4つと数字）。ほかのサイトと同じパスワードは使わないでください。</p>`;

VIEWS["a-acc"]=()=>{
 if(!ACC_ON())return`${gHead("マイプラン｜アカウント","アカウント","アカウントの機能は、準備中です。いまは、入力した内容をこの端末の中だけに保存しています。")}${gNext()}`;
 if(!AC.ready)return`${gHead("マイプラン｜アカウント","アカウント","読み込んでいます…")}`;
 if(AC.user&&AC.needMfa)return acMfaView();
 if(AC.user)return acMyPage();
 return acAuthView()};

 
const acPerks=()=>[["進学プランを保存","マイプランの入力・評定・費用の計算を保存して、スマホとパソコンで同じものを使えます。"],["お気に入り","気になる選手・大学・プロの先輩を保存して、あとから一覧で見られます。"],...(typeof AB_MAIL==="function"&&AB_MAIL()?[["ニュースをメールで","選んだ種目・区分・大学のニュースだけを、メールで受け取れます（希望した方だけ）。"]]:[]),["無料・広告なし","料金はかかりません。いつでも、マイページから削除できます。"]];
 
const AC_KIND={student:{t:"学生（本人）",d:"中学生・高校生・大学生の方",roles:["ms","hs","univ"]},parent:{t:"保護者",d:"お子さんの進学を考えている方",roles:["parent"]},other:{t:"指導者・そのほか",d:"部活動の指導者・学校の先生など",roles:["coach","other"]}};
const acKindOf=r=>Object.keys(AC_KIND).find(k=>AC_KIND[k].roles.includes(r))||"";
function acKindFields(k){if(!k)return`<p class="ac-hint">上で、どちらで作るかを選んでください。</p>`;const K=AC_KIND[k];
 const sel=K.roles.length>1?`<label class="ac-f"><span>${k==="student"?"いまの学年":"立場"}</span><select id="ac-role" required><option value="">選んでください</option>${K.roles.map(r=>`<option value="${r}"${AC.upRole===r?" selected":""}>${acRole[r]}</option>`).join("")}</select></label>`:`<input type="hidden" id="ac-role" value="${K.roles[0]}">`;
 const gd=k==="student"?`<label class="ac-c" id="ac-gdw"><input type="checkbox" id="ac-gd"><span>中学生・高校生など18歳未満の方：<b>保護者の方の同意</b>を得ています（18歳未満の方は必須）</span></label>`:`<input type="checkbox" id="ac-gd" hidden>`;
 const note=k==="parent"?`<p class="ac-hint">保護者の方のアカウントです。お子さんも使うときは、<b>お子さんは別のメールアドレスで、学生（本人）のアカウント</b>を作ってください（1人1つ）。</p>`:"";
 return sel+note+gd}
function acAuthView(){const t=AC.tab,k=AC.upKind||"";return`${gHead("マイプラン｜アカウント",t==="up"?"アカウントを作る（無料）":"ログイン",t==="up"?"アカウントを作ると、進学プランやお気に入りを保存して、スマホとパソコンで同じものを使えます。作らなくても、このサイトはすべて使えます。":"アカウントを作った方は、登録したメールアドレスとパスワードでログインしてください。")}
 <div class="ac-wrap">${t==="up"?`<ul class="ac-perks">${acPerks().map(([h,p])=>`<li><b>${h}</b><span>${p}</span></li>`).join("")}</ul>`:""}
 <div class="ac-tabs" role="tablist"><button role="tab" aria-selected="${t==="in"}" data-actab="in">ログイン</button><button role="tab" aria-selected="${t==="up"}" data-actab="up">アカウントを作る</button></div>
 ${acNote()}
 ${t==="in"?`<form class="ac-form" id="ac-in" novalidate>${acMail()}${acPw("ac-pw","パスワード","current-password")}
  <button class="ac-btn" type="submit"${AC.busy?" disabled":""}>ログイン</button>
  <p class="ac-links"><button type="button" class="lnk0" data-go="a-reset">パスワードを忘れた</button><button type="button" class="lnk0" data-acforgot>登録したメールアドレスを忘れた</button></p>
  <div class="ac-forgot" id="ac-forgot" hidden><p class="body">登録に使ったメールアドレスは、安全のため、このサイトから調べてお知らせすることはできません。登録したときに届いた<b>「メールアドレスの確認」</b>のメールを、使っているメールの受信箱で探してください。見つからないときは、思い当たるメールアドレスで「パスワードを忘れた」を試すと、登録されているアドレスにだけ、再設定のメールが届きます。</p></div>
  <p class="ac-hint">まだアカウントがない方は、<button type="button" class="lnk0" data-actab="up">アカウントを作る（無料）</button>から。</p>
 </form>`:`<form class="ac-form" id="ac-up" novalidate>
  <fieldset class="ac-kind"><legend>どちらで作りますか</legend><div class="ac-kinds">${Object.entries(AC_KIND).map(([v,K])=>`<label class="ac-kc"><input type="radio" name="ac-kind" value="${v}"${k===v?" checked":""}><span><b>${K.t}</b><small>${K.d}</small></span></label>`).join("")}</div></fieldset>
  <div id="ac-kindf">${acKindFields(k)}</div>
  ${acMail()}${acPw("ac-pw","パスワード（15文字以上）","new-password")}${acPwRule}${acPw("ac-pw2","パスワード（確認のため、もう一度）","new-password")}
  <label class="ac-c"><input type="checkbox" id="ac-agree" required><span><button type="button" class="lnk0" data-go="c-terms">利用規約</button>と<button type="button" class="lnk0" data-go="c-privacy">プライバシーポリシー</button>を読み、同意します（必須）</span></label>
  <label class="ac-c"><input type="checkbox" id="ac-an"><span>見たページ・順番・時間の記録を、このサイトの改善と、個人が分からない形の統計に使うことに同意します（任意。あとから、いつでもやめられます）</span></label>
  <button class="ac-btn" type="submit"${AC.busy?" disabled":""}>確認のメールを送る</button>
  <p class="ac-hint">送ったメールのリンクを、<b>この端末のこのブラウザで</b>開くと、登録が終わります。次からは「ログイン」で、メールアドレスとパスワードを入れてください。メールアドレスは、ログインと、パスワードの再設定と、大切なお知らせにだけ使います。</p>
  <p class="ac-hint">すでにアカウントがある方は、<button type="button" class="lnk0" data-actab="in">ログイン</button>から。</p>
 </form>`}</div>${gNext()}`}
 
document.addEventListener("change",e=>{const r=e.target;if(r.name==="ac-kind"){AC.upKind=r.value;AC.upRole="";const f=document.getElementById("ac-kindf");if(f)f.innerHTML=acKindFields(r.value)}else if(r.id==="ac-role"&&document.getElementById("ac-up"))AC.upRole=r.value});

function acMfaView(){return`${gHead("マイプラン｜アカウント","2段階認証","認証アプリに表示されている6けたの数字を入れてください。")}
 <div class="ac-wrap">${acNote()}<form class="ac-form" id="ac-mfa" novalidate><label class="ac-f"><span>6けたの数字</span><input id="ac-code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label>
 <button class="ac-btn" type="submit"${AC.busy?" disabled":""}>確かめる</button><p class="ac-links"><button type="button" class="lnk0" data-acout="local">ログアウト</button></p>
 <p class="ac-hint">認証アプリをなくしたときは、<button type="button" class="lnk0" data-go="c-remove">お問い合わせ</button>からご連絡ください。ご本人の確認ができたら、2段階認証を解除します。</p></form></div>`}

VIEWS["a-reset"]=()=>`${gHead("マイプラン｜アカウント","パスワードの再設定","登録したメールアドレスに、パスワードを決め直すためのリンクを送ります。リンクは1回だけ、1時間だけ使えます。")}
 <div class="ac-wrap">${acNote()}${ACC_ON()?`<form class="ac-form" id="ac-rs" novalidate>${acMail()}<button class="ac-btn" type="submit"${AC.busy?" disabled":""}>再設定のメールを送る</button>
 <p class="ac-hint">届いたリンクは、<b>このページを開いているのと同じブラウザで</b>開いてください。届かないときは、迷惑メールのフォルダも確かめてください。</p>
 <p class="ac-links"><button type="button" class="lnk0" data-go="a-acc">ログインに戻る</button></p></form>`:`<p class="body">アカウントの機能は、準備中です。</p>`}</div>${gNext()}`;

VIEWS["a-newpw"]=()=>`${gHead("マイプラン｜アカウント","新しいパスワードを決める",AC.user?"新しいパスワードを入れてください。決めると、ほかの端末ではログアウトします。":"リンクの期限が切れているか、別のブラウザで開いた可能性があります。もう一度、再設定のメールを送ってください。")}
 <div class="ac-wrap">${acNote()}${AC.user?`<form class="ac-form" id="ac-np" novalidate>${acPw("ac-pw","新しいパスワード（15文字以上）","new-password")}${acPwRule}${acPw("ac-pw2","新しいパスワード（もう一度）","new-password")}<button class="ac-btn" type="submit"${AC.busy?" disabled":""}>このパスワードにする</button></form>`:`<p><button type="button" class="ac-btn" data-go="a-reset">再設定のメールを送り直す</button></p>`}</div>`;

function acMyPage(){const p=AC.profile||{},c=AC.consent||{},F=favLocal(),u=AC.user;
 const fa=F.filter(f=>f.kind==="athlete"),fs=F.filter(f=>f.kind==="school"),fp=F.filter(f=>f.kind==="pro");
 const favList=(L,go)=>L.length?`<ul class="ac-fl">${L.map(f=>`<li><button type="button" class="lnk0" ${go(f)}>${acEsc(f.label||f.ref)}</button>${favBtn(f.kind,f.ref,f.label)}</li>`).join("")}</ul>`:`<p class="ac-hint">まだありません。選手・大学・プロや日本代表になった先輩の詳しい画面にある「☆お気に入りに入れる」を押すと、ここに入ります。</p>`;
 return`${gHead("マイプラン｜マイページ","マイページ",`${acEsc(u.email)} でログインしています。`)}
 <div class="ac-wrap wide">${acNote()}
 <section class="ac-card"><h2>あなたについて</h2><form class="ac-form" id="ac-prof" novalidate>
  <label class="ac-f"><span>表示名（任意・このページにだけ出ます）</span><input id="ac-nick" maxlength="40" value="${acEsc(p.nickname||"")}" autocomplete="nickname"></label>
  <label class="ac-f"><span>あなたは</span><select id="ac-role">${Object.entries(acRole).map(([k,v])=>`<option value="${k}"${p.role===k?" selected":""}>${v}</option>`).join("")}</select></label>
  <label class="ac-f"><span>${p.role==="parent"?"お子さんが高校を卒業する（した）年":p.role==="coach"||p.role==="other"?"高校を卒業する（した）年（選手のことなら、その年）":"高校を卒業する（した）年"}</span><input id="ac-gy" type="number" inputmode="numeric" min="2000" max="2045" value="${acEsc(p.grad_year||"")}"></label>
  <label class="ac-f"><span>都道府県（任意）</span><input id="ac-pref" maxlength="10" value="${acEsc(p.prefecture||"")}"></label>
  <p class="ac-hint">種目・目指す区分・卒業年などの進学プランは、<button type="button" class="lnk0" data-go="me">マイプラン</button>で入れた内容が自動で保存されます。</p>
  <button class="ac-btn sm" type="submit">保存する</button></form></section>
 <section class="ac-card"><h2>お気に入り</h2><p class="ac-hint">分類ごとの整理・志望校の進み具合・次にやることは<button type="button" class="lnk0" data-go="me-board">「わたしの進捗」</button>にまとめています。</p><h3>選手</h3>${favList(fa,f=>`data-ath="${acEsc(f.ref)}"`)}<h3>大学</h3>${favList(fs,f=>`data-uni="${acEsc(f.ref)}"`)}${fp.length?`<h3>プロ・日本代表になった先輩</h3>${favList(fp,f=>`data-pro="${acEsc(f.ref)}"`)}`:""}</section>
 ${typeof mlCard==="function"?mlCard():""}
 <section class="ac-card"><h2>閲覧の記録</h2><p class="body">見たページ・順番・時間の記録を、このサイトの改善と、個人が分からない形の統計に使うことに、<b>${c.analytics?"同意しています":"同意していません"}</b>。</p>
  <button type="button" class="ac-btn sm ${c.analytics?"ghost":""}" data-acan="${c.analytics?0:1}">${c.analytics?"同意をやめる（記録を止める）":"同意する"}</button>
  <p class="ac-hint">同意をやめると、その時点から記録しません。それまでの記録を消したいときは、アカウントを削除するか、お問い合わせください。</p></section>
 <section class="ac-card"><h2>安全のための設定</h2>
  <h3>2段階認証</h3><p class="ac-hint">設定しなくても使えます。ログインのときに、パスワードに加えてスマホの認証アプリの6けたの数字も入れるようにして、ほかの人に入られにくくする仕組みです。</p>${AC.factors.length?`<p class="body">認証アプリで<b>設定ずみ</b>です。</p><button type="button" class="ac-btn sm ghost" data-acmfaoff="${acEsc(AC.factors[0].id)}">2段階認証を解除する</button>`:AC.mfaEnroll?`<p class="body">認証アプリ（Google Authenticator、Microsoft Authenticator、iPhoneのパスワードなど）で、このQRコードを読み取り、表示された6けたの数字を入れてください。</p><div class="ac-qr">${/^data:image\/svg\+xml/.test(AC.mfaEnroll.qr)?`<img src="${acEsc(AC.mfaEnroll.qr)}" alt="2段階認証の設定用QRコード" width="180" height="180">`:""}</div><p class="ac-hint">読み取れないときは、この文字を入れてください：<code>${acEsc(AC.mfaEnroll.secret)}</code></p><form class="ac-form" id="ac-mfaon" novalidate><label class="ac-f"><span>6けたの数字</span><input id="ac-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required></label><button class="ac-btn sm" type="submit">設定を終える</button></form>`:`<p class="body">パスワードに加えて、スマホの認証アプリの数字でログインします。乗っ取りを防ぐため、設定をおすすめします。</p><button type="button" class="ac-btn sm" data-acmfa>2段階認証を設定する</button>`}
  <h3>パスワードを変える</h3><form class="ac-form" id="ac-chpw" novalidate>${acPw("ac-pw","新しいパスワード（15文字以上）","new-password")}${acPw("ac-pw2","新しいパスワード（もう一度）","new-password")}<button class="ac-btn sm" type="submit">変更する</button></form>
  <h3>ログアウト</h3><p class="ac-row"><button type="button" class="ac-btn sm ghost" data-acout="local">この端末でログアウト</button><button type="button" class="ac-btn sm ghost" data-acout="global">すべての端末でログアウト</button></p></section>
 <section class="ac-card"><h2>あなたのデータ</h2><p class="body">このアカウントに保存しているデータ（プロフィール、同意、進学プラン、お気に入り、閲覧の記録、メールの設定）を、ファイルでダウンロードできます。</p><button type="button" class="ac-btn sm ghost" data-acexp>データをダウンロードする</button>
  <h3>アカウントの削除</h3><p class="body">アカウントと、保存したデータをすべて消します。元に戻せません。この端末の中の入力は残ります。</p><button type="button" class="ac-btn sm danger" data-acdel>アカウントを削除する</button></section>
 </div>`}

 
const acVal=id=>{const e=document.getElementById(id);return e?e.value:""};
 
function acSet(msg,err,fids){AC.msg=msg||"";AC.err=err||"";AC.mrt=cur;AC.busy=false;
 const kp=[...document.querySelectorAll(".ac-form input[id],.ac-form select[id]")].filter(e=>e.type!=="hidden").map(e=>[e.id,e.type==="checkbox"?e.checked:e.value]);
 acPaint();
 kp.forEach(([id,v])=>{const e=document.getElementById(id);if(!e||e.type==="hidden")return;if(e.type==="checkbox")e.checked=v;else if(e.tagName!=="SELECT"||[...e.options].some(o=>o.value===v))e.value=v});(fids||[]).forEach(f=>{const e=document.getElementById(f)||document.querySelector(`[name="${f}"]`);if(e){const L=(e.type==="radio"?e.closest("fieldset"):e.closest("label,fieldset"))||e;L.classList.add("ac-bad");if(e.matches("input,select")&&e.type!=="radio")e.setAttribute("aria-invalid","true")}});
 const n=document.querySelector(".ac-err,.ac-ok");if(n)n.scrollIntoView({block:"center",behavior:"smooth"});
 const f0=fids&&fids[0]&&(document.getElementById(fids[0])||document.querySelector(`[name="${fids[0]}"]`));if(f0)setTimeout(()=>f0.focus({preventScroll:true}),350)}
function acPwCheck(pw,pw2,email){if(pw.length<AC_MINPW)return`パスワードは${AC_MINPW}文字以上にしてください。`;if(pw.length>128)return"パスワードは128文字までにしてください。";if(pw!==pw2)return"確認のパスワードが一致しません。";
 const lo=pw.toLowerCase(),em=(email||"").toLowerCase().split("@")[0];if(em&&em.length>=4&&lo.includes(em))return"メールアドレスの一部を、パスワードに使わないでください。";
 if(/^(.)\1+$/.test(pw)||/^(0123456789|1234567890|abcdefghij|qwertyuiop)/i.test(pw))return"かんたんに推測されるパスワードです。別のものにしてください。";return""}
 
async function acPwned(pw){try{const h=[...new Uint8Array(await crypto.subtle.digest("SHA-1",new TextEncoder().encode(pw)))].map(b=>b.toString(16).padStart(2,"0")).join("").toUpperCase();
 const r=await fetch("https://api.pwnedpasswords.com/range/"+h.slice(0,5),{headers:{"Add-Padding":"true"}});if(!r.ok)return false;const t=await r.text();return t.split("\n").some(l=>{const[s,n]=l.trim().split(":");return s===h.slice(5)&&+n>0})}catch(e){return false}}
const acRedirect=r=>location.origin+location.pathname+"#"+r;
 
function acTop(){requestAnimationFrame(()=>requestAnimationFrame(()=>{if(typeof cur==="undefined"||!AC_ROUTES.includes(cur))return;scrollTo(0,0);const n=document.querySelector("#main .ac-ok,#main .ac-err,#main h1");if(n){if(!n.hasAttribute("tabindex"))n.setAttribute("tabindex","-1");n.focus({preventScroll:true})}}))}
const acGenericErr="うまくいきませんでした。時間をおいて、もう一度試してください。";

document.addEventListener("submit",async e=>{const f=e.target;if(!f.classList||!f.classList.contains("ac-form"))return;e.preventDefault();if(AC.busy||!AC.sb)return;
 const id=f.id;AC.busy=true;AC.err=AC.msg="";
 try{
  if(id==="ac-in"){const email=acVal("ac-mail").trim(),pw=acVal("ac-pw");if(!email||!pw)return acSet("","メールアドレスとパスワードを入れてください。");
   const{error}=await AC.sb.auth.signInWithPassword({email,password:pw});
   if(error)return acSet("",/confirm/i.test(error.message)?"メールアドレスの確認が終わっていません。届いた確認のメールのリンクを開いてください。":/rate|too many/i.test(error.message)?"何度も失敗したため、しばらくログインできません。時間をおいてください。":"メールアドレスかパスワードが違います。");
   AC.busy=false;AC.msg="";return}
  if(id==="ac-up"){const email=acVal("ac-mail").trim(),pw=acVal("ac-pw"),pw2=acVal("ac-pw2"),role=acVal("ac-role"),ag=document.getElementById("ac-agree").checked,gd=!!(document.getElementById("ac-gd")||{}).checked,an=document.getElementById("ac-an").checked;
    
   const E=[];if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))E.push(["ac-mail","メールアドレスを正しく入れてください。"]);
   const pe=acPwCheck(pw,pw2,email);if(pe)E.push([pe.includes("確認の")?"ac-pw2":"ac-pw",pe]);
   if(!AC.upKind)E.push(["ac-kind","「学生（本人）」「保護者」「指導者・そのほか」のどれで作るかを選んでください。"]);
   else if(!role)E.push(["ac-role",AC.upKind==="student"?"いまの学年を選んでください。":"立場を選んでください。"]);
   if(!ag)E.push(["ac-agree","利用規約とプライバシーポリシーへの同意が必要です。"]);
   if((role==="ms"||role==="hs")&&!gd)E.push(["ac-gd","18歳未満の方は、保護者の方の同意を得てから登録してください。"]);
   if(E.length)return acSet("",E.map(x=>x[1]).join("\n"),E.map(x=>x[0]));
   if(await acPwned(pw))return acSet("","このパスワードは、過去にほかのサービスから漏れたパスワードの一覧に入っています。別のパスワードにしてください。");
   const{error}=await AC.sb.auth.signUp({email,password:pw,options:{emailRedirectTo:acRedirect("a-acc"),data:{tv:AC_TV,pv:AC_PV,gd:!!gd,an:!!an,role}}});
   if(error&&/password/i.test(error.message))return acSet("","このパスワードは使えません。別のパスワードにしてください。");
   if(error&&/rate|too many/i.test(error.message))return acSet("","送信が多すぎます。時間をおいてください。");
    
   AC.tab="in";return acSet(`${email} に確認のメールを送りました。メールのリンクを開くと、登録が終わります（届くまで数分かかることがあります）。`)}
  if(id==="ac-rs"){const email=acVal("ac-mail").trim();if(!email)return acSet("","メールアドレスを入れてください。");
   await AC.sb.auth.resetPasswordForEmail(email,{redirectTo:acRedirect("a-newpw")});
   return acSet("そのメールアドレスが登録されていれば、再設定のメールを送りました。リンクは1時間だけ使えます。")}
  if(id==="ac-np"||id==="ac-chpw"){const pw=acVal("ac-pw"),pw2=acVal("ac-pw2"),pe=acPwCheck(pw,pw2,AC.user&&AC.user.email);if(pe)return acSet("",pe);
   if(await acPwned(pw))return acSet("","このパスワードは、過去に漏れたパスワードの一覧に入っています。別のパスワードにしてください。");
   const{error}=await AC.sb.auth.updateUser({password:pw});
   if(error)return acSet("",/reauth|recent/i.test(error.message)?"安全のため、いったんログアウトして、もう一度ログインしてから変更してください。":/same|different/i.test(error.message)?"いまと同じパスワードです。別のパスワードにしてください。":acGenericErr);
   await AC.sb.auth.signOut({scope:"others"}).catch(()=>{});
   if(id==="ac-np"){AC.msg="パスワードを変更しました。";AC.mrt="a-acc";go("a-acc");acTop();AC.busy=false;return}
   return acSet("パスワードを変更しました。ほかの端末ではログアウトしました。")}
  if(id==="ac-mfa"){const code=acVal("ac-code").trim();if(!/^\d{6}$/.test(code))return acSet("","6けたの数字を入れてください。");
   const{data:fl}=await AC.sb.auth.mfa.listFactors();const fac=(fl&&fl.totp||[]).find(x=>x.status==="verified");if(!fac)return acSet("",acGenericErr);
   const{error}=await AC.sb.auth.mfa.challengeAndVerify({factorId:fac.id,code});if(error)return acSet("","数字が違うか、時間が過ぎました。新しい数字を入れてください。");
   AC.busy=false;return}
  if(id==="ac-mfaon"){const code=acVal("ac-code").trim();if(!/^\d{6}$/.test(code)||!AC.mfaEnroll)return acSet("","6けたの数字を入れてください。");
   const{error}=await AC.sb.auth.mfa.challengeAndVerify({factorId:AC.mfaEnroll.id,code});if(error)return acSet("","数字が違うか、時間が過ぎました。新しい数字を入れてください。");
   AC.mfaEnroll=null;const{data}=await AC.sb.auth.mfa.listFactors();AC.factors=(data&&data.totp||[]).filter(x=>x.status==="verified");return acSet("2段階認証を設定しました。次からのログインで、6けたの数字も聞かれます。")}
  if(id==="ac-prof"){const gy=acVal("ac-gy").trim();const row={nickname:acVal("ac-nick").trim().slice(0,40)||null,role:acVal("ac-role")||null,grad_year:gy?+gy:null,prefecture:acVal("ac-pref").trim().slice(0,10)||null};
   if(row.grad_year&&(row.grad_year<2000||row.grad_year>2045))return acSet("","卒業年を正しく入れてください。");
   const{error}=await AC.sb.db.from("profiles").update(row).eq("id",AC.user.id);if(error)return acSet("",acGenericErr);AC.profile=Object.assign(AC.profile||{},row);return acSet("保存しました。")}
 }catch(err){return acSet("",acGenericErr)}
 AC.busy=false});

document.addEventListener("click",async e=>{const t=e.target.closest("[data-actab],[data-acpeek],[data-acforgot],[data-acout],[data-acan],[data-acmfa],[data-acmfaoff],[data-acexp],[data-acdel],[data-pro]");if(!t)return;
 if(t.dataset.actab){AC.tab=t.dataset.actab;AC.err=AC.msg="";paint();return}
 if(t.dataset.acpeek){const i=document.getElementById(t.dataset.acpeek);if(!i)return;const show=i.type==="password";i.type=show?"text":"password";t.textContent=show?"隠す":"表示";t.setAttribute("aria-label",show?"パスワードを隠す":"パスワードを表示する");return}
 if(t.hasAttribute("data-acforgot")){const b=document.getElementById("ac-forgot");if(b)b.hidden=!b.hidden;return}
 if(t.dataset.pro){if(typeof proOpen==="function")proOpen(t.dataset.pro);return}
 if(!AC.sb||!AC.user)return;
 try{
  if(t.dataset.acout){await acFlush();await AC.sb.auth.signOut({scope:t.dataset.acout});AC.msg=t.dataset.acout==="global"?"すべての端末でログアウトしました。":"ログアウトしました。";AC.mrt=cur;AC.tab="in";paint();acTop();return}
  if(t.dataset.acan){const v=t.dataset.acan==="1";const{error}=await AC.sb.db.from("consents").update({analytics:v,analytics_changed_at:new Date().toISOString()}).eq("user_id",AC.user.id);if(error)return acSet("",acGenericErr);AC.consent.analytics=v;if(!v)AC_Q=[];return acSet(v?"同意しました。これから見たページを記録します。":"同意をやめました。これからは記録しません。")}
  if(t.hasAttribute("data-acmfa")){const{data,error}=await AC.sb.auth.mfa.enroll({factorType:"totp",friendlyName:"認証アプリ "+new Date().toISOString().slice(0,10)});if(error)return acSet("",acGenericErr);AC.mfaEnroll={id:data.id,qr:data.totp.qr_code,secret:data.totp.secret};paint();return}
  if(t.dataset.acmfaoff){if(!confirm("2段階認証を解除します。よろしいですか？"))return;const{error}=await AC.sb.auth.mfa.unenroll({factorId:t.dataset.acmfaoff});if(error)return acSet("","安全のため、いったんログアウトして、ログインし直してから解除してください。");AC.factors=[];return acSet("2段階認証を解除しました。")}
  if(t.hasAttribute("data-acexp")){const db=AC.sb.db,id=AC.user.id;const[p,c,d,f,ev]=await Promise.all([db.from("profiles").select("*").eq("id",id).maybeSingle(),db.from("consents").select("*").eq("user_id",id).maybeSingle(),db.from("plan_data").select("*").eq("user_id",id).maybeSingle(),db.from("favorites").select("*").eq("user_id",id),db.from("events").select("*").eq("user_id",id).order("entered_at").limit(10000)]);const ml=await db.from("mail_prefs").select("*").eq("user_id",id).maybeSingle();
   const out={exported_at:new Date().toISOString(),email:AC.user.email,account_created_at:AC.user.created_at,profile:p.data,consent:c.data,plan:d.data,favorites:f.data,page_views:ev.data,mail_settings:ml.data};
   const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));a.download="my-data.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return}
  if(t.hasAttribute("data-acdel")){const w=prompt("アカウントと保存したデータをすべて削除します。元に戻せません。\n続けるときは「削除」と入力してください。");if(w===null)return;if(w.trim()!=="削除")return acSet("","「削除」と入力されなかったため、削除しませんでした。");
   const{error}=await AC.sb.db.rpc("delete_my_account");if(error)return acSet("",acGenericErr);await AC.sb.auth.signOut({scope:"local"}).catch(()=>{});localStorage.removeItem("beyond_sync_at");AC.user=null;AC.msg="アカウントを削除しました。";AC.mrt=cur;AC.tab="in";acHdr();paint();acTop();return}
 }catch(err){acSet("",acGenericErr)}});

 
function acMount(){if(!ACC_ON()||document.getElementById("hacc"))return;const c=document.querySelector("#hdr .hcta");if(!c)return;c.insertAdjacentHTML("beforebegin",`<div class="hacc" id="hacc" role="group" aria-label="アカウント"></div>`);document.body.classList.add("has-acc");acHdr()}

setTimeout(()=>{acMount();acInit()},0);



const ML_CONSENT="2026-12-05";
const ML_TOPICS=[["rule-adopted","決まった規則"],["rule-proposed","審議中の案"],["eligibility","出場資格"],["recruiting","リクルート（解禁日など）"],["visa-nil","ビザ・NIL"],["legislation","法案・議会（20%法案など）"],["roster-money","ロスター・お金"],["other","そのほか"]];
const ML_DIVS=["D1","D2","D3","NAIA","NJCAA"];
const ML={p:null,loaded:false,busy:false,msg:"",err:"",q:""};
const mlBlank=()=>({opted_in:false,freq:"daily",topics:[],sports:[],divisions:[],schools:[],conferences:[]});
 
function newsMatch(n,p){const has=(a,b)=>(a||[]).some(x=>(b||[]).includes(x));
 const sch=n.sch||[],conf=n.conf||[],sp=n.sp||[],dv=n.div||[];
 const bySch=has(sch,p.schools),byConf=has(conf,p.conferences);
 if(bySch||byConf)return true;  
 if(p.divisions.length&&dv.length&&!has(dv,p.divisions))return false;  
 if(p.sports.length&&sp.length&&!has(sp,p.sports))return false;        
 if(!p.topics.length)return true;                                       
 return p.topics.includes(n.cat)||has(sp,p.sports)}                     
 
const mlUni=k=>typeof UNIX!=="undefined"&&UNIX[k]?UNIX[k]:null;
function mlConfOpts(p){const S=new Set(p.conferences);(typeof favLocal==="function"?favLocal():[]).filter(f=>f.kind==="school").forEach(f=>{const u=mlUni(f.ref);if(u&&u.cf)S.add(u.cf)});return[...S].sort()}
function mlSchOpts(p){const S=new Set(p.schools);(typeof favLocal==="function"?favLocal():[]).filter(f=>f.kind==="school").forEach(f=>S.add(f.ref));return[...S].filter(mlUni)}
const mlChip=(g,v,t,on)=>`<button type="button" class="ml-c" data-mlg="${g}" data-mlv="${acEsc(v)}" aria-pressed="${on?"true":"false"}">${t}</button>`;
function mlPreview(p){const L=[...NEWS.items].sort((a,b)=>b.date.localeCompare(a.date)).filter(n=>newsMatch(n,p));
 return`<div class="ml-pv"><p class="ml-pvh">いまの設定で届くニュース：<b>${NEWS.items.length}件のうち${L.length}件</b><span>（このサイトのいまのニュースで試したもの）</span></p>${L.length?`<ul>${L.slice(0,5).map(n=>`<li><time>${jd(n.date)}</time>${n.title}</li>`).join("")}${L.length>5?`<li class="more">ほか${L.length-5}件</li>`:""}</ul>`:`<p class="ac-hint">当てはまるニュースがありません。条件をへらしてみてください。</p>`}</div>`}
function mlCard(){if(!AC.user||!(typeof AB_MAIL==="function"&&AB_MAIL()))return"";if(ML.uid!==AC.user.id){Object.assign(ML,{p:null,loaded:false,busy:false,msg:"",err:"",uid:AC.user.id})}if(!ML.loaded){mlLoad();return`<section class="ac-card" id="ml-card"><h2>メールでのお知らせ</h2><p class="ac-hint">読み込んでいます…</p></section>`}
 const p=ML.p,on=p.opted_in,favS=mlSchOpts(p),favC=mlConfOpts(p);
 return`<section class="ac-card" id="ml-card"><h2>メールでのお知らせ</h2>
 <p class="body">このサイトのニュースのうち、<b>あなたが選んだ分野・種目・区分・大学・カンファレンス</b>に当てはまるものだけを、メールで届けます。広告や、ほかの会社のお知らせは送りません。</p>
 ${ML.err?`<p class="ac-err" role="alert">${ML.err}</p>`:ML.msg?`<p class="ac-ok" role="status">${ML.msg}</p>`:""}
 <div class="ml-st ${on?"on":""}"><b>${on?"受け取っています":"受け取っていません"}</b><span>${acEsc(AC.user.email)} あて</span></div>
 <form class="ml-f" id="ml-f" novalidate>
 <fieldset><legend>NCAA全体の、どの分野のニュースがほしいですか</legend><p class="ac-hint">選ばなければ、すべての分野が届きます。</p><div class="ml-cs">${ML_TOPICS.map(([k,t])=>mlChip("topics",k,t,p.topics.includes(k))).join("")}</div></fieldset>
 <fieldset><legend>種目</legend><p class="ac-hint">選ぶと、ほかの種目だけにかかわるニュースは届きません。全種目にかかわるニュースは届きます。選んだ種目のニュースは、上の分野に関係なく届きます。</p><div class="ml-cs">${SP4.map(s=>mlChip("sports",s.k,s.ja,p.sports.includes(s.k))).join("")}</div></fieldset>
 <fieldset><legend>区分</legend><p class="ac-hint">選ぶと、ほかの区分だけにかかわるニュースは届きません。</p><div class="ml-cs">${ML_DIVS.map(d=>mlChip("divisions",d,d,p.divisions.includes(d))).join("")}</div></fieldset>
 <fieldset><legend>気になる大学</legend><p class="ac-hint">選んだ大学のニュースは、上の条件に関係なく届きます。大学は、名鑑や大学の画面の「お気に入りに入れる」で、ここに増やせます。</p>${favS.length?`<div class="ml-cs">${favS.map(k=>mlChip("schools",k,mlUni(k).n,p.schools.includes(k))).join("")}</div>`:`<p class="ac-hint"><b>お気に入りの大学がまだありません。</b></p>`}</fieldset>
 <fieldset><legend>気になる大学のカンファレンス</legend><p class="ac-hint">お気に入りの大学が入っているカンファレンスです。選んだカンファレンスのニュースは、上の条件に関係なく届きます。</p>${favC.length?`<div class="ml-cs">${favC.map(c=>mlChip("conferences",c,c,p.conferences.includes(c))).join("")}</div>`:`<p class="ac-hint">お気に入りの大学を入れると、ここに出ます。</p>`}</fieldset>
 <fieldset><legend>届く回数</legend><div class="ml-cs">${[["daily","新しいニュースがあった日だけ（1日1通まで）"],["weekly","週に1回まとめて（月曜日）"]].map(([k,t])=>`<button type="button" class="ml-c" data-mlg="freq" data-mlv="${k}" aria-pressed="${p.freq===k}">${t}</button>`).join("")}</div></fieldset>
 ${mlPreview(p)}
 ${on?"":`<label class="ac-c"><input type="checkbox" id="ml-ok"><span>「${SITE_NAME}」から、上の設定に合ったニュースのメールを受け取ることに同意します。メールの最後のリンクから、いつでも止められます。</span></label>`}
 <p class="ac-row"><button class="ac-btn sm" type="submit"${ML.busy?" disabled":""}>${on?"設定を保存する":"この設定で受け取る"}</button>${on?`<button type="button" class="ac-btn sm ghost" data-mloff>メールを止める</button>`:""}</p>
 </form>
 <p class="ac-hint">メールには、送り主（運営者）の名前と連絡先、配信を止めるリンクが入ります。止めた記録と、同意した日時は、法律（特定電子メール法）にしたがって保存します。</p></section>`}
async function mlLoad(){if(ML.busy||!AC.sb||!AC.user)return;ML.busy=true;
 try{const{data,error}=await AC.sb.db.from("mail_prefs").select("opted_in,freq,topics,sports,divisions,schools,conferences").eq("user_id",AC.user.id).maybeSingle();
  ML.p=Object.assign(mlBlank(),error?{}:data||{});if(error)ML.err="メールの設定を読み込めませんでした。";
   
  if(!data){try{const pr=JSON.parse(localStorage.getItem("beyond_prof")||"{}");if(pr.sp&&SP4.some(s=>s.k===pr.sp))ML.p.sports=[pr.sp]}catch(e){}}
 }catch(e){ML.p=mlBlank();ML.err="メールの設定を読み込めませんでした。"}
 ML.loaded=true;ML.busy=false;if(typeof acPaint==="function")acPaint()}
function mlRepaint(){const c=document.getElementById("ml-card");if(c){const y=scrollY;c.outerHTML=mlCard();scrollTo(0,y)}}
async function mlSave(opt){if(ML.busy)return;ML.busy=true;ML.err=ML.msg="";const p=ML.p,was=p.opted_in,now=new Date().toISOString();
 const row={user_id:AC.user.id,opted_in:opt,freq:p.freq,topics:p.topics,sports:p.sports,divisions:p.divisions,schools:p.schools,conferences:p.conferences};
 if(opt&&!was){row.opted_in_at=now;row.consent_text=ML_CONSENT}if(!opt&&was)row.opted_out_at=now;
 try{const{error}=await AC.sb.db.from("mail_prefs").upsert(row,{onConflict:"user_id"});if(error)throw error;
  ML.p.opted_in=opt;ML.msg=opt?(was?"設定を保存しました。":"受け取りを始めました。次に当てはまるニュースが出たら届きます。"):"メールを止めました。"}
 catch(e){ML.err="保存できませんでした。時間をおいて、もう一度試してください。"}
 ML.busy=false;mlRepaint()}
document.addEventListener("click",e=>{const c=e.target.closest("#ml-card [data-mlg]");if(c){const g=c.dataset.mlg,v=c.dataset.mlv;
  if(g==="freq")ML.p.freq=v;else{const a=ML.p[g];const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)}ML.msg=ML.err="";mlRepaint();return}
 if(e.target.closest("#ml-card [data-mloff]"))mlSave(false)});
document.addEventListener("submit",e=>{if(e.target.id!=="ml-f")return;e.preventDefault();e.stopImmediatePropagation();
 if(!ML.p.opted_in&&!(document.getElementById("ml-ok")||{}).checked){ML.err="受け取るには、同意のチェックを入れてください。";mlRepaint();return}mlSave(true)},true);



const MLU={t:"",st:"",busy:false};
(()=>{try{const q=new URLSearchParams(location.search),t=q.get("unsub");if(t){MLU.t=/^[0-9a-f-]{36}$/i.test(t)?t:"bad";q.delete("unsub");history.replaceState(null,"",location.pathname+(q.toString()?"?"+q:"")+location.hash)}}catch(e){}})();
VIEWS["a-unsub"]=()=>{const sbOk=SITE_CFG.sb&&SITE_CFG.sb.url;
 const msg=MLU.st==="done"?`<p class="ac-ok" role="status"><b>メールの配信を止めました。</b>これからは、このサイトからお知らせのメールは届きません。もう一度受け取るときは、ログインして「マイプラン｜アカウント」の「メールでのお知らせ」から始められます。</p>`
  :MLU.st==="err"?`<p class="ac-err" role="alert">止められませんでした。時間をおいてもう一度試すか、ログインして「メールでのお知らせ」の「メールを止める」を押してください。</p>`:"";
 const body=!sbOk?`<p class="body">いまは、メールの配信を行っていません。</p>`
  :MLU.t&&MLU.t!=="bad"&&MLU.st!=="done"?`<p class="body">下のボタンを押すと、このサイトからのお知らせメールが止まります。ログインはいりません。</p><p class="ac-row"><button class="ac-btn" type="button" data-unsub${MLU.busy?" disabled":""}>メールの配信を止める</button></p>`
  :MLU.st==="done"?"":`<p class="body">リンクが正しくないようです。メールの最後にある「配信を止める」のリンクから開くか、ログインして「マイプラン｜アカウント」の「メールでのお知らせ」で止めてください。</p><p class="ac-row"><a class="ac-btn sm ghost" href="#a-acc">アカウントの画面へ</a></p>`;
 return`${gHead("マイプラン｜アカウント","メールの配信を止める","このサイトの「メールでのお知らせ」を止める画面です。")}<div class="ac-wrap"><section class="ac-card">${msg}${body}</section></div>`};
document.addEventListener("click",async e=>{if(!e.target.closest("[data-unsub]")||MLU.busy)return;MLU.busy=true;paint();
 try{const r=await fetch(SITE_CFG.sb.url.replace(/\/$/,"")+"/functions/v1/unsubscribe",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({t:MLU.t})});const j=await r.json();MLU.st=r.ok&&j.ok?"done":"err";if(MLU.st==="done")MLU.t=""}
 catch(err){MLU.st="err"}MLU.busy=false;paint()});



const AN_CFG={
 ga4:"",           
 clarity:"",              
 hosts:["github.io"]  
};
const AN_KEY="beyond_consent",AN_VER=1;
const anOnHost=()=>location.protocol==="https:"&&AN_CFG.hosts.some(h=>location.hostname===h||location.hostname.endsWith("."+h));
const anActive=()=>!!(AN_CFG.ga4||AN_CFG.clarity)&&anOnHost();
const anGet=()=>{try{const d=JSON.parse(localStorage.getItem(AN_KEY)||"null");return d&&d.v===AN_VER?d:null}catch(e){return null}};
 
const anEEA=()=>{try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";return /^Europe\//.test(z)||/^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(z)||/^Arctic\//.test(z)}catch(e){return true}};
const anGPC=()=>{try{return navigator.globalPrivacyControl===true}catch(e){return false}};
 
const anAllowed=()=>{const d=anGet();if(d)return d.a==="granted";if(anGPC())return false;return !anEEA()};
const anSet=a=>{try{localStorage.setItem(AN_KEY,JSON.stringify({v:AN_VER,a,t:new Date().toISOString().slice(0,10)}))}catch(e){}};
let AN_ON=false;
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
function anLoad(){if(AN_ON||!anActive())return;AN_ON=true;
 if(AN_CFG.ga4){
  gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500,region:["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"]});
  gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});
  if(anGet()&&anGet().a==="granted")gtag("consent","update",{analytics_storage:"granted"});
  gtag("set","ads_data_redaction",true);
  const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(AN_CFG.ga4);document.head.appendChild(s);
  gtag("js",new Date());gtag("config",AN_CFG.ga4,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_flags:"SameSite=Lax;Secure"})}
 if(AN_CFG.clarity){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",AN_CFG.clarity);
  window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"})}
 anMask();anPage()}
 
function anMask(){document.querySelectorAll("input,select,textarea,.gc,.gc-dlg,form.pf,.pf,.me-grid,[data-gyr],#gpv,#bmv,#cnv,#mcalc,.mq-out,[data-anmask]").forEach(e=>e.setAttribute("data-clarity-mask","True"))}
function anEv(n,p){if(!AN_ON)return;try{if(AN_CFG.ga4)gtag("event",n,Object.assign({route:typeof cur==="string"?cur:""},p||{}))}catch(e){}}
 
let AN_LAST="",AN_SD={};
function anPage(){if(!AN_ON||typeof cur!=="string"||cur===AN_LAST)return;AN_LAST=cur;AN_SD={};
 const loc=location.origin+location.pathname+"#"+cur;
 if(AN_CFG.ga4)gtag("event","page_view",{page_location:loc,page_path:location.pathname+"#"+cur,page_title:document.title,route:cur,route_group:(typeof RT!=="undefined"&&RT[cur]?RT[cur].g:"")});
 if(AN_CFG.clarity&&window.clarity){window.clarity("set","route",cur);window.clarity("set","group",(typeof RT!=="undefined"&&RT[cur]?RT[cur].g:""))}
 setTimeout(anMask,600)}
new MutationObserver(()=>anPage()).observe(document.body,{attributes:true,attributeFilter:["data-route"]});
 
const anTxt=el=>(el.getAttribute("aria-label")||el.textContent||"").replace(/[⁠\s]+/g," ").trim().slice(0,60);
document.addEventListener("click",e=>{if(!AN_ON)return;
 const el=e.target.closest("a,button,summary,[data-go],[data-uni],[data-confv],[role=tab],[role=radio]");if(!el||el.closest("#an-bar"))return;
 if(el.closest(".gc,.pf,.me-grid,#mcalc"))return anEv("form_interact",{area:el.closest(".gc")?"grades":el.closest("#mcalc")?"money":"profile"});
 if(el.closest("[data-ath]")||el.closest("#pdlg .pdh"))return anEv("ui_click",{el_type:"athlete_card",area:el.closest("#pdlg")?"dialog":"main"});
 const r=el.getBoundingClientRect(),vw=innerWidth||1,vh=innerHeight||1;
 const p={el_type:el.tagName.toLowerCase(),el_text:anTxt(el),el_target:el.dataset.go||el.dataset.uni||el.dataset.confv||el.dataset.t||"",
  area:(el.closest("#hdr")?"header":el.closest("#bnav")?"bottom_nav":el.closest("#pdlg")?"dialog":el.closest("#ft")?"footer":"main"),
  x_pct:Math.round((r.left+r.width/2)/vw*100),y_pct:Math.round((r.top+r.height/2)/vh*100),page_y_pct:Math.round((scrollY+r.top)/Math.max(1,document.documentElement.scrollHeight)*100)};
 if(el.tagName==="A"&&el.href){try{const u=new URL(el.href);if(u.host!==location.host){p.link_domain=u.hostname;p.link_url=u.origin+u.pathname;p.outbound=true}}catch(_){}}
 if(el.tagName==="SUMMARY")p.open=!el.parentElement.open;
 anEv(p.outbound?"click":"ui_click",p)},true);
 
addEventListener("scroll",()=>{if(!AN_ON)return;const h=document.documentElement.scrollHeight-innerHeight;if(h<200)return;const k=(scrollY/h)*100;
 [25,50,75,90].forEach(t=>{if(k>=t&&!AN_SD[t]){AN_SD[t]=1;anEv("scroll_depth",{percent:t})}})},{passive:true});
 
{const d=document.getElementById("pdlg");if(d)new MutationObserver(()=>{if(d.open){const h=d.querySelector("#pdn,h2");anEv("dialog_open",{title:(h?h.textContent:"").replace(/⁠/g,"").trim().slice(0,60)});anMask()}}).observe(d,{attributes:true,attributeFilter:["open"]})}
 
document.addEventListener("change",e=>{const t=e.target.closest("[data-calc]");if(t)anEv("calc_use",{tool:t.closest("[data-calc]").dataset.calc})},true);
 
function anBar(){if(!anActive()||anGet()||!anEEA()||anGPC()||document.getElementById("an-bar"))return;
 const b=document.createElement("div");b.id="an-bar";b.setAttribute("role","region");b.setAttribute("aria-label","Cookie と解析の同意");
 b.innerHTML=`<p>This site would like to use Google Analytics and Microsoft Clarity (cookies) to understand how pages are used. Nothing is sent unless you agree. このサイトは、閲覧の状況を調べるために Google Analytics と Microsoft Clarity（Cookie）を使いたいと考えています。同意した場合だけ送ります。<button type="button" class="an-more" data-go="c-privacy">くわしく／Details</button></p><div class="an-b"><button type="button" data-an="0">同意しない／Reject</button><button type="button" data-an="1">同意する／Accept</button></div>`;
 document.body.appendChild(b)}
function anDecide(ok){anSet(ok?"granted":"denied");const b=document.getElementById("an-bar");if(b)b.remove();if(ok)anLoad();else anOff();anPrivRe()}
function anOff(){if(AN_ON){if(AN_CFG.ga4)gtag("consent","update",{analytics_storage:"denied"});if(window.clarity)window.clarity("consent",false)}
 document.cookie.split(";").map(c=>c.split("=")[0].trim()).filter(n=>/^(_ga|_gid|_gat|_clck|_clsk|CLID|MUID)/.test(n)).forEach(n=>{const dm=location.hostname;["",";domain="+dm,";domain=."+dm.split(".").slice(-2).join(".")].forEach(x=>document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"+x)});
 if(AN_ON)location.reload()}
document.addEventListener("click",e=>{const a=e.target.closest("[data-an]");if(a){anDecide(a.dataset.an==="1");return}
 const c=e.target.closest("[data-anset]");if(c){const v=c.dataset.anset;if(v==="reset"){try{localStorage.removeItem(AN_KEY)}catch(_){}anPrivRe();anBar()}else anDecide(v==="1")}});
 
function anState(){if(!anActive())return `<p class="an-st">いま見ている場所では、アクセス解析は動いていません（Google Analytics・Microsoft Clarity への送信はありません）。</p>`;
 const d=anGet(),on=anAllowed();return `<p class="an-st">この端末での設定：<b>${on?"解析を使う":"解析を止めている"}</b>${d?`（${d.t}に選択）`:anGPC()?"（ブラウザの GPC の設定による）":anEEA()?"（まだ同意していません）":"（最初の設定）"}</p><div class="an-b"><button type="button" data-anset="0"${on?"":" disabled"}>解析を止める</button><button type="button" data-anset="1"${on?" disabled":""}>解析を使う</button></div>`}
function anPrivRe(){const s=document.getElementById("an-state");if(s)s.innerHTML=anState()}
if(anActive()){if(anAllowed())anLoad();else (document.readyState==="loading"?document.addEventListener("DOMContentLoaded",anBar):anBar())}

 
const SEG=typeof Intl!=="undefined"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null;
const KEEP=["公式サイト","選手名鑑","出身校","向き合","見落とし","見据え","積み重ね","突っ走","思い出","組み立て","持ち込","付き合","話し合","助け合","乗り越え","取り組","見つけ","見上げ","申し込","打ち明け","受け入れ","繋が","繋い","寄り添","振り返","引っ越","落ち着","気づ","気付","届け","出会","立ち向か","追い込"];
const KATA_CUT=/(?<=[ァ-ヶー])(?=コンサルタント|ディレクター|ディレクション|ビューティ|カレッジ|クリエイション|ブランディング|フットボール|バスケットボール|スクール|プログラム|マネジメント|リーダーシップ)/g;
const JA=/[぀-ヿ㐀-鿿]/,HIRA=/^[぀-ゟー]+$/,OPEN=/^[「『（(〈《【“\[]+$/,KAN1=/^[㐀-鿿]$/;
const PH_CACHE=new Map();
 
const CMPV=(p,x)=>/[いきしちひみりぎじびえけせねへめれげべ]$/.test(p)&&(/^(合|解|返|上が|上げ|込|直|続|終わ|終え|始|切|抜|替|換|付|取|出|入|回|通|過|分)/.test(x)||/^な[くいかけ]/.test(x));
 
const NUMG1=/([0-9０-９])(?=[年人か%％月日章位種倍割回歳校])/g,NUMG2=/([年月])(?=[0-9０-９])/g;const NUMG3=/([0-9])([-–])(?=[0-9])/g;const NUMG4=/([0-9０-９])(対)(?=[0-9０-９])/g; 
function glueNum(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p&&!p.closest("svg,script,style,textarea")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});let prev=null;
 while(w.nextNode()){const t=w.currentNode;let v=t.nodeValue;
  if(/[0-9０-９]/.test(v))v=v.replace(NUMG1,"$1\u2060").replace(NUMG2,"$1\u2060").replace(NUMG3,"$1\u2060$2\u2060").replace(NUMG4,"$1\u2060$2\u2060");
   
  if(prev&&/[0-9０-９]$/.test(prev.nodeValue)&&/^[年人か%％月日章位種倍割回歳校]/.test(v))v="\u2060"+v;
  if(v!==t.nodeValue)t.nodeValue=v;if(v.trim())prev=t}}
function phrases(root){
 if(!SEG)return;glueNum(root);
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest("svg,script,style,.nokp,.nwr,.nw,.v"))return NodeFilter.FILTER_REJECT;return JA.test(n.nodeValue)&&n.nodeValue.length>4?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const list=[];while(w.nextNode())list.push(w.currentNode);
 list.forEach(t=>{const key0=t.nodeValue,hit=PH_CACHE.get(key0);if(hit){if(!hit.includes(null))return;const f=document.createDocumentFragment();hit.forEach(x=>f.appendChild(x===null?document.createElement("wbr"):document.createTextNode(x)));t.replaceWith(f);return}
  if(/〜[0-9]{1,2}[^0-9]/.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/〜(?=[0-9]{1,2}[^0-9])/g,"〜\u2060");const v0=t.nodeValue,cut=new Set();for(const m of v0.matchAll(KATA_CUT))cut.add(m.index);const nb=new Set();for(const m of v0.matchAll(/「[^「」]{1,12}」|『[^『』]{1,12}』|（[^（）]{1,12}）|\([^()]{1,12}\)/g))for(let k=m.index+1;k<m.index+m[0].length;k++)nb.add(k);const segs=[];let q=0;for(const s of SEG.segment(v0)){let st=s.index,str=s.segment;for(let k=1;k<str.length;k++)if(cut.has(st+k)){segs.push({segment:str.slice(0,k),isWordLike:true,index:st});str=str.slice(k);st+=k;k=0}segs.push({segment:str,isWordLike:s.isWordLike,index:st})}const out=[];let prev=null;
  segs.forEach((s,si)=>{const x=s.segment,nx=segs[si+1]?segs[si+1].segment:"",pre=/^[おご]$/.test(x)&&/^[\u3400-\u9fff]/.test(nx);const opn=/^[「『（(〈《【“]/.test(x)&&prev&&!/^\s*$/.test(prev)&&!OPEN.test(prev);const glue=/\u2060$/.test(prev||"")||/^\u2060/.test(x)||/^[。、，．」』）)！？!?…・ー]/.test(x)||/[ァ-ヶー]$/.test(prev||"")&&/^[校州市郡島湖川山]$/.test(x)||!opn&&(OPEN.test(prev||"")||nb.has(s.index)||/月$/.test(prev||"")&&/^[0-9]{1,2}$/.test(x)||/[0-9]$/.test(prev||"")&&/^[年人か%％月日章位種倍割回歳校]/.test(x)||/[翌各全同両]$/.test(prev||"")&&/^[ァ-ヴ]/.test(x)||/^[おご]$/.test(prev||"")&&/^[\u3400-\u9fff]/.test(x)||!pre&&(!cut.has(s.index)&&(!prev||CMPV(prev,x)||/[\u30a0-\u30fa\u30fc-\u30ff]$/.test(prev)&&/^[\u30a0-\u30fa\u30fc-\u30ff]/.test(x)||/[\u3400-\u9fff々]$/.test(prev)&&/^[\u3400-\u9fff々]/.test(x)||/[A-Za-z0-9]$/.test(prev)&&/^[A-Za-z0-9]/.test(x)||!s.isWordLike||HIRA.test(x)&&x.length<=3||OPEN.test(prev)||KAN1.test(x)&&/[0-9０-９]$/.test(prev)||/^[0-9]/.test(x)&&/[0-9.,:\/]$/.test(prev)||/^\s/.test(x)||/\s$/.test(prev||""))));
   if(!glue)out.push(null);out.push(x);prev=x});
  const full=out.filter(x=>x!==null).join("");let pos=0;
  for(let i=0;i<out.length;i++){if(out[i]===null){if(KEEP.some(k=>{let j=full.indexOf(k);while(j>=0){if(j<pos&&pos<j+k.length)return true;j=full.indexOf(k,j+1)}return false}))out[i]="";}else pos+=out[i].length}
  PH_CACHE.set(key0,out.slice());if(!out.includes(null))return;const f=document.createDocumentFragment();out.forEach(x=>f.appendChild(x===null?document.createElement("wbr"):document.createTextNode(x)));t.replaceWith(f)});
  
 const disp=new Map(),blk=e=>{while(e&&e!==root){let d=disp.get(e);if(d===undefined){d=getComputedStyle(e).display.startsWith("inline");disp.set(e,d)}if(!d)return e;e=e.parentElement}return root};
 const runs=[];let cur=null,key=null;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===3||n.tagName==="WBR"||n.tagName==="BR"?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});
 while(tw.nextNode()){const n=tw.currentNode;if(n.nodeType===3&&(n.parentElement.closest("svg,script,style,.nokp")||/^\s*(https?:\/\/|[\w.+-]+@[\w-]+\.)\S*\s*$/.test(n.nodeValue)))continue;  
 const k=blk(n.parentElement);if(n.tagName==="BR"||k!==key){cur=[];runs.push(cur);key=k}if(n.tagName!=="BR")cur.push(n)}
 runs.forEach(run=>{if(!run.some(n=>n.nodeType===3&&/[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]/.test(n.nodeValue)))return;  
  let acc=0;
  for(let i=run.length-1;i>=0;i--){const n=run[i];if(n.nodeType===3){if(acc<3&&n.nodeValue.trim()){const v=n.nodeValue;let k=v.length,c=0;while(k>0&&c<3-acc){k--;if(!/[\s。、」』）)！!？?…・]/.test(v[k]))c++}if(k>0){const head=v.slice(0,k-1),tail=v.slice(k-1);n.nodeValue=head+tail.split("").join("\u2060")}}if(acc<3&&/ /.test(n.nodeValue)){const v=n.nodeValue,k=v.lastIndexOf(" ");if(k>0&&v.slice(0,k).trim()&&v.slice(k+1).trim()&&v.slice(k+1).replace(/[。、」』）)]/g,"").length+acc<4)n.nodeValue=v.slice(0,k)+"\u00a0"+v.slice(k+1)}acc+=n.nodeValue.replace(/[\s\u00a0。、」』）)！!？?…・]/g,"").length}
   else{if(acc<3)n.replaceWith(document.createTextNode("\u2060"));else break}}});
 root.classList.add("kp");if(typeof uxGlue==="function")uxGlue(root);if(typeof hdRefit==="function")hdRefit(root);
}

 
let PHQ=[],PHT=0;
function phrasesLazy(m){if(!SEG)return;m.classList.add("kp");PHQ=[];
  
 const parts=[],own=c=>[...c.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim()),cut=c=>{if(c.childElementCount>1&&!own(c)&&c.getElementsByTagName("*").length>60)[...c.children].forEach(cut);else parts.push(c)};[...m.children].forEach(cut);
 const H=innerHeight*1.2;let i=0;
 for(;i<parts.length;i++){const r=parts[i].getBoundingClientRect();if(r.top>H)break;phrases(parts[i])}
 PHQ=parts.slice(i);if(PHQ.length&&!PHT){PHT=1;const run=d=>{PHT=0;while(PHQ.length&&(!d||d.timeRemaining()>6||d.didTimeout)){const e=PHQ.shift();if(e.isConnected)phrases(e);if(!d||d.didTimeout)break}if(PHQ.length){PHT=1;(window.requestIdleCallback||(f=>setTimeout(f,40)))(run,{timeout:600})}};(window.requestIdleCallback||(f=>setTimeout(f,40)))(run,{timeout:600})}}


 
let IO=null;
function motion(root){
 if(RM||window.__nomotion||!("IntersectionObserver" in window)||!Element.prototype.animate)return;
 if(IO)IO.disconnect();
 const vh=innerHeight;
 const run=el=>{
  if(el.classList.contains("fill")){el.style.transformOrigin="0 50%";el.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:1200,delay:(+el.dataset.i||0)*90,easing:EASE,fill:"backwards"})}
  else if(el.classList.contains("v"))countUp(el);
  else el.animate([{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:1100,delay:(+el.dataset.i||0)*70,easing:EASE,fill:"backwards"});
 };
 IO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){IO.unobserve(e.target);run(e.target)}}),{threshold:.12});
 root.querySelectorAll(".fill").forEach((el,i)=>{el.dataset.i=i;IO.observe(el)});
 root.querySelectorAll(".stat .v").forEach(el=>IO.observe(el));
 root.querySelectorAll(".tl>li:not([style]),.fr,.sc,.watch>li,.srcl>li,.grid>.card,.tbl,.fig2,.cap,.ch>h2,.ch>.body").forEach(el=>{if(el.getBoundingClientRect().top<vh*.9)return;el.dataset.i=[...el.parentNode.children].indexOf(el)%6;IO.observe(el)});
 const tl=root.querySelector(".tl");if(tl){const a=tl.animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0 0)"}],{duration:900,easing:EASE});a.onfinish=()=>tl.style.clipPath=""}
}
function countUp(el){const t=el.firstChild;if(!t||t.nodeType!==3)return;const m=t.nodeValue.replace(/\u2060/g,"").match(/^(\D*)([\d,.]+)(.*)$/);if(!m)return;const end=parseFloat(m[2].replace(/,/g,"")),dec=(m[2].split(".")[1]||"").length,cm=m[2].includes(","),fmt=x=>cm?Math.round(x).toLocaleString("en-US"):x.toFixed(dec),t0=performance.now(),D=1100;const step=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);t.nodeValue=m[1]+fmt(end*e)+m[3];if(k<1)requestAnimationFrame(step)};t.nodeValue=m[1]+fmt(0)+m[3];requestAnimationFrame(step)}

 
const GROUPS=[
 {id:"home",jp:"ホーム",subs:[["home","ホーム"]]},
 {id:"me",jp:"マイプラン",sj:"プラン",subs:[["me","進学プラン"],["me-board","わたしの進捗"],["me-years","残りの出場期間"],...(typeof ACC_ON==="function"&&ACC_ON()?[["a-acc","アカウント"]]:[])]},
 {id:"guide",jp:"進学ガイド",sj:"ガイド",subs:[["g-start","はじめての方へ"],["g-parent","保護者の方へ"],["g-teach","先生・指導者の方へ"],["g-women","女子選手の方へ"],["g-junior","中学生の方へ"],["g-agent","エージェント"],["g-suisen","スポーツ推薦"],["g-offer","オファーと署名"],["g-compare","日本の大学とくらべる"],["g-div","D1・D2・D3"],["g-naia","NAIA"],["g-juco","短大から"],["g-transfer","編入・単位"],["g-late","卒業後・社会人から"],["g-hs","高校から行く"],["g-road","道のり"],["g-elig","出場資格"],["g-eng","英語"],["g-engup","英語が足りないとき"],["g-choose","大学の選び方"],["g-area","地域と気候"],["g-major","スポーツを学ぶ"],["g-ivy","難関大学"],["g-cal","解禁日"],["g-mail","コーチへのメール"],["g-call","コーチとの面談"],["g-visit","大学の見学"],["g-video","動画とプロフィール"],["g-tryout","トライアウト"],["g-camp","短期留学・キャンプ"],["g-reg","NCAAへの登録"],["g-apply","大学への出願"],["g-docs","英文の書類"],["g-visa","ビザ・お金"],["g-depart","渡米の準備"],["g-week","選手の1週間"],["g-care","けがと保険"],["g-drug","薬とサプリ"],["g-life","寮と生活"],["g-trouble","うまくいかないとき"],["g-work","学生ビザで働く"],["g-nil","留学生のNIL"],["g-after","卒業したあと"],["g-faq","よくある質問"],["g-terms","用語集"]]},
 {id:"money",jp:"お金",sj:"お金",subs:[["m-aid","奨学金"],["m-jpaid","日本の奨学金"],["m-pay","収益分配・NIL"],["m-calc","費用の計算"],["m-cost","大学ごとの学費"],["m-save","費用をおさえる"]]},
 {id:"sports",jp:"種目",sj:"種目",subs:[["sp","種目一覧"],...SPORD.map(s=>["sp-"+s.k,s.ja])]},
 {id:"people",jp:"先輩",sj:"先輩",subs:[["j-people","現役の先輩"],["j-pros","プロ・日本代表"],["j-careers","競技以外の道"],["j-staff","大学で働くスタッフ"],["j-map","出身校マップ"],["j-orgs","高校・クラブ"],["j-track","進学のルート"],["j-schools","受け入れ大学"],["j-japan","日本出身の人数"],["j-asia","アジア出身の人数"]]},
 {id:"learn",jp:"留学生活",sj:"生活",subs:[["l-top","適応の壁"],["l-model","慣れる過程"],["l-cope","備え・対処"],["l-papers","論文一覧"],["l-time","日本との時差"]]},
 {id:"news",jp:"ニュース",subs:[["u-news","最新ニュース"],["u-rules","規則の改正"],["u-log","更新履歴"]]},
 {id:"data",jp:"データ",subs:CHAPS.map((c,i)=>[c[0],c[1],i+1])},
 {id:"bill",jp:"20%法案",sj:"法案",subs:[["b-now","現状"],["b-timeline","経緯"],["b-outlook","見通し"]]},
 {id:"check",jp:"このサイト",sj:"このサイト",subs:[["c-about","Nスポ留学とは"],["c-index","索引"],["c-team","監修者・運営者"],["c-method","調べ方"],["s-list","出典一覧"],["c-terms","免責・規約"],["c-privacy","プライバシー"],["c-rights","権利表記"],["c-remove","削除・訂正"]]}];
const RT={},ORDER=[];GROUPS.forEach(g=>g.subs.forEach(s=>{RT[s[0]]={g:g.id,jp:s[1],n:s[2]};ORDER.push(s[0])}));
 
["a-acc","a-reset","a-newpw","a-unsub"].forEach(id=>{if(!RT[id])RT[id]={g:"me",jp:{"a-acc":"アカウント","a-reset":"パスワードの再設定","a-newpw":"新しいパスワード","a-unsub":"メールの配信を止める"}[id]}});
const LEGACY={summary:"home",story:"d-growth",timeline:"b-timeline",factcheck:"c-method","c-facts":"c-method",outlook:"b-outlook",sources:"s-list"};
const LAST={};let cur=null,busy=0;
const MOT=()=>!(RM||window.__nomotion);
 
function parse(){const h=decodeURIComponent(location.hash.slice(1));return RT[h]?h:LEGACY[h]||(!h&&typeof ROUTE0!=="undefined"&&RT[ROUTE0]?ROUTE0:"home")}

 
function slideInd(box,instant){if(!box)return;const ind=box.querySelector(":scope>.ind,:scope>.segi,:scope>.layi"),b=box.querySelector('[aria-selected=true],[aria-current=page],[aria-pressed=true]');if(!ind)return;if(!b){ind.style.opacity=0;return}
 if(instant||!MOT())ind.style.transition="none";ind.style.opacity=1;ind.style.width=b.offsetWidth+"px";ind.style.transform=`translateX(${b.offsetLeft}px)`;if(ind.dataset.h)ind.style.height=b.offsetHeight+"px",ind.style.top=b.offsetTop+"px";
 if(instant||!MOT()){ind.getBoundingClientRect();ind.style.transition=""}}
function selTab(b){b.parentNode.querySelectorAll("[role=tab]").forEach(x=>{x.setAttribute("aria-selected",x===b);x.tabIndex=x===b?0:-1});slideInd(b.parentNode)}
function centerIn(nav,b,instant){if(!nav||!b)return;const L=b.offsetLeft-(nav.clientWidth-b.offsetWidth)/2;nav.scrollTo({left:Math.max(0,L),behavior:instant||!MOT()?"auto":"smooth"})}

function nav(instant){const g=RT[cur].g,G=GROUPS.find(x=>x.id===g);LAST[g]=cur;
 const l1=$("#tabs");if(!l1.querySelector("button")){l1.innerHTML=GROUPS.map(x=>`<button role="tab" id="tab-${x.id}" aria-controls="main" data-t="${x.id}"><span class="lg">${x.jp}</span><span class="sh">${x.sj||x.jp}</span></button>`).join("")+`<span class="ind" aria-hidden="true"></span>`}
 l1.querySelectorAll("button").forEach(b=>{const on=b.dataset.t===g;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});
 slideInd(l1,instant);
 const l2=$("#sub"),hdr=$("#hdr"),many=G.subs.length>1;hdr.classList.toggle("has-l2",many);
 if(l2.dataset.g!==g){l2.dataset.g=g;l2.setAttribute("aria-label",G.jp+"のページ");l2.innerHTML=many?G.subs.map(s=>`<button data-go="${s[0]}">${s[2]?`<i>${s[2]}</i>`:""}${s[1]}</button>`).join("")+`<span class="ind" aria-hidden="true"></span>`:"";
  if(many&&MOT()&&!instant)l2.animate([{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],{duration:380,easing:EASE});instant=true}
 l2.querySelectorAll("button").forEach(b=>b.dataset.go===cur?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
 slideInd(l2,instant);centerIn(l2,l2.querySelector("[aria-current]"),instant);centerIn(l1,l1.querySelector("[aria-selected=true]"),instant);
 document.title=(cur==="home"?`${SITE_NAME}｜${SEO_HOME}`:`${typeof seoTitle==="function"?seoTitle(cur):RT[cur].jp}｜${SITE_NAME}`);
 document.body.dataset.route=cur;document.body.dataset.group=g;document.querySelectorAll("#bnav [data-bn]").forEach(b=>b.dataset.bn===g?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"))}

 
let PRE0=false;
function paint(){const m=$("#main");PRE0=!!m.querySelector(".pre0")&&!document.documentElement.classList.contains("hs");document.documentElement.classList.remove("hs");stopFlow&&stopFlow();FX.stop();megaHide();
 m.innerHTML=`<section class="panel" role="tabpanel" aria-labelledby="tab-${RT[cur].g}">${VIEWS[cur]()}</section>`;
 m.querySelectorAll("table.stack").forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);[...t.tBodies[0].rows].forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]))});
 pheroWrap(m);m.querySelectorAll(".nw").forEach(n=>{const t=n.previousSibling;if(t&&t.nodeType===3&&/[぀-ヿ㐀-鿿]$/.test(t.nodeValue))n.before(document.createElement("wbr"))});phrasesLazy(m);drawCharts(m);if($("#wmap"))worldMap();if($("#umap"))usMap();m.querySelectorAll(".seg,.lay").forEach(x=>slideInd(x,true));motion(m);
 if($("#pgrid"))jSetup();
 if(cur==="home")homeSetup();if(cur.startsWith("sp-"))spSetup();trSetup();if(cur==="j-track")trTrackSetup();if(cur==="j-schools")schSetup();if(cur==="j-careers"&&typeof carSetup==="function")carSetup();if(cur==="j-staff"&&typeof stfSetup==="function")stfSetup();if(cur==="me-board"&&typeof mbSetup==="function")mbSetup();if(cur==="j-orgs"&&typeof orgDirSetup==="function")orgDirSetup();if(cur==="l-time"&&typeof tzSetup==="function")tzSetup();if(cur==="j-pros"&&typeof proSetup==="function")proSetup();if(cur==="g-terms")glSetup();if(typeof pageSetup==="function")pageSetup(cur)}
 
function pheroWrap(m){const p=m.querySelector(".panel");if(!p||cur==="home")return;typeof nameApply==="function"&&nameApply(p);const kids=[...p.children],take=[];
 for(const el of kids){if(el.matches(".chhead,.chn,.ch1,h1,.ans,.lead,.kpis4.sp-k")||(take.length&&take[take.length-1].matches(".ch1,h1")&&el.matches("p.body")&&!el.nextElementSibling?.matches("p.body")&&take.length<4)){take.push(el)}else break}
 if(!take.length)return;const h=document.createElement("header");h.className="phero";take[0].before(h);take.forEach(x=>h.appendChild(x));typeof phApply==="function"&&phApply(h);if(cur.startsWith("sp-")&&typeof pict==="function"){h.classList.add("sp-hero");h.insertAdjacentHTML("afterbegin",`<span class="sp-wm" aria-hidden="true">${pict(cur.slice(3))}</span>`)}}
 
function megaHTML(){const g=x=>SP4.filter(s=>s.x===x).sort((a,b)=>(spIntl(b)||-1)-(spIntl(a)||-1));
 return `<div class="mg-in">${[["男子","MEN"],["女子","WOMEN"],["男女","CO-ED"]].map(([x,e])=>`<div class="mg-c"><h3>${e}</h3><ul>${g(x).map(s=>`<li><button data-go="sp-${s.k}">${s.ja}<span>${s.jp?s.jp[5]:"—"}</span></button></li>`).join("")}</ul></div>`).join("")}<div class="mg-f"><b>種目一覧</b><p>右の数字は日本出身の選手（2021-22年度、D1・D2）。種目を選ぶと、世界地図とアメリカ地図が開きます。</p><button data-go="sp">${SP4.length}種目を比べる</button></div></div>`}
let MGT=0;function megaShow(){if(innerWidth<900)return;clearTimeout(MGT);const m=$("#mega");if(!m.hidden)return;m.innerHTML=megaHTML();m.hidden=false}
function megaHide(){clearTimeout(MGT);const m=$("#mega");if(m)m.hidden=true}
document.addEventListener("pointerover",e=>{if(e.pointerType==="touch")return;const t=e.target.closest&&e.target.closest("#tab-sports"),inM=e.target.closest&&e.target.closest("#mega");if(t||inM){megaShow()}else if(!$("#mega").hidden){clearTimeout(MGT);MGT=setTimeout(megaHide,220)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")megaHide()});

 
const SCRL={}; 
function show(dir,focus,y){const m=$("#main"),tok=++busy;nav();
 if(!MOT()||dir===0){scrollTo(0,0);paint();if(y)requestAnimationFrame(()=>scrollTo(0,y));if(focus)m.focus({preventScroll:true});return}
 m.getAnimations().forEach(a=>a.cancel());
 const out=m.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateX(${-dir*24}px)`}],{duration:160,easing:"cubic-bezier(.4,0,1,1)",fill:"forwards"});
 out.onfinish=()=>{if(tok!==busy)return;scrollTo(0,0);paint();if(y)requestAnimationFrame(()=>scrollTo(0,y));out.cancel();m.animate([{opacity:0,transform:`translateX(${dir*40}px)`},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.16,1,.3,1)"});if(focus)m.focus({preventScroll:true})}}
function go(id,focus){if(!RT[id])return;if(id===cur){scrollTo({top:0,behavior:MOT()?"smooth":"auto"});return}
 const dir=Math.sign(ORDER.indexOf(id)-ORDER.indexOf(cur));SCRL[cur]=scrollY;history.pushState(null,"","#"+id);cur=id;show(dir,focus)}
function onPop(){const id=parse();if(id===cur)return;const dir=Math.sign(ORDER.indexOf(id)-ORDER.indexOf(cur));SCRL[cur]=scrollY;cur=id;show(dir,0,SCRL[id])}
if("scrollRestoration" in history)history.scrollRestoration="manual";
 
document.addEventListener("pointerdown",()=>document.documentElement.classList.add("usr-ptr"),true);document.addEventListener("keydown",e=>{if(e.key==="Tab")document.documentElement.classList.remove("usr-ptr")},true);
addEventListener("popstate",onPop);addEventListener("hashchange",onPop);

 
function cover(){const c=$(".cover");if(!c)return;
 const img=c.querySelector(".cimg"),start=()=>c.classList.add("on");
 if(!MOT()){c.classList.add("on","still");return}
 if(img.complete)requestAnimationFrame(start);else{img.addEventListener("load",start,{once:true});setTimeout(start,900)}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);countUp(e.target)}}),{threshold:.6});
 document.querySelectorAll(".kpi .mo-num").forEach(x=>io.observe(x))}

document.addEventListener("click",e=>{
 const t=e.target.closest("[data-t]"),g=e.target.closest("[data-go]"),f=e.target.closest("[data-f]");
 if(t){const G=GROUPS.find(x=>x.id===t.dataset.t);go(LAST[G.id]&&G.id!==RT[cur].g?LAST[G.id]:G.subs[0][0])}
 else if(g){const s=g.dataset.sec;if(s&&typeof srWait==="function"){const hit=()=>{const h=[...document.querySelectorAll("#main .panel h2")].find(x=>x.textContent.replace(/\u2060/g,"").includes(s));if(h){srOpenUp(h);h.scrollIntoView({behavior:"auto"});const dy=h.getBoundingClientRect().top-$("#hdr").getBoundingClientRect().bottom-16;if(dy<0)scrollBy({top:dy,behavior:"auto"});h.classList.add("sr-flash")}},old=$("#main .panel");if(cur===g.dataset.go)hit();else{go(g.dataset.go,true);srWait(old,hit)}}else go(g.dataset.go,!g.closest("#hdr"))}
 else if(f){f.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===f));document.querySelectorAll(".fr").forEach(r=>{const on=!f.dataset.f||r.dataset.v===f.dataset.f;if(on&&r.hidden){r.hidden=false;if(MOT())r.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:420,easing:EASE})}else if(!on)r.hidden=true})}
});
document.addEventListener("keydown",e=>{const list=e.target.closest("[role=tablist]");if(!list||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;const bs=[...list.querySelectorAll("button")],i=bs.indexOf(e.target),j=e.key==="ArrowRight"?(i+1)%bs.length:e.key==="ArrowLeft"?(i-1+bs.length)%bs.length:e.key==="Home"?0:bs.length-1;e.preventDefault();bs[j].click();setTimeout(()=>{const s=list.querySelector("[aria-selected=true]");s&&s.focus()},0)});
 
let tick=0;addEventListener("scroll",()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;const h=document.documentElement.scrollHeight-innerHeight;$("#prog").style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`;$("#totop").classList.toggle("on",scrollY>500);$("#hdr").classList.toggle("scrolled",scrollY>8)})},{passive:true});
$("#totop").onclick=()=>scrollTo({top:0,behavior:MOT()?"smooth":"auto"});
addEventListener("resize",()=>{slideInd($("#tabs"),true);slideInd($("#sub"),true);document.querySelectorAll(".seg,.lay").forEach(x=>slideInd(x,true))});
if(APP_ON())document.querySelector("#hdr .hcta").insertAdjacentHTML("afterend",`<a class="happ" href="${SITE_CFG.app}"><span>登録・</span>ログイン</a>`);
$("#ft").innerHTML=FOOT+(typeof shBlock==="function"?shBlock():"")+`<nav class="ft-l" aria-label="このサイトについて">${[["c-about","Nスポ留学とは"],["c-index","索引"],["c-team","監修者・運営者"],["c-terms","免責事項・利用規約"],["c-privacy","プライバシー・解析の設定"],["c-rights","権利表記"],["c-remove","削除・訂正のご依頼"]].map(([r,t])=>`<a href="#${r}">${t}</a>`).join("")}${APP_ON()?`<a href="${SITE_CFG.app}">登録・ログイン</a>`:""}</nav><p class="disc">このサイトは、「Nスポ留学」運営事務局が運営する情報サイトです。NCAA（全米大学体育協会）、NCSA、米国の各大学とは関係がなく、筑波大学の公式見解を示すものでもありません。規則は毎年変わります。出願・契約の前には、必ずNCAAの公式サイトと志望校の担当者に最新の情報を確かめてください。</p>${typeof AB_OP==="function"&&AB_OP()?`<p class="disc">運営：<a href="#c-team">${acEsc(AB_OP())}</a>　運営代表：山田晋三（筑波大学 体育スポーツ局 次長・准教授）　監修：松尾博一（筑波大学 体育系 助教）　制作・調査：菊地康介</p>`:""}`;
$("#pdlg").addEventListener("click",e=>{if(e.target.closest("[data-close]")||e.target.id==="pdlg")jClose()});
 
(()=>{const d=$("#pdlg");if(!d)return;const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 const fix=()=>{const xs=[...d.querySelectorAll(".pdx,.jd-x")];if(!xs.length)return;const x=xs[0];xs.slice(1).forEach(y=>y.remove());
  if(!x.classList.contains("dlgx")){x.classList.add("dlgx");x.innerHTML=X;x.setAttribute("aria-label","この画面を閉じる");x.title="閉じる";if(!x.hasAttribute("data-close"))x.setAttribute("data-close","")}
  if(d.firstElementChild!==x)d.prepend(x)};
 new MutationObserver(fix).observe(d,{childList:true})})();
$("#pdlg").addEventListener("cancel",e=>{if(MOT()){e.preventDefault();jClose()}});
cur=parse();if(location.hash&&location.hash.slice(1)!==cur)history.replaceState(null,"","#"+cur);
nav(true);paint();
document.fonts&&document.fonts.ready.then(()=>{slideInd($("#tabs"),true);slideInd($("#sub"),true);document.querySelectorAll(".seg,.lay").forEach(x=>slideInd(x,true))});

