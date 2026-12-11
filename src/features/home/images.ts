/**
 * Homepage imagery. These are licensed editorial images, not TGS projects:
 * alt text and credits must never describe them as TGS work.
 * Full source records: public/images/CREDITS.md
 */

const kyotoWall = {
  subject: "Exposed concrete wall, Kyoto",
  author: "Lindie Botes",
  license: "CC0 1.0",
  source: "https://commons.wikimedia.org/wiki/File:Concrete_wall_in_Kyoto_(Unsplash).jpg",
  note: "Reference image, not a TGS project",
};

const concreteStair = {
  subject: "Concrete stair, Wisenbergturm",
  author: "Arkelin",
  license: "CC BY 4.0",
  source:
    "https://commons.wikimedia.org/wiki/File:Konstruktion_der_Betontreppe_im_Wisenbergturm.jpg",
  note: "Reference image, not a TGS project",
};

export const heroImage = {
  alt: "Smooth formed concrete walls with tie holes in a regular grid, crossed by a tall shadow.",
  wide: { src: "/images/concrete-wall-wide.jpg", width: 2560, height: 1707 },
  tall: { src: "/images/concrete-wall-tall.jpg", width: 991, height: 2144 },
};

export const stairImage = {
  alt: "Underside of a cast concrete stair flight, lit from openings above.",
  src: "/images/concrete-stair.jpg",
  width: 2400,
  height: 1799,
};

export const detailImage = {
  alt: "Two slender concrete fins in front of a tall wall of exposed concrete panels.",
  src: "/images/concrete-wall-detail.jpg",
  width: 1400,
  height: 1428,
};

export const imageCredits = [kyotoWall, concreteStair];
