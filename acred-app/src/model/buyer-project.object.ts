// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "e91d65a3-d29e-4e07-abbd-d0e1f457a117", nameSingular: "buyerProject", namePlural: "buyerProjects", labelSingular: "Buyer and project", labelPlural: "Pipeline", icon: "IconArrowsJoin", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "One buyer on one project. Stage, registration and brokerage sit here.",
  fields: [
    { universalIdentifier: "d9fe2b9e-c458-454c-a00e-05c6ccc6cfae", type: FieldType.SELECT, name: "stage", label: "Stage", options: [{"value":"LEAD","label":"Lead","position":0,"color":"gray"},{"value":"INTERESTED","label":"Interested","position":1,"color":"sky"},{"value":"MEETING","label":"Meeting","position":2,"color":"purple"},{"value":"DECISION","label":"Decision","position":3,"color":"orange"},{"value":"BOOKED","label":"Booked","position":4,"color":"green"}], defaultValue: "'LEAD'" },
    { universalIdentifier: "e49a4618-b67c-4ebb-ae03-53fb2a3c1909", type: FieldType.TEXT, name: "stageSkipReason", label: "Reason for a skipped stage" },
    { universalIdentifier: "d4fb2451-4454-4e80-af7a-4304ee424851", type: FieldType.SELECT, name: "registrationStatus", label: "Registration", options: [{"value":"NONE","label":"Not registered","position":0,"color":"gray"},{"value":"WAITING","label":"Waiting for approval","position":1,"color":"orange"},{"value":"SENT","label":"Sent to developer","position":2,"color":"sky"},{"value":"VALID","label":"Valid","position":3,"color":"green"},{"value":"EXPIRED","label":"Expired","position":4,"color":"red"}], defaultValue: "'NONE'" },
    { universalIdentifier: "608827b1-f38c-46c4-a4d5-1718442b1b41", type: FieldType.DATE, name: "registrationValidTill", label: "Registration valid till" },
    { universalIdentifier: "a1d80c69-0f76-47cf-a328-e849cef4985f", type: FieldType.SELECT, name: "shortlist", label: "Shortlist", options: [{"value":"NONE","label":"Not yet","position":0,"color":"gray"},{"value":"PICKED","label":"Shortlisted","position":1,"color":"sky"},{"value":"SEEN","label":"Seen","position":2,"color":"green"},{"value":"REJECTED","label":"Rejected","position":3,"color":"red"}], defaultValue: "'NONE'" },
    { universalIdentifier: "ff020061-702c-4cec-a644-3bc9c41e2248", type: FieldType.SELECT, name: "reaction", label: "Reaction", options: [{"value":"UNKNOWN","label":"Unknown","position":0,"color":"gray"},{"value":"LIKED","label":"Liked it","position":1,"color":"green"},{"value":"UNSURE","label":"Not sure","position":2,"color":"orange"},{"value":"DISLIKED","label":"Did not like it","position":3,"color":"red"}], defaultValue: "'UNKNOWN'" },
    { universalIdentifier: "18d842f6-4ff8-46ae-af2c-cdc790639018", type: FieldType.TEXT, name: "objections", label: "Objections" },
    { universalIdentifier: "c008b265-77b8-4381-a511-de0b7789fc48", type: FieldType.SELECT, name: "decision", label: "Decision", options: [{"value":"OPEN","label":"Open","position":0,"color":"gray"},{"value":"THINKING","label":"Thinking","position":1,"color":"orange"},{"value":"ANOTHER_PROJECT","label":"Another project","position":2,"color":"sky"},{"value":"DROPPED","label":"Dropped","position":3,"color":"red"},{"value":"BOOKED","label":"Booked","position":4,"color":"green"}], defaultValue: "'OPEN'" },
    { universalIdentifier: "01eefcd1-3cdf-437a-a5cc-2944df351572", type: FieldType.TEXT, name: "negotiation", label: "Negotiation" },
  ],
});
