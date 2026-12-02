// Real Edel jobs with Edel's own photos (2026-12-02, Kassie's job folders,
// sent by Eddie). Used by JobShowcase on /projects and /commercial-roofing,
// EN + ES. Facts here are only what the photos show: no roof system, brand,
// insurance or price claims until Edel confirms them. No customer names or
// addresses (the photo folders are named after the owners). Open (Edel):
// city of the downtown building and of the house, roof systems used, and
// whether the homeowners are OK with the photos (all asked in the 12/2 email).

const photos = (prefix: string, alts: string[]) =>
  alts.map((alt, i) => ({ file: `${prefix}-${i + 1}.jpg`, alt }));

export const commercialJobs = {
  en: [
    {
      title: 'TRB building, McAllen',
      body: 'Low slope roof on the three story TRB office building in McAllen. These aerial shots show the main roof and the lower roofs over the drive through and the entrance.',
      photos: photos('trb-mcallen-roof', [
        'Aerial view of the finished low slope roof on the TRB building in McAllen, TX',
        'TRB building in McAllen from the front, with the main roof and lower roofs',
        'TRB building roof in McAllen seen from the side street',
        'Lower roof over the TRB building entrance in McAllen',
      ]),
    },
    {
      title: 'Starbucks, McAllen',
      body: 'The roof on the Starbucks building in McAllen. The photos were taken from above after the job, with the store open and cars in the drive through.',
      photos: photos('starbucks-mcallen-roof', [
        'Roof on the Starbucks building in McAllen, TX, from the air',
        'Starbucks in McAllen with its finished roof and patio',
        'Front of the Starbucks in McAllen with the roof above the storefront',
        'Overhead view of the Starbucks roof in McAllen',
      ]),
    },
    {
      title: 'Two story downtown building',
      body: 'Low slope roof on a two story building with storefronts on the street side. The green outline in the second photo marks the part of the roof we did.',
      photos: photos('downtown-building-roof', [
        'Finished roof on a two story downtown building, by EDEL Roofing',
        'Overhead view of the downtown building with the roof EDEL did outlined in green',
        'Downtown building roof from the corner, storefronts below',
        'Downtown building roof sections seen from above the parking lot',
      ]),
    },
  ],
  es: [
    {
      title: 'Edificio TRB, McAllen',
      body: 'Techo de pendiente baja en el edificio de oficinas TRB de tres pisos en McAllen. Las fotos aéreas muestran el techo principal y los techos más bajos sobre el autoservicio y la entrada.',
      photos: photos('trb-mcallen-roof', [
        'Vista aérea del techo de pendiente baja terminado en el edificio TRB en McAllen, TX',
        'Edificio TRB en McAllen visto de frente, con el techo principal y los techos bajos',
        'Techo del edificio TRB en McAllen visto desde la calle lateral',
        'Techo bajo sobre la entrada del edificio TRB en McAllen',
      ]),
    },
    {
      title: 'Starbucks, McAllen',
      body: 'El techo del edificio de Starbucks en McAllen. Las fotos se tomaron desde arriba después del trabajo, con la tienda abierta y carros en el autoservicio.',
      photos: photos('starbucks-mcallen-roof', [
        'Techo del edificio de Starbucks en McAllen, TX, desde el aire',
        'Starbucks en McAllen con su techo terminado y el patio',
        'Frente del Starbucks en McAllen con el techo sobre la entrada',
        'Vista desde arriba del techo del Starbucks en McAllen',
      ]),
    },
    {
      title: 'Edificio de dos pisos en el centro',
      body: 'Techo de pendiente baja en un edificio de dos pisos con locales hacia la calle. La línea verde en la segunda foto marca la parte del techo que hicimos nosotros.',
      photos: photos('downtown-building-roof', [
        'Techo terminado en un edificio de dos pisos en el centro, por EDEL Roofing',
        'Vista desde arriba del edificio del centro con el techo de EDEL marcado en verde',
        'Techo del edificio del centro desde la esquina, con los locales abajo',
        'Secciones del techo del edificio del centro vistas sobre el estacionamiento',
      ]),
    },
  ],
};

export const replacementJob = {
  en: {
    title: 'Roof replacement on a brick home, start to finish',
    body: 'One house from the first inspection to the finished roof, in the photos our crew took on the job.',
    steps: [
      {
        label: 'The inspection (January 2026)',
        body: 'We went up on the roof and photographed what we found: damaged shingles, a torn ridge cap and fascia boards rotted through at the corners. The yellow circles are from the inspection report the homeowner got.',
        photos: photos('replacement-before', [
          'Brick home before its roof replacement',
          'Rotted fascia board at a roof corner found during the inspection',
          'Torn ridge cap circled during the roof inspection',
          'Damaged shingles circled during the roof inspection',
        ]),
      },
      {
        label: 'The work (September 2026)',
        body: 'The old shingles came off down to the wood. Rotted decking at the roof edge was cut out and replaced, new fascia boards went in, and new underlayment covered the whole roof before the shingles. Tarps went up around the house to catch the debris.',
        photos: photos('replacement-during', [
          'Rotted roof decking at the edge, exposed after the tear off',
          'New underlayment going down over the roof deck',
          'EDEL Roofing sign and debris tarps at the house during the job',
          'EDEL crew on ladders at the front entry during the roof replacement',
        ]),
      },
      {
        label: 'Finished',
        body: 'New shingles, new fascia and painted trim all the way around the house.',
        photos: photos('replacement-after', [
          'Brick home with its new roof after the replacement by EDEL Roofing',
          'Garage side of the home with the new roof',
          'Side of the home with new shingles and painted trim',
          'New fascia board and vent under the new roof edge',
        ]),
      },
    ],
  },
  es: {
    title: 'Cambio de techo en una casa de ladrillo, de principio a fin',
    body: 'Una casa desde la primera inspección hasta el techo terminado, con las fotos que tomó nuestro equipo en el trabajo.',
    steps: [
      {
        label: 'La inspección (enero de 2026)',
        body: 'Subimos al techo y tomamos fotos de lo que encontramos: tejas dañadas, una cumbrera rota y tablas de fascia podridas en las esquinas. Los círculos amarillos son del reporte de inspección que recibió el dueño de la casa.',
        photos: photos('replacement-before', [
          'Casa de ladrillo antes del cambio de techo',
          'Tabla de fascia podrida en una esquina del techo, encontrada en la inspección',
          'Cumbrera rota marcada durante la inspección del techo',
          'Tejas dañadas marcadas durante la inspección del techo',
        ]),
      },
      {
        label: 'El trabajo (septiembre de 2026)',
        body: 'Quitamos las tejas viejas hasta la madera. Cortamos y cambiamos la madera podrida en la orilla del techo, pusimos tablas de fascia nuevas y cubrimos todo el techo con membrana nueva antes de las tejas. Pusimos lonas alrededor de la casa para recoger los escombros.',
        photos: photos('replacement-during', [
          'Madera del techo podrida en la orilla, a la vista después de quitar las tejas',
          'Membrana nueva sobre la madera del techo',
          'Letrero de EDEL Roofing y lonas para escombros en la casa durante el trabajo',
          'Equipo de EDEL en escaleras en la entrada durante el cambio de techo',
        ]),
      },
      {
        label: 'Terminado',
        body: 'Tejas nuevas, fascia nueva y molduras pintadas alrededor de toda la casa.',
        photos: photos('replacement-after', [
          'Casa de ladrillo con su techo nuevo después del cambio por EDEL Roofing',
          'Lado del garaje de la casa con el techo nuevo',
          'Costado de la casa con tejas nuevas y molduras pintadas',
          'Tabla de fascia y ventila nuevas bajo la orilla del techo nuevo',
        ]),
      },
    ],
  },
};
