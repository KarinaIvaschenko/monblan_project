import { DateField } from '../DateField/DateField';
import './styles.scss';

interface DateRangeFilterProps {
  dateFrom: string | null;
  dateTo: string | null;
  onChangeFrom: (date: string | null) => void;
  onChangeTo: (date: string | null) => void;
}

export function DateRangeFilter({ dateFrom, dateTo, onChangeFrom, onChangeTo }: DateRangeFilterProps) {
  const fields = [
    { key: 'from', placeholder: 'from', value: dateFrom, onChange: onChangeFrom },
    { key: 'to', placeholder: 'to', value: dateTo, onChange: onChangeTo },
  ];

  return (
    <div className="date-range-filter">
      <p className="date-range-filter__label">Date</p>
      {fields.map((field) => (
        <DateField key={field.key} placeholder={field.placeholder} value={field.value} onChange={field.onChange} />
      ))}
    </div>
  );
}
