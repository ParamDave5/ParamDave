// Publication metadata from MICCAI, with presentation format supplied by Param.
export const publication = {
  title: 'Medical Visual Question Answering with Length-Prior Arbitration and Reward-Aligned GRPO',
  authors: ['Param Dave', 'Nishad Kulkarni', 'Syed Muhammad Anwar'],
  venue: 'MedReason · MICCAI 2026 Satellite Events',
  presentation: 'Oral presentation',
  year: '2026',
  status: 'Open-access paper',
  url: 'https://papers.miccai.org/miccai-2026-sat/MedReason_010.html',
  pdf: 'https://papers.miccai.org/miccai-2026-sat/paper/MedReason_010.pdf',
  summary: 'We built a system that answers questions about medical images on a single GPU.',
};

// The MICCAI record still lists the month and page range as pending.
export const bibtex = `@inproceedings{DavPar_Medical_MICCAISAT2026,
  author = {${publication.authors.join(' and ')}},
  title = {{${publication.title}}},
  booktitle = {Medical Image Computing and Computer Assisted Intervention -- MICCAI 2026 Workshops and Challenges},
  year = {${publication.year}},
  publisher = {Springer Nature Switzerland},
  series = {Lecture Notes in Computer Science},
  volume = {17262},
  url = {${publication.url}}
}`;

// Competition result supplied by Param.
export const roboticsCompetition = {
  name: 'RoboFineMani',
  year: '2026',
  placement: '7th place',
  leaderboard: 'https://robofinemani2026.github.io/leaderboard.html',
};

// Award name supplied by Param; placement confirmed by the trophy photograph.
export const award = { name: 'MedReason Award', year: '2026', placement: '4th place' };
