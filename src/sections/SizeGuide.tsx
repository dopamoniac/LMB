import { useState } from 'react';
import { Calculator, Ruler, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { sizeGuideData } from '@/data/products';

interface SizeGuideProps {
  onCalculate: (age: string) => { size: string; details: string } | null;
  result: { size: string; details: string } | null;
}

const ageOptions = [
  { value: '2', label: '2 ans' },
  { value: '3', label: '3 ans' },
  { value: '4', label: '4 ans' },
  { value: '5', label: '5 ans' },
  { value: '6', label: '6 ans' },
  { value: '7', label: '7 ans' },
  { value: '8', label: '8 ans' },
  { value: '9+', label: '9 ans et plus' },
];

export const SizeGuide = ({ onCalculate, result }: SizeGuideProps) => {
  const [selectedAge, setSelectedAge] = useState('');

  const handleCalculate = () => {
    if (selectedAge) {
      onCalculate(selectedAge);
    }
  };

  return (
    <section id="sizeGuide" className="py-20 bg-[#141414]" aria-label="Guide des Tailles">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-['Orbitron'] text-3xl md:text-4xl font-bold text-white mb-4">
            Guide des Tailles
          </h2>
          <p className="text-[#cccccc] max-w-xl mx-auto">
            Choisir la bonne taille est essentiel pour la sécurité et le confort de votre enfant.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Size Table */}
          <div className="bg-[#0a0a0a] rounded-xl p-6 shadow-lg border border-[#222]">
            <div className="flex items-center gap-2 mb-6">
              <Ruler className="w-5 h-5 text-[#00ffff]" />
              <h3 className="text-xl font-bold text-white">Tableau des Tailles</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-3 px-4 text-[#00ffff] font-semibold">Âge</th>
                    <th className="text-left py-3 px-4 text-[#00ffff] font-semibold">
                      Taille Enfant
                    </th>
                    <th className="text-left py-3 px-4 text-[#00ffff] font-semibold">
                      Taille Vélo
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sizeGuideData.map((row, index) => (
                    <tr key={index} className="border-b border-[#222] last:border-0">
                      <td className="py-3 px-4 text-white">{row.age}</td>
                      <td className="py-3 px-4 text-[#cccccc]">{row.height}</td>
                      <td className="py-3 px-4">
                        <span className="text-[#00ff41] font-bold">{row.size}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calculator */}
          <div className="bg-[#0a0a0a] rounded-xl p-6 shadow-lg border border-[#222]">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-[#00ffff]" />
              <h3 className="text-xl font-bold text-white">Calculateur Rapide</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Âge de l&apos;enfant
                </label>
                <Select value={selectedAge} onValueChange={setSelectedAge}>
                  <SelectTrigger className="bg-[#141414] border-[#444] text-white h-12">
                    <SelectValue placeholder="Sélectionner l'âge" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#141414] border-[#444]">
                    {ageOptions.map((option) => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        className="text-white hover:bg-[#1f1f1f] focus:bg-[#1f1f1f]"
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleCalculate}
                disabled={!selectedAge}
                className="w-full bg-[#00ffff] hover:bg-[#00ffff]/90 text-black font-bold py-6 disabled:opacity-50"
              >
                Calculer la Taille
              </Button>

              {result && (
                <div
                  className="mt-6 p-4 bg-[rgba(0,255,65,0.1)] border border-[#00ff41] rounded-lg text-center animate-in fade-in slide-in-from-bottom-2"
                  role="alert"
                  aria-live="polite"
                >
                  <p className="text-2xl font-bold text-[#00ff41] mb-1">{result.size}</p>
                  <p className="text-[#cccccc] text-sm">{result.details}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-start gap-2 text-sm text-[#666]">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>
                Ce calculateur donne une estimation. Pour plus de précision, mesurez la taille de
                votre enfant.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
