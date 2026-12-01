import { WordDocument, BorderStyle, Color } from '@syncfusion/ej2-docx';

function createWordDocument(): void {
  // Create a new Word document
  let document = WordDocument.create();

  // Get the default section
  let section = document.sections[0];

  // Set the borders style
  section.pageSetup.borders.borderType = BorderStyle.Single;

  // Set the color of the borders
  section.pageSetup.borders.color = Color.Blue;

  // Set the line width of the borders
  section.pageSetup.borders.lineWidth = 0.75;

  // Set the page border margins
  section.pageSetup.borders.top.space = 5;
  section.pageSetup.borders.bottom.space = 5;
  section.pageSetup.borders.right.space = 5;
  section.pageSetup.borders.left.space = 5;

  // Get a paragraph from the section
  let paragraph = section.body.paragraphs[0];

  // Appends the text to the created paragraph
  paragraph.appendText('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.');

  // Saves the Word document
  document.save('Result.docx');
}

document.getElementById('generate')!.addEventListener('click', createWordDocument);
