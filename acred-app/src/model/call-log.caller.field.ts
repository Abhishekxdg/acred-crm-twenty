// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "3752882d-564b-457c-ad1e-ebad172e1847", objectUniversalIdentifier: "40cc18bd-77a9-4c7c-a98a-1ea0f76eca4d", type: FieldType.RELATION, name: "caller", label: "Caller", relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, relationTargetFieldMetadataUniversalIdentifier: "793c04b5-681b-43c0-abee-5f2bdff3c5b9", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
