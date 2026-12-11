/* Chapter 43 expansion: Hebrew and pages verified against the user's textbook scan.
   Pronunciation cues came from the student's Intermediate 2 and 3 notes. */
(function(){'use strict';
const book='עברית בשניים לרמה ב׳';
const rows=[
  ['005','פסל','statue / sculpture',181,'PESEL','לא פסל ולא מסכה','Neither a statue nor a mask.','Textbook title • printed p. 169','Intermediate 2'],
  ['006','מסכה','mask',181,'MASECHAH','לא פסל ולא מסכה','Neither a statue nor a mask.','Textbook title • printed p. 169','Intermediate 2'],
  ['007','דמויות','figures / characters',181,"D’MOOYOT",'גם בכתבי-יד יהודיים יש דמויות של אנשים ושל מלאכים.','Jewish manuscripts also contain figures of people and angels.','Textbook excerpt • printed p. 169','Intermediate 2'],
  ['008','סגנון','style',181,'SEEGNON','הסגנון הזה לא מצא חן בעיניי.','I did not like that style.','Supplemental example from chapter vocabulary','Intermediate 2'],
  ['009','מסר','message',188,'MESER','מה המסר שלך לציבור?','What is your message to the public?','Textbook interview • printed p. 176','Intermediate 3'],
  ['010','ציבור','public',188,'','מה המסר שלך לציבור?','What is your message to the public?','Textbook interview • printed p. 176','Intermediate 3'],
  ['011','השפעה','influence',188,"HASHPA’AH",'אתה מרגיש שיש לך השפעה על הציבור?','Do you feel that you have an influence on the public?','Textbook interview • printed p. 176','Intermediate 3'],
  ['012','אגף','wing / division',190,'AGAF','בשנת 1966 פתחו את אגף הנוער.','In 1966 they opened the youth wing.','Textbook excerpt • printed p. 178','Intermediate 3'],
  ['013','ראי','mirror',192,"RE’EE",'יש גם פורטרטים, ראי, מגבות וכמה בדים.','There are also portraits, a mirror, towels, and some cloth.','Textbook excerpt • printed p. 180','Intermediate 3'],
  ['014','מכחול','paintbrush',192,'MEEKCHOL','האומן מצייר במכחול.','The artist paints with a brush.','Supplemental example from chapter vocabulary • printed p. 180','Intermediate 3']
];
for(const [suffix,he,en,sourcePage,transliteration,exampleHe,exampleEn,exampleKind,studyNotes] of rows){
 const id='shnayim-7-'+suffix;
 if(window.HEBREW_GENERAL_FLASHCARDS.some(c=>c.id===id))throw Error('Duplicate flashcard '+id);
 window.HEBREW_GENERAL_FLASHCARDS.push({id,he,en,chapter:43,sourcePage,book,transliteration,exampleHe,exampleEn,exampleKind,studyNotes});
}
})();
