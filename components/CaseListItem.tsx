
import React from 'react';
import { Case, CaseStatus } from '../types';
import { VIOLATION_TYPE_COLORS } from '../constants';
import { NavLink } from 'react-router-dom';

interface CaseListItemProps {
  caseItem: Case;
  isSelected: boolean;
  onSelect: (id: string, isSelected: boolean) => void;
}

const CaseListItem: React.FC<CaseListItemProps> = ({ caseItem, isSelected, onSelect }) => {
  const statusColor = (status: CaseStatus): string => {
    switch (status) {
      case CaseStatus.ACCEPTED: return 'bg-green-700 text-white';
      case CaseStatus.REJECTED: return 'bg-red-700 text-white';
      case CaseStatus.PENDING_REVIEW: return 'bg-yellow-700 text-white';
      case CaseStatus.ASSIGNED: return 'bg-blue-700 text-white';
      case CaseStatus.DRAFT: return 'bg-gray-700 text-white';
      default: return 'bg-gray-700 text-white';
    }
  };

  return (
    <div className={`flex items-center p-4 border-b border-gray-700 hover:bg-gray-700 transition-colors duration-150 ${isSelected ? 'bg-indigo-900' : ''}`}>
      <input
        type="checkbox"
        className="form-checkbox h-5 w-5 text-indigo-600 rounded mr-4 bg-gray-700 border-gray-600"
        checked={isSelected}
        onChange={(e) => onSelect(caseItem.id, e.target.checked)}
      />
      <NavLink to={`/cases/${caseItem.id}`} className="flex-grow flex flex-col sm:flex-row sm:items-center justify-between cursor-pointer">
        <div className="flex-grow mr-4">
          <p className="text-sm font-semibold text-white hover:text-indigo-400">Case ID: {caseItem.id}</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {caseItem.violationTypes.map(type => (
              <span key={type} className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${VIOLATION_TYPE_COLORS[type]} text-white`}>
                {type.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-shrink-0 text-sm text-gray-300 mt-2 sm:mt-0 sm:text-right">
          <p className="text-gray-200">Plate: <span className="font-semibold">{caseItem.plateText}</span></p>
          <p className="mt-1">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor(caseItem.status)}`}>
              {caseItem.status.replace(/_/g, ' ')}
            </span>
          </p>
          <p className="mt-1 text-xs">
            {new Date(caseItem.createdAt).toLocaleString()} <span className="mx-1">|</span> {caseItem.location.placeName}
          </p>
        </div>
      </NavLink>
    </div>
  );
};

export default CaseListItem;