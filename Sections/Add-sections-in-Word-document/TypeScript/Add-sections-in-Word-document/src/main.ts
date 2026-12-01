import { WordDocument, BorderStyle, PageOrientation, PrinterPaperTray } from '@syncfusion/ej2-docx';

function createWordDocument(): void {
  // Creates a new Word document
  let document = WordDocument.create();

  // Get the default section
  let section = document.sections[0];

  // Sets page setup options
  section.pageSetup.orientation = PageOrientation.Landscape;
  section.pageSetup.margins.all = 72;
  section.pageSetup.borders.borderType = BorderStyle.Single;
  section.pageSetup.borders.lineWidth = 2;

  // Sets the PrinterPaperTray value for FirstPageTray in page setup options
  section.pageSetup.firstPageTray = PrinterPaperTray.EnvelopeFeed;

  // Sets the PrinterPaperTray value for OtherPagesTray in page setup options
  section.pageSetup.otherPagesTray = PrinterPaperTray.MiddleBin;

  // Get a paragraph from the default section
  let paragraph = section.body.paragraphs[0];

  // Appends the text to the default paragraph
  paragraph.appendText('AdventureWorks Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company.');

  // Saves the Word document
  document.save('PageProperties.docx');
}

document.getElementById('generate')!.addEventListener('click', createWordDocument);
