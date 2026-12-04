import type React from 'react';

export const seedImages = {
  restaurant: [
    '/seed-images/restaurant/u-01-dining-room-interior.jpg',
    '/seed-images/restaurant/u-02-fresh-plated-dish.jpg',
    '/seed-images/restaurant/u-03-restaurant-table-setting.jpg',
  ],
  realEstate: [
    '/seed-images/real-estate/u-01-modern-house-exterior.jpg',
    '/seed-images/real-estate/u-02-bright-home-interior.jpg',
    '/seed-images/real-estate/u-03-apartment-living-room.jpg',
  ],
  hotel: [
    '/seed-images/hotel/u-01-resort-pool-and-hotel.jpg',
    '/seed-images/hotel/u-02-hotel-bedroom-suite.jpg',
    '/seed-images/hotel/u-03-hotel-lounge-interior.jpg',
  ],
  spa: [
    '/seed-images/spa/u-01-spa-treatment-setup.jpg',
    '/seed-images/spa/u-02-wellness-massage-room.jpg',
    '/seed-images/spa/u-03-serene-wellness-products.jpg',
  ],
  medical: [
    '/seed-images/medical/u-01-healthcare-consultation.jpg',
    '/seed-images/medical/u-02-medical-care-workspace.jpg',
    '/seed-images/medical/u-03-clinic-corridor.jpg',
  ],
  portfolio: [
    '/seed-images/portfolio/u-01-colorful-design-wall.jpg',
    '/seed-images/portfolio/u-02-creative-studio-desk.jpg',
    '/seed-images/portfolio/u-03-laptop-creative-workspace.jpg',
  ],
  agency: [
    '/seed-images/agency/u-01-team-collaboration.jpg',
    '/seed-images/agency/u-02-creative-meeting.jpg',
    '/seed-images/agency/u-03-office-brainstorming.jpg',
  ],
  ecommerce: [
    '/seed-images/ecommerce/u-01-fashion-retail-rack.jpg',
    '/seed-images/ecommerce/u-02-sneaker-product.jpg',
    '/seed-images/ecommerce/u-03-minimal-product-display.jpg',
  ],
  video: [
    '/seed-images/video/u-01-camera-production-setup.jpg',
    '/seed-images/video/u-02-filming-camera-detail.jpg',
    '/seed-images/video/u-03-video-creator-desk.jpg',
  ],
  music: [
    '/seed-images/music/u-01-recording-studio-mixer.jpg',
    '/seed-images/music/u-02-concert-lights.jpg',
    '/seed-images/music/u-03-musician-with-guitar.jpg',
  ],
  education: [
    '/seed-images/education/u-01-classroom-learning.jpg',
    '/seed-images/education/u-02-students-studying.jpg',
    '/seed-images/education/u-03-books-and-learning.jpg',
  ],
  developer: [
    '/seed-images/developer/u-01-code-editor-screen.jpg',
    '/seed-images/developer/u-02-developer-laptop-workspace.jpg',
    '/seed-images/developer/u-03-server-room-racks.jpg',
  ],
  fitness: [
    '/seed-images/fitness/u-01-gym-equipment.jpg',
    '/seed-images/fitness/u-02-training-movement.jpg',
    '/seed-images/fitness/u-03-fitness-workout-class.jpg',
  ],
  event: [
    '/seed-images/event/u-01-conference-audience.jpg',
    '/seed-images/event/u-02-conference-speaker-stage.jpg',
    '/seed-images/event/u-03-networking-event.jpg',
  ],
  nonprofit: [
    '/seed-images/nonprofit/u-01-community-volunteers.jpg',
    '/seed-images/nonprofit/u-02-people-working-together.jpg',
    '/seed-images/nonprofit/u-03-community-support.jpg',
  ],
  travel: [
    '/seed-images/travel/u-01-beach-destination.jpg',
    '/seed-images/travel/u-02-mountain-travel-landscape.jpg',
    '/seed-images/travel/u-03-city-skyline-travel.jpg',
  ],
  product: [
    '/seed-images/product/u-01-minimal-product-setup.jpg',
    '/seed-images/product/u-02-mobile-product-device.jpg',
    '/seed-images/product/u-03-smart-device-product.jpg',
  ],
  gaming: [
    '/seed-images/gaming/u-01-gaming-setup.jpg',
    '/seed-images/gaming/u-02-game-controller.jpg',
    '/seed-images/gaming/u-03-arcade-lights.jpg',
  ],
  retro: [
    '/seed-images/retro/u-01-retro-desk-computer-vibe.jpg',
    '/seed-images/retro/u-02-colorful-tech-workspace.jpg',
    '/seed-images/retro/u-03-vintage-neon-arcade-feel.jpg',
  ],
  drawing: [
    '/seed-images/drawing/u-01-artist-drawing-tools.jpg',
    '/seed-images/drawing/u-02-sketchbook-process.jpg',
    '/seed-images/drawing/u-03-digital-creative-tablet.jpg',
  ],
} as const;

export type SeedImagePack = keyof typeof seedImages;

export function seedImage(pack: SeedImagePack, index = 0) {
  const images = seedImages[pack];
  return images[index % images.length];
}

export function imageStyle(
  pack: SeedImagePack,
  index = 0,
  overlay = 'linear-gradient(rgba(0,0,0,0.08), rgba(0,0,0,0.08))',
): React.CSSProperties {
  const src = seedImage(pack, index);
  return {
    backgroundImage: `${overlay}, url(${src})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };
}

export const seedData = {
  metrics: [
    { label: 'Active Users', value: '18,420', delta: '+12.4%' },
    { label: 'Conversion', value: '8.7%', delta: '+2.1%' },
    { label: 'Revenue', value: '$84.2k', delta: '+18.3%' },
  ],
  people: [
    { name: 'Maya Chen', role: 'Product Lead', initials: 'MC' },
    { name: 'Jon Bell', role: 'Developer', initials: 'JB' },
    { name: 'Priya Shah', role: 'Designer', initials: 'PS' },
    { name: 'Eli Morgan', role: 'Ops Manager', initials: 'EM' },
  ],
  portfolioProjects: [
    { title: 'Northstar Brand System', type: 'Identity' },
    { title: 'Kanso Mobile App', type: 'Product UI' },
    { title: 'Atelier Editorial', type: 'Photography' },
    { title: 'Field Notes Commerce', type: 'Web' },
    { title: 'Signal Conference', type: 'Event' },
    { title: 'Quiet House', type: 'Interior' },
  ],
  products: [
    { name: 'Canvas Overshirt', price: '$128', badge: 'New' },
    { name: 'Court Runner Sneaker', price: '$96', badge: 'Sale' },
    { name: 'Matte Utility Watch', price: '$215', badge: null },
    { name: 'Ribbed Knit Tote', price: '$74', badge: 'Low stock' },
    { name: 'Everyday Headphones', price: '$149', badge: null },
    { name: 'Soft Cotton Crew', price: '$48', badge: null },
  ],
  menuItems: [
    { name: 'Charred Carrot Hummus', desc: 'Pistachio, lemon oil, warm flatbread', price: '$14', tag: 'V' },
    { name: 'Brown Butter Gnocchi', desc: 'Sage, parmesan, roasted squash', price: '$24', tag: 'GF' },
    { name: 'Seared Market Fish', desc: 'Fennel, citrus, herb broth', price: '$32', tag: null },
    { name: 'Olive Oil Cake', desc: 'Citrus cream, candied peel', price: '$11', tag: 'V' },
  ],
  properties: [
    { price: '$820k', address: '124 Linden Loft', meta: '3 bed · 2 bath · 1,820 sqft' },
    { price: '$1.24m', address: '8 Harbor View', meta: '4 bed · 3 bath · Water view' },
    { price: '$640k', address: '77 Willow House', meta: '2 bed · 2 bath · Garden' },
    { price: '$910k', address: '312 Atlas Ave', meta: '3 bed · 2.5 bath · Garage' },
  ],
  videos: [
    { title: 'Designing a Better Dashboard', channel: 'Studio Notes', duration: '12:48' },
    { title: 'Inside a Tiny Product Team', channel: 'Build Log', duration: '18:05' },
    { title: 'The Future of Local Tools', channel: 'Field Guide', duration: '9:31' },
    { title: 'Motion Systems That Behave', channel: 'Interface Lab', duration: '15:22' },
  ],
  songs: [
    { title: 'Night Circuit', artist: 'Glass Harbor' },
    { title: 'Warm Static', artist: 'Mira Vale' },
    { title: 'Open Window', artist: 'Soft Atlas' },
    { title: 'Late Train', artist: 'Northline' },
  ],
  posts: [
    { user: 'Maya Chen', handle: '@maya', content: 'Good UI has a point of view before it has polish.' },
    { user: 'Jon Bell', handle: '@jon', content: 'A useful empty state should make the next step obvious, not cute.' },
    { user: 'Priya Shah', handle: '@priya', content: 'Today I replaced four components with one better one. The app got quieter.' },
  ],
  docs: [
    { name: 'src/components/Button.tsx', note: 'standardize variants' },
    { name: 'src/layouts/AppShell.tsx', note: 'sidebar behavior' },
    { name: 'README.md', note: 'usage examples' },
    { name: 'package.json', note: 'scripts' },
  ],
};
