// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "95546ef1-741a-4d41-a428-9e1c6fc564a8", objectUniversalIdentifier: "e91d65a3-d29e-4e07-abbd-d0e1f457a117", type: FieldType.RELATION, name: "reason", label: "Reason", relationTargetObjectMetadataUniversalIdentifier: "6ca512c2-9725-4ad6-a29f-dcaf0d74fbe2", relationTargetFieldMetadataUniversalIdentifier: "33c2978f-3e72-482e-a3fe-9078812213ba", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
