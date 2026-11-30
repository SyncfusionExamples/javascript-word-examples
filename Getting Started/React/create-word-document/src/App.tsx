import { createWordDocument, fetchImageBytes } from './wordDocument';

function App() {
  const createWord = async (): Promise<void> => {
    // Load the picture bytes first, so the document is only built when the images are available.
    const mountain200 = await fetchImageBytes('assets/Mountain-200.png');
    const mountain300 = await fetchImageBytes('assets/Mountain-300.png');
    createWordDocument(mountain200, mountain300);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>JavaScript Word Library</h2>
        <p>Click the button below to generate a Word document using the Syncfusion JavaScript Word Library.</p>
        <button type="button" onClick={createWord}>Generate Word</button>
      </div>
    </div>
  );
}

export default App;
