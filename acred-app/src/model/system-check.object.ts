// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "13cd9ae0-80eb-413e-a4b0-a46a510a64e9", nameSingular: "systemCheck", namePlural: "systemChecks", labelSingular: "System", labelPlural: "Systems", icon: "IconActivityHeartbeat", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "WhatsApp, AI, Meta, calling and email: working or not.",
  fields: [
    { universalIdentifier: "9e0b1ad3-c524-4d31-a483-ff10b8d095da", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"NOT_CONNECTED","label":"Not connected","position":0,"color":"gray"},{"value":"WORKING","label":"Working","position":1,"color":"green"},{"value":"FAILING","label":"Failing","position":2,"color":"red"}], defaultValue: "'NOT_CONNECTED'" },
    { universalIdentifier: "d645bca9-fb09-4fd7-acff-23d3eefd0b26", type: FieldType.TEXT, name: "detail", label: "Detail" },
    { universalIdentifier: "a6a05243-4759-459c-a643-b441c1d91e0e", type: FieldType.DATE_TIME, name: "checkedAt", label: "Checked" },
  ],
});
