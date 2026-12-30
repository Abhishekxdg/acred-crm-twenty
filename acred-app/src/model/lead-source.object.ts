// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "2a21c638-0c51-4859-a0b2-833f6f78927b", nameSingular: "leadSource", namePlural: "leadSources", labelSingular: "Source", labelPlural: "Sources", icon: "IconPlugConnected", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "A switch, not a rule. Turn one on or off without a rebuild.",
  fields: [
    { universalIdentifier: "af8a74f9-5ada-4e30-a86d-49c43d781ae5", type: FieldType.BOOLEAN, name: "isOn", label: "On", defaultValue: false },
    { universalIdentifier: "9017ef01-15ce-462b-ab7f-22419be91c5f", type: FieldType.SELECT, name: "platform", label: "Platform", options: [{"value":"META","label":"Meta","position":0,"color":"sky"},{"value":"NINETY_NINE_ACRES","label":"99acres","position":1,"color":"orange"},{"value":"GOOGLE","label":"Google","position":2,"color":"green"},{"value":"OTHER","label":"Other","position":3,"color":"gray"}], defaultValue: "'OTHER'" },
    { universalIdentifier: "7ffc0f6e-d55e-4139-a7db-490a836d1f03", type: FieldType.TEXT, name: "endpointKey", label: "Endpoint key", isAuditLogged: false },
    { universalIdentifier: "c6e99cd5-3ba7-4e8f-ad43-bbaf51f5e551", type: FieldType.RAW_JSON, name: "fieldMapping", label: "Field mapping" },
    { universalIdentifier: "365f3a67-b13d-44ff-a247-f63941bebc7d", type: FieldType.ARRAY, name: "tags", label: "Tags" },
    { universalIdentifier: "1f06730a-ff53-46bd-ae27-faebb1bf5bff", type: FieldType.TEXT, name: "agency", label: "Agency" },
    { universalIdentifier: "7b13a03b-6a4d-48d1-a41b-6f4ce176b429", type: FieldType.TEXT, name: "adAccount", label: "Ad account" },
    { universalIdentifier: "504ebac2-2985-48c4-a754-ce235d6c2500", type: FieldType.TEXT, name: "dataset", label: "Dataset" },
    { universalIdentifier: "172b529c-bf06-47ae-abb7-c2c725b19e62", type: FieldType.SELECT, name: "stageToOptimise", label: "Stage to optimise", options: [{"value":"LEAD","label":"Lead","position":0,"color":"gray"},{"value":"INTERESTED","label":"Interested","position":1,"color":"sky"},{"value":"MEETING","label":"Meeting","position":2,"color":"purple"},{"value":"DECISION","label":"Decision","position":3,"color":"orange"},{"value":"BOOKED","label":"Booked","position":4,"color":"green"}] },
    { universalIdentifier: "ffb59476-2583-425d-a0a2-82d36935f17f", type: FieldType.SELECT, name: "feedbackStatus", label: "Feedback", options: [{"value":"NOT_CONNECTED","label":"Not connected","position":0,"color":"gray"},{"value":"WORKING","label":"Feedback working","position":1,"color":"green"},{"value":"BLOCKED","label":"Feedback blocked","position":2,"color":"red"}], defaultValue: "'NOT_CONNECTED'" },
  ],
});
