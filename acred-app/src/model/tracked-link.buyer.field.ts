// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "6eccdcc4-9c6c-4859-ac7d-f7e65866a9b8", objectUniversalIdentifier: "e9112973-a95b-4247-a2f3-95edaeb21edb", type: FieldType.RELATION, name: "buyer", label: "Buyer", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "f4e20153-47c9-4460-a156-a1becbe210e9", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
