// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "e57b8aab-eaf7-4b21-a505-082e6e01560b", objectUniversalIdentifier: "cacc2621-89e5-4471-aec9-40b36d5801af", type: FieldType.RELATION, name: "template", label: "Template", relationTargetObjectMetadataUniversalIdentifier: "b159c236-537d-4b13-a147-0c6cb90e71ed", relationTargetFieldMetadataUniversalIdentifier: "8fa4b9db-da52-4c86-a2bd-5e9a673d858c", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
