import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  paragraph.listFormat.applyDefNumberedStyle();
  paragraph.appendText('List item 1');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 2');
  paragraph.listFormat.continueListNumbering();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 3');
  paragraph.listFormat.continueListNumbering();
  document.save('Output.docx');
});
