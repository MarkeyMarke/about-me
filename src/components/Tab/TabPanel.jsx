import PropTypes from 'prop-types';
import cn from 'classnames';

const propTypes = {
    children: PropTypes.node.isRequired,
    id: PropTypes.string.isRequired,
    className: PropTypes.string,
    selected: PropTypes.bool.isRequired,
};

function TabPanel({ children, id, className = undefined, selected }) {
    if (!selected) {
        return null;
    }

    const tabPanelClassName = cn('tab-panel', className);

    return (
        <div
            className={tabPanelClassName}
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab`}
        >
            {children}
        </div>
    );
}

TabPanel.propTypes = propTypes;
export default TabPanel;
