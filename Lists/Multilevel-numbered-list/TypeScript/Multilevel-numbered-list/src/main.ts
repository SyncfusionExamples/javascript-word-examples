import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  paragraph.appendText('List item 1 - Level 0');
  paragraph.listFormat.applyDefNumberedStyle();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 2 - Level 1');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 3 - Level 2');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  document.save('Output.docx');
});
