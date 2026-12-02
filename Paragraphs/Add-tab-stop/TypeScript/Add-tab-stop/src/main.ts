import { WordDocument, TabJustification, TabLeader } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  // Create a new document and access the paragraph
  let document = WordDocument.create();
  let paragraph = document.sections[0].body.paragraphs[0];
  
  // Add tab stops to the paragraph
  paragraph.paragraphFormat.tabs.addTab(11, TabJustification.Left, TabLeader.Dot);
  paragraph.paragraphFormat.tabs.addTab(62, TabJustification.Left, TabLeader.Single);
  
  // Add text that uses the tab stops
  paragraph.appendText('This sample	 illustrates the use of tabs in the paragraph. Tabs	 can be inserted or removed from the paragraph.');
  
  // Optionally remove a tab stop by position
  paragraph.paragraphFormat.tabs.removeByPosition(11);
  
  // Save the document
  document.save('Sample.docx');
});
