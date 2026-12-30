// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "9d41de9c-60b0-420d-a1e8-95bb48e2500f", objectUniversalIdentifier: "88b01fbb-3646-4c60-ab39-5bbfbb47d946", type: FieldType.RELATION, name: "buyer", label: "Buyer", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "a97ec367-3a90-4138-aef2-1e7460e64bb2", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
