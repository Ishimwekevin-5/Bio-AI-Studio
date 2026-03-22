# Bio-AI Studio (Safe Mode) MVP

Bio-AI Studio is an educational platform designed to simulate the science of mRNA vaccines and the immune system's response in a safe, conceptual environment.

## Features

1.  **Pathogen Explorer**: Search for viruses (e.g., COVID-19, Influenza) and explore their structural proteins using public, non-sensitive datasets.
2.  **Protein Visualization**: Visualize 3D structures of viral proteins using the public PDB (Protein Data Bank) viewer.
3.  **Vaccine Design Simulator**: Design conceptual mRNA instructions to target specific viral proteins.
4.  **Immune Response Simulator**: Simulate the body's response to mRNA-encoded instructions, including antibody production, T-cell activity, and viral load reduction.
5.  **AI Tutor Panel**: An embedded AI chat assistant that answers questions about mRNA technology and immunology while adhering to strict safety guardrails.

## Safety Constraints

- **No Real Sequences**: The platform never generates or displays real mRNA or DNA sequences (e.g., "AUGGCC...").
- **No Lab Protocols**: No instructions for laboratory procedures, pathogen design, or modification are provided.
- **Educational Focus**: All information is high-level, conceptual, and focused on public health education.
- **AI Guardrails**: The AI Tutor is programmed to refuse unsafe queries and redirect users to safe learning content.

## Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS + Framer Motion
- **Backend**: Node.js (Express) + Vite Middleware
- **AI**: Google Gemini API
- **Charts**: Recharts
- **3D Viewer**: Molstar (RCSB PDB)

## Future Expansion

- Integration with real-time public health data under regulatory oversight.
- Advanced molecular dynamics simulations for educational purposes.
- Collaborative learning modules for schools and universities.

## Disclaimer

This platform is strictly for educational purposes. For medical advice or information on real vaccines, please consult a healthcare professional or official public health organizations (e.g., WHO, CDC).
