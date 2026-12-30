// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "bf38e432-f1d2-458e-a807-70e8bcbe8900", objectUniversalIdentifier: "cacc2621-89e5-4471-aec9-40b36d5801af", type: FieldType.RELATION, name: "sender", label: "Sent by", relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, relationTargetFieldMetadataUniversalIdentifier: "1659aa02-d527-448c-a2c5-b5574c79be9f", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
