const DEFAULT_SERVICE_APPROACH = {
  slug: 'approach',
  hero: {
    pre: 'Engineering Methodology',
    title: 'Precision Climate',
    subtitle: 'Approach',
    description:
      'Our rigorously defined 5-step engineering framework ensures that every deployment is calculated, reliable, and perfectly integrated.',
  },
  methodology: {
    title: 'Our Core',
    highlight: 'Methodology',
    description:
      'Our approach is rooted in three foundational pillars that ensure every installation is a masterpiece of precision and reliability.',
  },
  pillars: [
    {
      title: 'Standardized Quality Protocols',
      description:
        'We deliver industry-leading quality through standardized cooling protocols and optimized hardware selection, ensuring maximum thermodynamic efficiency.',
      image: '/service/ac_quality_protocols.png',
      order: 1,
    },
    {
      title: 'Infrastructure Integrity',
      description:
        'Our safety-first engineering protocols prevent malfunctions through rigorous equipment auditing and preemptive thermal assessments.',
      image: '/service/daikin_vrv_infrastructure_1776869952285.png',
      order: 2,
    },
    {
      title: 'Proactive Lifecycle Support',
      description:
        'We provide prompt, record-driven support that maximizes equipment longevity through dedicated technical monitoring and periodic health checks.',
      image: '/service/hvac_lifecycle_support_1776869974416.png',
      order: 3,
    },
  ],
  roadmap: {
    title: 'The Execution Roadmap',
    description: 'A systematic 13-phase journey from analytics to technical handover.',
  },
  steps: [
    { number: '01', title: 'Requirement Analytics', description: 'Thorough site surveys and load estimations based on geographical mapping and occupancy density.', image: '/service/ac_quality_protocols.png', order: 1 },
    { number: '02', title: 'System Blueprinting', description: 'Drafting CAD alignments for duct routing and unit placements to ensure maximum aesthetic concealment.', image: '/service/daikin_vrv_infrastructure_1776869952285.png', order: 2 },
    { number: '03', title: 'Procurement Strategy', description: 'Sourcing exact Daikin models and superior gauge copper pipelines with factory quality cross-checks.', image: '/service/hvac_lifecycle_support_1776869974416.png', order: 3 },
    { number: '04', title: 'Structural Installation', description: 'Precision bracket mounting, copper laying, and gas-tight brazing protocols by certified engineers.', image: '/service/amc_technician_maintenance_1776509796451.png', order: 4 },
    { number: '05', title: 'Commissioning', description: 'Vacuum holding tests, nitrogen flushing, and systematic start-ups with index testing.', image: '/service/amc_genuine_spares_1776509955145.png', order: 5 },
    { number: '06', title: 'Telemetry Support', description: 'Activating structural warranties and long-term preventive thermal checkups.', image: '/service/daikin_vrv_infrastructure_1776869952285.png', order: 6 },
    { number: '07', title: 'Pump Service', description: 'Installing high-efficiency condensate drain pumps with non-return valves to ensure clean, leak-free moisture disposal.', image: '/service/ac_quality_protocols.png', order: 7 },
    { number: '08', title: 'Copper Piping', description: 'Laying premium-grade insulated copper lines with optimal routing to minimize thermal loss and pressure drop.', image: '/service/daikin_vrv_infrastructure_1776869952285.png', order: 8 },
    { number: '09', title: 'Advanced Copper Piping', description: 'Deploying specialized brazing, nitrogen purging, and multi-port refnet joint layouts for VRV refrigerant distribution.', image: '/service/amc_genuine_spares_1776509955145.png', order: 9 },
    { number: '10', title: 'Design', description: 'Drafting precise structural CAD blueprints, computing thermal cooling loads, and planning airflow alignments.', image: '/service/ac_quality_protocols.png', order: 10 },
    { number: '11', title: 'Duct', description: 'Fabricating and sealing low-friction rectangular or round GI ducts to achieve quiet, balanced air delivery.', image: '/service/hvac_lifecycle_support_1776869974416.png', order: 11 },
    { number: '12', title: 'Grill Designs', description: 'Installing linear slot diffusers, double-deflection grilles, and custom intake profiles for seamless ceiling integration.', image: '/service/daikin_vrv_infrastructure_1776869952285.png', order: 12 },
    { number: '13', title: 'Fans', description: 'Integrating inline exhaust fans, fresh air ventilation units, and high-CFM blowers for complete indoor air cycling.', image: '/service/ac_quality_protocols.png', order: 13 },
  ],
  status: 'Active',
};

module.exports = { DEFAULT_SERVICE_APPROACH };
