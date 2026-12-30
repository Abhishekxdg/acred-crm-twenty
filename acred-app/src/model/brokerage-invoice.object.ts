// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "8a8eeab5-7fab-4146-a3b7-9fb9f034f6f7", nameSingular: "brokerageInvoice", namePlural: "brokerageInvoices", labelSingular: "Invoice", labelPlural: "Invoices", icon: "IconFileInvoice", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Draft in the brief, waiting for approval. Prepared here, reviewed and sent by Pre-sales.",
  fields: [
    { universalIdentifier: "71fce2b0-fa93-481d-a8e1-e1f06a98de28", type: FieldType.CURRENCY, name: "amount", label: "Amount" },
    { universalIdentifier: "6b31e337-b4aa-4cdb-a14e-c8dcc58a5c7e", type: FieldType.CURRENCY, name: "gst", label: "GST" },
    { universalIdentifier: "d1ba6e50-79a6-4791-af4e-543f5e05c305", type: FieldType.CURRENCY, name: "tds", label: "TDS" },
    { universalIdentifier: "08f31e00-f5da-489c-a2f4-8aeac2523d57", type: FieldType.DATE, name: "sentOn", label: "Sent on" },
    { universalIdentifier: "f86e3910-216d-41e8-ac0c-581bfff3a2e2", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"DRAFT","label":"Draft","position":0,"color":"gray"},{"value":"SENT","label":"Sent","position":1,"color":"sky"},{"value":"PAID","label":"Paid","position":2,"color":"green"}], defaultValue: "'DRAFT'" },
    { universalIdentifier: "a10c52c6-e537-4986-a689-fd4d65adfde4", type: FieldType.FILES, name: "document", label: "Document", universalSettings: { maxNumberOfValues: 3 } },
  ],
});
