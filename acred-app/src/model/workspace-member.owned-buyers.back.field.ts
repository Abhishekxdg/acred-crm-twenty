// Written by model.mjs. Change it there.
import { FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "0a3d553b-a8e0-4794-aad4-94b11a3e6da5", objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, type: FieldType.RELATION, name: "ownedBuyers", label: "Buyers owned", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "35534804-65d9-4d55-a28f-d9c1b4625460", universalSettings: { relationType: RelationType.ONE_TO_MANY } });
