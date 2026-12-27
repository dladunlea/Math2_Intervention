/* Settings for this study app: sections, versions and the student's code. */
const STUDY={
  key:'cp2u8b',                       /* keeps this app's saved work separate from other apps */
  title:'Probability Models',
  unit:'CP2U8 Probability Models',
  site:'https://dladunlea.github.io/Math2_Intervention/probability-models/',   /* where the QR code points */
  /* seeds: versions a to h. 1 to 8 are the eight situations in each section's list. */
  sections:[
    {file:'area-models',title:'Area Models',about:'Draw an area model, then find both, neither and only one',seeds:[1,2,3,4,5,6,7,8]},
    {file:'two-way-tables',title:'Two-Way Tables: AND / OR',about:'Find P(A), P(B), P(A AND B) and P(A OR B)',seeds:[1,2,3,4,5,6,7,8]},
    {file:'conditional-probability',title:'Conditional Probability',about:'Find P(A | B) and P(B | A)',seeds:[1,2,3,4,5,6,7,8]},
    {file:'mutually-exclusive-and-independent',title:'Mutually Exclusive and Independent',about:'Use probability to decide, and explain why',seeds:[1,2,3,4,5,6,7,8]}
  ]
};
