import { PageTitle } from '../components/PageTitle';
import { HistoryList } from '../components/HistoryList';
import styles from '../styles/History.module.css';

export default function History() {
  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}assets/bg_center.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <PageTitle text="Histórico" />
      <HistoryList />
    </div>
  );
}
