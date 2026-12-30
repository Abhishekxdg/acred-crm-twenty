// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "cacc2621-89e5-4471-aec9-40b36d5801af", nameSingular: "messageLog", namePlural: "messageLogs", labelSingular: "Sent message", labelPlural: "Sent messages", icon: "IconBrandWhatsapp", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "What was sent, on which number.",
  fields: [
    { universalIdentifier: "ca888b87-51c4-46de-adfb-a59bc42e51d4", type: FieldType.SELECT, name: "lane", label: "Number", options: [{"value":"API","label":"API number","position":0,"color":"sky"},{"value":"BUSINESS_APP","label":"Business app","position":1,"color":"green"}], defaultValue: "'BUSINESS_APP'" },
    { universalIdentifier: "29785ef2-bb99-46ad-aabf-f3a7de2695e3", type: FieldType.SELECT, name: "kind", label: "Written as", options: [{"value":"TEMPLATE","label":"Template","position":0,"color":"sky"},{"value":"AI_DRAFT","label":"AI draft","position":1,"color":"purple"},{"value":"CUSTOM","label":"Custom","position":2,"color":"gray"},{"value":"REPLY","label":"Buyer reply","position":3,"color":"green"}], defaultValue: "'TEMPLATE'" },
    { universalIdentifier: "00dfd100-c2ca-47b6-ad48-9e870af7423a", type: FieldType.TEXT, name: "body", label: "Message", universalSettings: { displayedMaxRows: 5 }, isAuditLogged: false },
    { universalIdentifier: "6c7c95ad-3bf2-4eb8-aebf-083d5a76f855", type: FieldType.DATE_TIME, name: "sentAt", label: "Sent" },
  ],
});
