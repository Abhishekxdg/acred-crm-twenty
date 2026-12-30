// Written by model.mjs. Change it there.
import { FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "1659aa02-d527-448c-a2c5-b5574c79be9f", objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, type: FieldType.RELATION, name: "sentMessages", label: "Messages sent", relationTargetObjectMetadataUniversalIdentifier: "cacc2621-89e5-4471-aec9-40b36d5801af", relationTargetFieldMetadataUniversalIdentifier: "bf38e432-f1d2-458e-a807-70e8bcbe8900", universalSettings: { relationType: RelationType.ONE_TO_MANY } });
