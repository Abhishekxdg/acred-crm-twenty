// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "81a9dcfc-fc32-4b43-ab39-2df7ad05e7b0", objectUniversalIdentifier: "7d9014c3-6c49-4c91-a87f-04b91ad84cc1", type: FieldType.RELATION, name: "trackedLink", label: "Tracked link", relationTargetObjectMetadataUniversalIdentifier: "e9112973-a95b-4247-a2f3-95edaeb21edb", relationTargetFieldMetadataUniversalIdentifier: "e317c024-67c2-4337-a7ba-5b7ead59512b", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
