// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "276c11e2-36d5-40ed-ac0c-2039041eccbf", objectUniversalIdentifier: "e91d65a3-d29e-4e07-abbd-d0e1f457a117", type: FieldType.RELATION, name: "buyer", label: "Buyer", relationTargetObjectMetadataUniversalIdentifier: "a6d3170b-0bd3-4d7e-a052-9549030faead", relationTargetFieldMetadataUniversalIdentifier: "bfa2fa02-4f6d-437f-a24b-2d87446ac86a", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
