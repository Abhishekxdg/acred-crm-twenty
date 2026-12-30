// Written by model.mjs. Change it there.
import { FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "793c04b5-681b-43c0-abee-5f2bdff3c5b9", objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, type: FieldType.RELATION, name: "callLogs", label: "Calls made", relationTargetObjectMetadataUniversalIdentifier: "40cc18bd-77a9-4c7c-a98a-1ea0f76eca4d", relationTargetFieldMetadataUniversalIdentifier: "3752882d-564b-457c-ad1e-ebad172e1847", universalSettings: { relationType: RelationType.ONE_TO_MANY } });
