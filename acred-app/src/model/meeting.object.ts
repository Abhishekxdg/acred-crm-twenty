// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "88b01fbb-3646-4c60-ab39-5bbfbb47d946", nameSingular: "meeting", namePlural: "meetings", labelSingular: "Meeting", labelPlural: "Meetings", icon: "IconCalendarEvent", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Draft in the brief, waiting for approval. A site visit belongs to a buyer and a project; face to face belongs to the buyer.",
  fields: [
    { universalIdentifier: "33c328a1-3809-4aa5-a841-7db9b1b74cc2", type: FieldType.SELECT, name: "kind", label: "Kind", options: [{"value":"SITE_VISIT","label":"Site visit","position":0,"color":"orange"},{"value":"F2F","label":"Face to face","position":1,"color":"sky"}], defaultValue: "'SITE_VISIT'" },
    { universalIdentifier: "43e2bbda-d5fb-4346-a851-a62c15f077a5", type: FieldType.DATE_TIME, name: "startsAt", label: "When" },
    { universalIdentifier: "34e70e5c-b480-4a48-a6da-16232d5a8427", type: FieldType.TEXT, name: "place", label: "Place" },
    { universalIdentifier: "f920edc9-d94d-401c-a876-bab53a9ffc7a", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"BOOKED","label":"Booked","position":0,"color":"sky"},{"value":"DONE","label":"Visited or met","position":1,"color":"green"},{"value":"NO_SHOW","label":"No-show","position":2,"color":"red"},{"value":"RESCHEDULED","label":"Rescheduled","position":3,"color":"orange"}], defaultValue: "'BOOKED'" },
    { universalIdentifier: "77848776-e828-4879-a6e7-eb4d91b37f23", type: FieldType.SELECT, name: "reaction", label: "Reaction", options: [{"value":"UNKNOWN","label":"Unknown","position":0,"color":"gray"},{"value":"LIKED","label":"Liked it","position":1,"color":"green"},{"value":"UNSURE","label":"Not sure","position":2,"color":"orange"},{"value":"DISLIKED","label":"Did not like it","position":3,"color":"red"}], defaultValue: "'UNKNOWN'" },
    { universalIdentifier: "976f36b6-de3f-482a-a31c-a797eaf28873", type: FieldType.MULTI_SELECT, name: "ready", label: "Ready for the day", options: [{"value":"DIRECTIONS","label":"Directions sent","position":0,"color":"sky"},{"value":"DEVELOPER_TOLD","label":"Developer contact told","position":1,"color":"sky"},{"value":"PLANS","label":"Unit plans ready","position":2,"color":"sky"},{"value":"MONEY_VIEW","label":"Money view ready","position":3,"color":"sky"},{"value":"SHORTLIST","label":"Shortlist and compare ready","position":4,"color":"purple"},{"value":"DOCUMENTS","label":"Documents list ready","position":5,"color":"purple"}] },
  ],
});
