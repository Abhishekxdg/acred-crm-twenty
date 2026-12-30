// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "40cc18bd-77a9-4c7c-a98a-1ea0f76eca4d", nameSingular: "callLog", namePlural: "callLogs", labelSingular: "Call", labelPlural: "Calls", icon: "IconPhoneCall", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Every call, its outcome and the next date.",
  fields: [
    { universalIdentifier: "adfaeb1d-efdd-4f99-ab45-3f7f68566439", type: FieldType.DATE_TIME, name: "calledAt", label: "Called" },
    { universalIdentifier: "59bd60b0-659f-42c4-a347-74730cfe8030", type: FieldType.DATE_TIME, name: "nextCallAt", label: "Next date" },
    { universalIdentifier: "24d963fe-75dd-40d7-a049-e9443796df14", type: FieldType.NUMBER, name: "tryNumber", label: "Try number", universalSettings: {"dataType":"int","decimals":0} },
  ],
});
