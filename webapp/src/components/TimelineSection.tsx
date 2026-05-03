import React from 'react';
import MermaidViewer from './MermaidViewer';
import './TimelineSection.css';
import { Clock } from 'lucide-react';

const timelineChart = `timeline
    title Expected Timeline UP Legislative Assembly Elections 2027
    
    section 2026 Pre-Election Phase
        Late 2026 : Special Summary Revision of Electoral Rolls begins : Draft electoral rolls published for public review : Deadline for filing claims Form 6 and objections
        
    section January 2027 Announcement
        Early Jan : ECI Press Conference announces official election schedule : Model Code of Conduct MCC comes into immediate effect
        Mid Jan : Issue of Official Notification for Phase 1 : Nominations open for candidates

    section February 2027 Polling
        Early Feb : Last date for filing nominations : Scrutiny of nominations : Last date for withdrawal of candidatures
        Mid Feb to Early Mar : Multi-phase polling across Uttar Pradesh begins : Voters cast ballots at designated polling stations

    section March 2027 Results
        Early Mar : Final phase of polling concludes : Counting of votes : Declaration of Results`;

const TimelineSection: React.FC = () => {
  return (
    <section id="timeline" className="timeline-section">
      <div className="container">
        <div className="section-header">
          <Clock size={40} className="section-icon" />
          <h2>Election Timeline</h2>
          <p className="section-subtitle">
            Key milestones for the upcoming Uttar Pradesh Legislative Assembly Elections (Expected early 2027)
          </p>
        </div>
        
        <div className="timeline-disclaimer">
          <strong>Disclaimer:</strong> The exact dates for the 2027 elections have not yet been officially announced by the Election Commission of India (ECI). The timeline below reflects expected milestones based on typical election cycles. Always check eci.gov.in for official announcements.
        </div>

        <div className="mermaid-wrapper">
          <MermaidViewer chart={timelineChart} id="timeline-graph" />
        </div>

        <div className="prep-box">
          <h3>How to Prepare Now</h3>
          <ul>
            <li><strong>Verify your status:</strong> Use the ECI portal to check if your name is already on the active voter list.</li>
            <li><strong>Update details:</strong> If you have moved within UP or need to correct your name/address, submit <strong>Form 8</strong> before the Special Summary Revision ends in late 2026.</li>
            <li><strong>New Voters:</strong> If you turn 18 before Jan 1, 2027, you can submit <strong>Form 6</strong> in advance during the registration drives.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
