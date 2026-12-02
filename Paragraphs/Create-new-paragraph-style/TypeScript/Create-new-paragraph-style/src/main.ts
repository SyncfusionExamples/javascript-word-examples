import { WordDocument, Color, ParagraphAlignment } from '@syncfusion/ej2-docx';

document.getElementById('fileInput')?.addEventListener('change', async (event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const data = new Uint8Array(await file.arrayBuffer());
  
  // Load an existing Word document
  let document = WordDocument.open(data);
  
  // Create a custom paragraph style
  let myStyle = document.styles.addParagraphStyle('MyStyle');
  myStyle.characterFormat.fontSize = 16;
  myStyle.characterFormat.textColor = Color.DarkBlue;
  myStyle.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;
  
  // Append content to the last paragraph
  document.lastParagraph.appendText(
      'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.'
  );
  
  // Apply the style to the paragraph
  document.lastParagraph.applyStyle('MyStyle');
  
  // Save the document
  document.save('Output.docx');
});
