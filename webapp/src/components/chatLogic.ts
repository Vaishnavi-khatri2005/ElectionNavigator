interface ChatResponse {
  keywords: string[];
  response: string;
}

const responses: ChatResponse[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'start'],
    response: 'Hello! I am your Election Assistant. You can ask me about registering to vote, finding your polling station, election timelines, or what forms to fill out. How can I help you today?'
  },
  {
    keywords: ['register', 'new voter', 'form 6', 'enroll', 'first time', 'turn 18'],
    response: 'If you are 18 or older, you can register to vote using **Form 6**. You can do this online at **voters.eci.gov.in** by creating an account and uploading your passport photo, proof of age (like Aadhaar/PAN), and proof of residence. Alternatively, you can submit a physical Form 6 to your Booth Level Officer (BLO).'
  },
  {
    keywords: ['moved', 'shift', 'address', 'change', 'correction', 'form 8', 'mistake', 'wrong name'],
    response: 'To update your address, correct your name/photo, or if you have moved, you need to submit **Form 8**. Go to **voters.eci.gov.in**, select Form 8, enter your EPIC (Voter ID) number, and upload the necessary supporting documents.'
  },
  {
    keywords: ['postal', 'mail', 'home voting', 'absentee', 'form 12d', 'disabled', 'senior'],
    response: 'Standard mail-in voting is not available in India. However, **Postal Ballots** are offered to Service Voters, Senior Citizens (85+), Persons with Disabilities, and essential service personnel. Eligible voters must submit **Form 12D** within 5 days of the election notification to vote from home.'
  },
  {
    keywords: ['timeline', 'when', 'date', 'up election', '2027'],
    response: 'The UP Legislative Assembly Elections are expected in early 2027. The Special Summary Revision of Electoral Rolls will happen in late 2026. Official dates will be announced by the ECI around January 2027. Make sure to register before the rolls close!'
  },
  {
    keywords: ['download', 'e-epic', 'digital', 'phone', 'pdf'],
    response: 'You can download a digital version of your Voter ID (e-EPIC) from **voters.eci.gov.in** or the Voter Helpline App. Login, click "Download e-EPIC", enter your EPIC number, verify with an OTP sent to your registered mobile number, and download the PDF.'
  },
  {
    keywords: ['lost', 'stolen', 'replacement'],
    response: 'If you lost your Voter ID, you can request a replacement by submitting **Form 8** on the ECI portal and selecting "Issue of Replacement EPIC". You can also download the digital e-EPIC if your mobile number is linked.'
  },
  {
    keywords: ['booth', 'polling station', 'where to vote', 'machine', 'evm', 'vvpat', 'rejected'],
    response: 'You vote in person at your designated polling station. Take your EPIC or an approved ID (Aadhaar, PAN, etc.). At the booth, your identity will be verified, your finger inked, and you will cast your vote on the EVM. A printed VVPAT slip will appear for 7 seconds to verify your choice. If your name is missing, check the Voter Helpline App immediately.'
  },
  {
    keywords: ['tendered', 'already voted', 'someone else'],
    response: 'If someone has already voted in your name, inform the Presiding Officer immediately. Once they verify your identity, you will be given a "Tendered Ballot Paper" to cast your vote manually. It is kept separate and not counted in the EVM.'
  }
];

export const getChatResponse = (input: string): string => {
  const lowerInput = input.toLowerCase();

  // Find the best matching response
  for (const item of responses) {
    if (item.keywords.some(keyword => lowerInput.includes(keyword))) {
      return item.response;
    }
  }

  // Fallback response
  return "I'm not quite sure about that. Try asking about 'how to register', 'how to update my address', 'postal ballots', 'downloading e-EPIC', or 'election timeline'. For official info, always check voters.eci.gov.in.";
};
