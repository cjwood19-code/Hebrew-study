/* Deterministic chapter interaction tests. Run: node verify-chapters-9-10.cjs.
   Loads the production chapter scripts with a minimal DOM and controlled timers. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
class Classes{
 constructor(){this.values=new Set()}
 add(...v){v.forEach(x=>this.values.add(x))}
 remove(...v){v.forEach(x=>this.values.delete(x))}
 contains(v){return this.values.has(v)}
}
class Element{
 constructor(){this.classList=new Classes();this.children=[];this.style={};this.textContent='';this.value='';this.disabled=false}
 appendChild(child){this.children.push(child);return child}
 set innerHTML(value){this.children=[]}
 click(){if(!this.disabled&&this.onclick)this.onclick()}
}
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id)};
get('chapterQuiz').classList.add('hidden');
const storage=new Map([
 ['hebrewTextbookProgressV1',JSON.stringify({level:9,best:{1:100,2:100},history:[{level:7,correct:11,attempted:11,passed:true},{level:8,correct:11,attempted:11,passed:true}]})],
 ['hebrewGeneralFlashcardsV1','{"review":["existing-card"]}'],
 ['existingAdaptiveProgress','{"level":12,"correct":99}']
]);
const previousCards=storage.get('hebrewGeneralFlashcardsV1'),previousAdaptive=storage.get('existingAdaptiveProgress');
let timers=new Map(),timerId=0;
const context={window:{},document:{getElementById:get,createElement:()=>new Element()},
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
 setTimeout:fn=>{timers.set(++timerId,fn);return timerId},clearTimeout:id=>timers.delete(id),confirm:()=>true};
vm.createContext(context);
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"?]+)(?:\?[^" ]*)?"><\/script>/g)].map(m=>m[1]);
for(const script of scripts.filter(s=>s.startsWith('textbook-')))vm.runInContext(fs.readFileSync(path.join(__dirname,script),'utf8'),context,{filename:script});
function tick(){const pending=[...timers.values()];timers.clear();pending.forEach(fn=>fn())}
function saved(){return JSON.parse(storage.get('hebrewTextbookProgressV1'))}
function begin(level){get('chapterSelect').value=String(level);get('chapterSelect').onchange();assert.equal(get('chapterStart').disabled,false);get('chapterStart').click()}
function answer(level,wrong=false){const pool=[...context.window.HEBREW_TEXTBOOK_QUESTION_BANKS[level],...context.window.HEBREW_CHAPTER_INTERPRETATION[level]];const q=pool.find(q=>q.prompt===get('chapterPrompt').textContent);assert.ok(q);const b=get('chapterOptions').children.find(b=>wrong?b.textContent!==q.answer:b.textContent===q.answer);assert.ok(b);b.click();b.click()}
assert.ok(!context.window.HEBREW_TEXTBOOK_QUESTION_BANKS[9].some(q=>q.prompt.includes('רוני לא אוהב')||q.prompt.includes('רוני מעדיף')));
assert.ok(!context.window.HEBREW_TEXTBOOK_QUESTION_BANKS[10].some(q=>q.prompt.includes('רותי רואה')||q.prompt.includes('רותי מחכה')));
assert.equal(get('textbookCurrent').textContent,'9 / 46');
begin(9);assert.equal(get('chapterQuestion').textContent,'Question 1 of 9');assert.match(get('chapterDirection').textContent,/lesson 9.*PDF page 90/);
answer(9);tick();assert.match(get('chapterQuestion').textContent,/^Question 2 /);
for(let i=1;i<6;i++){answer(9);tick()}
for(let i=0;i<3;i++){let before=get('chapterQuestion').textContent;answer(9,true);tick();assert.equal(get('chapterQuestion').textContent,before);assert.match(get('chapterFeedback').textContent,/^Correct answer:/);assert.equal(get('chapterNext').classList.contains('hidden'),false);get('chapterNext').click()}
assert.equal(saved().level,9);assert.equal(saved().history.at(-1).passed,false);assert.match(get('chapterOutcome').textContent,/Interpretation checkpoint not passed/);
begin(9);for(let i=0;i<9;i++){answer(9);tick()}
assert.equal(saved().level,10);assert.equal(saved().history.at(-1).passed,true);assert.equal(saved().history.at(-1).interpretationCorrect,3);
begin(10);assert.equal(get('chapterQuestion').textContent,'Question 1 of 8');assert.match(get('chapterDirection').textContent,/lesson 10.*PDF page 103/);
for(let i=0;i<8;i++){answer(10);tick()}
assert.equal(saved().level,11);assert.equal(saved().history.at(-1).passed,true);assert.equal(saved().history.at(-1).interpretationCorrect,3);
vm.runInContext(fs.readFileSync(path.join(__dirname,'textbook-curriculum.js'),'utf8'),context);assert.equal(get('textbookCurrent').textContent,'11 / 46');assert.equal(storage.get('hebrewGeneralFlashcardsV1'),previousCards);assert.equal(storage.get('existingAdaptiveProgress'),previousAdaptive);
console.log('PASS: chapters 9–10 source banks; interpretation gate; auto-advance; correction and Next; reload; saved progress and independent practice.');
