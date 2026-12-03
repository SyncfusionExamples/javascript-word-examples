import { WordDocument, PageOrientation, PageSize, SectionBreakCode } from '@syncfusion/ej2-docx';

function createWordDocument(): void {
  // Creates a new Word document
  let document = WordDocument.create();

  // Get the default section
  let section = document.sections[0];

  // Sets the page size and orientation for the section
  section.pageSetup.pageSize = PageSize.A4;
  section.pageSetup.orientation = PageOrientation.Portrait;
  let paraText = 'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.';

  // Get a paragraph from the section
  let paragraph = section.body.paragraphs[0];

  // Appends the text to the default paragraph
  paragraph.appendText(paraText);

  // Adds the new section to the document
  section = document.addSection();

  // Sets the section break
  section.breakCode = SectionBreakCode.NewPage;
  paragraph = section.body.appendParagraph();

  // Sets the page size
  section.pageSetup.pageSize = PageSize.A4;

  // Sets the page orientation as landscape
  section.pageSetup.orientation = PageOrientation.Landscape;

  // Appends the text to the paragraph
  paragraph.appendText(paraText);

  // Saves the Word document
  document.save('DifferentPageSettings.docx');
}

document.getElementById('generate')!.addEventListener('click', createWordDocument);
