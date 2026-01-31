import type { Product } from '@/types';
import { productFamilies } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';

interface CatalogueProps {
  onAddToCart: (product: Product) => void;
  onViewDetail: (product: Product, familyId: string) => void;
}

export const Catalogue = ({ onAddToCart, onViewDetail }: CatalogueProps) => {
  return (
    <section id="catalogue" className="py-20 bg-[#0a0a0a]" aria-label="Notre Collection">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-['Orbitron'] text-3xl md:text-4xl font-bold text-center text-white mb-12">
          Notre Collection
        </h2>

        <div className="space-y-12">
          {productFamilies.map((family) => {
            const defaultProduct = family.productIds
              .map((id) => {
                // Find product by id from the products array
                const allProducts = [
                  { id: 18, name: "MOTO V1 ROUGE", aura: "VROOM VROOM", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/18.jpeg" },
                  { id: 16, name: "MOTO V2 VERT", aura: "VROOM VROOM", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/16.jpeg" },
                  { id: 17, name: "MOTO V3 ROUGE", aura: "VROOM VROOM", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/17.jpeg" },
                  { id: 15, name: "MOTO V4 ROUGE", aura: "VROOM VROOM", specs: { taille: "Disponible en 16 pouces" }, price: 99, image: "./images/15.jpeg" },
                  { id: 4, name: "JEXICA ROUGE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/4.jpeg" },
                  { id: 5, name: "JEXICA ORANGE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/5.jpeg" },
                  { id: 6, name: "JEXICA VERT", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/6.jpeg" },
                  { id: 8, name: "JEXICA BLEU", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/8.jpeg" },
                  { id: 7, name: "POWER BIKE ROSE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/7.jpeg" },
                  { id: 9, name: "POWER BIKE ROUGE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/9.jpeg" },
                  { id: 10, name: "POWER BIKE BLEU", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/10.jpeg" },
                  { id: 11, name: "POWER BIKE JAUNE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/11.jpeg" },
                  { id: 12, name: "POWER BIKE ORANGE", aura: "Puissante", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/12.jpeg" },
                  { id: 1, name: "TY BIKE ROUGE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/1.jpeg" },
                  { id: 2, name: "TY BIKE BLEU", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/2.jpeg" },
                  { id: 3, name: "TY BIKE ROSE", aura: "Sportive", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/3.jpeg" },
                  { id: 14, name: "FROZEN ROSE", aura: "Le rythme de l'aventure", specs: { taille: "Disponible en 12/16/20 pouces" }, price: 99, image: "./images/14.jpeg" },
                  { id: 13, name: "Frozen V2 ROSE", aura: "Élégance féerique.", specs: { taille: "Disponible en 12/16 pouces" }, price: 99, image: "./images/13.jpeg" },
                ];
                return allProducts.find((p) => p.id === id);
              })
              .find((p) => p?.id === family.defaultProductId) || { id: family.defaultProductId, name: "Product", aura: "", specs: {}, price: 0, image: "" };

            return (
              <ProductCard
                key={family.id}
                product={defaultProduct}
                familyId={family.id}
                onAddToCart={onAddToCart}
                onViewDetail={onViewDetail}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
