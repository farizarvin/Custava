import { motion } from 'motion/react';
import { PortfolioCarousel } from '../components/PortfolioCarousel';
import { Badge } from '../components/ui/badge';
import { Star } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    title: 'Cyberpunk Neon Warrior',
    category: 'Futuristic',
    budget: '450 Robux',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800',
    rating: 5,
    review: 'Exactly what I wanted! Super cool!'
  },
  {
    id: 2,
    title: 'Korean School Aesthetic',
    category: 'Casual',
    budget: '340 Robux',
    image: 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=800',
    rating: 5,
    review: 'Perfect outfit, love it!'
  },
  {
    id: 3,
    title: 'Dark Academia Vibes',
    category: 'Aesthetic',
    budget: '520 Robux',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800',
    rating: 5,
    review: 'Amazing quality and style!'
  },
  {
    id: 4,
    title: 'Streetwear Hypebeast',
    category: 'Street Style',
    budget: '680 Robux',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
    rating: 5,
    review: 'Fire! Everyone asks where I got it!'
  },
  {
    id: 5,
    title: 'Pastel Soft Girl',
    category: 'Aesthetic',
    budget: '390 Robux',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
    rating: 5,
    review: 'So cute and adorable!'
  },
  {
    id: 6,
    title: 'Military Tactical',
    category: 'Action',
    budget: '580 Robux',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800',
    rating: 5,
    review: 'Looks professional and badass!'
  }
];

export function PortfolioPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl mb-4">Our Portfolio</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Lihat hasil karya kami yang sudah membuat ribuan pemain Roblox tampil lebih keren
            </p>
          </div>

          <div className="mb-20">
            <PortfolioCarousel />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl transition-shadow">
                  <div className="relative h-80 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-black/80 text-white">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">Budget: {item.budget}</p>
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">{item.rating}.0</span>
                    </div>
                    <p className="text-sm text-gray-600 italic">"{item.review}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-br from-gray-50 to-white p-12 rounded-2xl shadow-lg shadow-black/5">
              <h2 className="text-3xl md:text-4xl mb-4">
                Ready to Transform Your Avatar?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Bergabunglah dengan ribuan pemain yang sudah percaya pada kami untuk styling avatar mereka
              </p>
              <a
                href="/order"
                className="inline-block px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors shadow-lg shadow-black/10"
              >
                Order Sekarang
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
