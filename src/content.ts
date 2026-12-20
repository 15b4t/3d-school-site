/** Everything the site says. Bracketed bits are waiting for the real details. */
export const school = {
  nameBn: 'মহালছড়ি সরকারি প্রাথমিক বিদ্যালয়',
  nameEn: 'Mohalchari Government Primary School',
  tagline: 'Est. [YEAR] · on the hill in Mohalchari, Khagrachari',
  facts: [
    { title: 'Est. [YEAR]' },
    { title: '[N] students', detail: 'Pre-primary to Class 5' },
    { title: 'Head teacher', detail: '[NAME]' },
    { title: '[N] teachers', detail: '[N] classrooms' },
  ],
  story:
    '[Three or four short lines about the school: how it began, the hill, the community it serves.]',
  welcome: 'স্বাগতম · Welcome',
  photos: ['School building', 'Morning assembly', 'Classroom', 'Sports day'],
  address: '[Road / village], Mohalchari, Khagrachari',
  phone: '[PHONE]',
};

export type Fact = (typeof school.facts)[number];
