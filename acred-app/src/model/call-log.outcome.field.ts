// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "5be42bdf-d07b-4c0d-a53f-ca9797c6044f", objectUniversalIdentifier: "40cc18bd-77a9-4c7c-a98a-1ea0f76eca4d", type: FieldType.RELATION, name: "outcome", label: "Outcome", relationTargetObjectMetadataUniversalIdentifier: "2b14a72f-ee92-4659-aa1b-3a9d66dfdede", relationTargetFieldMetadataUniversalIdentifier: "4fe7aa69-597c-4b0c-ab7e-830357a1b492", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
