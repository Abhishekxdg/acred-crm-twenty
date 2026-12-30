// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "6ca512c2-9725-4ad6-a29f-dcaf0d74fbe2", nameSingular: "reason", namePlural: "reasons", labelSingular: "Reason", labelPlural: "Reasons", icon: "IconMessageQuestion", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Reason lists for closing, nurture and junk.",
  fields: [
    { universalIdentifier: "1a8a5da1-e5a0-4406-a1d3-9c91cf6cb6dc", type: FieldType.MULTI_SELECT, name: "lists", label: "Used for", options: [{"value":"NOT_INTERESTED","label":"Not interested","position":0,"color":"gray"},{"value":"BOUGHT","label":"Bought elsewhere","position":1,"color":"gray"},{"value":"CLOSED","label":"Closed","position":2,"color":"gray"},{"value":"DROPPED","label":"Dropped","position":3,"color":"gray"},{"value":"JUNK","label":"Junk","position":4,"color":"gray"}] },
    { universalIdentifier: "0b5fc836-3c7d-4fa1-ae03-884bb946ab82", type: FieldType.BOOLEAN, name: "isOn", label: "On", defaultValue: true },
  ],
});
