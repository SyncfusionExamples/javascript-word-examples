import { WordDocument, LineNumberingMode } from '@syncfusion/ej2-docx';

/** Fetch the input document as raw bytes. */
async function fetchDocumentBytes(path: string): Promise<Uint8Array> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status} ${response.statusText}`);
  }
  return new Uint8Array(await response.arrayBuffer());
}

function createWordDocument(data: Uint8Array): void {
  // Open an existing Word document
  let document = WordDocument.open(data);

  // Iterate through every section in the Word document
  for (let section of document.sections) {
    // Set the line number distance from the text
    section.pageSetup.lineNumberingDistanceFromText = 10;

    // Set the numbering mode
    section.pageSetup.lineNumberingMode = LineNumberingMode.Continuous;

    // Set the starting line number value
    section.pageSetup.lineNumberingStartValue = 1;

    // Set the increment value for line numbering
    section.pageSetup.lineNumberingStep = 2;
  }

  // Saves the Word document
  document.save('Result.docx');
}

document.getElementById('generate')!.addEventListener('click', async () => {
  createWordDocument(await fetchDocumentBytes('data/Input.docx'));
});
