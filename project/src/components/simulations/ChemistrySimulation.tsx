import React, { useState } from 'react';
import { ArrowLeft, Plus, Minus, RotateCcw } from 'lucide-react';

interface ChemistrySimulationProps {
  onBack: () => void;
}

interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  color: string;
}

const ChemistrySimulation: React.FC<ChemistrySimulationProps> = ({ onBack }) => {
  const [selectedElements, setSelectedElements] = useState<Element[]>([]);
  const [moleculeFormula, setMoleculeFormula] = useState('');

  const elements: Element[] = [
    { symbol: 'H', name: 'Hydrogen', atomicNumber: 1, color: 'bg-gray-400' },
    { symbol: 'C', name: 'Carbon', atomicNumber: 6, color: 'bg-gray-800' },
    { symbol: 'N', name: 'Nitrogen', atomicNumber: 7, color: 'bg-blue-500' },
    { symbol: 'O', name: 'Oxygen', atomicNumber: 8, color: 'bg-red-500' },
    { symbol: 'F', name: 'Fluorine', atomicNumber: 9, color: 'bg-green-500' },
    { symbol: 'Na', name: 'Sodium', atomicNumber: 11, color: 'bg-purple-500' },
    { symbol: 'Cl', name: 'Chlorine', atomicNumber: 17, color: 'bg-yellow-500' },
    { symbol: 'Ca', name: 'Calcium', atomicNumber: 20, color: 'bg-orange-500' }
  ];

  const addElement = (element: Element) => {
    setSelectedElements([...selectedElements, element]);
    updateFormula([...selectedElements, element]);
  };

  const removeElement = (index: number) => {
    const newElements = selectedElements.filter((_, i) => i !== index);
    setSelectedElements(newElements);
    updateFormula(newElements);
  };

  const updateFormula = (elements: Element[]) => {
    const elementCounts: { [key: string]: number } = {};
    elements.forEach(element => {
      elementCounts[element.symbol] = (elementCounts[element.symbol] || 0) + 1;
    });

    const formula = Object.entries(elementCounts)
      .map(([symbol, count]) => count > 1 ? `${symbol}${count}` : symbol)
      .join('');
    
    setMoleculeFormula(formula);
  };

  const clearMolecule = () => {
    setSelectedElements([]);
    setMoleculeFormula('');
  };

  const getCommonMolecules = () => {
    const common: { [key: string]: string } = {
      'H2O': 'Water',
      'CO2': 'Carbon Dioxide',
      'NH3': 'Ammonia',
      'CH4': 'Methane',
      'NaCl': 'Salt',
      'O2': 'Oxygen',
      'H2': 'Hydrogen Gas',
      'N2': 'Nitrogen Gas'
    };
    return common[moleculeFormula] || 'Unknown Compound';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Simulations
        </button>
        <h2 className="text-3xl font-bold text-white">Chemistry Simulation</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Periodic Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Element Selection</h3>
            <div className="grid grid-cols-4 gap-4">
              {elements.map((element, index) => (
                <button
                  key={index}
                  onClick={() => addElement(element)}
                  className={`${element.color} text-white p-4 rounded-lg hover:scale-105 transition-transform duration-200 shadow-md`}
                >
                  <div className="text-lg font-bold">{element.symbol}</div>
                  <div className="text-xs">{element.atomicNumber}</div>
                  <div className="text-xs">{element.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Molecule Builder */}
          <div className="bg-white rounded-xl p-6 shadow-lg mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Molecule Builder</h3>
            <div className="min-h-32 border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center">
              {selectedElements.length === 0 ? (
                <p className="text-gray-500">Click elements above to build your molecule</p>
              ) : (
                <div className="flex items-center space-x-2 flex-wrap">
                  {selectedElements.map((element, index) => (
                    <div key={index} className="relative group">
                      <button
                        onClick={() => removeElement(index)}
                        className={`${element.color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform duration-200`}
                      >
                        {element.symbol}
                      </button>
                      <button
                        onClick={() => removeElement(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results and Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Molecule Info</h3>
            {moleculeFormula ? (
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">Formula:</label>
                  <p className="text-2xl font-bold text-indigo-600">{moleculeFormula}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Name:</label>
                  <p className="text-lg text-gray-900">{getCommonMolecules()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Atoms:</label>
                  <p className="text-lg text-gray-900">{selectedElements.length}</p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">No molecule built yet</p>
            )}
            
            <button
              onClick={clearMolecule}
              className="w-full mt-4 flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Clear Molecule
            </button>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Build</h3>
            <div className="space-y-2">
              {[
                { formula: 'H2O', name: 'Water', elements: ['H', 'H', 'O'] },
                { formula: 'CO2', name: 'Carbon Dioxide', elements: ['C', 'O', 'O'] },
                { formula: 'NaCl', name: 'Salt', elements: ['Na', 'Cl'] },
                { formula: 'CH4', name: 'Methane', elements: ['C', 'H', 'H', 'H', 'H'] }
              ].map((molecule, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const elementsToAdd = molecule.elements.map(symbol => 
                      elements.find(e => e.symbol === symbol)!
                    );
                    setSelectedElements(elementsToAdd);
                    setMoleculeFormula(molecule.formula);
                  }}
                  className="w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <div className="font-medium">{molecule.formula}</div>
                  <div className="text-sm text-gray-600">{molecule.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Chemistry Facts</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Covalent Bonds:</strong> Atoms share electrons</p>
              <p><strong>Ionic Bonds:</strong> Atoms transfer electrons</p>
              <p><strong>Molecular Formula:</strong> Shows atom types and quantities</p>
              <p><strong>Compound:</strong> Two or more different elements bonded</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChemistrySimulation;