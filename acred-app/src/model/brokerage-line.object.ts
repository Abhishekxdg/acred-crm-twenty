// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "b112e2a2-0a56-44c5-ab70-e9390af180b4", nameSingular: "brokerageLine", namePlural: "brokerageLines", labelSingular: "Brokerage line", labelPlural: "Brokerage", icon: "IconCoinRupee", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Draft in the brief, waiting for approval. What a developer owes ACRED, from expected to received.",
  fields: [
    { universalIdentifier: "49aef35a-32f6-46aa-a512-3097d95f6d2d", type: FieldType.CURRENCY, name: "expected", label: "Expected" },
    { universalIdentifier: "1efe48f0-22f7-483d-aab3-3cca85c42462", type: FieldType.CURRENCY, name: "received", label: "Received" },
    { universalIdentifier: "94b69ae2-6700-4be9-ad9d-3ffb10b5eaec", type: FieldType.SELECT, name: "dueAt", label: "Falls due at", options: [{"value":"AGREEMENT","label":"Agreement signed","position":0,"color":"sky"},{"value":"LOAN","label":"Loan sanctioned","position":1,"color":"purple"},{"value":"REGISTRATION","label":"Registration done","position":2,"color":"green"}] },
    { universalIdentifier: "3e0a9472-d9d6-4ab4-a36e-d4d83dfa896e", type: FieldType.DATE, name: "dueOn", label: "Due on" },
    { universalIdentifier: "1093981f-492b-43b3-aac8-6a16ec3e9558", type: FieldType.DATE, name: "receivedOn", label: "Received on" },
    { universalIdentifier: "c9963492-e938-4d0f-a6d6-9c96d1c60ccb", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"EXPECTED","label":"Expected","position":0,"color":"gray"},{"value":"INVOICED","label":"Invoiced","position":1,"color":"sky"},{"value":"RECEIVED","label":"Received","position":2,"color":"green"},{"value":"SHORT_PAID","label":"Short-paid","position":3,"color":"orange"},{"value":"OVERDUE","label":"Overdue","position":4,"color":"red"},{"value":"VOID","label":"Void","position":5,"color":"gray"},{"value":"AT_RISK","label":"At risk","position":6,"color":"orange"}], defaultValue: "'EXPECTED'" },
  ],
});
