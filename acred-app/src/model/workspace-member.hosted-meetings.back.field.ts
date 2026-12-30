// Written by model.mjs. Change it there.
import { FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "24201cec-0b7c-4c6a-a681-600ab0d07176", objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, type: FieldType.RELATION, name: "hostedMeetings", label: "Meetings hosted", relationTargetObjectMetadataUniversalIdentifier: "88b01fbb-3646-4c60-ab39-5bbfbb47d946", relationTargetFieldMetadataUniversalIdentifier: "2eb74a57-6cea-49d6-ae18-5e7bf14c0355", universalSettings: { relationType: RelationType.ONE_TO_MANY } });
