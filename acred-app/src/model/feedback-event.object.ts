// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "43c02593-535b-470b-add3-8b498005f163", nameSingular: "feedbackEvent", namePlural: "feedbackEvents", labelSingular: "Feedback event", labelPlural: "Feedback out", icon: "IconBroadcast", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Sent back to the platform a lead came from. Junk included.",
  fields: [
    { universalIdentifier: "ea87ecad-7ddb-4fa8-a173-6f2d56d88b8b", type: FieldType.SELECT, name: "eventName", label: "Event", options: [{"value":"RAW_LEAD","label":"Raw lead","position":0,"color":"gray"},{"value":"INTERESTED","label":"Interested","position":1,"color":"sky"},{"value":"MEETING","label":"Meeting","position":2,"color":"purple"},{"value":"DECISION","label":"Decision","position":3,"color":"orange"},{"value":"BOOKED","label":"Booked","position":4,"color":"green"}] },
    { universalIdentifier: "a7803b4c-43e0-4c96-a774-5eaadfbecba6", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"QUEUED","label":"Queued","position":0,"color":"orange"},{"value":"SENT","label":"Sent","position":1,"color":"green"},{"value":"FAILED","label":"Failed","position":2,"color":"red"}], defaultValue: "'QUEUED'" },
    { universalIdentifier: "987b4f8a-2f32-4f75-a027-15faa15e4637", type: FieldType.NUMBER, name: "attempts", label: "Attempts", defaultValue: 0, universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "76dd27ac-1061-47b8-a1a7-623b01617bd4", type: FieldType.DATE_TIME, name: "eventAt", label: "Event time" },
    { universalIdentifier: "6ac64e42-4421-4f68-a86d-24aa0822ee81", type: FieldType.DATE_TIME, name: "sentAt", label: "Sent" },
    { universalIdentifier: "1b31fc0d-bf6e-46aa-a9d2-eba5aa05e600", type: FieldType.TEXT, name: "lastError", label: "Last error" },
  ],
});
