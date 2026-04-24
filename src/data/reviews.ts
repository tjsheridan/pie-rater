export interface Review {
  id: number;
  pie_name: string;
  shop: string;
  location: string | null;
  rating: number;
  review: string;
  reviewer_name: string;
  created_at: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    pie_name: 'Chunky Beef & Mushroom',
    shop: "Bourke Street Bakery",
    location: 'Sydney, NSW',
    rating: 5,
    review: 'Absolute perfection. The pastry shatters beautifully and the filling is rich without being stodgy. Best pie I\'ve had in years. Worth every cent.',
    reviewer_name: 'Damo',
    created_at: '2026-04-10 09:14:00',
  },
  {
    id: 2,
    pie_name: 'Classic Mince & Cheese',
    shop: 'Yarraville Village Bakery',
    location: 'Melbourne, VIC',
    rating: 4,
    review: 'Generous cheese pull and the mince is well-seasoned. Pastry held up nicely even after a 10-minute drive home. Would have given 5 stars but it was a touch too salty.',
    reviewer_name: 'Shazza',
    created_at: '2026-04-12 12:30:00',
  },
  {
    id: 3,
    pie_name: 'Pepper Steak',
    shop: "O'Brien's Pies",
    location: 'Brisbane, QLD',
    rating: 5,
    review: 'The pepper kick is spot-on — warming without blowing your head off. Massive chunks of steak that actually taste like steak. My new regular.',
    reviewer_name: 'Bazza',
    created_at: '2026-04-14 08:05:00',
  },
  {
    id: 4,
    pie_name: 'Lamb & Rosemary',
    shop: 'Flinders Lane Bakehouse',
    location: 'Melbourne, VIC',
    rating: 3,
    review: 'Interesting flavour combo and the lamb was tender, but the rosemary was overpowering. The pastry was a little pale on the bottom — could do with more time in the oven.',
    reviewer_name: 'Tracey',
    created_at: '2026-04-16 14:22:00',
  },
  {
    id: 5,
    pie_name: 'Four\'N Twenty Classic',
    shop: 'MCG Concession Stand',
    location: 'Melbourne, VIC',
    rating: 4,
    review: 'Look, it\'s not fancy, but eating one of these at the footy with sauce dripping down your arm is a spiritual experience. An Australian institution. Don\'t @ me.',
    reviewer_name: 'Macca',
    created_at: '2026-04-18 16:45:00',
  },
  {
    id: 6,
    pie_name: 'Butter Chicken Pie',
    shop: 'Bakers Delight',
    location: 'Adelaide, SA',
    rating: 2,
    review: 'I respect the ambition but this isn\'t what I came to a pie shop for. The sauce was watery and made the base soggy within minutes. Stick to what you know, lads.',
    reviewer_name: 'Robbo',
    created_at: '2026-04-20 11:10:00',
  },
];
