BAB.push({
  id: 5, f: 4, n: 5, sy: 'Ik|Bo', t: 'Ikatan Kimia|Chemical Bond', c: '#a3185c',
  notes: [
    ['5.1', 'Asas pembentukan sebatian|Basis of compound formation', [
      'Atom membentuk ikatan untuk mencapai susunan elektron **duplet** atau **oktet** yang stabil seperti gas adi. Hanya **elektron valens** terlibat.|Atoms form bonds to achieve a stable **duplet** or **octet** electron arrangement like the noble gases. Only **valence electrons** are involved.',
    ]],
    ['5.2', 'Ikatan ion|Ionic bond', [
      'Terbentuk melalui **pemindahan elektron** daripada atom logam kepada atom bukan logam. Ion positif dan ion negatif ditarik oleh daya elektrostatik yang kuat.|Formed by the **transfer of electrons** from metal atoms to non-metal atoms. Positive and negative ions are held by strong electrostatic forces.',
      { anim: 'ionic' },
      { eq: 'Na -> Na^+ + e^-' }, { eq: 'Cl + e^- -> Cl^-' },
      { tip: 'Skema jawapan: (1) susunan elektron atom, (2) derma atau terima berapa elektron untuk mencapai oktet, (3) ion yang terbentuk, (4) daya elektrostatik antara ion.|Answer scheme: (1) electron arrangement of the atom, (2) how many electrons donated or accepted to reach an octet, (3) the ion formed, (4) electrostatic force between the ions.' },
    ]],
    ['5.3', 'Ikatan kovalen|Covalent bond', [
      'Terbentuk melalui **perkongsian elektron** antara atom bukan logam.|Formed by the **sharing of electrons** between non-metal atoms.',
      { anim: 'covalent' },
      { tb: [['Ikatan|Bond', 'Pasangan elektron dikongsi|Shared electron pairs', 'Contoh|Example'], ['Tunggal|Single', '1', '[[H2]], [[Cl2]], [[H2O]], [[CH4]]'], ['Ganda dua|Double', '2', '[[O2]], [[CO2]]'], ['Ganda tiga|Triple', '3', '[[N2]]']] },
    ]],
    ['5.4', 'Ikatan hidrogen|Hydrogen bond', [
      'Daya tarikan antara atom **hidrogen** yang terikat kepada atom sangat elektronegatif (**N, O atau F**) dengan atom N, O atau F dalam molekul lain.|The attraction between a **hydrogen** atom bonded to a very electronegative atom (**N, O or F**) and an N, O or F atom in another molecule.',
      { fig: 'hbond', cap: 'Ikatan hidrogen antara molekul air|Hydrogen bonds between water molecules' },
      ['Takat didih air dan etanol lebih tinggi daripada jangkaan kerana lebih banyak haba diperlukan untuk mengatasi ikatan hidrogen|Water and ethanol boil higher than expected because more heat is needed to overcome hydrogen bonds', 'Etanol dan ammonia larut dalam air kerana membentuk ikatan hidrogen dengan molekul air|Ethanol and ammonia dissolve in water because they form hydrogen bonds with water molecules', 'Jari yang basah lebih mudah menyelak helaian kertas kerana ikatan hidrogen dengan selulosa|A wet finger turns a page more easily because of hydrogen bonds with cellulose'],
    ]],
    ['5.5', 'Ikatan datif|Dative bond', [
      'Ikatan kovalen yang pasangan elektron kongsinya berasal daripada **satu atom sahaja**. Contoh: ion ammonium dan ion hidroksonium.|A covalent bond in which the shared pair of electrons comes from **one atom only**. Examples: the ammonium ion and the hydroxonium ion.',
      { eq: 'NH3 + H^+ -> NH4^+' }, { eq: 'H2O + H^+ -> H3O^+' },
    ]],
    ['5.6', 'Ikatan logam|Metallic bond', [
      'Daya elektrostatik antara **lautan elektron** dan ion logam bercas positif. Elektron valens ternyahsetempat bergerak bebas dan membawa cas, jadi logam mengkonduksi elektrik.|The electrostatic force between the **sea of electrons** and positive metal ions. Delocalised valence electrons move freely and carry charge, so metals conduct electricity.',
      { fig: 'metal', cap: 'Lautan elektron dalam logam|Sea of electrons in a metal' },
    ]],
    ['5.7', 'Sebatian ion dan sebatian kovalen|Ionic and covalent compounds', [
      { tb: [['Sifat|Property', 'Sebatian ion|Ionic compound', 'Molekul ringkas|Simple molecules', 'Molekul gergasi|Giant molecules'], ['Contoh|Example', '[[NaCl]], [[MgO]]', '[[CO2]], naftalena|[[CO2]], naphthalene', 'Intan, [[SiO2]]|Diamond, [[SiO2]]'], ['Takat lebur|Melting point', 'Tinggi|High', 'Rendah|Low', 'Sangat tinggi|Very high'], ['Kekonduksian elektrik|Electrical conductivity', 'Leburan dan larutan akueus sahaja|Molten and aqueous only', 'Tidak|No', 'Tidak (kecuali grafit)|No (except graphite)'], ['Larut dalam|Dissolves in', 'Air (kebanyakannya)|Water (most)', 'Pelarut organik|Organic solvents', 'Tidak larut|Insoluble']] },
      { warn: 'Kesilapan biasa: molekul ringkas mempunyai takat lebur rendah kerana **daya antara molekul** lemah, bukan kerana ikatan kovalen lemah.|Common mistake: simple molecules have low melting points because the **forces between molecules** are weak, not because covalent bonds are weak.' },
    ]],
  ],
  exps: [{
    t: 'Sifat sebatian ion dan sebatian kovalen|Properties of ionic and covalent compounds',
    aim: 'Membandingkan takat lebur, keterlarutan dan kekonduksian elektrik.|To compare melting point, solubility and electrical conductivity.',
    hyp: 'Sebatian ion mempunyai takat lebur tinggi, larut dalam air dan mengkonduksi elektrik dalam keadaan leburan; sebatian kovalen sebaliknya.|Ionic compounds have high melting points, dissolve in water and conduct electricity when molten; covalent compounds do the opposite.',
    v: ['Jenis sebatian|Type of compound', 'Takat lebur, keterlarutan, nyalaan mentol|Melting point, solubility, lighting of the bulb', 'Kuantiti bahan, isi padu pelarut|Quantity of substance, volume of solvent'],
    mat: 'Plumbum(II) bromida, magnesium klorida, naftalena, sikloheksana, air suling, elektrod karbon, bateri, mentol, mangkuk pijar.|Lead(II) bromide, magnesium chloride, naphthalene, cyclohexane, distilled water, carbon electrodes, battery, bulb, crucible.',
    steps: ['Panaskan sedikit magnesium klorida dan naftalena secara berasingan di dalam kukus air. Perhatikan yang melebur.|Heat a little magnesium chloride and naphthalene separately in a water bath. Note which melts.', 'Goncang setiap bahan dengan air, kemudian dengan sikloheksana. Catat keterlarutan.|Shake each substance with water, then with cyclohexane. Record the solubility.', 'Uji kekonduksian plumbum(II) bromida dan naftalena dalam keadaan pepejal dan leburan.|Test the conductivity of lead(II) bromide and naphthalene as solids and when molten.'],
    safe: ['Plumbum(II) bromida beracun dan membebaskan wap bromin apabila dielektrolisis. Jalankan di dalam kebuk wasap.|Lead(II) bromide is toxic and releases bromine vapour when electrolysed. Work in a fume chamber.', 'Sikloheksana mudah terbakar. Jauhkan daripada api.|Cyclohexane is flammable. Keep it away from flames.'],
    res: 'Sebatian ion: takat lebur tinggi, larut dalam air, mengkonduksi apabila lebur. Naftalena: takat lebur rendah, larut dalam sikloheksana, tidak mengkonduksi.|Ionic compounds: high melting point, soluble in water, conduct when molten. Naphthalene: low melting point, soluble in cyclohexane, does not conduct.',
  }],
  q: [
    [1, 'Ikatan ion terbentuk melalui|An ionic bond is formed by', ['pemindahan elektron|the transfer of electrons', 'perkongsian elektron|the sharing of electrons', 'perkongsian proton|the sharing of protons', 'pemindahan neutron|the transfer of neutrons'], 'Logam menderma elektron, bukan logam menerima elektron.|Metals donate electrons, non-metals accept them.'],
    [2, 'Atom X (2.8.2) bertindak balas dengan atom Y (2.8.7). Apakah formula sebatian yang terbentuk?|Atom X (2.8.2) reacts with atom Y (2.8.7). What is the formula of the compound?', ['XY<sub>2</sub>', 'X<sub>2</sub>Y', 'XY', 'X<sub>2</sub>Y<sub>7</sub>'], 'X menderma 2 elektron, setiap Y menerima 1 elektron.|X donates 2 electrons, each Y accepts 1 electron.'],
    [1, 'Molekul manakah mempunyai ikatan ganda tiga?|Which molecule has a triple bond?', ['[[N2]]', '[[O2]]', '[[CO2]]', '[[Cl2]]'], 'Setiap atom nitrogen berkongsi tiga elektron.|Each nitrogen atom shares three electrons.'],
    [2, 'Mengapakah natrium klorida pepejal tidak mengkonduksi elektrik?|Why does solid sodium chloride not conduct electricity?', ['Ion-ion tidak bebas bergerak|The ions are not free to move', 'Tiada ion hadir|There are no ions', 'Molekulnya neutral|Its molecules are neutral', 'Elektron ternyahsetempat|The electrons are delocalised'], 'Ion terikat pada kedudukan tetap dalam kekisi.|The ions are held in fixed positions in the lattice.'],
    [2, 'Ikatan dalam ion ammonium yang elektronnya berasal daripada satu atom sahaja ialah ikatan|The bond in the ammonium ion whose electrons come from one atom only is a', ['datif|dative bond', 'ion|ionic bond', 'logam|metallic bond', 'hidrogen|hydrogen bond'], 'Nitrogen menyumbang kedua-dua elektron kepada [[H^+]].|Nitrogen provides both electrons to [[H^+]].'],
    [2, 'Takat didih air lebih tinggi daripada hidrogen klorida kerana|Water boils at a higher temperature than hydrogen chloride because', ['molekul air membentuk ikatan hidrogen|water molecules form hydrogen bonds', 'air ialah sebatian ion|water is an ionic compound', 'jisim molekul air lebih besar|water has a larger molecular mass', 'ikatan O–H lemah|the O–H bond is weak'], 'Lebih banyak tenaga haba diperlukan untuk mengatasi ikatan hidrogen.|More heat energy is needed to overcome hydrogen bonds.'],
    [2, 'Logam mengkonduksi elektrik kerana mempunyai|Metals conduct electricity because they have', ['elektron ternyahsetempat yang bebas bergerak|delocalised electrons that move freely', 'ion negatif yang bebas bergerak|negative ions that move freely', 'molekul yang bergetar|vibrating molecules', 'pasangan elektron yang dikongsi|shared pairs of electrons'], 'Elektron dalam lautan elektron membawa cas dari terminal negatif ke terminal positif.|Electrons in the sea of electrons carry charge from the negative to the positive terminal.'],
    [1, 'Berapakah pasangan elektron yang dikongsi dalam satu molekul [[CO2]]?|How many electron pairs are shared in one [[CO2]] molecule?', ['4', '2', '3', '1'], 'Dua ikatan ganda dua, setiap satu 2 pasangan.|Two double bonds with 2 pairs each.'],
    [3, 'Bahan T melebur pada 1610 °C, tidak larut dalam air dan tidak mengkonduksi elektrik dalam sebarang keadaan. T ialah|Substance T melts at 1610 °C, does not dissolve in water and does not conduct electricity in any state. T is a', ['molekul kovalen gergasi|giant covalent molecule', 'molekul kovalen ringkas|simple covalent molecule', 'sebatian ion|ionic compound', 'logam|metal'], 'Takat lebur sangat tinggi tanpa ion bebas menunjukkan struktur kovalen gergasi seperti silikon dioksida.|A very high melting point without free ions points to a giant covalent structure such as silicon dioxide.'],
  ],
});
