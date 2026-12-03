import { FollowCharacterType, ListNumberAlignment, ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let listStyle = document.addListStyle(ListType.Numbered, 'UserDefinedList');
  let levelOne = listStyle.levels.getItem(0);
  levelOne.followCharacter = FollowCharacterType.Tab;
  levelOne.numberPrefix = '(';
  levelOne.numberSuffix = ')';
  levelOne.patternType = ListPatternType.RomanLow;
  levelOne.startAt = 1;
  levelOne.tabSpaceAfter = 5;
  levelOne.numberAlignment = ListNumberAlignment.Center;
  
  let levelTwo = listStyle.levels.getItem(1);
  levelTwo.followCharacter = FollowCharacterType.Tab;
  levelTwo.numberSuffix = '}';
  levelTwo.patternType = ListPatternType.LetterLow;
  levelTwo.startAt = 2;
  
  let section = document.sections[0];
  let paragraph = section.body.paragraphs[0];
  paragraph.appendText('User defined list - Level 0');
  paragraph.listFormat.applyStyle('UserDefinedList');
  paragraph = section.body.appendParagraph();
  paragraph.appendText('User defined list - Level 1');
  paragraph.listFormat.continueListNumbering();
  paragraph.listFormat.increaseIndentLevel();
  document.save('Output.docx');
});
