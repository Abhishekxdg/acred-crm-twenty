// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "a6085b24-2be5-42ef-a2ad-f89cc6c8d77d", objectUniversalIdentifier: "da172501-55a0-4c12-af59-38fc7d676234", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "a6fd79ad-8082-4cd8-ada5-075dccd7c4ae", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
