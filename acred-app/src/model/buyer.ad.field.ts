// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "d00e5b87-6d8a-44de-a746-2f390f0a81b2", objectUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", type: FieldType.RELATION, name: "ad", label: "Ad", relationTargetObjectMetadataUniversalIdentifier: "da172501-55a0-4c12-af59-38fc7d676234", relationTargetFieldMetadataUniversalIdentifier: "05cb8b8a-5354-4d3f-a563-80e5d5b21f8d", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
