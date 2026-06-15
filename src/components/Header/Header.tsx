import { Logo } from '../Logo/Logo';
import { ProfileStats } from '../ProfileStats/ProfileStats';
import { DateRangeFilter } from '../DateRangeFilter/DateRangeFilter';
import './styles.scss';

const START_DATE = '17-02-2016';

interface HeaderProps {
  dateFrom: string | null;
  dateTo: string | null;
  onChangeFrom: (date: string | null) => void;
  onChangeTo: (date: string | null) => void;
}

export function Header({ dateFrom, dateTo, onChangeFrom, onChangeTo }: HeaderProps) {
  return (
    <header className="header">
      <img className="header__wave" src="/images/main/wave-top.png" alt="" aria-hidden="true" />
      <div className="header__overlay" aria-hidden="true" />

      <div className="header__content container">
        <Logo />

        <div className="header__details">
          <div className="header__title-row">
            <h1 className="header__title">monblanproject</h1>
            <p className="header__start">
              Start on {START_DATE}
            </p>
          </div>

          <ProfileStats />

          <div className="header__filters-row">
            <DateRangeFilter
              dateFrom={dateFrom}
              dateTo={dateTo}
              onChangeFrom={onChangeFrom}
              onChangeTo={onChangeTo}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
