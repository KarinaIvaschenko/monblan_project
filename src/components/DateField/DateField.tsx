import { useState } from 'react';
import DatePicker from 'react-datepicker';
import { BiCalendar, BiPlus } from 'react-icons/bi';
import { MdClose } from 'react-icons/md';
import { fromISODateLocal, toISODateLocal } from '../../utils/formatDate';
import 'react-datepicker/dist/react-datepicker.css';
import './styles.scss';

interface DateFieldProps {
  placeholder: string;
  value: string | null;
  onChange: (date: string | null) => void;
}

export function DateField({ placeholder, value, onChange }: DateFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (value) {
      onChange(null);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <div className="date-field">
      <DatePicker
        selected={value ? fromISODateLocal(value) : null}
        onChange={(date: Date | null) => onChange(date ? toISODateLocal(date) : null)}
        onInputClick={() => setIsOpen(true)}
        onClickOutside={() => setIsOpen(false)}
        onCalendarClose={() => setIsOpen(false)}
        onKeyDown={(e) => e.preventDefault()}
        open={isOpen}
        dateFormat="dd-MM-yyyy"
        maxDate={new Date()}
        openToDate={new Date(2016, 11, 1)}
        placeholderText={placeholder}
        className="date-field__input"
      />
      <span className="date-field__icons">
        <button
          type="button"
          className="date-field__icon-btn"
          onClick={handleToggle}
          aria-label={value ? `Clear ${placeholder} date` : `Set ${placeholder} date`}
        >
          {value ? <MdClose /> : <BiPlus />}
        </button>
        <button
          type="button"
          className="date-field__icon-btn"
          onClick={() => setIsOpen(true)}
          aria-label={`Open ${placeholder} date calendar`}
        >
          <BiCalendar />
        </button>
      </span>
    </div>
  );
}
