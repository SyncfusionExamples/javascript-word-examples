import { WordDocument, ParagraphStyle } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load an existing Word document
  let document = WordDocument.open(data);
  
  let styles = document.styles;
  let style = styles.findByName('Style1');
  if (style instanceof ParagraphStyle) {
      style.remove();
  }
  
  // Save the document
  document.save('Output.docx');
});
