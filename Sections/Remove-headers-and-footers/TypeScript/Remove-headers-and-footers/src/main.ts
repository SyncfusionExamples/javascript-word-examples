import { WordDocument } from '@syncfusion/ej2-docx';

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
    // Remove the first page header
    section.headersFooters.firstPageHeader.items.clear();

    // Remove the first page footer
    section.headersFooters.firstPageFooter.items.clear();

    // Remove the odd footer
    section.headersFooters.oddFooter.items.clear();

    // Remove the odd header
    section.headersFooters.oddHeader.items.clear();

    // Remove the even header
    section.headersFooters.evenHeader.items.clear();

    // Remove the even footer
    section.headersFooters.evenFooter.items.clear();
  }

  // Saves the Word document
  document.save('Result.docx');
}

document.getElementById('generate')!.addEventListener('click', async () => {
  createWordDocument(await fetchDocumentBytes('data/Input.docx'));
});
