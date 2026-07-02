import type { QuestionSchema } from '@/lib/types';
import { LikertScale } from './likert-scale';

interface QuestionCardProps {
  question: QuestionSchema;
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
  likertOptions?: string[];
}

export function QuestionCard({ question, value, onChange, disabled, likertOptions }: QuestionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 sm:p-6">
        <p className="text-base sm:text-lg font-medium text-gray-900 leading-relaxed">
          {question.text}
        </p>
      </div>
      <div className="px-4 sm:px-6 pb-4 sm:pb-6">
        <LikertScale value={value} onChange={onChange} disabled={disabled} options={likertOptions} />
      </div>
    </div>
  );
}
