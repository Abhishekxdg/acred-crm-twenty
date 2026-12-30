// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "caa5970a-36ff-4f6e-a79f-9ae624fb1573", objectUniversalIdentifier: "88b01fbb-3646-4c60-ab39-5bbfbb47d946", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "dc4157a6-fc9a-47d8-a2cb-0eb8d818f06b", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
