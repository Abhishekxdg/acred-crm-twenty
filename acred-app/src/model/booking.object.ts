// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "9dd469f1-b7cd-492c-a1e2-62cc86402add", nameSingular: "booking", namePlural: "bookings", labelSingular: "Booking", labelPlural: "Bookings", icon: "IconHomeCheck", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Draft in the brief, waiting for approval. The buyer pays the developer directly. ACRED never takes token or booking money.",
  fields: [
    { universalIdentifier: "052432b9-acd8-4f41-af8b-19168211a3fc", type: FieldType.TEXT, name: "unit", label: "Unit" },
    { universalIdentifier: "19cc739f-b2bc-435b-a560-6237b194b905", type: FieldType.CURRENCY, name: "value", label: "Value" },
    { universalIdentifier: "d808a1a5-3430-4403-a47e-fc4552719fc1", type: FieldType.DATE, name: "bookedOn", label: "Booked on" },
    { universalIdentifier: "18e5ebac-e5fb-47a0-ae07-341fc4bbf784", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"CONFIRMED","label":"Confirmed","position":0,"color":"green"},{"value":"CANCELLED","label":"Cancelled","position":1,"color":"red"}], defaultValue: "'CONFIRMED'" },
    { universalIdentifier: "e94526a1-833b-4ecd-a988-14a79b1977de", type: FieldType.DATE, name: "agreementSignedOn", label: "Agreement signed" },
    { universalIdentifier: "a63ce4e3-748f-439c-a54a-3c54eb8eedcb", type: FieldType.DATE, name: "loanSanctionedOn", label: "Loan sanctioned" },
    { universalIdentifier: "697b6dbf-befb-4a7a-a167-d1ed0c2f1419", type: FieldType.DATE, name: "registrationDoneOn", label: "Registration done" },
    { universalIdentifier: "2193ed02-d251-471d-a906-7fc3e48288db", type: FieldType.FILES, name: "proof", label: "Developer’s confirmation", universalSettings: { maxNumberOfValues: 5 } },
  ],
});
