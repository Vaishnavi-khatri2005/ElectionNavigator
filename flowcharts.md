# Visual Guides: Election Scenarios

This document contains visual flowcharts to help you navigate common election scenarios and processes in India.

## 1. The New Voter Journey (Form 6 Process)
For first-time applicants registering to vote.

```mermaid
flowchart TD
    A[Start: Turn 18 or about to turn 18] --> B{Choose Registration Method}
    B -->|Online| C[Visit voters.eci.gov.in or Voter Helpline App]
    B -->|Offline| D[Get Form 6 from BLO or ERO office]
    
    C --> E[Create account & select Form 6]
    D --> F[Fill physical Form 6]
    
    E --> G[Enter details: State, Assembly Constituency, Personal Info]
    F --> G
    
    G --> H[Upload/Attach Documents]
    H --> I[Passport Photo]
    H --> J[Proof of Age\nAadhaar, PAN, 10th cert]
    H --> K[Proof of Residence\nAadhaar, Passport, Utility Bill]
    
    I & J & K --> L[Submit Application]
    L --> M[Receive Reference ID]
    
    M --> N{Status Check}
    N -->|Approved| O[Name added to Electoral Roll]
    N -->|Rejected| P[Review rejection reason & re-apply]
    
    O --> Q[Receive Physical EPIC Voter ID via Speed Post]
```

---

## 2. Correction & Migration (Form 8 Process)
How to update a name, photo, or address if you’ve moved for college or work.

```mermaid
flowchart TD
    A[Start: Need to update Voter ID] --> B[Visit voters.eci.gov.in]
    B --> C[Select Form 8]
    C --> D{What do you need to do?}
    
    D -->|Moved to new address| E[Select 'Shifting of Residence']
    D -->|Fix spelling/photo| F[Select 'Correction of Entries']
    D -->|Lost ID| G[Select 'Issue of Replacement EPIC']
    
    E --> H[Enter EPIC Number]
    F --> H
    G --> H
    
    H --> I[Update relevant fields]
    I --> J[Upload Supporting Documents\ne.g., new address proof]
    
    J --> K[Submit and get Reference ID]
    K --> L{Verification by BLO}
    
    L -->|Approved| M[Electoral Roll Updated]
    M --> N[New EPIC delivered to updated address]
```

---

## 3. E-EPIC Download Path
A quick guide on how to get a digital Voter ID on your smartphone.

```mermaid
flowchart TD
    A[Start: Want Digital Voter ID] --> B{Is your mobile number registered with ECI?}
    
    B -->|Yes| C[Go to voters.eci.gov.in or Voter Helpline App]
    B -->|No| D[Submit Form 8 for 'Correction of Entries' to update mobile number]
    D --> C
    
    C --> E[Login to your account]
    E --> F[Click on 'Download e-EPIC']
    
    F --> G[Enter EPIC Number or Form Reference Number]
    G --> H[Click 'Search']
    
    H --> I[Verify details displayed on screen]
    I --> J[Click 'Send OTP']
    
    J --> K[Enter OTP received on registered mobile]
    K --> L[Click 'Download e-EPIC']
    
    L --> M[Save PDF to your phone\nValid as proof of identity at polling booth!]
```

---

## 4. What to do if my ballot is rejected
*Note: In the Indian context using Electronic Voting Machines (EVMs), a ballot cannot technically be "rejected" for being filled out incorrectly like a paper ballot. The machine only registers one vote per person. However, issues can arise before casting the vote.*

```mermaid
flowchart TD
    A[Issue at Polling Booth] --> B{What is the problem?}
    
    B -->|Name missing from list| C[Check Voter Helpline App / ECI Portal immediately]
    C -->|Name found in different booth| D[Go to correct booth]
    C -->|Name genuinely deleted/missing| E[Cannot vote today. Must file Form 6 for next election]
    
    B -->|Someone already voted in my name| F[Inform Presiding Officer immediately]
    F --> G[Officer asks questions to verify identity]
    G -->|Identity proven| H[Officer issues 'Tendered Ballot Paper']
    H --> I[Vote on paper, hand to officer. Kept separate, not counted in EVM]
    
    B -->|EVM machine malfunction| J[Inform Presiding Officer]
    J --> K[Officer tests machine]
    K -->|Fault confirmed| L[Machine replaced, voting resumes]
    
    B -->|VVPAT slip shows wrong symbol| M[Inform Presiding Officer under Rule 49MA]
    M --> N[Officer asks for written declaration & warns of penalty if claim is false]
    N --> O[Conduct test vote in front of officers]
    O -->|Claim true| P[Voting stopped, EVM replaced]
    O -->|Claim false| Q[Voter handed over to police]
```
