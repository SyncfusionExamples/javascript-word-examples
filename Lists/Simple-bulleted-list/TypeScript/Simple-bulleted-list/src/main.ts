import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  // Creates a new Word document.
  let document = WordDocument.create();
  
  // Access section of document.
  let section = document.sections[0];
  
  // Adds the first paragraph at level 0.
  let paragraph = section.body.paragraphs[0];
  
  // Applies the default bulleted list style.
  paragraph.listFormat.applyDefBulletStyle();
  
  // Adds text to the first list item.
  paragraph.appendText('List item 1');
  
  // Adds the second paragraph.
  paragraph = section.body.appendParagraph();
  
  // Adds text to the second list item.
  paragraph.appendText('List item 2');
  
  // Continues the previously defined bullet list.
  paragraph.listFormat.continueListNumbering();
  
  // Adds the third paragraph.
  paragraph = section.body.appendParagraph();
  
  // Adds text to the third list item.
  paragraph.appendText('List item 3');
  
  // Continues the previously defined bullet list.
  paragraph.listFormat.continueListNumbering();
  
  // Saves the Word document.
  document.save('Output.docx');
});
