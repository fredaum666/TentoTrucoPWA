import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { FaGooglePlay } from 'react-icons/fa';
import s from '../styles/EndGame.module.css';
import pages from '../constants/pages';
import dbUtils from '../database/database';

export default function EndGame() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const origin = searchParams.get('origin');

  const [isItemLoading, setIsItemLoading] = useState(true);
  const [result, setResult] = useState(null);
  const viewToSnapshot = useRef(null);
  const [isSnapshot, setIsSnapshot] = useState(false);

  const onShare = async () => {
    try {
      setIsSnapshot(true);
      await new Promise((r) => setTimeout(r, 50)); // Let state update render
      const canvas = await html2canvas(viewToSnapshot.current, {
        useCORS: true,
        allowTaint: true,
      });
      canvas.toBlob(async (blob) => {
        if (navigator.share && navigator.canShare) {
          const file = new File([blob], 'truco-resultado.png', { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: 'Marcador de Truco' });
          } else {
            downloadImage(blob);
          }
        } else {
          downloadImage(blob);
        }
        setIsSnapshot(false);
      }, 'image/png');
    } catch (error) {
      console.log('share error', error);
      setIsSnapshot(false);
    }
  };

  const downloadImage = (blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'truco-resultado.png';
    a.click();
    URL.revokeObjectURL(url);
  };

  const fetchData = async (itemId) => {
    try {
      const data = await dbUtils.getItem(
        itemId,
        () => {},
        (error) => console.log('error', error)
      );
      setResult(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsItemLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchData(id);
  }, [id]);

  const handleClose = () => {
    if (origin === pages.SCOREBOARD) {
      navigate(pages.HOME, { replace: true });
    } else {
      navigate(-1);
    }
  };

  if (isItemLoading) {
    return (
      <div className={s.container} style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{
          width: '40px', height: '40px',
          border: '4px solid var(--color-gray3)',
          borderTopColor: 'var(--color-tertiary)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className={s.container}>
      <div ref={viewToSnapshot} className={s.contentContainer}>
        <div className={s.avatarContainer}>
          <img src={`${import.meta.env.BASE_URL}assets/victory.png`} alt="victory" className={s.victory} />
          <div className={s.avatarBackground}>
            <img src={result.winnerAvatar} alt={result.winnerTeam} className={s.avatar} />
          </div>
        </div>
        <div>
          <div className={s.titleContainer}>
            <span className={s.winnerTeamText}>{result.winnerTeam}</span>
          </div>
        </div>
        <span className={s.scoreText}>
          {result.winsWinner} x {result.winsLoser}
        </span>
        <div>
          <span className={s.loserTeamText}>{result.loserTeam}</span>
        </div>
        <div className={s.roundsContainer}>
          {result.scoreList.map((data, index) => (
            <div key={index} className={s.singleRoundContainer}>
              <div className={s.roundsScoreContainer}>
                <span className={s.roundScoreText}>{data.winnerScore}</span>
                <span className={s.roundScoreText}>x</span>
                <span className={s.roundScoreText}>{data.loserScore}</span>
              </div>
              <div
                className={
                  data.isWinnerRound
                    ? `${s.roundMark} ${s.winnerMark}`
                    : `${s.roundMark} ${s.loserMark}`
                }
              />
            </div>
          ))}
        </div>
        <div className={s.footerContainer}>
          <div className={s.footerRowContainer}>
            <FaGooglePlay size={16} color="var(--color-secondary)" />
            <img src={`${import.meta.env.BASE_URL}assets/logo.png`} alt="logo" className={s.footerLogo} />
          </div>
          <span className={s.footerText}>Marcador de Truco</span>
          <span className={s.footerText}>by bittersoftware</span>
        </div>
        {!isSnapshot && (
          <div className={s.buttonsContainer}>
            <div className={s.primaryButtonContainer}>
              <button onClick={onShare} className={s.button}>
                <span className={s.buttonText}>Compartilhar</span>
              </button>
            </div>
            <div className={s.secondaryButtonContainer}>
              <button onClick={handleClose} className={s.button}>
                <span className={s.buttonText}>Fechar</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
