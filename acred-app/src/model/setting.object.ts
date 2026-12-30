// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "be9960b4-7b94-4e91-ad71-67ceb1db8f70", nameSingular: "setting", namePlural: "settings", labelSingular: "Setting", labelPlural: "Rules and rates", icon: "IconAdjustments", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Every number and rule Admin can change. Empty means not decided.",
  fields: [
    { universalIdentifier: "fc5b1287-2945-48ba-a340-768fb9de99c6", type: FieldType.SELECT, name: "area", label: "Area", options: [{"value":"COMPANY","label":"Company","position":0,"color":"gray"},{"value":"LEADS","label":"Lead handling","position":1,"color":"red"},{"value":"CALLING","label":"Calling","position":2,"color":"orange"},{"value":"FOLLOW_UP","label":"Follow-up","position":3,"color":"yellow"},{"value":"LEARNING","label":"Learning","position":4,"color":"purple"},{"value":"MESSAGING","label":"Messaging","position":5,"color":"green"},{"value":"NUMBERS","label":"Numbers","position":6,"color":"sky"},{"value":"BROKERAGE","label":"Brokerage","position":7,"color":"turquoise"},{"value":"AI","label":"AI","position":8,"color":"purple"}] },
    { universalIdentifier: "ec72573f-d78b-4460-a830-c2ef65e3fe5e", type: FieldType.TEXT, name: "key", label: "Key", isUnique: true },
    { universalIdentifier: "ceed6669-40ed-4d65-a827-45fbf27184e3", type: FieldType.TEXT, name: "value", label: "Value" },
    { universalIdentifier: "56961c18-81a8-4306-a997-304fc0dc80dd", type: FieldType.TEXT, name: "unit", label: "Unit" },
    { universalIdentifier: "2c055ff0-df03-456b-a9ac-58a5a583cbde", type: FieldType.TEXT, name: "help", label: "What it does" },
    { universalIdentifier: "441dfb2c-b2fb-49b8-acad-f971535481d8", type: FieldType.DATE, name: "verifiedOn", label: "Verified on" },
  ],
});
