// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "2b14a72f-ee92-4659-aa1b-3a9d66dfdede", nameSingular: "callOutcome", namePlural: "callOutcomes", labelSingular: "Call outcome", labelPlural: "Call outcomes", icon: "IconListCheck", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "What the caller can tap after a call, and what follows.",
  fields: [
    { universalIdentifier: "c0e8fb7b-a4bf-4542-a570-87188d51f043", type: FieldType.SELECT, name: "group", label: "Group", options: [{"value":"NOT_REACHED","label":"Not reached","position":0,"color":"gray"},{"value":"NOT_NOW","label":"Spoke · not now","position":1,"color":"orange"},{"value":"MOVING","label":"Spoke · moving","position":2,"color":"green"}] },
    { universalIdentifier: "f730138b-3910-428d-a5f3-f3501aec2de0", type: FieldType.NUMBER, name: "order", label: "Order", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "b8a4b4e1-f7ac-44dc-ac3a-d34a5f9c377e", type: FieldType.BOOLEAN, name: "countsAsTry", label: "Counts as a try", defaultValue: false },
    { universalIdentifier: "89e8154b-0802-4175-a633-9c25c65c9b6b", type: FieldType.NUMBER, name: "nextInHours", label: "Suggested next call (hours)", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "779d7f6e-477a-44bf-a9e8-785d95553f7e", type: FieldType.SELECT, name: "needsReason", label: "Asks for a reason from", options: [{"value":"NOT_INTERESTED","label":"Not interested","position":0,"color":"gray"},{"value":"BOUGHT","label":"Bought elsewhere","position":1,"color":"gray"},{"value":"CLOSED","label":"Closed","position":2,"color":"gray"}] },
    { universalIdentifier: "46987d3a-c768-4b3a-a4e5-cb7e8513058c", type: FieldType.SELECT, name: "setsStatus", label: "Moves the buyer to", options: [{"value":"TRYING","label":"Trying to reach","position":0,"color":"orange"},{"value":"TALKING","label":"In conversation","position":1,"color":"sky"},{"value":"NURTURE","label":"Nurture","position":2,"color":"purple"},{"value":"CLOSED","label":"Closed","position":3,"color":"gray"}] },
    { universalIdentifier: "54386a85-159b-4f04-a691-6171bee02a55", type: FieldType.SELECT, name: "setsFlag", label: "Flags the buyer", options: [{"value":"INVALID_NUMBER","label":"Invalid number","position":0,"color":"red"},{"value":"MAYBE_INACTIVE","label":"Number may be inactive","position":1,"color":"yellow"},{"value":"POSSIBLE_BROKER","label":"Possible broker","position":2,"color":"orange"}] },
    { universalIdentifier: "6cba1099-16c5-4628-a15e-61b8cdeea0f7", type: FieldType.SELECT, name: "opens", label: "Opens", options: [{"value":"QUALIFY","label":"Qualify","position":0,"color":"sky"},{"value":"VISIT","label":"Visit booking","position":1,"color":"orange"},{"value":"MESSAGE","label":"Message","position":2,"color":"green"}] },
    { universalIdentifier: "a4370f14-f1c3-43cf-a167-7a7e66481ec6", type: FieldType.BOOLEAN, name: "isOn", label: "On", defaultValue: true },
  ],
});
