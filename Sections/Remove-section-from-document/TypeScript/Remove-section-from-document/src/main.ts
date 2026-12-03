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

  // Removes the second section from the collection
  document.sections.removeAt(1);

  // Saves the Word document
  document.save('Result.docx');
}

document.getElementById('generate')!.addEventListener('click', async () => {
  createWordDocument(await fetchDocumentBytes('data/Template.docx'));
});
