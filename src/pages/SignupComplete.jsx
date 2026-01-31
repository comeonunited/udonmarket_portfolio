import React from "react";
import styles from "../css/SignupComplete.module.css";

export default function SignupComplete() {
  const handleVerifyLocation = () => {
    console.log("동네 인증하기 클릭");
    // 실제 구현: 위치 인증 페이지로 이동
  };

  const handleSkip = () => {
    console.log("나중에 하기 클릭");
    // 실제 구현: 홈으로 이동
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* 성공 아이콘 섹션 */}
        <div className={styles.successIconWrap}>
          <div className={styles.successIconBg} />

          <div className={styles.successIconCenter}>
            {/* Check 아이콘 SVG */}
            <svg
              className={styles.checkIcon}
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          {/* 장식 요소들 */}
          <span className={`${styles.spark} ${styles.spark1}`} />
          <span className={`${styles.spark} ${styles.spark2}`} />
          <span className={`${styles.spark} ${styles.spark3}`} />
          <span className={`${styles.spark} ${styles.spark4}`} />
        </div>

        {/* 환영 메시지 */}
        <h1 className={styles.title}>가입이 완료되었습니다!</h1>
        <p className={styles.desc}>우동마켓의 가족이 되신 것을 환영합니다.</p>
        <p className={styles.desc}>이제 이웃들과 따뜻한 거래를 시작해보세요.</p>

        {/* 동네 인증 안내 박스 */}
        <div className={styles.noticeBox}>
          <div className={styles.pinWrap}>
            {/* MapPin 아이콘 SVG */}
            <svg
              className={styles.pinIcon}
              width="40"
              height="48"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" fill="white" />
            </svg>
            <span className={styles.pinHole} />
          </div>

          <h2 className={styles.noticeTitle}>잠깐! 동네 인증이 필요해요</h2>
          <p className={styles.noticeText}>원활한 공동구매와 직거래를 위해</p>
          <p className={styles.noticeText}>현재 위치한 동네를 인증해주세요.</p>
        </div>

        {/* 버튼 그룹 */}
        <div className={styles.buttonGroup}>
          <button type="button" onClick={handleVerifyLocation} className={styles.primaryBtn}>
            지금 동네 인증하기
          </button>

          <button type="button" onClick={handleSkip} className={styles.secondaryBtn}>
            나중에 하기 (홈으로 이동)
          </button>
        </div>

        {/* 안내 문구 */}
        <p className={styles.hint}>💡 동네 인증은 마이페이지에서도 언제든 가능합니다.</p>
      </div>
    </div>
  );
}