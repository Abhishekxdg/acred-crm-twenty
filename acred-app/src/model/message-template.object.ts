// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "b159c236-537d-4b13-a147-0c6cb90e71ed", nameSingular: "messageTemplate", namePlural: "messageTemplates", labelSingular: "Message template", labelPlural: "Message templates", icon: "IconTemplate", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Saved texts. {name}, {project}, {caller}, {number}, {link} and {when} are filled in.",
  fields: [
    { universalIdentifier: "d71e54a3-d863-44f1-a122-0ccf04557d40", type: FieldType.TEXT, name: "body", label: "Text", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "68408e4d-872c-4895-a46d-40d94b7af67f", type: FieldType.SELECT, name: "lane", label: "Number", options: [{"value":"API","label":"API number","position":0,"color":"sky"},{"value":"BUSINESS_APP","label":"Business app","position":1,"color":"green"}], defaultValue: "'BUSINESS_APP'" },
    { universalIdentifier: "b0b9fc7b-49ba-4f58-a004-696f1809e31e", type: FieldType.SELECT, name: "usedFor", label: "Used for", options: [{"value":"FIRST_CONTACT","label":"First contact","position":0,"color":"sky"},{"value":"DETAILS","label":"Project details","position":1,"color":"green"},{"value":"FOLLOW_UP","label":"Follow-up","position":2,"color":"orange"},{"value":"NOT_REACHED","label":"Not reached","position":3,"color":"gray"},{"value":"VISIT_CONFIRM","label":"Visit confirmation","position":4,"color":"purple"},{"value":"VISIT_REMINDER","label":"Visit reminder","position":5,"color":"purple"},{"value":"BROKERAGE","label":"Brokerage due","position":6,"color":"turquoise"}] },
    { universalIdentifier: "d365d78f-49c9-479a-ab26-5bff866cfeec", type: FieldType.BOOLEAN, name: "isApproved", label: "Approved", defaultValue: false },
    { universalIdentifier: "b5cc617e-ae17-48ce-ada7-8e78408d4a06", type: FieldType.NUMBER, name: "order", label: "Order", universalSettings: {"dataType":"int","decimals":0} },
  ],
});
