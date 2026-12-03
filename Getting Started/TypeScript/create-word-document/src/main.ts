import { createWordDocument, fetchImageBytes } from './wordDocument';

document.getElementById('generate')!.addEventListener('click', async () => {
  // Load the picture bytes first, so the document is only built when the images are available.
  const mountain200 = await fetchImageBytes('assets/Mountain-200.png');
  const mountain300 = await fetchImageBytes('assets/Mountain-300.png');
  createWordDocument(mountain200, mountain300);
});
