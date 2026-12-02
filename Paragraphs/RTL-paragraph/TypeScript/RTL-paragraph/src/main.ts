import { WordDocument, Paragraph } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load an existing document
  let document = WordDocument.open(data);
  
  // Access the second body item (index 1)
  let paragraph = document.sections[0].body.items[1];
  if (paragraph instanceof Paragraph) {
      let isRTL = paragraph.paragraphFormat.bidi;
      if (!isRTL) {
          paragraph.paragraphFormat.bidi = true;
      }
  }
  
  // Save the document
  await document.save('Sample.docx');
});
