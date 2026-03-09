import { useRef, useState, useEffect } from 'react';
import { HistoryItem } from './HistoryItem';
import dbUtils from '../database/database';
import styles from '../styles/HistoryList.module.css';

export const HistoryList = () => {
  const sentinelRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dataList, setDataList] = useState([]);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [page, setPage] = useState(1);
  const fetchedPages = useRef(new Set());

  const OFFSET = 8;

  useEffect(() => {
    if (fetchedPages.current.has(page)) return;
    fetchedPages.current.add(page);
    fetchData(page);
  }, [page]);

  const fetchData = async (currentPage) => {
    try {
      const data = await dbUtils.readDataOffset(
        currentPage.toString(),
        OFFSET,
        () => {},
        (error) => console.log('error', error)
      );

      if (data && data.length > 0) {
        setDataList((prev) => [...prev, ...data]);
      }
      if (!data || data.length === 0 || data[data.length - 1].id === 1) {
        setHasMoreData(false);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadMore = () => {
    if (!isLoading && hasMoreData) {
      setPage((p) => p + 1);
      setIsLoading(true);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isLoading && hasMoreData) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [isLoading, hasMoreData]);

  const hasData = dataList.length > 0;

  if (!hasData && !isLoading) {
    return (
      <div className={styles.emptyContainer}>
        <img
          src={`${import.meta.env.BASE_URL}assets/empty.png`}
          alt="Sem histórico"
          className={styles.emptyImage}
        />
        <span className={styles.emptyText}>
          Termine ao menos um jogo para ver o histórico.
        </span>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.listContainer}>
        {dataList.map((item) => (
          <HistoryItem key={item.id} data={item} />
        ))}
      </div>
      <div ref={sentinelRef} />
      {isLoading && (
        <div className={styles.activityContainer}>
          <div className={styles.spinner} />
        </div>
      )}
    </div>
  );
};
