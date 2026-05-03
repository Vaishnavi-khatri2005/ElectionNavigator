import React, { useState } from 'react';
import './StepsSection.css';
import { BookOpen, UserPlus, FileEdit, Mail, Building2, ChevronDown, ChevronUp } from 'lucide-react';

const stepsData = [
  {
    id: 1,
    title: "1. Voter Registration (Form 6)",
    icon: <UserPlus size={24} />,
    content: (
      <div>
        <p>If you are 18 years old (or will be soon) and are an Indian citizen, you are eligible to register as a voter.</p>
        
        <h4>Online Registration</h4>
        <ol>
          <li><strong>Visit the Voters' Service Portal:</strong> Go to the official ECI portal at <a href="https://voters.eci.gov.in/" target="_blank" rel="noreferrer">voters.eci.gov.in</a>.</li>
          <li><strong>Create an Account / Login:</strong> Sign up using your mobile number and verify via OTP.</li>
          <li><strong>Select 'New Voter Registration':</strong> Click on "Fill Form 6" (Application for New Voters).</li>
          <li><strong>Fill in the Details:</strong> Select State, District, Constituency, Personal details, and Address.</li>
          <li><strong>Upload Documents:</strong>
            <ul>
              <li>Passport size photograph</li>
              <li>Proof of Age (Aadhaar, PAN, Driving License, 10th/12th Certificate)</li>
              <li>Proof of Residence (Aadhaar, Passport, Utility Bill)</li>
            </ul>
          </li>
          <li><strong>Submit and Track:</strong> Review and submit. Use the Reference ID to track status.</li>
        </ol>
        
        <h4>Offline Registration</h4>
        <p>Download Form 6, fill it out, attach copies of required documents, and submit to your local Electoral Registration Officer (ERO) or Booth Level Officer (BLO).</p>
      </div>
    )
  },
  {
    id: 2,
    title: "2. Updates & Migration (Form 8)",
    icon: <FileEdit size={24} />,
    content: (
      <div>
        <p>If you have moved to a new city or need to correct details like your name or photograph on your Voter ID.</p>
        <ol>
          <li><strong>Login to the Portal:</strong> Go to <a href="https://voters.eci.gov.in/" target="_blank" rel="noreferrer">voters.eci.gov.in</a>.</li>
          <li><strong>Select Form 8:</strong> Click on "Fill Form 8".</li>
          <li><strong>Choose the Option:</strong> Select "Shifting of Residence" if moved, or "Correction of Entries" to fix mistakes.</li>
          <li><strong>Provide EPIC Number:</strong> Enter your current Voter ID (EPIC) number.</li>
          <li><strong>Update Details:</strong> Fill in new address or correct details and upload supporting documents.</li>
          <li><strong>Submit:</strong> Save the Reference ID to track the update.</li>
        </ol>
      </div>
    )
  },
  {
    id: 3,
    title: "3. Postal Ballots",
    icon: <Mail size={24} />,
    content: (
      <div>
        <p>In India, standard mail-in voting is not available for the general public. Postal Ballots are offered to specific eligible categories.</p>
        
        <h4>Who is Eligible?</h4>
        <ul>
          <li><strong>Service Voters:</strong> Armed Forces, state police serving outside their state, government employees abroad.</li>
          <li><strong>Absentee Voters:</strong> Senior citizens (usually 85+ years old), Persons with Disabilities (PwD), Personnel in notified essential services.</li>
          <li><strong>Voters on Election Duty:</strong> Polling staff, police, videographers.</li>
        </ul>
        
        <h4>How it Works (For Absentee Voters)</h4>
        <ol>
          <li><strong>Notification:</strong> ECI notifies dates for Postal Ballot voting.</li>
          <li><strong>Form 12D:</strong> Eligible voters submit Form 12D within five days of election notification.</li>
          <li><strong>Home Voting:</strong> A polling team, videographer, and security visit the voter's home.</li>
          <li><strong>Casting the Vote:</strong> Voter casts vote in secrecy in a portable compartment. Ballot is sealed and secured.</li>
        </ol>
      </div>
    )
  },
  {
    id: 4,
    title: "4. In-Person Voting",
    icon: <Building2 size={24} />,
    content: (
      <div>
        <p>For the vast majority of citizens, voting happens in person at a designated polling station.</p>
        
        <h4>Before You Go</h4>
        <ul>
          <li><strong>Check Your Name:</strong> Ensure your name is on the Electoral Roll.</li>
          <li><strong>Find Polling Station:</strong> Note the exact location of your booth.</li>
          <li><strong>Gather ID:</strong> Take your physical Voter ID (EPIC), e-EPIC, or other approved IDs (Aadhaar, PAN, Passport).</li>
        </ul>
        
        <h4>At the Polling Booth</h4>
        <ol>
          <li><strong>First Officer:</strong> Checks your name on the roll and verifies ID.</li>
          <li><strong>Second Officer:</strong> Marks your finger with indelible ink, gives a voter slip, takes signature/thumb impression.</li>
          <li><strong>Third Officer:</strong> Activates the voting machine.</li>
          <li><strong>Cast Your Vote:</strong> Proceed to EVM, press the blue button next to your candidate's symbol.</li>
          <li><strong>Verify with VVPAT:</strong> Look through the window to see a printed slip for 7 seconds verifying your vote.</li>
        </ol>
      </div>
    )
  }
];

const StepsSection: React.FC = () => {
  const [openStep, setOpenStep] = useState<number | null>(1);

  const toggleStep = (id: number) => {
    setOpenStep(openStep === id ? null : id);
  };

  return (
    <section id="steps" className="steps-section">
      <div className="container">
        <div className="section-header">
          <BookOpen size={40} className="section-icon" />
          <h2>Step-by-Step Guide</h2>
          <p className="section-subtitle">
            The complete process from registering as a voter to casting your ballot
          </p>
        </div>

        <div className="accordion">
          {stepsData.map((step) => (
            <div 
              key={step.id} 
              className={`accordion-item ${openStep === step.id ? 'active' : ''}`}
            >
              <button 
                className="accordion-header" 
                onClick={() => toggleStep(step.id)}
                aria-expanded={openStep === step.id}
              >
                <div className="accordion-title-wrapper">
                  <span className="step-icon">{step.icon}</span>
                  <span className="step-title">{step.title}</span>
                </div>
                <span className="accordion-toggle">
                  {openStep === step.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
              </button>
              
              <div 
                className="accordion-content-wrapper"
                style={{ 
                  maxHeight: openStep === step.id ? '1000px' : '0',
                  opacity: openStep === step.id ? 1 : 0
                }}
              >
                <div className="accordion-content">
                  {step.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
