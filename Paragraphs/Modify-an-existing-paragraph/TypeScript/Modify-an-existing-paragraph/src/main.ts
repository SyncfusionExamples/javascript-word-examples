import { WordDocument, TextRange } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load an existing document
  let document = WordDocument.open(data);
  
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  
  // Apply bold formatting to the first text range
  for (let item of paragraph.items) {
      if (item instanceof TextRange) {
          item.characterFormat.bold = true;
          break;
      }
  }
  
  // Save the document
  document.save('Sample.docx');
});
