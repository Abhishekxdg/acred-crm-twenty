// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "0be600a6-0efe-4983-aafb-c5d5d672b275", nameSingular: "developer", namePlural: "developers", labelSingular: "Developer", labelPlural: "Developers", icon: "IconCrane", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Who builds, and who to speak to there.",
  fields: [
    { universalIdentifier: "987ab0f6-7e31-4701-a073-09b641d94d78", type: FieldType.TEXT, name: "contactName", label: "Point of contact" },
    { universalIdentifier: "308a857f-8a6d-47bf-af51-76ae27448bd9", type: FieldType.PHONES, name: "contactPhone", label: "Contact phone" },
    { universalIdentifier: "f9327b1b-ba27-4fa7-a01c-3139230f4a7b", type: FieldType.TEXT, name: "salesRmName", label: "Sales RM" },
    { universalIdentifier: "752c417f-f9b0-41e9-a72d-b6899905f88e", type: FieldType.PHONES, name: "salesRmPhone", label: "Sales RM phone" },
    { universalIdentifier: "bd8d3b2d-92d1-4530-adba-a0b10df9021a", type: FieldType.TEXT, name: "accountsName", label: "Accounts contact" },
    { universalIdentifier: "0106bc52-b0b3-45cb-af7c-7c59682620ed", type: FieldType.PHONES, name: "accountsPhone", label: "Accounts phone" },
  ],
});
