import { ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let listStyle = document.addListStyle(ListType.Numbered, 'CardinalText');
  let levelOne = listStyle.levels.getItem(0);
  levelOne.patternType = ListPatternType.CardinalText;
  levelOne.startAt = 1;
  
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  paragraph.appendText('List pattern Cardinal Text');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 1');
  paragraph.listFormat.applyStyle('CardinalText');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 2');
  paragraph.listFormat.applyStyle('CardinalText');
  paragraph.listFormat.continueListNumbering();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 3');
  paragraph.listFormat.applyStyle('CardinalText');
  paragraph.listFormat.continueListNumbering();
  section.body.appendParagraph();
  
  listStyle = document.addListStyle(ListType.Numbered, 'HindiLetter1');
  levelOne = listStyle.levels.getItem(0);
  levelOne.patternType = ListPatternType.HindiLetter1;
  levelOne.startAt = 1;
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List pattern Hindi Letter');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 1');
  paragraph.listFormat.applyStyle('HindiLetter1');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 2');
  paragraph.listFormat.applyStyle('HindiLetter1');
  paragraph.listFormat.continueListNumbering();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 3');
  paragraph.listFormat.applyStyle('HindiLetter1');
  paragraph.listFormat.continueListNumbering();
  section.body.appendParagraph();
  
  listStyle = document.addListStyle(ListType.Numbered, 'Hebrew1');
  levelOne = listStyle.levels.getItem(0);
  levelOne.patternType = ListPatternType.Hebrew1;
  levelOne.startAt = 1;
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List pattern Hebrew');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 1');
  paragraph.listFormat.applyStyle('Hebrew1');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 2');
  paragraph.listFormat.applyStyle('Hebrew1');
  paragraph.listFormat.continueListNumbering();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('List item 3');
  paragraph.listFormat.applyStyle('Hebrew1');
  paragraph.listFormat.continueListNumbering();
  document.save('Output.docx');
});
