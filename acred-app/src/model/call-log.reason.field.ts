// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "d78003f5-9eab-42b1-ab5d-ccf5b6b9e543", objectUniversalIdentifier: "40cc18bd-77a9-4c7c-a98a-1ea0f76eca4d", type: FieldType.RELATION, name: "reason", label: "Reason", relationTargetObjectMetadataUniversalIdentifier: "6ca512c2-9725-4ad6-a29f-dcaf0d74fbe2", relationTargetFieldMetadataUniversalIdentifier: "d9a89cb5-a82c-4de4-a233-74d2ae0fd17e", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
