// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "cced29ab-d5f9-450d-a052-e39c227b75f2", objectUniversalIdentifier: "cacc2621-89e5-4471-aec9-40b36d5801af", type: FieldType.RELATION, name: "buyer", label: "Buyer", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "ebc8b588-6d4c-411b-a4ae-71f93a49f1db", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
