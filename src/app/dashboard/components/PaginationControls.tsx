'use client';

import { Button } from '@/components/ui/button';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PaginationControls({ currentPage, totalPages, onPageChange }: Props) {
  return (
    <div className="flex justify-between mt-4">
      <Button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        Anterior
      </Button>
      <Button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        Próxima
      </Button>
    </div>
  );
}
