# Create a Word Document in a JavaScript app Using the JavaScript Word Library

This sample shows how to create a Word document with the `Syncfusion JavaScript Word Library` in a JavaScript app.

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

### index.js

The `createWordDocument()` function performs these operations:

1. Creates a Word document.
2. Configures page settings and margins.
3. Applies document and heading styles.
4. Adds formatted title and description content.
5. Creates a product overview section.
6. Inserts images into a table layout.
7. Adds product information with formatted text.
8. Saves the document as Output.docx.

### index.html

`index.html` loads the Syncfusion scripts from a CDN, and shows the description and the **Generate Word** button. `index.js` loads the two images and calls `createWordDocument()` when you click the button.

When you click the button, the Word document is generated and downloaded.

## Prerequisites

Install the following software:

- Visual Studio Code with the Live Server extension, or any static web server
- An internet connection, because the scripts load from a CDN

## Installation

The sample loads the library from the unpkg CDN, so you do not install any package. The `index.html` file references these scripts, in this order: `ej2-base`, `ej2-compression`, `ej2-office-common`, `ej2-xlsx` and `ej2-docx`.

## Running the Application

This sample needs no build step. Open `index.html` in Visual Studio Code and click **Go Live** (Live Server), or serve the folder with any static web server. Serving over HTTP is required, because the sample fetches the images with `fetch()`.

Click **Generate Word** to create and download the Word document.

## Additional Resources

### Documentation

[JavaScript Word Library Documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)

### Product Page

[JavaScript Word Library Product Page](https://www.syncfusion.com/document-sdk/javascript-word-library)
