// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "9e62fd3c-2407-45e2-aeb6-c84ebcfddfc3", objectUniversalIdentifier: "40cc18bd-77a9-4c7c-a98a-1ea0f76eca4d", type: FieldType.RELATION, name: "buyer", label: "Buyer", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "648063e9-ff44-4be3-af01-5cf5fbec42c3", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
