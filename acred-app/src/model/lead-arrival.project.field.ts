// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "a8a0907e-a54c-4171-a2d9-3a88d21a79fe", objectUniversalIdentifier: "9611fb0c-8704-42ed-aaff-3b8264a8e880", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "b9ff5261-fa99-4a1a-abf1-c5e8c1612881", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
