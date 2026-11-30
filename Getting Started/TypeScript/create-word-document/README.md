# Create a Word Document in a TypeScript app Using the JavaScript Word Library

This sample shows how to create a Word document with the `Syncfusion JavaScript Word Library` in a TypeScript app.

The generated document has custom page settings, formatted headings, styled paragraphs, a table, embedded images and product information.

## Features Demonstrated

This sample shows how to:

- Create a Word document programmatically.
- Configure page size and margins.
- Apply built-in styles and custom formatting.
- Add headings, paragraphs and formatted text.
- Insert images into a document.
- Create and format tables.
- Position images using text wrapping settings.
- Save and download the generated Word document.

## Project Structure

### src/wordDocument.ts

The `createWordDocument()` function performs these operations:

1. Creates a Word document.
2. Configures page settings and margins.
3. Applies document and heading styles.
4. Adds formatted title and description content.
5. Creates a product overview section.
6. Inserts images into a table layout.
7. Adds product information with formatted text.
8. Saves the document as Output.docx.

### index.html and src/main.ts

`index.html` holds the description and the **Generate Word** button. `main.ts` loads the two images and calls `createWordDocument()` when you click the button.

When you click the button, the Word document is generated and downloaded.

## Prerequisites

Install the following software:

- Node.js

## Installation

Install the Syncfusion JavaScript Word Library package:

```bash
npm install @syncfusion/ej2-docx
```

## Running the Application

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Vite starts the development server and opens the sample in your browser.

Click **Generate Word** to create and download the Word document.

## Additional Resources

### Documentation

[JavaScript Word Library Documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)

### Product Page

[JavaScript Word Library Product Page](https://www.syncfusion.com/document-sdk/javascript-word-library)
