import React from 'react';
import { Case } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Loader2, FileText, Search } from 'lucide-react';

interface CaseListProps {
  cases: Case[];
  isLoading: boolean;
  hasSearched: boolean;
}

export const CaseList: React.FC<CaseListProps> = ({ cases, isLoading, hasSearched }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-12">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
          <p className="mt-4 text-lg text-gray-600">Searching for cases...</p>
        </div>
      );
    }

    if (!hasSearched) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-12">
          <Search className="h-12 w-12 text-gray-400" />
          <p className="mt-4 text-lg text-gray-600">Please select criteria and click Search to see results.</p>
        </div>
      );
    }

    if (cases.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-12">
          <FileText className="h-12 w-12 text-gray-400" />
          <p className="mt-4 text-lg text-gray-600">No cases found for the selected criteria.</p>
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Case Type', 'Filing Number', 'Filing Date', 'Registration Number', 'Registration Date', 'CNR Number', ''].map((header) => (
                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {cases.map((caseItem) => (
              <tr key={caseItem.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{caseItem.caseType}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{caseItem.filingNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{caseItem.filingDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{caseItem.registrationNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{caseItem.registrationDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{caseItem.cnrNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Button variant="outline" size="sm">View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Case Status</h2>
      <Card>
        {renderContent()}
      </Card>
    </div>
  );
};
