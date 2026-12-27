/* The two-way tables, and the steps that every probability section shares.
   Each table: intro, one = one person or thing, many = more than one,
   rows and cols = [name in the table, how it reads in a sentence], data = the counts,
   A = which row is event A (0 or 1), B = which column is event B (0 or 1).
   The totals are added up for you. */
const TABLES=[
  {intro:'A movie theater records the show time and age group of each customer.',one:'customer',many:'customers',rows:[['Matinee','goes to a matinee'],['Evening','goes to an evening show']],cols:[['Child','is a child'],['Adult','is an adult']],data:[[126,84],[90,200]],A:0,B:0},
  {intro:'A gym records when each guest works out and how the guest pays.',one:'guest',many:'guests',rows:[['Morning','works out in the morning'],['Evening','works out in the evening']],cols:[['Member','is a member'],['Day Pass','uses a day pass']],data:[[152,48],[188,112]],A:1,B:1},
  {intro:'A library records the type of book and age group of each borrower.',one:'borrower',many:'borrowers',rows:[['E-Book','borrows an e-book'],['Print Book','borrows a print book']],cols:[['Teen','is a teen'],['Adult','is an adult']],data:[[60,90],[140,110]],A:0,B:0},
  {intro:'An animal shelter records the type and age of each animal.',one:'animal',many:'animals',rows:[['Dog','is a dog'],['Cat','is a cat']],cols:[['Young','is young'],['Adult','is an adult']],data:[[54,126],[96,84]],A:1,B:0},
  {intro:'A café records what each customer orders and where the customer drinks it.',one:'customer',many:'customers',rows:[['Hot Drink','orders a hot drink'],['Cold Drink','orders a cold drink']],cols:[['To Go','takes the drink to go'],['Stays','stays at the café']],data:[[210,90],[165,35]],A:1,B:0},
  {intro:'A high school records the grade of each student and whether the student takes the bus.',one:'student',many:'students',rows:[['Takes the Bus','takes the bus'],['No Bus','does not take the bus']],cols:[['9th Grade','is in 9th grade'],['10th Grade','is in 10th grade']],data:[[117,63],[133,187]],A:0,B:0},
  {intro:'A museum records the type of visit and the day for each visitor.',one:'visitor',many:'visitors',rows:[['Guided Tour','takes a guided tour'],['No Guide','visits without a guide']],cols:[['Weekday','visits on a weekday'],['Weekend','visits on a weekend']],data:[[72,108],[208,412]],A:0,B:1},
  {intro:'A survey asks students whether they play an instrument and how they like to study.',one:'student',many:'students',rows:[['Plays an Instrument','plays an instrument'],['No Instrument','does not play an instrument']],cols:[['Studies with Music','studies with music'],['Studies in Silence','studies in silence']],data:[[88,32],[162,118]],A:0,B:1}
];
/* used only in Show me how */
const EXAMPLES=[
  {intro:'A park records the activity and time of day for each visitor.',one:'visitor',many:'visitors',rows:[['Hiker','is a hiker'],['Cyclist','is a cyclist']],cols:[['Morning','visits in the morning'],['Afternoon','visits in the afternoon']],data:[[130,70],[45,55]],A:0,B:0},
  {intro:'A shoe store records where each customer shops and whether the customer is new.',one:'customer',many:'customers',rows:[['Online','shops online'],['In Store','shops in the store']],cols:[['New','is a new customer'],['Returning','is a returning customer']],data:[[64,96],[56,184]],A:0,B:0},
  {intro:'An airport records the bags and the reason for travel for each traveler.',one:'traveler',many:'travelers',rows:[['Carry-On','has only a carry-on bag'],['Checked Bag','checks a bag']],cols:[['Business','travels for business'],['Vacation','travels for a vacation']],data:[[90,60],[30,120]],A:1,B:1}
];
/* Section 4. why = the reason in the sample answer. The kind is worked out from the counts. */
const EVENT_TABLES=[
  {intro:'A museum records the weather and whether each visitor brings an umbrella.',one:'visitor',many:'visitors',rows:[['Umbrella','brings an umbrella'],['No Umbrella','does not bring an umbrella']],cols:[['Rainy Day','visits on a rainy day'],['Sunny Day','visits on a sunny day']],data:[[108,12],[42,138]],A:0,B:0,why:'People are more likely to bring an umbrella when it rains.'},
  {intro:'A survey records the eye color and writing hand of each student.',one:'student',many:'students',rows:[['Left-Handed','is left-handed'],['Right-Handed','is right-handed']],cols:[['Brown Eyes','has brown eyes'],['Other Eye Color','has another eye color']],data:[[12,18],[108,162]],A:0,B:0,why:'A person’s eye color does not affect which hand the person writes with.'},
  {intro:'A survey asks 6th graders and 11th graders how they get to school.',one:'student',many:'students',rows:[['6th Grade','is in 6th grade'],['11th Grade','is in 11th grade']],cols:[['Drives','drives to school'],['Does Not Drive','does not drive to school']],data:[[0,150],[60,90]],A:0,B:0,why:'6th graders are too young to drive.'},
  {intro:'A teacher records whether each student studied and whether the student passed the quiz.',one:'student',many:'students',rows:[['Studied','studied'],['Did Not Study','did not study']],cols:[['Passed','passed the quiz'],['Did Not Pass','did not pass the quiz']],data:[[153,27],[57,63]],A:0,B:0,why:'Students who study are more likely to pass.'},
  {intro:'A survey records whether each person has a dog and whether the person wears glasses.',one:'person',many:'people',rows:[['Has a Dog','has a dog'],['No Dog','does not have a dog']],cols:[['Glasses','wears glasses'],['No Glasses','does not wear glasses']],data:[[80,120],[120,180]],A:0,B:0,why:'Having a dog does not affect whether a person needs glasses.'},
  {intro:'A snack bar records the drink and the season for each order.',one:'order',many:'orders',rows:[['Hot Chocolate','is for hot chocolate'],['Lemonade','is for lemonade']],cols:[['Winter','is made in the winter'],['Summer','is made in the summer']],data:[[96,14],[24,86]],A:0,B:0,why:'People are more likely to want a hot drink when it is cold.'},
  {intro:'A pizza shop records the type of each pizza and whether it has pepperoni.',one:'pizza',many:'pizzas',rows:[['Veggie Pizza','is a veggie pizza'],['Meat Pizza','is a meat pizza']],cols:[['Pepperoni','has pepperoni'],['No Pepperoni','does not have pepperoni']],data:[[0,80],[90,30]],A:0,B:0,why:'A veggie pizza has no meat, so it cannot have pepperoni.'},
  {intro:'Each student gets one ticket for a school raffle. The winners are drawn at random.',one:'student',many:'students',rows:[['Wins a Prize','wins a prize'],['No Prize','does not win a prize']],cols:[['Freshman','is a freshman'],['Senior','is a senior']],data:[[15,10],[135,90]],A:0,B:0,why:'The winners are drawn at random, so grade level does not matter.'}
];
const EVENT_EXAMPLES=[
  {intro:'A store records the weather and whether each shopper wears a coat.',one:'shopper',many:'shoppers',rows:[['Coat','wears a coat'],['No Coat','does not wear a coat']],cols:[['Cold Day','shops on a cold day'],['Warm Day','shops on a warm day']],data:[[140,20],[60,180]],A:0,B:0,why:'People are more likely to wear a coat when it is cold.'},
  {intro:'A survey asks each person for a favorite color and whether the person has a cat.',one:'person',many:'people',rows:[['Likes Blue Best','likes blue best'],['Other Color','likes another color best']],cols:[['Has a Cat','has a cat'],['No Cat','does not have a cat']],data:[[24,56],[96,224]],A:0,B:0,why:'Having a cat does not affect a person’s favorite color.'},
  {intro:'A family event records the age group of each guest and whether the guest has a driver’s license.',one:'guest',many:'guests',rows:[['Toddler','is a toddler'],['Adult','is an adult']],cols:[['License','has a driver’s license'],['No License','does not have a driver’s license']],data:[[0,50],[160,40]],A:0,B:0,why:'Toddlers are too young to drive.'}
];
/* the table in the lessons */
const LESSON_TABLE={intro:'An ice cream shop records the order and age group of each customer.',one:'customer',many:'customers',rows:[['Cone','orders a cone'],['Cup','orders a cup']],cols:[['Kid','is a kid'],['Adult','is an adult']],data:[[80,40],[30,50]],A:0,B:0};

const C$=n=>n.toLocaleString('en-US'), HUND=x=>{const v=Math.round(x*100)/100;return near(v,x)?`= ${v}`:`≈ ${v.toFixed(2)}`};
/* adds the totals and the numbers every question needs */
function twt(t){
  const [r1,r2]=t.data, rt=[r1[0]+r1[1],r2[0]+r2[1]], ct=[r1[0]+r2[0],r1[1]+r2[1]], NN=rt[0]+rt[1], A=t.rows[t.A], B=t.cols[t.B], nA=rt[t.A], nB=ct[t.B], both=t.data[t.A][t.B];
  /* hl: what to highlight. a = row A total, b = column B total, ab = the cell for both, row and col = the whole row or column */
  const table=(hl='')=>{const on=hl.split(' '), c=(i,j)=>{const inA=i===t.A, inB=j===t.B, tot=i===2&&j===2;
      if(on.includes('ab')&&inA&&inB) return ' class="hl2"';
      if((on.includes('a')&&inA&&j===2)||(on.includes('b')&&inB&&i===2)||(on.includes('n')&&tot)) return ' class="hl"';
      if((on.includes('row')&&inA)||(on.includes('col')&&inB)) return ' class="hl"'; return ''};
    const row=(name,v,i)=>`<tr><th scope="row">${name}</th>${v.map((x,j)=>`<td${c(i,j)}>${C$(x)}</td>`).join('')}</tr>`;
    return `<div class="twwrap"><table class="tw"><thead><tr><td></td>${t.cols.map(x=>`<th scope="col">${x[0]}</th>`).join('')}<th scope="col">Total</th></tr></thead><tbody>${row(t.rows[0][0],[...r1,rt[0]],0)}${row(t.rows[1][0],[...r2,rt[1]],1)}${row('Total',[...ct,NN],2)}</tbody></table></div>`};
  return {...t,N:NN,nA,nB,both,or:nA+nB-both,A:A[0],B:B[0],Ais:A[1],Bis:B[1],table,
    shared:`<div class="qp"><p style="margin:0 0 8px">${t.intro} One ${t.one} is chosen at random.</p>${table()}</div>`};
}
/* versions a to h use the main list. Show me how uses the examples, so it never shows a version's answers */
const fromList=(main,ex,r,shift=0)=>r.seed<=main.length?main[(r.seed-1+shift)%main.length]:ex[(r.seed+1)%ex.length];
const Pr=x=>`P(<i>${x}</i>)`;
/* a step with probabilities to type. a = [[fraction as text, value], …] */
function probStep(s,a){
  return {...s,raw:true,ansText:a.map(x=>x[0]),ans:a.map(x=>x[1]),check:v=>{
    const p=v.map(parseProb); if(p.some(x=>!x)) return {hint:'Type a fraction or a decimal, like 3/20 or 0.15.'};
    if(p.every((x,k)=>probOK(x,a[k][1]))) return {ok:true,msg:s.ok};
    if(p.some(x=>x.v>1)) return {hint:'A probability is never greater than 1. The smaller number goes on top of the fraction.'};
    const h=s.wrong&&s.wrong(p.map(x=>x.v)); if(h) return {hint:h};
    if(p.every((x,k)=>Math.abs(x.v-a[k][1])<.06)&&p.some(x=>!x.frac)) return {hint:'Round to the nearest hundredth, or type the fraction.'};
    return {hint:s.hintText||'Check your numbers and try again.'}}};
}
