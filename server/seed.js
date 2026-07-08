require('dotenv').config();
const connectDB = require('./config/db');
const Service = require('./models/Service');

const data = [
  {
    key: 'title-insurance',
    tabLabel: 'Title Insurance',
    heading: 'Title Insurance',
    icon: 'shield-check',
    order: 0,
    paragraphs: [
      "Unity Title Group will conduct a complete and thorough title search and provide you with a detailed property report including the most current deed of record, open mortgages, judgments and liens, real estate tax information and the legal description of the property. Once the property ownership has been verified and associated risks have been analyzed, you will be issued a title insurance commitment.",
      "We also offer the ALTA Short Form Policy. The Short Form policy is a condensed version of the standard title policy used to help lenders save time and money."
    ],
    bullets: ['Owners & Loan Policies', 'Ownership & Encumbrance Reports', 'Foreclosure Reports', 'Tax Information']
  },
  {
    key: 'escrow-services',
    tabLabel: 'Escrow Services',
    heading: 'Escrow Settlements',
    icon: 'handshake',
    order: 1,
    paragraphs: [
      "Our experienced Escrow team is knowledgeable in title insurance and real estate procedures. Our escrow agents act as a disinterested third-party working on behalf of both the buyer and seller, facilitating an efficient and professional closing.",
      "Our team includes Spanish speaking escrow closers so that our customers can confidently close on their transaction."
    ],
    bullets: ['Buyer & Seller Coordination', 'Document Preparation', 'Fund Disbursement', 'Spanish Speaking Closers']
  },
  {
    key: 'title-searches',
    tabLabel: 'Title Searches',
    heading: 'Title Searches',
    icon: 'search-file',
    order: 2,
    paragraphs: [
      "A title search is a detailed examination of records concerning a specific property. These records include deeds, mortgages, court records, property and name indexes, federal or state tax liens, special assessments and many other documents.",
      "The purpose of the search is to verify the property owner's right to sell or finance the property and to discover any claims or defects to the property. A title search by itself is not a title policy but it is a tool used during the title commitment process to assess a property's associated risk."
    ],
    bullets: ['Deed Verification', 'Lien Searches', 'Court Record Review', 'Risk Assessment']
  }
];

(async () => {
  await connectDB();
  await Service.deleteMany({});
  await Service.insertMany(data);
  console.log(`[seed] inserted ${data.length} services`);
  process.exit(0);
})();
