import { BsFillGrid3X3GapFill } from "react-icons/bs";
import { CiBoxList } from "react-icons/ci";
import type {ViewMode} from '../PostList/PostList';
import './styles.scss';

interface ViewToggleProps {
    viewMode: ViewMode;
    onChange: (mode: ViewMode) => void;
}

export function ViewToggle({viewMode, onChange}: ViewToggleProps) {
    return (
        <div className="view-toggle">
            <button
                type="button"
                className={`view-toggle__button ${viewMode === 'tiles' ? '' : 'view-toggle__button--active'}`}
                onClick={() => onChange('tiles')}
                aria-label="Tiles view"
                aria-pressed={viewMode === 'tiles'}
            >
                <BsFillGrid3X3GapFill size={22} />
            </button>
            <button
                type="button"
                className={`view-toggle__button ${viewMode === 'rows' ? '' : 'view-toggle__button--active'}`}
                onClick={() => onChange('rows')}
                aria-label="Rows view"
                aria-pressed={viewMode === 'rows'}
            >
                <CiBoxList style={{ width: 24, height: 22 }} />
            </button>
        </div>
    );
}
