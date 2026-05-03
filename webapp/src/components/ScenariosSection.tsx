import React, { useState } from 'react';
import MermaidViewer from './MermaidViewer';
import './ScenariosSection.css';
import { Route } from 'lucide-react';

const scenarios = [
  {
    id: 'new-voter',
    title: 'The New Voter Journey',
    description: 'For first-time applicants registering to vote (Form 6 Process).',
    chart: `flowchart TD
    A[Start: Turn 18] --> B{Registration Method}
    B -->|Online| C[Visit voters.eci.gov.in]
    B -->|Offline| D[Get Form 6 from BLO/ERO]
    
    C --> E[Create account & select Form 6]
    D --> F[Fill physical Form 6]
    
    E --> G[Enter details]
    F --> G
    
    G --> H[Upload/Attach Documents]
    H --> I[Passport Photo]
    H --> J[Proof of Age]
    H --> K[Proof of Residence]
    
    I --> L[Submit Application]
    J --> L
    K --> L
    L --> M[Receive Reference ID]
    
    M --> N{Status Check}
    N -->|Approved| O[Name added to Electoral Roll]
    N -->|Rejected| P[Review rejection & re-apply]
    
    O --> Q[Receive EPIC Voter ID via Speed Post]`
  },
  {
    id: 'correction',
    title: 'Correction & Migration',
    description: 'How to update a name, photo, or address (Form 8 Process).',
    chart: `flowchart TD
    A[Need to update Voter ID] --> B[Visit voters.eci.gov.in]
    B --> C[Select Form 8]
    C --> D{What to do?}
    
    D -->|Moved| E[Select Shifting of Residence]
    D -->|Fix details| F[Select Correction of Entries]
    D -->|Lost ID| G[Select Issue of Replacement EPIC]
    
    E --> H[Enter EPIC Number]
    F --> H
    G --> H
    
    H --> I[Update fields]
    I --> J[Upload Documents]
    
    J --> K[Submit & get Reference ID]
    K --> L{Verification}
    
    L -->|Approved| M[Electoral Roll Updated]
    M --> N[New EPIC delivered]`
  },
  {
    id: 'e-epic',
    title: 'E-EPIC Download Path',
    description: 'A quick guide on how to get a digital Voter ID on your smartphone.',
    chart: `flowchart TD
    A[Want Digital Voter ID] --> B{Mobile registered?}
    
    B -->|Yes| C[Go to voters.eci.gov.in]
    B -->|No| D[Submit Form 8 to update mobile]
    D --> C
    
    C --> E[Login to account]
    E --> F[Click 'Download e-EPIC']
    
    F --> G[Enter EPIC Number]
    G --> H[Click Search]
    
    H --> I[Verify details]
    I --> J[Send OTP]
    
    J --> K[Enter OTP]
    K --> L[Download e-EPIC]
    
    L --> M[Save PDF to phone]`
  },
  {
    id: 'rejected',
    title: 'Booth Troubleshooting',
    description: 'What to do if you face issues at the polling booth.',
    chart: `flowchart TD
    A[Issue at Booth] --> B{Problem?}
    
    B -->|Name missing| C[Check Voter Helpline App]
    C -->|Different booth| D[Go to correct booth]
    C -->|Name deleted| E[Cannot vote today. File Form 6 later]
    
    B -->|Someone voted for me| F[Inform Presiding Officer]
    F --> G[Officer verifies identity]
    G -->|Identity proven| H[Officer issues Tendered Ballot]
    H --> I[Vote on paper, kept separate]
    
    B -->|EVM malfunction| J[Inform Presiding Officer]
    J --> K[Officer tests machine]
    K -->|Confirmed| L[Machine replaced, voting resumes]`
  }
];

const ScenariosSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(scenarios[0].id);

  const activeScenario = scenarios.find(s => s.id === activeTab) || scenarios[0];

  return (
    <section id="scenarios" className="scenarios-section">
      <div className="container">
        <div className="section-header">
          <Route size={40} className="section-icon" />
          <h2>Election Scenarios</h2>
          <p className="section-subtitle">
            Visual guides for common situations you might encounter
          </p>
        </div>

        <div className="scenarios-container">
          <div className="tabs-sidebar">
            {scenarios.map(scenario => (
              <button
                key={scenario.id}
                className={`tab-button ${activeTab === scenario.id ? 'active' : ''}`}
                onClick={() => setActiveTab(scenario.id)}
              >
                {scenario.title}
              </button>
            ))}
          </div>
          
          <div className="scenario-content">
            <div className="scenario-header">
              <h3>{activeScenario.title}</h3>
              <p>{activeScenario.description}</p>
            </div>
            <div className="mermaid-wrapper scenario-chart" key={activeScenario.id}>
              <MermaidViewer chart={activeScenario.chart} id={`chart-${activeScenario.id}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScenariosSection;
