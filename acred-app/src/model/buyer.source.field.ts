// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "27775a1c-b39b-4474-a4eb-454d5ebc4cdb", objectUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", type: FieldType.RELATION, name: "source", label: "Source", relationTargetObjectMetadataUniversalIdentifier: "2a21c638-0c51-4859-a0b2-833f6f78927b", relationTargetFieldMetadataUniversalIdentifier: "1f3932c2-d403-4611-ad9c-3cf92e3e9ee1", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
