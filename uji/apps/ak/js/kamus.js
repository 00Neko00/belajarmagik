/* Kamus Perakaunan 7 bahasa. Satu baris:
   BM ; English ; 中文 ; pinyin ; தமிழ் ; sebutan ; العربية ; sebutan ; Deutsch ; 日本語 ; kana ; romaji ; disahkan
   disahkan = bahasa yang padanannya ditemui dalam glosari yang disemak: z Mandarin, t Tamil, a Arab, d Jerman, j Jepun.
   Huruf yang tiada bermaksud terjemahan itu BELUM disahkan dan ditandakan pada entri. */
window.KAMUS = [
  ['Asas perakaunan|Accounting basics', `
perakaunan;accounting;会计;kuài jì;கணக்கியல்;kaṇakkiyal;المحاسبة;al-muḥāsaba;das Rechnungswesen;会計;かいけい;kaikei;tadj
simpan kira;bookkeeping;簿记;bù jì;கணக்குப் பதிவியல்;kaṇakkup pathiviyal;مسك الدفاتر;mask ad-dafātir;die Buchführung;簿記;ぼき;boki;dj
aset;asset;资产;zī chǎn;சொத்து;sotthu;أصل;aṣl;der Vermögenswert;資産;しさん;shisan;ztaj
aset bukan semasa;non-current asset;非流动资产;fēi liú dòng zī chǎn;நிலைச் சொத்து;nilais sotthu;أصول ثابتة;uṣūl thābita;das Anlagevermögen;固定資産;こていしさん;kotei shisan;ztadj
aset semasa;current asset;流动资产;liú dòng zī chǎn;நடப்புச் சொத்து;naḍappus sotthu;أصول متداولة;uṣūl mutadāwala;das Umlaufvermögen;流動資産;りゅうどうしさん;ryūdō shisan;zta
liabiliti;liability;负债;fù zhài;பொறுப்பு;poṟuppu;خصوم;khuṣūm;die Verbindlichkeit;負債;ふさい;fusai;ztadj
liabiliti semasa;current liability;流动负债;liú dòng fù zhài;நடப்புப் பொறுப்பு;naḍappup poṟuppu;خصوم متداولة;khuṣūm mutadāwala;kurzfristige Verbindlichkeiten;流動負債;りゅうどうふさい;ryūdō fusai;t
ekuiti pemilik;owner's equity;所有者权益;suǒ yǒu zhě quán yì;உரிமையாளர் பங்கு;urimaiyāḷar paṅgu;حقوق الملكية;ḥuqūq al-milkiyya;das Eigenkapital;純資産;じゅんしさん;junshisan;ad
modal;capital;资本;zī běn;முதல்;mudhal;رأس المال;raʾs al-māl;das Kapital;資本;しほん;shihon;ztadj
hasil;revenue;收入;shōu rù;வருவாய்;varuvāy;إيرادات;īrādāt;der Ertrag;収益;しゅうえき;shūeki;tadj
belanja;expense;费用;fèi yòng;செலவு;selavu;مصروفات;maṣrūfāt;der Aufwand;費用;ひよう;hiyō;ztadj
ambilan;drawings;提款;tí kuǎn;எடுப்புகள்;eḍuppugaḷ;المسحوبات;al-masḥūbāt;die Privatentnahme;引出金;ひきだしきん;hikidashikin;zta
persamaan perakaunan;accounting equation;会计等式;kuài jì děng shì;கணக்கியல் சமன்பாடு;kaṇakkiyal samanpāḍu;معادلة المحاسبة;muʿādalat al-muḥāsaba;die Bilanzgleichung;会計等式;かいけいとうしき;kaikei tōshiki;z
entiti berasingan;business entity;企业个体;qǐ yè gè tǐ;தனி நிறுவனம்;thani niṟuvanam;الوحدة الاقتصادية;al-waḥda al-iqtiṣādiyya;die Unternehmenseinheit;企業実体;きぎょうじったい;kigyō jittai;z
usaha berterusan;going concern;持续经营;chí xù jīng yíng;நிறுவன தொடர்ச்சி;niṟuvana thoḍarchi;الاستمرارية;al-istimrāriyya;die Unternehmensfortführung;継続企業;けいぞくきぎょう;keizoku kigyō;ztad
ketekalan;consistency;一致性;yí zhì xìng;நிலைத்தன்மை;nilaitthanmai;الثبات;ath-thabāt;die Bilanzkontinuität;継続性;けいぞくせい;keizokusei;zad
akruan;accrual;应计;yīng jì;சேர்வு;sērvu;الاستحقاق;al-istiḥqāq;die Periodenabgrenzung;発生主義;はっせいしゅぎ;hassei shugi;z
`],
  ['Dokumen dan buku catatan|Documents and books', `
invois;invoice;发票;fā piào;இடாப்பு;iḍāppu;فاتورة;fātūra;die Rechnung;請求書;せいきゅうしょ;seikyūsho;ztad
resit;receipt;收据;shōu jù;பெறுதல் சீட்டு;peṟudhal sīṭṭu;إيصال;īṣāl;die Quittung;領収書;りょうしゅうしょ;ryōshūsho;za
nota kredit;credit note;贷项通知单;dài xiàng tōng zhī dān;வரவுக் குறிப்பு;varavuk kuṟippu;إشعار دائن;ishʿār dāʾin;die Gutschrift;貸方票;かしかたひょう;kashikatahyō;zad
nota debit;debit note;借项通知单;jiè xiàng tōng zhī dān;பற்றுக் குறிப்பு;paṟṟuk kuṟippu;إشعار مدين;ishʿār madīn;die Lastschriftanzeige;借方票;かりかたひょう;karikatahyō;za
cek;cheque;支票;zhī piào;காசோலை;kāsōlai;شيك;shīk;der Scheck;小切手;こぎって;kogitte;adj
jurnal;journal;日记账;rì jì zhàng;குறிப்பேடு;kuṟippēḍu;دفتر اليومية;daftar al-yawmiyya;das Grundbuch;仕訳帳;しわけちょう;shiwakechō;tadj
jurnal jualan;sales journal;销货簿;xiāo huò bù;விற்பனை ஏடு;viṟpanai ēḍu;يومية المبيعات;yawmiyyat al-mabīʿāt;das Verkaufsjournal;売上帳;うりあげちょう;uriagechō;zj
jurnal belian;purchases journal;购货簿;gòu huò bù;கொள்முதல் ஏடு;koḷmudhal ēḍu;يومية المشتريات;yawmiyyat al-mushtarayāt;das Einkaufsjournal;仕入帳;しいれちょう;shiirechō;zj
buku tunai;cash book;现金簿;xiàn jīn bù;ரொக்க ஏடு;rokka ēḍu;دفتر النقدية;daftar an-naqdiyya;das Kassenbuch;現金出納帳;げんきんすいとうちょう;genkin suitōchō;ztdj
tunai runcit;petty cash;零用现金;líng yòng xiàn jīn;சில்லறை ரொக்கம்;sillaṟai rokkam;المصروفات النثرية;al-maṣrūfāt an-nathriyya;die Portokasse;小口現金;こぐちげんきん;koguchi genkin;adj
sistem panjar;imprest system;定额备用金制度;dìng é bèi yòng jīn zhì dù;முன்பண முறை;munpaṇa muṟai;نظام السلفة المستديمة;niẓām as-sulfa al-mustadīma;das Vorschusssystem;定額資金前渡法;ていがくしきんぜんとほう;teigaku shikin zentohō;j
lejar;ledger;分类账;fēn lèi zhàng;பேரேடு;pērēḍu;دفتر الأستاذ;daftar al-ustādh;das Hauptbuch;元帳;もとちょう;motochō;ztadj
akaun kawalan;control account;统制账户;tǒng zhì zhàng hù;கட்டுப்பாட்டுக் கணக்கு;kaṭṭuppāṭṭuk kaṇakku;حساب المراقبة;ḥisāb al-murāqaba;das Sammelkonto;統制勘定;とうせいかんじょう;tōsei kanjō;
debit;debit;借方;jiè fāng;பற்று;paṟṟu;مدين;madīn;das Soll;借方;かりかた;karikata;ztadj
kredit;credit;贷方;dài fāng;வரவு;varavu;دائن;dāʾin;das Haben;貸方;かしかた;kashikata;ztadj
catatan bergu;double entry;复式记账;fù shì jì zhàng;இரட்டைப் பதிவு முறை;iraṭṭaip pathivu muṟai;القيد المزدوج;al-qayd al-muzdawij;die doppelte Buchführung;複式簿記;ふくしきぼき;fukushiki boki;ztadj
baki;balance;余额;yú é;இருப்பு;iruppu;الرصيد;ar-raṣīd;der Saldo;残高;ざんだか;zandaka;
imbangan duga;trial balance;试算表;shì suàn biǎo;இருப்பாய்வு;iruppāyvu;ميزان المراجعة;mīzān al-murājaʿa;die Probebilanz;試算表;しさんひょう;shisanhyō;ztaj
`],
  ['Jual beli dan penyata|Trading and statements', `
jualan;sales;销货;xiāo huò;விற்பனை;viṟpanai;المبيعات;al-mabīʿāt;der Umsatz;売上;うりあげ;uriage;ztadj
belian;purchases;购货;gòu huò;கொள்முதல்;koḷmudhal;المشتريات;al-mushtarayāt;die Einkäufe;仕入;しいれ;shiire;ztadj
pulangan jualan;sales returns;销货退回;xiāo huò tuì huí;விற்பனைத் திருப்பம்;viṟpanaith thiruppam;مردودات المبيعات;mardūdāt al-mabīʿāt;die Retouren von Kunden;売上戻り;うりあげもどり;uriage modori;zaj
pulangan belian;purchases returns;购货退出;gòu huò tuì chū;கொள்முதல் திருப்பம்;koḷmudhal thiruppam;مردودات المشتريات;mardūdāt al-mushtarayāt;die Retouren an Lieferanten;仕入戻し;しいれもどし;shiire modoshi;ztaj
angkutan masuk;carriage inwards;购货运费;gòu huò yùn fèi;உள் ஏற்றிச் செல் செலவு;uḷ ēṟṟis sel selavu;مصاريف نقل المشتريات;maṣārīf naql al-mushtarayāt;die Bezugskosten;引取運賃;ひきとりうんちん;hikitori unchin;z
diskaun niaga;trade discount;商业折扣;shāng yè zhé kòu;வியாபாரத் தள்ளுபடி;viyāpārath thaḷḷupaḍi;خصم تجاري;khaṣm tijārī;der Handelsrabatt;割戻し;わりもどし;warimodoshi;ta
diskaun tunai;cash discount;现金折扣;xiàn jīn zhé kòu;ரொக்கத் தள்ளுபடி;rokkath thaḷḷupaḍi;خصم نقدي;khaṣm naqdī;das Skonto;現金割引;げんきんわりびき;genkin waribiki;tad
inventori;inventory;存货;cún huò;சரக்கிருப்பு;sarakkiruppu;المخزون;al-makhzūn;der Warenbestand;棚卸資産;たなおろししさん;tanaoroshi shisan;zta
kos jualan;cost of sales;销货成本;xiāo huò chéng běn;விற்ற பொருட்களின் அடக்கவிலை;viṟṟa poruṭkaḷin aḍakkavilai;تكلفة البضاعة المباعة;taklifat al-biḍāʿa al-mubāʿa;die Umsatzkosten;売上原価;うりあげげんか;uriage genka;zaj
untung kasar;gross profit;毛利;máo lì;மொத்த இலாபம்;mottha ilābam;مجمل الربح;mujmal ar-ribḥ;der Rohgewinn;売上総利益;うりあげそうりえき;uriage sōrieki;zad
untung bersih;net profit;净利;jìng lì;நிகர இலாபம்;nigara ilābam;صافي الربح;ṣāfī ar-ribḥ;der Reingewinn;当期純利益;とうきじゅんりえき;tōki junrieki;taj
akaun untung rugi;profit and loss account;损益表;sǔn yì biǎo;இலாப நட்டக் கணக்கு;ilāba naṭṭak kaṇakku;قائمة الدخل;qāʾimat ad-dakhl;die Gewinn- und Verlustrechnung;損益計算書;そんえきけいさんしょ;son'eki keisansho;ztadj
penyata kedudukan kewangan;statement of financial position;财务状况表;cái wù zhuàng kuàng biǎo;இருப்புநிலைக் குறிப்பு;iruppunilaik kuṟippu;قائمة المركز المالي;qāʾimat al-markaz al-mālī;die Bilanz;貸借対照表;たいしゃくたいしょうひょう;taishaku taishōhyō;ztadj
modal kerja;working capital;营运资金;yíng yùn zī jīn;நடைமுறை மூலதனம்;naḍaimuṟai mūladhanam;رأس المال العامل;raʾs al-māl al-ʿāmil;das Betriebskapital;運転資本;うんてんしほん;unten shihon;zad
akaun belum terima;accounts receivable;应收账款;yīng shōu zhàng kuǎn;பெறத்தக்க கணக்குகள்;peṟatthakka kaṇakkugaḷ;الذمم المدينة;adh-dhimam al-madīna;die Forderungen;売掛金;うりかけきん;urikakekin;zadj
akaun belum bayar;accounts payable;应付账款;yīng fù zhàng kuǎn;செலுத்தத்தக்க கணக்குகள்;selutthatthakka kaṇakkugaḷ;الذمم الدائنة;adh-dhimam ad-dāʾina;die Kreditoren;買掛金;かいかけきん;kaikakekin;zadj
gaji;salary;薪金;xīn jīn;சம்பளம்;sambaḷam;الراتب;ar-rātib;das Gehalt;給料;きゅうりょう;kyūryō;j
sewa;rent;租金;zū jīn;வாடகை;vāḍagai;الإيجار;al-ījār;die Miete;家賃;やちん;yachin;
insurans;insurance;保险;bǎo xiǎn;காப்பீடு;kāppīḍu;التأمين;at-taʾmīn;die Versicherung;保険;ほけん;hoken;
`],
  ['Pelarasan dan kesilapan|Adjustments and errors', `
belanja belum bayar;accrued expense;应计费用;yīng jì fèi yòng;கொடுபட வேண்டிய செலவு;koḍupaḍa vēṇḍiya selavu;مصروفات مستحقة;maṣrūfāt mustaḥaqqa;die antizipative Abgrenzung;未払費用;みはらいひよう;miharai hiyō;adj
belanja prabayar;prepaid expense;预付费用;yù fù fèi yòng;முன்கூட்டிச் செலுத்திய செலவு;munkūṭṭis selutthiya selavu;مصروفات مدفوعة مقدما;maṣrūfāt madfūʿa muqaddaman;die aktive Rechnungsabgrenzung;前払費用;まえばらいひよう;maebarai hiyō;tadj
hutang lapuk;bad debt;坏账;huài zhàng;வாராக்கடன்;vārākkaḍan;ديون معدومة;duyūn maʿdūma;die uneinbringliche Forderung;貸倒損失;かしだおれそんしつ;kashidaore sonshitsu;ztadj
peruntukan hutang ragu;provision for doubtful debts;呆账准备;dāi zhàng zhǔn bèi;வாரா ஐயக்கடன் ஒதுக்கு;vārā aiyakkaḍan odhukku;مخصص الديون المشكوك فيها;mukhaṣṣaṣ ad-duyūn al-mashkūk fīhā;die Wertberichtigung auf Forderungen;貸倒引当金;かしだおれひきあてきん;kashidaore hikiatekin;ztaj
susut nilai;depreciation;折旧;zhé jiù;தேய்மானம்;thēymānam;الإهلاك;al-ihlāk;die Abschreibung;減価償却;げんかしょうきゃく;genka shōkyaku;ztadj
susut nilai terkumpul;accumulated depreciation;累计折旧;lěi jì zhé jiù;திரண்ட தேய்மானம்;thiraṇḍa thēymānam;مجمع الإهلاك;mujammaʿ al-ihlāk;die kumulierte Abschreibung;減価償却累計額;げんかしょうきゃくるいけいがく;genka shōkyaku ruikeigaku;aj
kaedah garis lurus;straight-line method;直线法;zhí xiàn fǎ;நேர்கோட்டு முறை;nērkōṭṭu muṟai;طريقة القسط الثابت;ṭarīqat al-qisṭ ath-thābit;die lineare Abschreibung;定額法;ていがくほう;teigakuhō;ztj
kaedah baki berkurangan;reducing-balance method;余额递减法;yú é dì jiǎn fǎ;குறைந்து செல் இருப்பு முறை;kuṟaindhu sel iruppu muṟai;طريقة القسط المتناقص;ṭarīqat al-qisṭ al-mutanāqiṣ;die degressive Abschreibung;定率法;ていりつほう;teiritsuhō;zt
nilai buku bersih;net book value;账面净值;zhàng miàn jìng zhí;ஏட்டு மதிப்பு;ēṭṭu madhippu;القيمة الدفترية;al-qīma ad-daftariyya;der Buchwert;帳簿価額;ちょうぼかがく;chōbo kagaku;zad
pelupusan;disposal;处置;chǔ zhì;சொத்து விற்பனை;sotthu viṟpanai;التصرف في الأصل;at-taṣarruf fī al-aṣl;der Anlagenabgang;除却;じょきゃく;jokyaku;
kesilapan ketinggalan;error of omission;遗漏错误;yí lòu cuò wù;விடு பிழை;viḍu piḻai;خطأ الحذف;khaṭaʾ al-ḥadhf;der Auslassungsfehler;記入漏れ;きにゅうもれ;kinyū more;z
kesilapan prinsip;error of principle;原则性错误;yuán zé xìng cuò wù;விதிப்பிழை;vidhippiḻai;خطأ في المبدأ;khaṭaʾ fī al-mabdaʾ;der Grundsatzfehler;原則の誤り;げんそくのあやまり;gensoku no ayamari;zt
kesilapan saling mengimbangi;compensating errors;抵销性错误;dǐ xiāo xìng cuò wù;ஈடுசெய் பிழை;īḍusey piḻai;أخطاء متكافئة;akhṭāʾ mutakāfiʾa;sich ausgleichende Fehler;相殺誤謬;そうさいごびゅう;sōsai gobyū;z
`],
  ['Analisis dan kawalan tunai|Analysis and cash control', `
nisbah;ratio;比率;bǐ lǜ;விகிதம்;vigidham;نسبة;nisba;die Kennzahl;比率;ひりつ;hiritsu;ztad
kecairan;liquidity;流动性;liú dòng xìng;நீர்மைத் தன்மை;nīrmaith thanmai;السيولة;as-suyūla;die Liquidität;流動性;りゅうどうせい;ryūdōsei;zad
nisbah semasa;current ratio;流动比率;liú dòng bǐ lǜ;நடப்பு விகிதம்;naḍappu vigidham;نسبة التداول;nisbat at-tadāwul;die Liquidität dritten Grades;流動比率;りゅうどうひりつ;ryūdō hiritsu;zad
nisbah ujian asid;acid-test ratio;速动比率;sù dòng bǐ lǜ;விரைவு விகிதம்;viraivu vigidham;النسبة السريعة;an-nisba as-sarīʿa;die Liquidität zweiten Grades;当座比率;とうざひりつ;tōza hiritsu;za
kadar pusing ganti inventori;inventory turnover;存货周转率;cún huò zhōu zhuǎn lǜ;சரக்கிருப்புச் சுழற்சி விகிதம்;sarakkiruppus suḻaṟchi vigidham;معدل دوران المخزون;muʿaddal dawarān al-makhzūn;die Lagerumschlagshäufigkeit;棚卸資産回転率;たなおろししさんかいてんりつ;tanaoroshi shisan kaitenritsu;za
rekod tak lengkap;incomplete records;不完整记录;bù wán zhěng jì lù;முழுமை பெறா பதிவேடுகள்;muḻumai peṟā pathivēḍugaḷ;سجلات غير كاملة;sijillāt ghayr kāmila;unvollständige Aufzeichnungen;不完全な記録;ふかんぜんなきろく;fukanzen na kiroku;zt
penyata penyesuaian bank;bank reconciliation statement;银行往来调节表;yín háng wǎng lái tiáo jié biǎo;வங்கிச் சரிகட்டும் பட்டியல்;vaṅgis sarikaṭṭum paṭṭiyal;التسوية البنكية;at-taswiya al-bankiyya;die Bankabstimmung;銀行勘定調整表;ぎんこうかんじょうちょうせいひょう;ginkō kanjō chōseihyō;ztaj
cek belum dikemukakan;unpresented cheque;未兑现支票;wèi duì xiàn zhī piào;முன்னிலைப்படுத்தாத காசோலை;munnilaippaḍutthādha kāsōlai;شيك لم يقدم للصرف;shīk lam yuqaddam liṣ-ṣarf;nicht eingelöster Scheck;未取付小切手;みとりつけこぎって;mitoritsuke kogitte;z
cek tak laku;dishonoured cheque;退票;tuì piào;மறுக்கப்பட்ட காசோலை;maṟukkappaṭṭa kāsōlai;شيك مرتجع;shīk murtajaʿ;der geplatzte Scheck;不渡小切手;ふわたりこぎって;fuwatari kogitte;z
overdraf bank;bank overdraft;银行透支;yín háng tòu zhī;வங்கி மேல்வரைப்பற்று;vaṅgi mēlvaraippaṟṟu;السحب على المكشوف;as-saḥb ʿalā al-makshūf;die Kontoüberziehung;当座借越;とうざかりこし;tōza karikoshi;ztadj
belanjawan tunai;cash budget;现金预算;xiàn jīn yù suàn;ரொக்கத் திட்டப் பட்டியல்;rokkath thiṭṭap paṭṭiyal;الموازنة النقدية;al-muwāzana an-naqdiyya;das Kassenbudget;現金予算;げんきんよさん;genkin yosan;
`],
  ['Perkongsian, syarikat dan kelab|Partnerships, companies and clubs', `
perkongsian;partnership;合伙企业;hé huǒ qǐ yè;கூட்டாண்மை;kūṭṭāṇmai;شركة تضامن;sharikat taḍāmun;die Personengesellschaft;組合;くみあい;kumiai;zta
faedah atas modal;interest on capital;资本利息;zī běn lì xī;முதல் மீது வட்டி;mudhal mīdhu vaṭṭi;الفائدة على رأس المال;al-fāʾida ʿalā raʾs al-māl;die Kapitalverzinsung;資本利息;しほんりそく;shihon risoku;t
akaun pengasingan untung rugi;profit and loss appropriation account;盈利分拨账;yíng lì fēn bō zhàng;இலாபநட்டப் பகிர்வு கணக்கு;ilābanaṭṭap pagirvu kaṇakku;حساب توزيع الأرباح والخسائر;ḥisāb tawzīʿ al-arbāḥ wal-khasāʾir;das Gewinnverteilungskonto;損益処分勘定;そんえきしょぶんかんじょう;son'eki shobun kanjō;zt
pembubaran;dissolution;解散;jiě sàn;கலைப்பு;kalaippu;التصفية;at-taṣfiya;die Auflösung;解散;かいさん;kaisan;zad
realisasi;realisation;变现;biàn xiàn;தீர்வு;thīrvu;التحقق;at-taḥaqquq;die Realisierung;換価;かんか;kanka;
syarikat berhad;limited company;有限公司;yǒu xiàn gōng sī;வரையறு நிறுமம்;varaiyaṟu niṟumam;شركة ذات مسؤولية محدودة;sharika dhāt masʾūliyya maḥdūda;die Gesellschaft mit beschränkter Haftung;有限責任会社;ゆうげんせきにんがいしゃ;yūgen sekinin gaisha;zad
syer biasa;ordinary share;普通股;pǔ tōng gǔ;சாதாரணப் பங்கு;sādhāraṇap paṅgu;الأسهم العادية;al-ashum al-ʿādiyya;die Stammaktie;普通株式;ふつうかぶしき;futsū kabushiki;za
syer keutamaan;preference share;优先股;yōu xiān gǔ;முன்னுரிமைப் பங்கு;munnurimaip paṅgu;الأسهم الممتازة;al-ashum al-mumtāza;die Vorzugsaktie;優先株式;ゆうせんかぶしき;yūsen kabushiki;za
dividen;dividend;股息;gǔ xī;பங்காதாயம்;paṅgādhāyam;توزيعات الأرباح;tawzīʿāt al-arbāḥ;die Dividende;配当;はいとう;haitō;zadj
untung terkumpul;retained profits;留存利润;liú cún lì rùn;நிறுத்தி வைக்கப்பட்ட இலாபம்;niṟutthi vaikkappaṭṭa ilābam;الأرباح المحتجزة;al-arbāḥ al-muḥtajaza;die Gewinnrücklagen;利益剰余金;りえきじょうよきん;rieki jōyokin;zadj
yuran ahli;subscriptions;会费;huì fèi;சந்தா;sandhā;اشتراكات الأعضاء;ishtirākāt al-aʿḍāʾ;der Mitgliedsbeitrag;会費;かいひ;kaihi;zt
akaun penerimaan dan pembayaran;receipts and payments account;收支账;shōu zhī zhàng;பெறுதல்கள் மற்றும் செலுத்தல்கள் கணக்கு;peṟudhalgaḷ maṟṟum selutthalgaḷ kaṇakku;حساب المقبوضات والمدفوعات;ḥisāb al-maqbūḍāt wal-madfūʿāt;die Einnahmen-Ausgaben-Rechnung;収支計算書;しゅうしけいさんしょ;shūshi keisansho;t
akaun pendapatan dan perbelanjaan;income and expenditure account;收入与支出账;shōu rù yǔ zhī chū zhàng;வருவாய் மற்றும் செலவினக் கணக்கு;varuvāy maṟṟum selavinak kaṇakku;حساب الإيرادات والنفقات;ḥisāb al-īrādāt wan-nafaqāt;die Ertrags- und Aufwandsrechnung;収入支出計算書;しゅうにゅうししゅつけいさんしょ;shūnyū shishutsu keisansho;t
lebihan;surplus;盈余;yíng yú;உபரி;ubari;فائض;fāʾiḍ;der Überschuss;剰余;じょうよ;jōyo;ztd
kurangan;deficit;赤字;chì zì;பற்றாக்குறை;paṟṟākkuṟai;عجز;ʿajz;der Fehlbetrag;不足;ふそく;fusoku;ztd
dana terkumpul;accumulated fund;累积基金;lěi jī jī jīn;முதல் நிதி;mudhal nidhi;المال المتراكم;al-māl al-mutarākim;das Vereinsvermögen;基本金;きほんきん;kihonkin;
`],
  ['Perakaunan kos|Cost accounting', `
kos prima;prime cost;主要成本;zhǔ yào chéng běn;முதன்மை அடக்கவிலை;mudhanmai aḍakkavilai;التكلفة الأولية;at-taklifa al-awwaliyya;die Einzelkosten;主要原価;しゅようげんか;shuyō genka;zd
bahan langsung;direct materials;直接原料;zhí jiē yuán liào;நேரடி மூலப்பொருள்;nēraḍi mūlapporuḷ;المواد المباشرة;al-mawādd al-mubāshira;das Einzelmaterial;直接材料費;ちょくせつざいりょうひ;chokusetsu zairyōhi;z
buruh langsung;direct labour;直接人工;zhí jiē rén gōng;நேரடிக் கூலி;nēraḍik kūli;العمل المباشر;al-ʿamal al-mubāshir;die Fertigungslöhne;直接労務費;ちょくせつろうむひ;chokusetsu rōmuhi;z
kos overhed;overheads;间接成本;jiàn jiē chéng běn;மேற்செலவுகள்;mēṟselavugaḷ;التكاليف غير المباشرة;at-takālīf ghayr al-mubāshira;die Gemeinkosten;製造間接費;せいぞうかんせつひ;seizō kansetsuhi;zadj
kerja dalam proses;work in progress;在制品;zài zhì pǐn;நடைமுறையில் உள்ள வேலை;naḍaimuṟaiyil uḷḷa vēlai;الإنتاج تحت التشغيل;al-intāj taḥt at-tashghīl;unfertige Erzeugnisse;仕掛品;しかかりひん;shikakarihin;zadj
kos tetap;fixed cost;固定成本;gù dìng chéng běn;நிலையான செலவு;nilaiyāna selavu;التكلفة الثابتة;at-taklifa ath-thābita;die Fixkosten;固定費;こていひ;koteihi;zadj
kos berubah;variable cost;可变成本;kě biàn chéng běn;மாறும் செலவு;māṟum selavu;التكلفة المتغيرة;at-taklifa al-mutaghayyira;die variablen Kosten;変動費;へんどうひ;hendōhi;zaj
margin caruman;contribution margin;贡献毛益;gòng xiàn máo yì;பங்களிப்பு வரம்பு;paṅgaḷippu varambu;هامش المساهمة;hāmish al-musāhama;der Deckungsbeitrag;貢献利益;こうけんりえき;kōken rieki;zadj
titik pulang modal;break-even point;损益两平点;sǔn yì liǎng píng diǎn;சமநிலைப் புள்ளி;samanilaip puḷḷi;نقطة التعادل;nuqṭat at-taʿādul;die Gewinnschwelle;損益分岐点;そんえきぶんきてん;son'eki bunkiten;zadj
`],
].map(([n, s]) => ({ n, w: s.trim().split('\n').map((l) => l.split(';')) }));
