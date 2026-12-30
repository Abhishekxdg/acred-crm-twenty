// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "5b04adab-05a3-4bc6-abf8-720ff776547b", objectUniversalIdentifier: "9e29dc5c-a179-4f75-a158-673cbac246e2", type: FieldType.RELATION, name: "buyer", label: "Asked by", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "0548c953-aa3c-4d2d-a49a-d3cb09ece4c9", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
