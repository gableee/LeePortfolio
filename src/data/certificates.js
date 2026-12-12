// Certificates. img → /public/certs/<img>.jpg, pdf → /public/certs/pdf/<pdf>.pdf
const VERIFY = 'https://coursera.org/verify/';

export const featuredCertificates = [
  { label: 'Machine learning', title: 'Machine Learning Specialization', meta: 'Stanford · DeepLearning.AI · Jun 13, 2026', img: 'machine-learning-specialization-certificate', pdf: 'machine-learning-specialization', verify: VERIFY + 'specialization/1G551ON1Q0I6' },
  { label: 'Software engineering', title: 'IT Specialist: Software Development', meta: 'Certiport · Nov 2025', img: 'softwaredev-cerrt', pdf: 'it-specialist-software-development' },
  { label: 'Deep learning course', title: 'Improving Deep Neural Networks', meta: 'DeepLearning.AI · Aug 17, 2026', img: 'improving-deep-neural-networks', pdf: 'improving-deep-neural-networks', verify: VERIFY + '41BY4UN442G5' },
];

export const certificateGroups = [
  {
    name: 'Machine learning & AI',
    certificates: [
      { title: 'Supervised Machine Learning', meta: 'Stanford · DeepLearning.AI · Mar 31, 2026', img: 'supervised-machine-learning', pdf: 'supervised-machine-learning', verify: VERIFY + '18KTULZNNPZO' },
      { title: 'Advanced Learning Algorithms', meta: 'Stanford · DeepLearning.AI · May 9, 2026', img: 'advanced-learning-algorithms', pdf: 'advanced-learning-algorithms', verify: VERIFY + '7W6G2BY39AZR' },
      { title: 'Neural Networks and Deep Learning', meta: 'DeepLearning.AI · Jul 15, 2026', img: 'neural-networks-and-deep-learning', pdf: 'neural-networks-and-deep-learning', verify: VERIFY + 'FEDXGJTPV7D3' },
      { title: 'Google Prompting Essentials', meta: 'Google · Mar 2026', img: 'google-prompting-essentials', pdf: 'google-prompting-essentials', verify: VERIFY + 'specialization/QTQ6VMI3KSCC' },
    ],
  },
  {
    name: 'Engineering & security',
    certificates: [
      { title: 'IT Specialist: HTML and CSS', meta: 'Certiport · Nov 2025', img: 'html-css-cert', pdf: 'it-specialist-html-css' },
      { title: 'Blockchain Specialization', meta: 'University at Buffalo · Mar 2026', img: 'blockchain', pdf: 'blockchain-specialization', verify: VERIFY + 'specialization/5SZ36F1UQUD0' },
      { title: 'IT Specialist: Cybersecurity', meta: 'Certiport · May 2026', img: 'cybersec-cert', pdf: 'it-specialist-cybersecurity' },
    ],
  },
  {
    name: 'Productivity & digital literacy',
    certificates: [
      { title: 'Microsoft Office Specialist: Excel Associate', meta: 'Microsoft · Certiport · Oct 2026', img: 'excel-associate', pdf: 'excel-associate' },
      { title: 'IC3 Digital Literacy, Level 2', meta: 'Certiport · Apr 2025', img: 'ic3gs6lvl2-cert', pdf: 'ic3-level-2' },
    ],
  },
];

export const hackathonCert = {
  title: 'SiKAPTala 2026 National CS & IT Competition',
  meta: 'De La Salle University–Dasmariñas · May 2026',
  img: 'siklab-hackathon',
  pdf: 'siklab-hackathon',
};

// shape a certificate for the lightbox
export const certItem = c => ({
  img: `/certs/${c.img}.jpg`,
  title: c.title,
  meta: c.meta,
  pdf: `/certs/pdf/${c.pdf}.pdf`,
  verify: c.verify,
});
