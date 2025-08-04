// API utility functions for Court-Data Fetcher application

// Mock function to simulate scraping data from court websites
// In a real application, this would be replaced with actual web scraping logic
// using a server-side component or external API
export const fetchCaseDetails = async (courtType, caseType, caseNumber, filingYear, districtCourt = null) => {
  // In a production app, this would be a real API request to a backend service
  // that handles the web scraping securely
  try {
    console.log(`Fetching case: ${courtType} - ${caseType} - ${caseNumber} - ${filingYear} ${districtCourt ? '- ' + districtCourt : ''}`);
    
    // Simulate network latency
    await new Promise(r => setTimeout(r, 1500));
    
    // Validate inputs
    if (!caseType || !caseNumber || !filingYear) {
      throw new Error('Missing required parameters');
    }
    
    // Generate mock data for demonstration purposes
    if (Math.random() > 0.2) { // 80% success rate
      return {
        success: true,
        data: generateMockCaseData(courtType, caseType, caseNumber, filingYear, districtCourt)
      };
    } else {
      // Simulate errors like invalid case number or server issues
      throw new Error(`Case not found or invalid case number: ${caseType} ${caseNumber}/${filingYear}`);
    }
  } catch (error) {
    console.error("Error fetching case details:", error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Generate mock case data for demonstration
function generateMockCaseData(courtType, caseType, caseNumber, filingYear, districtCourt) {
  const today = new Date();
  const registrationDate = new Date(filingYear, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
  
  // Generate random parties
  const petitionerSurnames = ['Singh', 'Kumar', 'Sharma', 'Verma', 'Gupta', 'Patel', 'Jain'];
  const respondentEntities = ['State of Delhi', 'Municipal Corporation', 'Union of India', 'ABC Corporation Ltd.', 'XYZ Enterprises Pvt. Ltd.'];
  
  // Generate 1-3 random hearing dates
  const hearingDates = [];
  let hearingDate = new Date(registrationDate);
  
  for (let i = 0; i < Math.floor(Math.random() * 3) + 1; i++) {
    hearingDate = new Date(hearingDate);
    hearingDate.setDate(hearingDate.getDate() + Math.floor(Math.random() * 45) + 15);
    
    if (hearingDate <= today) {
      hearingDates.push({
        date: hearingDate.toISOString().split('T')[0],
        purpose: ['First Hearing', 'Evidence', 'Arguments', 'Final Hearing'][Math.floor(Math.random() * 4)],
        courtRoom: `Court ${Math.floor(Math.random() * 10) + 1}`
      });
    }
  }

  // Generate a future hearing date if no past dates or randomly
  if (hearingDates.length === 0 || Math.random() > 0.5) {
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + Math.floor(Math.random() * 30) + 5);
    hearingDates.push({
      date: futureDate.toISOString().split('T')[0],
      purpose: ['First Hearing', 'Evidence', 'Arguments', 'Final Hearing'][Math.floor(Math.random() * 4)],
      courtRoom: `Court ${Math.floor(Math.random() * 10) + 1}`,
      upcoming: true
    });
  }

  // Sort hearing dates
  hearingDates.sort((a, b) => new Date(a.date) - new Date(b.date));
  
  // Generate random orders/judgments
  const orders = [];
  let orderDate = new Date(registrationDate);
  
  for (let i = 0; i < Math.floor(Math.random() * 3); i++) {
    orderDate = new Date(orderDate);
    orderDate.setDate(orderDate.getDate() + Math.floor(Math.random() * 60) + 15);
    
    if (orderDate <= today) {
      orders.push({
        date: orderDate.toISOString().split('T')[0],
        type: ['Interim Order', 'Procedural Order', 'Final Judgment'][Math.floor(Math.random() * 3)],
        downloadUrl: `#order-${i}-${caseNumber}-${filingYear}`
      });
    }
  }
  
  // Sort orders by date
  orders.sort((a, b) => new Date(a.date) - new Date(b.date));

  // Court name based on type
  const courtName = courtType === 'dhc' ? 
    'Delhi High Court' : 
    `${districtCourt} District Court`;
  
  return {
    caseId: `${caseType}${caseNumber}/${filingYear}`,
    courtType: courtType,
    courtName: courtName,
    caseType: caseType,
    caseNumber: caseNumber,
    filingYear: filingYear,
    registrationDate: registrationDate.toISOString().split('T')[0],
    status: ['Pending', 'Disposed', 'Final Judgment'][Math.floor(Math.random() * 3)],
    petitioner: `${['Mr.', 'Mrs.', 'Ms.', 'M/s'][Math.floor(Math.random() * 4)]} ${['Raj', 'Amit', 'Priya', 'Sunil', 'Neha'][Math.floor(Math.random() * 5)]} ${petitionerSurnames[Math.floor(Math.random() * petitionerSurnames.length)]}`,
    respondent: respondentEntities[Math.floor(Math.random() * respondentEntities.length)],
    advocate: `${['Adv.', 'Sr. Adv.'][Math.floor(Math.random() * 2)]} ${['P.K.', 'S.K.', 'R.K.', 'A.K.'][Math.floor(Math.random() * 4)]} ${['Mishra', 'Aggarwal', 'Bhatia', 'Khanna', 'Chopra'][Math.floor(Math.random() * 5)]}`,
    hearingDates: hearingDates,
    orders: orders,
    filedBy: ['Petitioner', 'Respondent', 'Third Party'][Math.floor(Math.random() * 3)],
    lastUpdated: new Date().toISOString(),
    category: ['Civil', 'Criminal', 'Tax', 'Family', 'Constitutional'][Math.floor(Math.random() * 5)],
    bench: [`Hon'ble Justice ${['A.K. Singh', 'R.K. Sharma', 'S. Patel', 'M. Gupta', 'P.R. Khanna'][Math.floor(Math.random() * 5)]}`],
  };
}