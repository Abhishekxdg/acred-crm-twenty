// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "9e29dc5c-a179-4f75-a158-673cbac246e2", nameSingular: "libraryQuestion", namePlural: "libraryQuestions", labelSingular: "Question", labelPlural: "Questions", icon: "IconHelpCircle", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "What nobody could answer yet. Confirmed with a dated callback, then added to the library.",
  fields: [
    { universalIdentifier: "c8ca0de2-8bde-4d89-a544-917c70a82482", type: FieldType.TEXT, name: "detail", label: "Question", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "bb7fd060-4743-4900-abf2-9352d1f4422e", type: FieldType.TEXT, name: "answer", label: "Answer", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "775ea238-6b28-40a1-aa34-9723bede8b43", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"OPEN","label":"Open","position":0,"color":"red"},{"value":"ANSWERED","label":"Answered","position":1,"color":"orange"},{"value":"ADDED","label":"In the library","position":2,"color":"green"}], defaultValue: "'OPEN'" },
    { universalIdentifier: "e4c42c8e-1302-46da-a5bf-b5fd5e05ad58", type: FieldType.DATE, name: "callbackOn", label: "Call back on" },
  ],
});
