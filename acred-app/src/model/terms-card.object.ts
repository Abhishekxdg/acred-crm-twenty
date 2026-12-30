// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "17aacd85-9122-4354-ae5a-66aee5f3553c", nameSingular: "termsCard", namePlural: "termsCards", labelSingular: "Terms card", labelPlural: "Terms cards", icon: "IconFileCertificate", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Admin and Pre-sales only. Never shown to a buyer.",
  fields: [
    { universalIdentifier: "1f6e09b8-8960-4af8-ac20-897e6a6c2e0b", type: FieldType.NUMBER, name: "brokeragePercent", label: "Brokerage %", universalSettings: {"dataType":"float","decimals":3} },
    { universalIdentifier: "8f40acfb-204f-430c-a8b4-1799e71d131d", type: FieldType.TEXT, name: "brokerageTerms", label: "Brokerage terms", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "8bc73608-ec35-4555-a4e0-a0f9e55c96e4", type: FieldType.MULTI_SELECT, name: "dueAt", label: "Falls due at", options: [{"value":"AGREEMENT","label":"Agreement signed","position":0,"color":"sky"},{"value":"LOAN","label":"Loan sanctioned","position":1,"color":"purple"},{"value":"REGISTRATION","label":"Registration done","position":2,"color":"green"}] },
    { universalIdentifier: "1f9001df-8fc3-4168-a630-60fc2fd53cb7", type: FieldType.NUMBER, name: "payoutDays", label: "Payout days", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "f5da7212-8322-47ec-a708-24ff28a7d0c1", type: FieldType.NUMBER, name: "registrationDays", label: "Registration valid for (days)", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "623545e2-21c7-445e-a828-7d0ef195ee1f", type: FieldType.TEXT, name: "registrationMethod", label: "How registration is done", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "61fadeb2-6b7e-4452-a4bf-c1f77a09fe9c", type: FieldType.TEXT, name: "contactName", label: "Point of contact" },
    { universalIdentifier: "22fb5601-fd4a-4b50-a79a-2114c7596f74", type: FieldType.DATE, name: "checkedOn", label: "Checked on" },
  ],
});
