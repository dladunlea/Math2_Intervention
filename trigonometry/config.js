/* Settings for this study app: sections, versions and the student's code. */
const STUDY={
  key:'cp2u7b',                       /* keeps this app's saved work separate from other apps */
  title:'Trigonometry',
  unit:'CP2U7',
  note:'Give all answers to two decimal places. Triangles are not drawn to scale.',   /* printed at the top of each test page */
  site:'https://dladunlea.github.io/Math2_Intervention/trigonometry/',   /* where the QR code points */
  /* seeds: versions a to h. 1 to 8 are the eight problems in each list. */
  sections:[
    {file:'trig-ratios-from-a-point',title:'Trig Ratios from a Point',seeds:[1,2,3,4,5,6,7,8]},
    {file:'missing-sides',title:'Finding Missing Sides',seeds:[1,2,3,4,5,6,7,8]},
    {file:'missing-angles',title:'Finding Missing Angles',seeds:[1,2,3,4,5,6,7,8]},
    {file:'solving-right-triangles',title:'Solving Right Triangles',seeds:[1,2,3,4,5,6,7,8]},
    {file:'angle-of-elevation',title:'Angle of Elevation',seeds:[1,2,3,4,5,6,7,8]}
  ]
};
