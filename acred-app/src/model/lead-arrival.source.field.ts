// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "3b71f4cc-3c9a-400f-a230-e82c340e1c33", objectUniversalIdentifier: "9611fb0c-8704-42ed-aaff-3b8264a8e880", type: FieldType.RELATION, name: "source", label: "Source", relationTargetObjectMetadataUniversalIdentifier: "2a21c638-0c51-4859-a0b2-833f6f78927b", relationTargetFieldMetadataUniversalIdentifier: "9ad24c69-6b7e-45dd-a6fd-6f717bcb962f", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
