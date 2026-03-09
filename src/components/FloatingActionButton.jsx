import { IoEllipsisVerticalCircleSharp } from 'react-icons/io5';
import styles from '../styles/FloatingActionButton.module.css';

export const FloatingActionButton = ({ handleClickFloatingAction }) => {
  return (
    <div className={styles.container}>
      <button onClick={handleClickFloatingAction}>
        <IoEllipsisVerticalCircleSharp
          size={56}
          color="var(--color-secondary)"
        />
      </button>
    </div>
  );
};
