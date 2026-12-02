import { ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let listStyle = document.addListStyle(ListType.Bulleted, 'UserDefinedList');
  let levelOne = listStyle.levels.getItem(0);
  levelOne.patternType = ListPatternType.Bullet;
  levelOne.bulletCharacter = '*';
  let levelTwo = listStyle.levels.getItem(1);
  levelTwo.patternType = ListPatternType.Bullet;
  levelTwo.bulletCharacter = '\u00A9';
  levelTwo.characterFormat.fontName = 'Wingdings';
  let levelThree = listStyle.levels.getItem(2);
  levelThree.patternType = ListPatternType.Bullet;
  levelThree.bulletCharacter = '\u0076';
  levelThree.characterFormat.fontName = 'Wingdings';
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  paragraph.appendText('User defined list - Level 0');
  paragraph.listFormat.applyStyle('UserDefinedList');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('User defined list - Level 1');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  paragraph = section.body.appendParagraph();
  paragraph.appendText('User defined list - Level 2');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  document.save('Output.docx');
});
