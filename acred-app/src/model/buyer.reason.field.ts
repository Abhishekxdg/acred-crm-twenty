// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "90636014-c6dc-4f64-ae77-419d98630e3f", objectUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", type: FieldType.RELATION, name: "reason", label: "Final reason", relationTargetObjectMetadataUniversalIdentifier: "6ca512c2-9725-4ad6-a29f-dcaf0d74fbe2", relationTargetFieldMetadataUniversalIdentifier: "08501f03-c81d-4432-a485-f0770c116c97", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
