import { WordDocument, Color, Paragraph, ParagraphAlignment } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load the document
  let document = WordDocument.open(data);
  let bodyItems = document.sections[0].body.items;
  
  // Apply spacing, indentation, shading, and alignment to paragraph 5 (index 4)
  let paragraph5 = bodyItems[4];
  if (paragraph5 instanceof Paragraph) {
      paragraph5.paragraphFormat.beforeSpacing = 18;
      paragraph5.paragraphFormat.afterSpacing = 18;
      paragraph5.paragraphFormat.lineSpacing = 10;
      paragraph5.paragraphFormat.firstLineIndent = 10;
      paragraph5.paragraphFormat.backColor = Color.LightGray;
      paragraph5.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;
  }
  
  // Keep paragraph 7 (index 6) with the next paragraph
  let paragraph7 = bodyItems[6];
  if (paragraph7 instanceof Paragraph) {
      paragraph7.paragraphFormat.keepFollow = true;
  }
  
  // Keep paragraph 8 (index 7) lines together
  let paragraph8 = bodyItems[7];
  if (paragraph8 instanceof Paragraph) {
      paragraph8.paragraphFormat.keepLines = true;
  }
  
  // Save the document
  document.save('Sample.docx');
});
