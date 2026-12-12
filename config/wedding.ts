export const weddingConfig = {
  sacredInvocation: "Om Namashivaya",
  title: "Wedding Invitation",
  meta: {
    siteTitle: "Rohith & Aparna — Wedding Invitation | 27 January 2027",
    description:
      "With the blessings of the Almighty, Binu Brahmanandan & Beena A. S. cordially invite you to the marriage of our son Rohith B. with Aparna A. S. on Wednesday, 27 January 2027 at Subramaniam Hall, Thiruvananthapuram.",
    ogTitle: "Rohith B. & Aparna A. S. — Hindu Wedding Invitation",
    ogDescription:
      "Wednesday, 27 January 2027 • Subramaniam Hall (Trivandrum Club), Thiruvananthapuram. Reception on Thursday, 28 January 2027.",
  },
  couple: {
    groom: {
      name: "Rohith B.",
      shortName: "Rohith",
      parents: "Binu Brahmanandan & Beena A. S.",
      residence: "Sangamam, Anathalavattom, Chirayinkeezhu.",
    },
    bride: {
      name: "Aparna A. S.",
      shortName: "Aparna",
      parents: "D/o Mr. Sreekumar C. & Mrs. Amutha R.",
      residence: "Sree Bhavan, Poojappura, Thiruvananthapuram.",
    },
  },
  invitationCopy: {
    blessing: "With the blessings of the Almighty,",
    hosts: "Binu Brahmanandan & Beena A. S.",
    inviteLine:
      "cordially invite you to grace the auspicious occasion of the marriage of our son.",
    connector: "with",
  },
  wedding: {
    date: "Wednesday, 27 January 2027",
    malayalamDate: "(13th Makaram 1202)",
    venueName: "SUBRAMANIAM HALL",
    venueSubName: "(Trivandrum Club)",
    venueAddress: "Vazhuthacaud, Thiruvananthapuram.",
    venueMapsUrl:
      "https://maps.google.com/?q=Subramaniam+Hall+Trivandrum+Club+Vazhuthacaud+Thiruvananthapuram",
    muhurthamLabel: "Muhurtham",
    muhurthamTime: "10:45 AM – 11:15 AM",
    sweekaranam: "Reception at 10:00 AM.",
    // Target ISO timestamp in IST (+05:30) for the countdown
    targetIsoDate: "2027-01-27T10:45:00+05:30",
  },
  reception: {
    title: "Reception",
    date: "Thursday, 28 January 2027",
    time: "5:00 PM – 8:30 PM",
    venueName: "Gardenia Convention Centre,",
    venueAddress: "Njekkadu.",
    mapsUrl:
      "https://maps.google.com/?q=Gardenia+Convention+Centre+Njekkadu",
  },
  closing: {
    message:
      "Your presence and blessings will make our celebration even more special.",
    signOff: "With love,",
    hosts: "Binu Brahmanandan & Beena A. S.",
  },
} as const;
