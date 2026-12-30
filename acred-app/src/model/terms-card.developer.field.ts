// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "4a46aee5-c5e3-4153-a2dd-3cd8c2dd5edc", objectUniversalIdentifier: "17aacd85-9122-4354-ae5a-66aee5f3553c", type: FieldType.RELATION, name: "developer", label: "Developer", relationTargetObjectMetadataUniversalIdentifier: "0be600a6-0efe-4983-aafb-c5d5d672b275", relationTargetFieldMetadataUniversalIdentifier: "183e74f2-a873-46d9-abff-ff1bcd4738ef", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
