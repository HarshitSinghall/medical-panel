// All data here is mock/static for the UI prototype — no backend.
// Dates are generated relative to "today" so the follow-up pipeline always looks live.

const iso = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

/* ───────────────────────── Customers (CRM) ───────────────────────── */
export const customers = [
  {
    id: 'CUS-1001', name: 'Rahul Verma', phone: '+91 99887 76655', age: 54, gender: 'Male',
    city: 'Mumbai', tags: ['Diabetes', 'BP'], status: 'active',
    joined: iso(-420), lastOrder: iso(-6), orders: 14, spent: 18450, adherence: 92,
    conditions: 'Type 2 Diabetes, Hypertension',
  },
  {
    id: 'CUS-1002', name: 'Anita Desai', phone: '+91 88776 65544', age: 47, gender: 'Female',
    city: 'Mumbai', tags: ['Thyroid'], status: 'active',
    joined: iso(-310), lastOrder: iso(-2), orders: 9, spent: 9120, adherence: 78,
    conditions: 'Hypothyroidism',
  },
  {
    id: 'CUS-1003', name: 'Suresh Menon', phone: '+91 77665 54433', age: 63, gender: 'Male',
    city: 'Thane', tags: ['Heart', 'Cholesterol'], status: 'active',
    joined: iso(-560), lastOrder: iso(-21), orders: 22, spent: 31200, adherence: 88,
    conditions: 'Coronary artery disease, High cholesterol',
  },
  {
    id: 'CUS-1004', name: 'Kavita Joshi', phone: '+91 66554 43322', age: 39, gender: 'Female',
    city: 'Mumbai', tags: ['Asthma'], status: 'active',
    joined: iso(-180), lastOrder: iso(-12), orders: 6, spent: 4870, adherence: 65,
    conditions: 'Bronchial asthma',
  },
  {
    id: 'CUS-1005', name: 'Deepak Gupta', phone: '+91 55443 32211', age: 58, gender: 'Male',
    city: 'Navi Mumbai', tags: ['Diabetes'], status: 'at-risk',
    joined: iso(-640), lastOrder: iso(-58), orders: 17, spent: 22300, adherence: 41,
    conditions: 'Type 2 Diabetes',
  },
  {
    id: 'CUS-1006', name: 'Pooja Mishra', phone: '+91 44332 21100', age: 33, gender: 'Female',
    city: 'Mumbai', tags: ['Prenatal'], status: 'active',
    joined: iso(-90), lastOrder: iso(-4), orders: 4, spent: 3650, adherence: 95,
    conditions: 'Pregnancy — prenatal vitamins',
  },
  {
    id: 'CUS-1007', name: 'Manoj Tiwari', phone: '+91 33221 10099', age: 71, gender: 'Male',
    city: 'Thane', tags: ['BP', 'Arthritis'], status: 'active',
    joined: iso(-720), lastOrder: iso(-9), orders: 28, spent: 41500, adherence: 84,
    conditions: 'Hypertension, Osteoarthritis',
  },
  {
    id: 'CUS-1008', name: 'Nisha Agarwal', phone: '+91 22110 09988', age: 45, gender: 'Female',
    city: 'Mumbai', tags: ['Cholesterol'], status: 'inactive',
    joined: iso(-500), lastOrder: iso(-140), orders: 11, spent: 13800, adherence: 30,
    conditions: 'High cholesterol',
  },
];

/* ───────────────────────── Medicines catalogue ───────────────────────── */
export const medicines = [
  { id: 'MED-001', name: 'Metformin 500mg', salt: 'Metformin Hydrochloride', category: 'Diabetes', manufacturer: 'Sun Pharma', stock: 320, price: 45, packSize: '15 tablets' },
  { id: 'MED-002', name: 'Telmisartan 40mg', salt: 'Telmisartan', category: 'Cardiac', manufacturer: 'Cipla', stock: 180, price: 92, packSize: '10 tablets' },
  { id: 'MED-003', name: 'Thyronorm 50mcg', salt: 'Levothyroxine Sodium', category: 'Thyroid', manufacturer: 'Abbott', stock: 95, price: 135, packSize: '120 tablets' },
  { id: 'MED-004', name: 'Atorvastatin 10mg', salt: 'Atorvastatin Calcium', category: 'Cardiac', manufacturer: 'Sun Pharma', stock: 14, price: 78, packSize: '15 tablets' },
  { id: 'MED-005', name: 'Aspirin 75mg', salt: 'Acetylsalicylic Acid', category: 'Cardiac', manufacturer: 'USV', stock: 410, price: 22, packSize: '14 tablets' },
  { id: 'MED-006', name: 'Foracort Inhaler', salt: 'Budesonide + Formoterol', category: 'Respiratory', manufacturer: 'Cipla', stock: 8, price: 380, packSize: '1 inhaler' },
  { id: 'MED-007', name: 'Glimepiride 2mg', salt: 'Glimepiride', category: 'Diabetes', manufacturer: 'Aristo', stock: 220, price: 64, packSize: '15 tablets' },
  { id: 'MED-008', name: 'Folic Acid 5mg', salt: 'Folic Acid', category: 'Supplements', manufacturer: 'Mankind', stock: 150, price: 30, packSize: '30 tablets' },
];

/* ───────────────────────── Invoices (uploaded) ───────────────────────── */
// Each item carries the supply duration the agent uses to schedule refills.
export const invoices = [
  {
    id: 'INV-5012', customerId: 'CUS-1001', customer: 'Rahul Verma', phone: '+91 99887 76655',
    date: iso(-6), total: 1340, status: 'processed',
    items: [
      { medicine: 'Metformin 500mg', qty: '6 strips', durationDays: 90, dosage: '1-0-1 after meals' },
      { medicine: 'Telmisartan 40mg', qty: '9 strips', durationDays: 90, dosage: '1-0-0 morning' },
    ],
  },
  {
    id: 'INV-5011', customerId: 'CUS-1002', customer: 'Anita Desai', phone: '+91 88776 65544',
    date: iso(-2), total: 540, status: 'processed',
    items: [
      { medicine: 'Thyronorm 50mcg', qty: '1 bottle', durationDays: 120, dosage: '1-0-0 empty stomach' },
    ],
  },
  {
    id: 'INV-5010', customerId: 'CUS-1003', customer: 'Suresh Menon', phone: '+91 77665 54433',
    date: iso(-21), total: 980, status: 'processed',
    items: [
      { medicine: 'Atorvastatin 10mg', qty: '6 strips', durationDays: 90, dosage: '0-0-1 night' },
      { medicine: 'Aspirin 75mg', qty: '6 strips', durationDays: 90, dosage: '0-1-0 afternoon' },
    ],
  },
  {
    id: 'INV-5009', customerId: 'CUS-1005', customer: 'Deepak Gupta', phone: '+91 55443 32211',
    date: iso(-58), total: 720, status: 'processed',
    items: [
      { medicine: 'Glimepiride 2mg', qty: '4 strips', durationDays: 60, dosage: '1-0-0 morning' },
    ],
  },
  {
    id: 'INV-5008', customerId: 'CUS-1006', customer: 'Pooja Mishra', phone: '+91 44332 21100',
    date: iso(-4), total: 260, status: 'pending',
    items: [
      { medicine: 'Folic Acid 5mg', qty: '3 strips', durationDays: 90, dosage: '0-1-0 afternoon' },
    ],
  },
];

/* ───────────────────────── Follow-ups (refill pipeline) ───────────────────────── */
// status: scheduled | due | sent | confirmed | snoozed
export const followups = [
  { id: 'FU-301', customerId: 'CUS-1003', customer: 'Suresh Menon', phone: '+91 77665 54433', medicine: 'Atorvastatin 10mg', supplyDays: 90, lastPurchase: iso(-85), dueDate: iso(-2), status: 'due', channel: 'WhatsApp' },
  { id: 'FU-302', customerId: 'CUS-1005', customer: 'Deepak Gupta', phone: '+91 55443 32211', medicine: 'Glimepiride 2mg', supplyDays: 60, lastPurchase: iso(-58), dueDate: iso(-5), status: 'due', channel: 'WhatsApp' },
  { id: 'FU-303', customerId: 'CUS-1002', customer: 'Anita Desai', phone: '+91 88776 65544', medicine: 'Thyronorm 50mcg', supplyDays: 120, lastPurchase: iso(-2), dueDate: iso(111), status: 'scheduled', channel: 'WhatsApp' },
  { id: 'FU-304', customerId: 'CUS-1001', customer: 'Rahul Verma', phone: '+91 99887 76655', medicine: 'Metformin 500mg', supplyDays: 90, lastPurchase: iso(-6), dueDate: iso(77), status: 'scheduled', channel: 'WhatsApp' },
  { id: 'FU-305', customerId: 'CUS-1007', customer: 'Manoj Tiwari', phone: '+91 33221 10099', medicine: 'Telmisartan 40mg', supplyDays: 30, lastPurchase: iso(-26), dueDate: iso(-3), status: 'sent', channel: 'WhatsApp', sentAt: iso(-3) },
  { id: 'FU-306', customerId: 'CUS-1004', customer: 'Kavita Joshi', phone: '+91 66554 43322', medicine: 'Foracort Inhaler', supplyDays: 30, lastPurchase: iso(-24), dueDate: iso(-1), status: 'sent', channel: 'WhatsApp', sentAt: iso(-1) },
  { id: 'FU-307', customerId: 'CUS-1006', customer: 'Pooja Mishra', phone: '+91 44332 21100', medicine: 'Folic Acid 5mg', supplyDays: 90, lastPurchase: iso(-4), dueDate: iso(79), status: 'scheduled', channel: 'WhatsApp' },
  { id: 'FU-308', customerId: 'CUS-1008', customer: 'Nisha Agarwal', phone: '+91 22110 09988', medicine: 'Atorvastatin 10mg', supplyDays: 90, lastPurchase: iso(-140), dueDate: iso(-50), status: 'snoozed', channel: 'WhatsApp' },
  { id: 'FU-309', customerId: 'CUS-1003', customer: 'Suresh Menon', phone: '+91 77665 54433', medicine: 'Aspirin 75mg', supplyDays: 90, lastPurchase: iso(-21), dueDate: iso(62), status: 'confirmed', channel: 'WhatsApp' },
];

/* ───────────────────────── Deliveries / Orders ───────────────────────── */
// status: pending | packed | out_for_delivery | delivered | cancelled
export const deliveries = [
  { id: 'ORD-8801', customer: 'Rahul Verma', phone: '+91 99887 76655', address: '14 Hill Road, Bandra West, Mumbai 400050', items: 2, amount: 1340, status: 'out_for_delivery', placedAt: iso(0), eta: 'Today, 6:30 PM', rider: 'Imran K.', payment: 'Online' },
  { id: 'ORD-8800', customer: 'Anita Desai', phone: '+91 88776 65544', address: '22 Linking Road, Khar, Mumbai 400052', items: 1, amount: 540, status: 'packed', placedAt: iso(0), eta: 'Today, 8:00 PM', rider: null, payment: 'COD' },
  { id: 'ORD-8799', customer: 'Pooja Mishra', phone: '+91 44332 21100', address: '7 Sea View, Worli, Mumbai 400018', items: 1, amount: 260, status: 'pending', placedAt: iso(0), eta: '—', rider: null, payment: 'Online' },
  { id: 'ORD-8798', customer: 'Manoj Tiwari', phone: '+91 33221 10099', address: '101 Ghodbunder Road, Thane West 400607', items: 3, amount: 1890, status: 'delivered', placedAt: iso(-1), eta: 'Delivered 11:20 AM', rider: 'Sanjay P.', payment: 'COD' },
  { id: 'ORD-8797', customer: 'Suresh Menon', phone: '+91 77665 54433', address: '5 Pokhran Road, Thane 400606', items: 2, amount: 980, status: 'delivered', placedAt: iso(-2), eta: 'Delivered 4:45 PM', rider: 'Imran K.', payment: 'Online' },
  { id: 'ORD-8796', customer: 'Kavita Joshi', phone: '+91 66554 43322', address: '33 Carter Road, Bandra, Mumbai 400050', items: 1, amount: 380, status: 'cancelled', placedAt: iso(-2), eta: 'Cancelled', rider: null, payment: 'Online' },
];

/* ───────────────────────── WhatsApp AI agents ───────────────────────── */
export const agents = [
  { id: 'AGT-001', name: 'Refill Reminder Bot', description: 'Detects medicine supply duration from invoices and messages customers 1 week before they run out.', status: 'active', lastActive: '2 min ago', messages: 1243, automation: 'Follow-ups' },
  { id: 'AGT-002', name: 'Customer Query Bot', description: 'Answers medicine, price, availability and store questions using the knowledge base.', status: 'active', lastActive: 'just now', messages: 5821, automation: 'Knowledge Base' },
  { id: 'AGT-003', name: 'Delivery Updates Bot', description: 'Sends order confirmations, dispatch and delivery status updates on WhatsApp.', status: 'active', lastActive: '8 min ago', messages: 2106, automation: 'Deliveries' },
  { id: 'AGT-004', name: 'Promotions Bot', description: 'Broadcasts seasonal offers and health camp announcements to opted-in customers.', status: 'inactive', lastActive: '3 days ago', messages: 940, automation: 'Broadcast' },
];

/* ───────────────────────── Knowledge base (chatbot) ───────────────────────── */
export const knowledgeArticles = [
  { id: 'KB-001', title: 'Store Hours & Location', category: 'General', updatedAt: iso(-3), content: 'MedStore is open Monday to Saturday, 8:00 AM to 10:00 PM. Sunday 9:00 AM to 6:00 PM. Located at 14 Health Avenue, Bandra West, Mumbai 400050.' },
  { id: 'KB-002', title: 'Return & Refund Policy', category: 'Policy', updatedAt: iso(-8), content: 'Unopened medicines can be returned within 7 days with the original receipt. Opened medicines cannot be returned due to safety regulations. Refunds in 3-5 business days.' },
  { id: 'KB-003', title: 'Prescription Requirements', category: 'Policy', updatedAt: iso(-5), content: 'Schedule H and X drugs require a valid prescription from a registered practitioner. Prescriptions are valid for the duration mentioned or 6 months from issue, whichever is earlier.' },
  { id: 'KB-004', title: 'Delivery Information', category: 'Delivery', updatedAt: iso(-1), content: 'Free delivery on orders above ₹500 within a 5 km radius. Standard delivery 2-4 hours. Express delivery (₹50) within 1 hour. COD and online payment accepted.' },
  { id: 'KB-005', title: 'Refill Reminder Programme', category: 'Service', updatedAt: iso(-2), content: 'When a customer buys chronic medication we record the supply duration. Our AI agent sends a WhatsApp reminder 7 days before the medicine is expected to run out, with a one-tap reorder option.' },
];

/* ───────────────────────── Dashboard chart series ───────────────────────── */
export const messagesSeries = [
  { day: 'Mon', sent: 220, replies: 96 },
  { day: 'Tue', sent: 280, replies: 130 },
  { day: 'Wed', sent: 240, replies: 110 },
  { day: 'Thu', sent: 360, replies: 188 },
  { day: 'Fri', sent: 410, replies: 220 },
  { day: 'Sat', sent: 320, replies: 150 },
  { day: 'Sun', sent: 180, replies: 70 },
];

export const refillFunnel = [
  { name: 'Reminded', value: 142 },
  { name: 'Reordered', value: 89 },
  { name: 'Delivered', value: 81 },
];
