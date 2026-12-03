import { FollowCharacterType, ListPatternType, ListType, WordDocument } from '@syncfusion/ej2-docx';

document.getElementById('generateBtn')?.addEventListener('click', async () => {
  
  let document = WordDocument.create();
  let listStyle = document.addListStyle(ListType.Numbered, 'UserDefinedList');
  let levelOne = listStyle.levels.getItem(0);
  levelOne.followCharacter = FollowCharacterType.Nothing;
  levelOne.patternType = ListPatternType.Arabic;
  let levelTwo = listStyle.levels.getItem(1);
  levelTwo.followCharacter = FollowCharacterType.Nothing;
  levelTwo.numberPrefix = '\u0000.';
  levelTwo.patternType = ListPatternType.Arabic;
  let levelThree = listStyle.levels.getItem(2);
  levelThree.followCharacter = FollowCharacterType.Nothing;
  levelThree.numberPrefix = '\u0000.\u0001.';
  levelThree.patternType = ListPatternType.Arabic;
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
