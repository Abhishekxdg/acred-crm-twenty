// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "9686b9d3-2c5f-4c22-aeee-d442c6ef0ff6", objectUniversalIdentifier: "9dd469f1-b7cd-492c-a1e2-62cc86402add", type: FieldType.RELATION, name: "buyerProject", label: "Buyer and project", relationTargetObjectMetadataUniversalIdentifier: "e91d65a3-d29e-4e07-abbd-d0e1f457a117", relationTargetFieldMetadataUniversalIdentifier: "de13b62e-06fc-4b3c-ac47-78dc71f365d8", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
