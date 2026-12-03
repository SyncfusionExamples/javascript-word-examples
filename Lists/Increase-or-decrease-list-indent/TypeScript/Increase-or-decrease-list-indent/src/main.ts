import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  paragraph.appendText('Multilevel numbered list - Level 0');
  paragraph.listFormat.applyDefNumberedStyle();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('Multilevel numbered list - Level 1');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('Multilevel numbered list - Level 0');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.decreaseIndentLevel();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('Multilevel numbered list - Level 1');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  document.save('Output.docx');
});
