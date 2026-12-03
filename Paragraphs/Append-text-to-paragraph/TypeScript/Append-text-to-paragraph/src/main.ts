import { WordDocument, Color } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  // Create a new document and access the paragraph
  let document = WordDocument.create();
  let paragraph = document.sections[0].body.paragraphs[0];
  
  // Add text and get the created text range
  let text = paragraph.appendText('A new text is added to the paragraph.');
  
  // Apply character formatting to the text range
  text.characterFormat.fontSize = 14;
  text.characterFormat.bold = true;
  text.characterFormat.textColor = Color.Green;
  
  // Save the document
  document.save('Sample.docx');
});
