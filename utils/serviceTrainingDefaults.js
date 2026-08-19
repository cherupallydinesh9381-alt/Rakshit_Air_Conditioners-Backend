const DEFAULT_SERVICE_TRAINING = {
  slug: 'training',
  pageHero: {
    pre: 'Academic Excellence',
    title: 'HVAC Academy',
    subtitle: 'Training Program',
    description:
      'Authorized Daikin skill development training courses covering design, installation, commission, and advanced diagnostics.',
  },
  hero: {
    eyebrow: 'HVAC Academy & Skill Development',
    title: 'Daikin Certified Training Hub',
    description:
      'Our advanced training facility bridges the gap between theoretical engineering and actual site execution. We train technicians, project managers, and HVAC professionals on the latest inverter, VRV, and indoor air quality solutions.',
    ctaText: 'Enroll / Request Corporate Batch',
  },
  stats: [
    { num: '500+', label: 'Technicians Trained', order: 1 },
    { num: '100%', label: 'Hands-on Practical', order: 2 },
    { num: '4+', label: 'Specialized Courses', order: 3 },
    { num: 'Daikin', label: 'Authorized Certification', order: 4 },
  ],
  catalog: {
    title: 'Course Modules',
    description: 'Comprehensive programs tailored for diverse skill levels.',
  },
  courses: [
    {
      title: 'Daikin VRV System Design & Integration',
      category: 'Engineering & Design',
      duration: '5 Days (Full-time)',
      description:
        'Learn VRV system selection, pipeline designing, piping sizing, CAD layout planning, and heat load calculations according to Daikin international standards.',
      highlights: [
        'Psychrometric chart analysis',
        'VRV X/H series selections',
        'Control system architecture',
        'Refnet joints & header layouts',
      ],
      order: 1,
    },
    {
      title: 'Advanced VRV Installation & Commissioning',
      category: 'Installation Practice',
      duration: '3 Days (Practical)',
      description:
        'Hands-on practical training covering copper pipe brazing, nitrogen pressure testing, vacuum holding, refnet installation, and startup configurations.',
      highlights: [
        'Oxygen-Acetylene brazing rules',
        'Airtight testing protocols',
        'Refrigerant additional charging',
        'Vaccum drying procedure',
      ],
      order: 2,
    },
    {
      title: 'Inverter & VRV Service Troubleshooting',
      category: 'Maintenance & Service',
      duration: '4 Days (Practical)',
      description:
        'Focuses on electrical fault finding, inverter compressor diagnosis, diagnostic checker tool usage, and resolving complex communication error codes.',
      highlights: [
        'Daikin Checker tool utility',
        'IPM and inverter board testing',
        'Compressor winding diagnostic',
        'Expansion valve (EEV) calibration',
      ],
      order: 3,
    },
    {
      title: 'RA/SA Split AC Maintenance & Diagnostics',
      category: 'Basic Training',
      duration: '2 Days',
      description:
        'Fundamental training course designed for fresh HVAC technicians detailing split AC operations, cleaning techniques, and standard installation rules.',
      highlights: [
        'Flaring & bending methods',
        'Refrigerant pressure checks',
        'Deep wet service procedures',
        'Basic electrical connections',
      ],
      order: 4,
    },
  ],
  status: 'Active',
};

module.exports = { DEFAULT_SERVICE_TRAINING };
