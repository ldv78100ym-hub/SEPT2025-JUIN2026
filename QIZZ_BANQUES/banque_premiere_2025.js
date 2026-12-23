/* Banque QIZZ : Premire (dpt SEPT2025-JUIN2026) - prouve la dcouverte croise des deux dpts */
var QIZZ_BANK={
 nom:"Premi\u00e8re 2025-2026",
 classes:{
  fprem:{label:"Premi\u00e8re",sub:"banque d\u00e9di\u00e9e",ic:"\ud83d\udcd7",chapters:[
   {id:"p25-sd",name:"Second degr\u00e9",ic:"\ud83d\udd33",qs:[
    {t:"D",kind:"qcm",q:"Le discriminant du trin\u00f4me <span class='fm'>ax\u00b2 + bx + c</span> vaut :",
     ch:["<span class='fm'>b\u00b2 \u2212 4ac</span>","<span class='fm'>b\u00b2 + 4ac</span>","<span class='fm'>4ac \u2212 b\u00b2</span>","<span class='fm'>\u2212b\u00b2 \u2212 4ac</span>"],ok:0,
     ex:"\u0394 = b\u00b2 \u2212 4ac : son signe donne le nombre de racines r\u00e9elles."},
    {t:"C",kind:"open",q:"R\u00e9sous <span class='fm'>x\u00b2 \u2212 5x + 6 = 0</span> et donne la plus petite racine (nombre seul).",ans:"2",
     ex:"\u0394 = 25 \u2212 24 = 1 : x = (5 \u2212 1)/2 = 2 et x = (5 + 1)/2 = 3. La plus petite est 2."},
    {t:"R",kind:"vf",q:"Un trin\u00f4me dont le discriminant est n\u00e9gatif ne s'annule jamais sur l'ensemble des r\u00e9els.",ok:1,
     ex:"\u0394 < 0 : aucune racine r\u00e9elle, la parabole ne coupe jamais l'axe des abscisses."}
   ]},
   {id:"p25-de",name:"D\u00e9rivation",ic:"\ud83d\udcc9",qs:[
    {t:"D",kind:"qcm",q:"Le nombre d\u00e9riv\u00e9 <span class='fm'>f'(a)</span> est :",
     ch:["le coefficient directeur de la tangente en a","l'ordonn\u00e9e du point de la courbe en a","l'aire sous la courbe en a","la distance entre a et 0"],ok:0,
     ex:"f'(a) est la pente de la tangente \u00e0 la courbe au point d'abscisse a."},
    {t:"R",kind:"vf",q:"La d\u00e9riv\u00e9e de <span class='fm'>x\u00b2</span> est <span class='fm'>2x</span>.",ok:1,
     ex:"(x\u00b2)' = 2x pour tout r\u00e9el x : c'est la formule g\u00e9n\u00e9rale (x\u207f)' = n\u00b7x^(n\u22121) avec n = 2."}
   ]},
   {id:"p25-su",name:"Suites",ic:"\u27a1\ufe0f",qs:[
    {t:"R",kind:"vf",q:"Une suite arithm\u00e9tique de raison 4 v\u00e9rifie <span class='fm'>u(n+1) = u(n) \u00d7 4</span>.",ok:0,
     ex:"Arithm\u00e9tique : on AJOUTE la raison, u(n+1) = u(n) + 4. La multiplication caract\u00e9rise une suite g\u00e9om\u00e9trique."},
    {t:"C",kind:"open",q:"Une suite arithm\u00e9tique commence \u00e0 <span class='fm'>u(0) = 3</span> avec la raison 2. Calcule <span class='fm'>u(10)</span> (nombre seul).",ans:"23",
     ex:"u(10) = 3 + 10 \u00d7 2 = 23."}
   ]}
  ]}
 }
};
