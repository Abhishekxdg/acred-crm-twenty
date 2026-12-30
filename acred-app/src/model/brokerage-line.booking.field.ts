// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "490a4124-1115-47e2-ab9f-564166df95b9", objectUniversalIdentifier: "b112e2a2-0a56-44c5-ab70-e9390af180b4", type: FieldType.RELATION, name: "booking", label: "Booking", relationTargetObjectMetadataUniversalIdentifier: "9dd469f1-b7cd-492c-a1e2-62cc86402add", relationTargetFieldMetadataUniversalIdentifier: "b75a6266-8138-4b4a-ab97-d9bdaa2e2649", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
