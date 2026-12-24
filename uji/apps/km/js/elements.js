/* 118 unsur: Z, simbol, BM, English, Ar, kumpulan, kala, jenis, keadaan pada suhu bilik, kegunaan (BM|EN)
   jenis: b bukan logam, m separa logam, l logam lain, a alkali, t alkali bumi, p peralihan, h halogen, n gas adi, f lantanida/aktinida, x sifat belum pasti */
(function () {
  const raw = `1 H Hidrogen Hydrogen 1 1 1 b g Bahan api roket, proses Haber|Rocket fuel, Haber process
2 He Helium Helium 4 18 1 n g Mengisi belon kaji cuaca|Fills weather balloons
3 Li Litium Lithium 7 1 2 a s Bateri boleh cas semula|Rechargeable batteries
4 Be Berilium Beryllium 9 2 2 t s Aloi aeroangkasa|Aerospace alloys
5 B Boron Boron 11 13 2 m s Kaca borosilikat|Borosilicate glass
6 C Karbon Carbon 12 14 2 b s Agen penurun dalam relau bagas; asas sebatian organik|Reducing agent in the blast furnace; basis of organic compounds
7 N Nitrogen Nitrogen 14 15 2 b g Pembuatan ammonia dan baja|Making ammonia and fertiliser
8 O Oksigen Oxygen 16 16 2 b g Respirasi dan pembakaran|Respiration and combustion
9 F Fluorin Fluorine 19 17 2 h g Sebatian fluorida dalam ubat gigi|Fluoride compounds in toothpaste
10 Ne Neon Neon 20 18 2 n g Lampu papan iklan|Advertising lights
11 Na Natrium Sodium 23 1 3 a s Lampu wap natrium; garam biasa|Sodium vapour lamps; common salt
12 Mg Magnesium Magnesium 24 2 3 t s Aloi ringan; logam korban|Light alloys; sacrificial metal
13 Al Aluminium Aluminium 27 13 3 l s Badan kapal terbang, tin minuman|Aircraft bodies, drink cans
14 Si Silikon Silicon 28 14 3 m s Semikonduktor dalam cip komputer|Semiconductor in computer chips
15 P Fosforus Phosphorus 31 15 3 b s Baja fosfat|Phosphate fertiliser
16 S Sulfur Sulphur 32 16 3 b s Asid sulfurik; pemvulkanan getah|Sulphuric acid; vulcanising rubber
17 Cl Klorin Chlorine 35.5 17 3 h g Merawat bekalan air|Treating water supplies
18 Ar Argon Argon 40 18 3 n g Mengisi mentol lampu|Fills light bulbs
19 K Kalium Potassium 39 1 4 a s Baja NPK|NPK fertiliser
20 Ca Kalsium Calcium 40 2 4 t s Batu kapur, simen|Limestone, cement
21 Sc Skandium Scandium 45 3 4 p s
22 Ti Titanium Titanium 48 4 4 p s Implan tulang; TiO₂ sebagai pigmen|Bone implants; TiO₂ as a pigment
23 V Vanadium Vanadium 51 5 4 p s V₂O₅ ialah mangkin Proses Sentuh|V₂O₅ is the Contact process catalyst
24 Cr Kromium Chromium 52 6 4 p s Keluli nirkarat|Stainless steel
25 Mn Mangan Manganese 55 7 4 p s MnO₂ sebagai mangkin|MnO₂ as a catalyst
26 Fe Ferum Iron 56 8 4 p s Keluli; mangkin proses Haber|Steel; Haber process catalyst
27 Co Kobalt Cobalt 59 9 4 p s Kobalt-60 dalam radioterapi|Cobalt-60 in radiotherapy
28 Ni Nikel Nickel 59 10 4 p s Mangkin penghidrogenan minyak|Catalyst for hydrogenating oils
29 Cu Kuprum Copper 64 11 4 p s Wayar elektrik, gangsa, loyang|Electric wires, bronze, brass
30 Zn Zink Zinc 65 12 4 p s Menggalvani besi|Galvanising iron
31 Ga Galium Gallium 70 13 4 l s
32 Ge Germanium Germanium 73 14 4 m s Semikonduktor|Semiconductor
33 As Arsenik Arsenic 75 15 4 m s
34 Se Selenium Selenium 79 16 4 b s
35 Br Bromin Bromine 80 17 4 h l Ujian ikatan ganda dua (air bromin)|Test for double bonds (bromine water)
36 Kr Kripton Krypton 84 18 4 n g Laser rawatan mata|Eye-treatment lasers
37 Rb Rubidium Rubidium 85 1 5 a s
38 Sr Strontium Strontium 88 2 5 t s Warna merah bunga api|Red in fireworks
39 Y Itrium Yttrium 89 3 5 p s
40 Zr Zirkonium Zirconium 91 4 5 p s
41 Nb Niobium Niobium 93 5 5 p s
42 Mo Molibdenum Molybdenum 96 6 5 p s
43 Tc Teknetium Technetium 98* 7 5 p s Pengimejan perubatan|Medical imaging
44 Ru Rutenium Ruthenium 101 8 5 p s
45 Rh Rodium Rhodium 103 9 5 p s
46 Pd Paladium Palladium 106 10 5 p s Penukar bermangkin kereta|Car catalytic converters
47 Ag Argentum Silver 108 11 5 p s Penyaduran, barang kemas|Electroplating, jewellery
48 Cd Kadmium Cadmium 112 12 5 p s
49 In Indium Indium 115 13 5 l s
50 Sn Stanum Tin 119 14 5 l s Gangsa, piuter, pateri|Bronze, pewter, solder
51 Sb Antimoni Antimony 122 15 5 m s
52 Te Telurium Tellurium 128 16 5 m s
53 I Iodin Iodine 127 17 5 h s Antiseptik; ujian kanji|Antiseptic; starch test
54 Xe Xenon Xenon 131 18 5 n g Anestesia; lampu denyar|Anaesthesia; flash lamps
55 Cs Sesium Caesium 133 1 6 a s Jam atom|Atomic clocks
56 Ba Barium Barium 137 2 6 t s BaSO₄ untuk X-ray usus|BaSO₄ for intestinal X-rays
57 La Lantanum Lanthanum 139 3 6 f s
58 Ce Serium Cerium 140 0 6 f s
59 Pr Praseodimium Praseodymium 141 0 6 f s
60 Nd Neodimium Neodymium 144 0 6 f s Magnet kuat|Strong magnets
61 Pm Prometium Promethium 145* 0 6 f s
62 Sm Samarium Samarium 150 0 6 f s
63 Eu Europium Europium 152 0 6 f s
64 Gd Gadolinium Gadolinium 157 0 6 f s
65 Tb Terbium Terbium 159 0 6 f s
66 Dy Disprosium Dysprosium 163 0 6 f s
67 Ho Holmium Holmium 165 0 6 f s
68 Er Erbium Erbium 167 0 6 f s
69 Tm Tulium Thulium 169 0 6 f s
70 Yb Iterbium Ytterbium 173 0 6 f s
71 Lu Lutetium Lutetium 175 0 6 f s
72 Hf Hafnium Hafnium 178 4 6 p s
73 Ta Tantalum Tantalum 181 5 6 p s
74 W Tungsten Tungsten 184 6 6 p s Filamen mentol|Bulb filaments
75 Re Renium Rhenium 186 7 6 p s
76 Os Osmium Osmium 190 8 6 p s
77 Ir Iridium Iridium 192 9 6 p s
78 Pt Platinum Platinum 195 10 6 p s Mangkin proses Ostwald; elektrod|Ostwald process catalyst; electrodes
79 Au Aurum Gold 197 11 6 p s Barang kemas|Jewellery
80 Hg Merkuri Mercury 201 12 6 p l Termometer lama; toksik|Old thermometers; toxic
81 Tl Talium Thallium 204 13 6 l s
82 Pb Plumbum Lead 207 14 6 l s Akumulator; perisai sinaran|Car batteries; radiation shielding
83 Bi Bismut Bismuth 209 15 6 l s
84 Po Polonium Polonium 209* 16 6 l s
85 At Astatin Astatine 210* 17 6 h s
86 Rn Radon Radon 222* 18 6 n g Rawatan kanser (radioaktif)|Cancer treatment (radioactive)
87 Fr Fransium Francium 223* 1 7 a s
88 Ra Radium Radium 226* 2 7 t s
89 Ac Aktinium Actinium 227* 3 7 f s
90 Th Torium Thorium 232 0 7 f s
91 Pa Protaktinium Protactinium 231 0 7 f s
92 U Uranium Uranium 238 0 7 f s Bahan api nuklear|Nuclear fuel
93 Np Neptunium Neptunium 237* 0 7 f s
94 Pu Plutonium Plutonium 244* 0 7 f s
95 Am Amerisium Americium 243* 0 7 f s Pengesan asap|Smoke detectors
96 Cm Kurium Curium 247* 0 7 f s
97 Bk Berkelium Berkelium 247* 0 7 f s
98 Cf Kalifornium Californium 251* 0 7 f s
99 Es Einsteinium Einsteinium 252* 0 7 f s
100 Fm Fermium Fermium 257* 0 7 f s
101 Md Mendelevium Mendelevium 258* 0 7 f s
102 No Nobelium Nobelium 259* 0 7 f s
103 Lr Lawrencium Lawrencium 262* 0 7 f s
104 Rf Rutherfordium Rutherfordium 267* 4 7 p s
105 Db Dubnium Dubnium 268* 5 7 p s
106 Sg Seaborgium Seaborgium 269* 6 7 p s
107 Bh Bohrium Bohrium 270* 7 7 p s
108 Hs Hassium Hassium 269* 8 7 p s
109 Mt Meitnerium Meitnerium 278* 9 7 x ?
110 Ds Darmstadtium Darmstadtium 281* 10 7 x ?
111 Rg Roentgenium Roentgenium 282* 11 7 x ?
112 Cn Kopernisium Copernicium 285* 12 7 x ?
113 Nh Nihonium Nihonium 286* 13 7 x ?
114 Fl Flerovium Flerovium 289* 14 7 x ?
115 Mc Moscovium Moscovium 290* 15 7 x ?
116 Lv Livermorium Livermorium 293* 16 7 x ?
117 Ts Tennessine Tennessine 294* 17 7 x ?
118 Og Oganesson Oganesson 294* 18 7 x ?`;
  window.ELEMENTS = raw.split('\n').map((l) => {
    const a = l.split(' ');
    return { z: +a[0], s: a[1], ms: a[2], en: a[3], ar: parseFloat(a[4]), radio: a[4].endsWith('*'), g: +a[5], p: +a[6], k: a[7], st: a[8], use: a.slice(9).join(' ') };
  });
  // Susunan elektron model petala (SPM: 20 unsur pertama)
  window.shells = (z) => { const cap = [2, 8, 8, 2], o = []; let r = z; for (const c of cap) { if (r <= 0) break; o.push(Math.min(r, c)); r -= c; } return o; };
  window.EL_KIND = {
    b: ['Bukan logam|Non-metal', '#2f9e6e'], m: ['Separa logam|Metalloid', '#5d7d22'], l: ['Logam lain|Other metal', '#4e6a86'], a: ['Logam alkali|Alkali metal', '#c4361d'],
    t: ['Logam alkali bumi|Alkaline earth metal', '#b45a06'], p: ['Unsur peralihan|Transition element', '#0a72a8'], h: ['Halogen', '#7a3fb8'], n: ['Gas adi|Noble gas', '#a3185c'], f: ['Lantanida dan aktinida|Lanthanides and actinides', '#6b5f55'], x: ['Sifat belum pasti|Properties not yet known', '#77717c'],
  };
})();
