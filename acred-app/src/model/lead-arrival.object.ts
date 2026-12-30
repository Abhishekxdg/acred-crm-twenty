// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "9611fb0c-8704-42ed-aaff-3b8264a8e880", nameSingular: "leadArrival", namePlural: "leadArrivals", labelSingular: "Lead arrival", labelPlural: "Lead arrivals", icon: "IconInbox", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "The form exactly as it came, kept so events can be matched back.",
  fields: [
    { universalIdentifier: "01b5b516-667b-406c-ac1d-0e4b16b5661b", type: FieldType.DATE_TIME, name: "arrivedAt", label: "Arrived" },
    { universalIdentifier: "49521913-3df1-4f76-af15-291cecc80359", type: FieldType.TEXT, name: "metaLeadId", label: "Meta lead ID" },
    { universalIdentifier: "e45ae2f2-562e-4709-ab74-0154677cdfe1", type: FieldType.TEXT, name: "googleClickId", label: "Google click ID" },
    { universalIdentifier: "87c9b1fc-10ef-4cdb-ae5f-90b397237812", type: FieldType.TEXT, name: "platformAdId", label: "Ad ID as sent" },
    { universalIdentifier: "41e8beeb-49e2-4419-a785-1d5b573be902", type: FieldType.RAW_JSON, name: "formAnswers", label: "Form answers", isAuditLogged: false },
    { universalIdentifier: "8355bb45-4c61-44f8-adf8-4f7de56e1f8b", type: FieldType.SELECT, name: "result", label: "Result", options: [{"value":"NEW","label":"New buyer","position":0,"color":"green"},{"value":"REPEAT","label":"Repeat","position":1,"color":"purple"},{"value":"INVALID","label":"Invalid number","position":2,"color":"red"},{"value":"REVIEW","label":"To review","position":3,"color":"orange"}] },
  ],
});
