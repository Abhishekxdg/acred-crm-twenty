// ACRED's roles (brief, section 3). Admin is Twenty's own Admin. node acred-roles.mjs
import { gql } from './twenty-api.mjs';
const m = (q, v) => gql('/metadata', q, v);
if (process.argv[2] === 'schema') { const t = await m('{r:__type(name:"CreateRoleInput"){inputFields{name}} o:__type(name:"UpsertObjectPermissionsInput"){inputFields{name}} oi:__type(name:"ObjectPermissionInput"){inputFields{name}} f:__type(name:"UpsertFieldPermissionsInput"){inputFields{name}} fi:__type(name:"FieldPermissionInput"){inputFields{name}} pl:__type(name:"UpdatePageLayoutInput"){inputFields{name}} u:__schema{mutationType{fields{name args{name type{name ofType{name}}}}}}}'); for (const [k, v] of Object.entries(t)) console.log(k, v.inputFields?.map((x) => x.name).join(' ') ?? v.mutationType.fields.filter((f) => /ole$|Permissions|updatePageLayout$|updateOneField/i.test(f.name)).map((f) => `${f.name}(${f.args.map((a) => `${a.name}:${a.type.name ?? a.type.ofType?.name}`)})`).join('\n')); process.exit(); }
const objects = (await m('{objects(paging:{first:200}){edges{node{id nameSingular fieldsList{id name}}}}}')).objects.edges.map((e) => e.node), O = Object.fromEntries(objects.map((o) => [o.nameSingular, o]));
const RULES = ['setting', 'callOutcome', 'reason', 'messageTemplate', 'monthlyTarget', 'leadSource', 'termsCard'], MONEY = ['termsCard', 'booking', 'brokerageLine', 'brokerageInvoice', 'monthlyTarget'];
const r = (canUpdateObjectRecords = false) => ({ canReadObjectRecords: true, canUpdateObjectRecords, canSoftDeleteObjectRecords: false, canDestroyObjectRecords: false }), none = { canReadObjectRecords: false, canUpdateObjectRecords: false, canSoftDeleteObjectRecords: false, canDestroyObjectRecords: false };
// Nothing is deleted (brief, 12), so no role here can delete. Only Admin changes rules.
const ROLES = [
  { label: 'Pre-sales', icon: 'IconPhoneCall', description: 'Calls, qualifies, books, sends messages, records bookings and milestones', read: true, update: true, on: Object.fromEntries(RULES.map((k) => [k, r()])) },
  { label: 'Sales', icon: 'IconMapPin', description: 'Visits and visit feedback. Does not see brokerage or terms', read: true, update: false, on: { buyer: r(true), buyerProject: r(true), meeting: r(true), callLog: r(true), messageLog: r(true), libraryQuestion: r(true), unitLayout: r(true), task: r(true), note: r(true), ...Object.fromEntries(MONEY.map((k) => [k, none])) } },
  { label: 'Marketing', icon: 'IconSpeakerphone', description: 'Ads, sources and reasons. Never a phone number or a caller note', read: false, update: false, on: { leadSource: r(true), ad: r(true), leadArrival: r(), feedbackEvent: r(), reason: r(), project: r(), systemCheck: r() }, hide: { leadArrival: ['formAnswers', 'buyer'] } },
];
const have = Object.fromEntries((await m('{getRoles{id label}}')).getRoles.map((x) => [x.label, x.id]));
for (const role of ROLES) {
  const base = { description: role.description, icon: role.icon, canUpdateAllSettings: false, canAccessAllTools: false, canReadAllObjectRecords: role.read, canUpdateAllObjectRecords: role.update, canSoftDeleteAllObjectRecords: false, canDestroyAllObjectRecords: false, canBeAssignedToUsers: true, canBeAssignedToAgents: false, canBeAssignedToApiKeys: process.argv[2] === 'test' };
  const id = have[role.label] ?? (await m('mutation($i:CreateRoleInput!){createOneRole(createRoleInput:$i){id}}', { i: { label: role.label, ...base } })).createOneRole.id;
  if (have[role.label]) await m('mutation($i:UpdateRoleInput!){updateOneRole(updateRoleInput:$i){id}}', { i: { id, update: base } });
  await m('mutation($i:UpsertObjectPermissionsInput!){upsertObjectPermissions(upsertObjectPermissionsInput:$i){objectMetadataId}}', { i: { roleId: id, objectPermissions: Object.entries(role.on).map(([k, p]) => ({ objectMetadataId: O[k].id, ...p })) } });
  const fields = Object.entries(role.hide ?? {}).flatMap(([k, names]) => names.map((n) => ({ objectMetadataId: O[k].id, fieldMetadataId: O[k].fieldsList.find((f) => f.name === n).id, canReadFieldValue: false, canUpdateFieldValue: false })));
  if (fields.length) await m('mutation($i:UpsertFieldPermissionsInput!){upsertFieldPermissions(upsertFieldPermissionsInput:$i){id}}', { i: { roleId: id, fieldPermissions: fields } });
  console.log(`${role.label}: ready`);
  if (process.argv[2] === 'test') {
    const e = new Date(Date.now() + 6e5).toISOString(), key = (await m('mutation($i:CreateApiKeyInput!){createApiKey(input:$i){id}}', { i: { name: `Role test ${role.label}`, expiresAt: e, roleId: id } })).createApiKey.id, token = (await m('mutation($i:UUID!,$e:String!){generateApiKeyToken(apiKeyId:$i,expiresAt:$e){token}}', { i: key, e })).generateApiKeyToken.token;
    const as = async (query) => { const b = await (await fetch('http://localhost:3010/graphql', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify({ query }) })).json(); return !b.errors ? 'allowed' : /permission|forbidden/i.test(JSON.stringify(b.errors)) ? 'refused' : `other error: ${b.errors[0].message}`; };
    const t = async (what, q, want) => { const got = await as(q); console.log(` ${got === want ? 'ok  ' : 'FAIL'} ${what}: ${got}`); if (got !== want) process.exitCode = 1; };
    const P = role.label === 'Pre-sales', S = role.label === 'Sales', id0 = '00000000-0000-4000-8000-000000000000';
    await t('read phone numbers', '{buyers(first:1){edges{node{phone{primaryPhoneNumber}}}}}', P || S ? 'allowed' : 'refused'); await t('read caller notes', '{buyers(first:1){edges{node{callerNote}}}}', P || S ? 'allowed' : 'refused'); await t('read form answers', '{leadArrivals(first:1){edges{node{formAnswers}}}}', P || S ? 'allowed' : 'refused');
    await t('read terms cards', '{termsCards(first:1){edges{node{id}}}}', P ? 'allowed' : 'refused'); await t('read brokerage', '{brokerageLines(first:1){edges{node{id}}}}', P ? 'allowed' : 'refused'); await t('read ads', '{ads(first:1){edges{node{promise}}}}', 'allowed');
    await t('change a rule', `mutation{updateSetting(id:"${id0}",data:{value:"1"}){id}}`, 'refused'); await t('delete a buyer', `mutation{deleteBuyer(id:"${id0}"){id}}`, 'refused');
    await m('mutation($i:RevokeApiKeyInput!){revokeApiKey(input:$i){id}}', { i: { id: key } });
  }
}
