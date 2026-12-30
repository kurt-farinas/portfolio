import { certificatePreview, certificatesData, gearCatalogData, projectDetails } from '../../data/projectData';

// Kurt's real work on the back wall, each frame straight from the site's own project and certificate data.
// at = middle on the wall, size = the picture without its wood, in room units; turn = how crooked it hangs.
// open() gets the dialogs of ModalContext, so the 3D room and the room picture show the same thing.
// `tab` picks another of the project's pictures than the card's.
const project = (id, at, size, turn, tab) => {
  const { title, slides } = projectDetails[id];
  return { id, label: title, action: 'Open case study: ' + title, picture: (slides.find(slide => slide.tab === tab) || slides[0]).src, at, size, turn, app: 'projects', open: dialogs => dialogs.openProjectModal(id) };
};
const certificate = (id, at, size, turn) => {
  const cert = certificatesData.find(item => item.id === id);
  return { id, label: cert.title, action: 'Open certificate: ' + cert.title + ', ' + cert.date, picture: cert.image, at, size, turn, app: 'recognition', open: dialogs => dialogs.openLightbox(...certificatePreview(cert)) };
};
export const WALL_FRAMES = [
  project('verve', [-7.2, 4.95], [2.1, 1.31], 0.012),
  project('betterSanJose', [-4.72, 5], [2.1, 1.31], -0.012),
  certificate('claude-ai-fluency', [-7.45, 3.32], [1.34, 0.98], -0.02),
  project('pmpcGenMdse', [-5.35, 3.38], [1.9, 1.19], 0.01, 'Till'),
  certificate('deped-sipp-ojt', [2.66, 5.2], [1.08, 0.72], 0)
];
export const FRAME_WOOD = 0.07;

// A thing on the desk that is also in Gear & Collections: its photo, with the product link where it has one.
export const MICROPHONE = gearCatalogData.find(item => item.id === 'fifine-k678');
export const openGearPhoto = (item, { openLightbox }) => openLightbox(item.images[0].src, item.images[0].caption, item.url || null, item.url ? 'View product' : null);
