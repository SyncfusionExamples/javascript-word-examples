import { WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load an existing Word document.
  let document = WordDocument.open(data);
  
  // Get the string that represents the appearance of the list value of the last paragraph.
  let listString = document.lastParagraph.listString;
  console.log('listString:', JSON.stringify(listString));
  
  // Saves the Word document.
  document.save('Output.docx');
});
