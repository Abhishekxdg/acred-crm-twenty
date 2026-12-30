// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "b530ae9c-3794-4e03-a7ac-564e0b1e7dc1", objectUniversalIdentifier: "9611fb0c-8704-42ed-aaff-3b8264a8e880", type: FieldType.RELATION, name: "ad", label: "Ad", relationTargetObjectMetadataUniversalIdentifier: "da172501-55a0-4c12-af59-38fc7d676234", relationTargetFieldMetadataUniversalIdentifier: "b58c02e8-bb9e-490a-acce-1bb7df5ca38a", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
