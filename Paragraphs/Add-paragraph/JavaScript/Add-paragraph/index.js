import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  // Create a new document
  let document = WordDocument.create();
  let section = document.sections[0];
  // Get paragraph and append text to it
  let paragraph = section.body.paragraphs[0];
  paragraph.appendText('Adding new paragraph to the document');
  
  // Save the document
  await document.save('Sample.docx');
});
