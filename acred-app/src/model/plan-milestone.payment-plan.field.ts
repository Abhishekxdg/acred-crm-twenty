// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "e90b3dab-e35b-4854-a8ac-531894afefb4", objectUniversalIdentifier: "c619534f-c938-45a8-a4d3-1c4d1059811d", type: FieldType.RELATION, name: "paymentPlan", label: "Payment plan", relationTargetObjectMetadataUniversalIdentifier: "7eee66c8-8103-44e9-a8da-798ee2fd6bf0", relationTargetFieldMetadataUniversalIdentifier: "8308df7f-1afe-4431-a961-42e908324275", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
