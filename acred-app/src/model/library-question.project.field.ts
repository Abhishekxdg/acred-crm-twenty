// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "54ab3700-c7f2-46ba-a6be-81f74d51ec03", objectUniversalIdentifier: "9e29dc5c-a179-4f75-a158-673cbac246e2", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "7ec76cf9-8407-4b16-afb3-6ba9b3804bc5", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
