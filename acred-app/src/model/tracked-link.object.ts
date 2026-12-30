// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "e9112973-a95b-4247-a2f3-95edaeb21edb", nameSingular: "trackedLink", namePlural: "trackedLinks", labelSingular: "Tracked link", labelPlural: "Tracked links", icon: "IconLink", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "One per buyer. A random token, never personal data, in the address.",
  fields: [
    { universalIdentifier: "91cd2df5-a998-4432-a7c8-9df5d0d5cb27", type: FieldType.TEXT, name: "token", label: "Token", isUnique: true },
    { universalIdentifier: "3ee62f7b-671b-4566-a450-1a23784910be", type: FieldType.NUMBER, name: "pageVersion", label: "Page version sent", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "ad4d759e-04a2-42e8-a524-9b472f667d32", type: FieldType.DATE_TIME, name: "sentAt", label: "Sent" },
    { universalIdentifier: "9701fa25-f21b-4caf-ad66-fa28b6f65d9d", type: FieldType.DATE_TIME, name: "lastSeenAt", label: "Last real interaction" },
    { universalIdentifier: "c150babd-e6ea-4ac7-a92f-76882703c9fe", type: FieldType.NUMBER, name: "interactions", label: "Real interactions", defaultValue: 0, universalSettings: {"dataType":"int","decimals":0} },
  ],
});
