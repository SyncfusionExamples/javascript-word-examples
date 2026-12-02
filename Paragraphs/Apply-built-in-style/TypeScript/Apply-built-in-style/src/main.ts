import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load an existing Word document
  let document = WordDocument.open(data);
  
  // Apply the built-in Emphasis style
  document.lastParagraph.applyStyle('Emphasis');
  
  // Save the document
  document.save('Output.docx');
});
