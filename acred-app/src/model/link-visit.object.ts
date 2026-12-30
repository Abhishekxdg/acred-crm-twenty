// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "7d9014c3-6c49-4c91-a87f-04b91ad84cc1", nameSingular: "linkVisit", namePlural: "linkVisits", labelSingular: "Link interaction", labelPlural: "Link interactions", icon: "IconHandClick", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Real interactions only, never scanner or preview opens.",
  fields: [
    { universalIdentifier: "6a2c6d5a-4e65-49f2-a969-05d15182e11b", type: FieldType.SELECT, name: "kind", label: "What", options: [{"value":"SCROLL","label":"Scroll","position":0,"color":"gray"},{"value":"SECTION","label":"Section tap","position":1,"color":"sky"},{"value":"BROCHURE","label":"Brochure tap","position":2,"color":"purple"},{"value":"CALLBACK","label":"Callback tap","position":3,"color":"orange"}] },
    { universalIdentifier: "87ba4189-2dfe-4f88-afdb-d566227b557b", type: FieldType.TEXT, name: "section", label: "Section" },
    { universalIdentifier: "55fd9ecc-5cb4-4ff3-a690-3fa4c7d9737d", type: FieldType.DATE_TIME, name: "happenedAt", label: "When" },
  ],
});
