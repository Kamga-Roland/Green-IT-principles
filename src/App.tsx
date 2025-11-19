import { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import PrincipleCard from './components/PrincipleCard';
import Stats from './components/Stats';
import Footer from './components/Footer';
import { categories, principles } from './data/principles';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPrinciples = useMemo(() => {
    if (!selectedCategory) return principles;
    return principles.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Why Green IT Matters 🌍
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-4xl">
            The IT sector accounts for approximately <strong>4% of global greenhouse gas emissions</strong>, 
            comparable to the aviation industry. By implementing green IT principles, we can significantly 
            reduce energy consumption, lower operational costs, and create a more sustainable digital future. 
            Every optimization counts—from efficient algorithms to smart cloud resource management.
          </p>
        </div>

        <Stats
          totalPrinciples={filteredPrinciples.length}
          categories={categories}
          selectedCategory={selectedCategory}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {selectedCategory
              ? `${categories.find((c) => c.id === selectedCategory)?.name} Principles`
              : 'All Green IT Principles'}
          </h2>
          <p className="text-gray-600 mt-1">
            {filteredPrinciples.length} best {filteredPrinciples.length === 1 ? 'practice' : 'practices'} to optimize your technology stack
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredPrinciples.map((principle) => (
            <PrincipleCard key={principle.id} principle={principle} />
          ))}
        </div>

        {filteredPrinciples.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No principles found for this category.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
