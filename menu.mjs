// Groups Twenty's sidebar as ACRED groups its own. node menu.mjs | node menu.mjs undo
import fs from 'node:fs'; import { MODEL } from './acred-app/model.mjs'; import { gql } from './twenty-api.mjs';
const FILE = 'layout-backup/menu.json';
const items = (await gql('/metadata', '{navigationMenuItems{id type name position parentId icon color nativePageKey targetObjectMetadataId userWorkspaceId}}')).navigationMenuItems.filter((i) => !i.userWorkspaceId);
const objects = Object.fromEntries((await gql('/metadata', '{objects(paging:{first:200}){edges{node{id nameSingular}}}}')).objects.edges.map(({ node }) => [node.id, node.nameSingular]));
const update = (id, u) => gql('/metadata', 'mutation($i:UpdateOneNavigationMenuItemInput!){updateNavigationMenuItem(input:$i){id}}', { i: { id, update: u } });
const create = async (i) => (await gql('/metadata', 'mutation($i:CreateNavigationMenuItemInput!){createNavigationMenuItem(input:$i){id}}', { i })).createNavigationMenuItem.id;
if (process.argv[2] === 'undo') {
  const old = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  for (const o of old) if (items.some((i) => i.id === o.id)) await update(o.id, { parentId: o.parentId, position: o.position, name: o.name });
  const ours = (i) => ['SECTION', 'FOLDER'].includes(i.type) && !old.some((o) => o.id === i.id);
  for (const i of items) if (!old.some((o) => o.id === i.id) && items.some((f) => f.id === i.parentId && ours(f))) await update(i.id, { parentId: null }); // out of our folders before those go
  for (const i of items) if (ours(i)) await gql('/metadata', 'mutation($i:UUID!){deleteNavigationMenuItem(id:$i){id}}', { i: i.id });
  console.log('the old menu is back'); process.exit();
}
fs.mkdirSync('layout-backup', { recursive: true }); if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, JSON.stringify(items, null, 1));
const find = (k) => items.find((i) => objects[i.targetObjectMetadataId] === k || i.nativePageKey === k || (i.type === 'PAGE_LAYOUT' && i.name === (MODEL[k]?.labels ?? k)) || (i.type === 'VIEW' && k === 'buyerProject' && i.name === 'Pipeline'));
// Six screens a caller uses all day, in the order of a day. Everything else is one click away in a folder, busiest first.
const groups = [['Daily', ['Today', 'buyer', 'buyerProject', 'meeting', 'project', 'Numbers']], ['More', [{ Library: ['developer', 'unitLayout', 'projectFact', 'libraryQuestion'] }, { Money: ['booking', 'brokerageLine', 'brokerageInvoice', 'monthlyTarget'] }, { Marketing: ['leadSource', 'ad', 'leadArrival', 'feedbackEvent', 'messageCampaign', 'messageList'] }, { Work: ['task', 'note', 'dashboard'] }, { Automation: ['workflows', 'agents', 'workflowRun'] }, { Rules: ['setting', 'callOutcome', 'reason', 'messageTemplate', 'systemCheck'] }]]];
const ICON = { Library: 'IconBook', Money: 'IconCoinRupee', Marketing: 'IconSpeakerphone', Work: 'IconChecklist', Automation: 'IconRobot', Rules: 'IconAdjustments', 'Older records': 'IconArchive' };
const WAS = { Daily: 'Overview', More: 'Sales', Library: 'Project data', 'Older records': 'First records' }; // what this script called them before
const sections = items.filter((i) => i.type === 'SECTION' && !i.parentId), used = new Set(); let p = 0;
for (const [name, entries] of groups) {
  const s = sections.find((x) => x.name === name) ?? sections.find((x) => x.name === WAS[name]), id = s?.id ?? (await create({ type: 'SECTION', name, position: p })); used.add(id); if (s) await update(id, { name, position: p }); p += 1; let q = 0;
  for (const e of entries) {
    if (typeof e === 'string') { const i = find(e); if (i) await update(i.id, { parentId: id, position: q++ }); else console.log('not in the menu:', e); continue; }
    const [[folder, keys]] = Object.entries(e), f = items.find((i) => i.type === 'FOLDER' && i.name === folder) ?? items.find((i) => i.type === 'FOLDER' && i.name === WAS[folder]), fid = f?.id ?? (await create({ type: 'FOLDER', name: folder, icon: ICON[folder], color: 'gray', parentId: id, position: q })); if (f) await update(fid, { name: folder, parentId: id, position: q, icon: ICON[folder] }); q++;
    let r = 0; for (const k of keys) { const i = find(k); if (i) await update(i.id, { parentId: fid, position: r++ }); else console.log('not in the menu:', k); }
  }
}
// Groups this script made earlier and no longer uses, once nothing is left in them
const after = (await gql('/metadata', '{navigationMenuItems{id type name parentId}}')).navigationMenuItems;
for (const s of sections) if (!used.has(s.id) && s.name && !after.some((i) => i.parentId === s.id)) { await gql('/metadata', 'mutation($i:UUID!){deleteNavigationMenuItem(id:$i){id}}', { i: s.id }); console.log('removed the empty group', s.name); }
// the two folders are empty now; they are hidden by going last under Reports only if Twenty won't drop them
for (const f of items.filter((i) => i.type === 'FOLDER' && ['Automations', 'Campaigns'].includes(i.name))) console.log('empty folder', f.name, f.id);
console.log('grouped:', groups.map((g) => g[0]).join(', '));
