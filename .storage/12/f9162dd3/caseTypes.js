// Case types for Delhi High Court and District Courts

export const delhiHighCourtCaseTypes = [
  { id: 'CRL.A.', name: 'Criminal Appeal' },
  { id: 'CRL.M.C.', name: 'Criminal Miscellaneous Case' },
  { id: 'CRL.REV.P.', name: 'Criminal Revision Petition' },
  { id: 'W.P.(C)', name: 'Writ Petition (Civil)' },
  { id: 'W.P.(CRL)', name: 'Writ Petition (Criminal)' },
  { id: 'C.M.(M)', name: 'Civil Misc. (Main)' },
  { id: 'FAO', name: 'First Appeal Order' },
  { id: 'RFA', name: 'Regular First Appeal' },
  { id: 'ARB.P.', name: 'Arbitration Petition' },
  { id: 'CS(COMM)', name: 'Commercial Suit' },
  { id: 'CM(COMM)', name: 'Commercial Main' },
  { id: 'OMP(COMM)', name: 'Original Miscellaneous Petition (Commercial)' },
  { id: 'CS(OS)', name: 'Civil Suit (Original Side)' },
  { id: 'CONT.CAS(C)', name: 'Contempt Case (Civil)' },
  { id: 'CO.PET.', name: 'Company Petition' },
  { id: 'EFA', name: 'Execution First Appeal' },
];

export const districtCourtCaseTypes = [
  { id: 'CIS', name: 'Civil Suit' },
  { id: 'CRLA', name: 'Criminal Appeal' },
  { id: 'CRLM', name: 'Criminal Miscellaneous' },
  { id: 'CRLR', name: 'Criminal Revision' },
  { id: 'OS', name: 'Original Suit' },
  { id: 'SC', name: 'Small Cause' },
  { id: 'EA', name: 'Execution Application' },
  { id: 'SA', name: 'Summary Appeal' },
  { id: 'SP', name: 'Summary Proceeding' },
  { id: 'SEC125', name: 'Section 125 Cr.P.C.' },
  { id: 'SEC138', name: 'Negotiable Instruments Act' },
];

export const filingYears = Array.from({ length: 30 }, (_, i) => {
  const year = new Date().getFullYear() - i;
  return { id: year.toString(), name: year.toString() };
});

export const districtCourts = [
  { id: 'faridabad', name: 'Faridabad District Court', url: 'https://districts.ecourts.gov.in/faridabad' },
  { id: 'delhi', name: 'Delhi District Court', url: 'https://districts.ecourts.gov.in/delhi' },
  { id: 'gurugram', name: 'Gurugram District Court', url: 'https://districts.ecourts.gov.in/gurugram' },
  { id: 'noida', name: 'Noida District Court', url: 'https://districts.ecourts.gov.in/gautambuddhnagar' },
];

export const courtTypes = [
  { id: 'dhc', name: 'Delhi High Court', url: 'https://delhihighcourt.nic.in/' },
  { id: 'dc', name: 'District Court', districts: districtCourts },
];