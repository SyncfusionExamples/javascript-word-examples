import { WordDocument, BreakType } from '@syncfusion/ej2-docx';

function createWordDocument(): void {
  // Creates a new Word document
  let document = WordDocument.create();

  // Get the default section
  let section = document.sections[0];

  // Adds three equal-width columns with a 20-point spacing between them
  section.addColumn(150, 20);
  section.addColumn(150, 20);
  section.addColumn(150, 20);

  // Get a paragraph from the default section
  let paragraph = section.body.paragraphs[0];
  let paraText =
    'AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.';

  // Appends the text to the default paragraph
  paragraph.appendText(paraText);

  // Adds a column break to push the next paragraph to the next column
  paragraph.appendBreak(BreakType.ColumnBreak);

  // Adds the second paragraph
  paragraph = section.body.appendParagraph();
  paragraph.appendText(paraText);
  paragraph.appendBreak(BreakType.ColumnBreak);

  // Adds the third paragraph
  paragraph = section.body.appendParagraph();
  paragraph.appendText(paraText);

  // Saves the Word document
  document.save('MultiColumn.docx');
}

document.getElementById('generate')!.addEventListener('click', createWordDocument);
