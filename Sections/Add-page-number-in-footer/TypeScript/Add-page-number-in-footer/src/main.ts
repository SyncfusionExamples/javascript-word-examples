import { WordDocument, FieldType, PageNumberStyle, TabJustification, TabLeader } from '@syncfusion/ej2-docx';

function createWordDocument(): void {
  // Create a new Word document
  let document = WordDocument.create();

  // Get the default section
  let section = document.sections[0];

  section.pageSetup.pageStartingNumber = 1;
  section.pageSetup.restartPageNumbering = true;
  section.pageSetup.pageNumberStyle = PageNumberStyle.Arabic;

  // Adds a footer paragraph to the document
  let paragraph = section.headersFooters.oddFooter.appendParagraph();
  paragraph.paragraphFormat.tabs.addTab(523, TabJustification.Right, TabLeader.NoLeader);

  // Adds text for the footer paragraph
  paragraph.appendText('Copyright Northwind Inc. 2001 - 2015');

  // Adds the page number field to the document
  paragraph.appendText('\tPage ');
  paragraph.appendField('Page', FieldType.Page);

  // Get a paragraph from the body of the section
  paragraph = section.body.paragraphs[0];

  // Appends the text to the created paragraph
  paragraph.appendText('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.');

  // Saves the Word document
  document.save('Result.docx');
}

document.getElementById('generate')!.addEventListener('click', createWordDocument);
