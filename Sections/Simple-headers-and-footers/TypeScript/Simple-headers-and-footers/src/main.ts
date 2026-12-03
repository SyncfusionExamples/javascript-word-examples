import { WordDocument, BreakType } from '@syncfusion/ej2-docx';

function createWordDocument(): void {
  // Creates a new Word document
  let document = WordDocument.create();

  // Adds a section to the document
  let section = document.addSection();

  // Adds a paragraph to the section
  let paragraph = section.body.appendParagraph();
  let paraText = 'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.';

  // Appends text to the first page in the document
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendText('[ First Page ] ');
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendText(paraText);
  paragraph.paragraphFormat.pageBreakAfter = true;

  // Appends text to the second page in the document
  paragraph = section.body.appendParagraph();
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendText('[ Second Page ] ');
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendText(paraText);
  paragraph.paragraphFormat.pageBreakAfter = true;

  // Appends text to the third page in the document
  paragraph = section.body.appendParagraph();
  // The text is added with line breaks, because appendText does not accept '\r' in 35.2.14
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendText('[ Third Page ] ');
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendBreak(BreakType.LineBreak);
  paragraph.appendText(paraText);

  // Inserts the default page header
  paragraph = section.headersFooters.oddHeader.appendParagraph();
  paragraph.appendText('[ Default Page Header ]');

  // Inserts the default page footer
  paragraph = section.headersFooters.oddFooter.appendParagraph();
  paragraph.appendText('[ Default Page Footer ]');

  // Saves the Word document
  document.save('headerFooter.docx');
}

document.getElementById('generate')!.addEventListener('click', createWordDocument);
