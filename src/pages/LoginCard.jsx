import { useNavigate } from "react-router-dom";
import styles from "../css/LoginCard.module.css";

function TabButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      className={`${styles.tab} ${active ? styles.tabActive : ""}`}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </button>
  );
}

function Field({ label, type = "text", placeholder, autoComplete, id }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={styles.input}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
    </div>
  );
}

function SnsButton({ variant, label, children }) {
  return (
    <button type="button" className={`${styles.snsBtn} ${styles[variant]}`} aria-label={label}>
      {children}
    </button>
  );
}

export default function LoginCard() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.brand}>우동마켓</h1>
          <p className={styles.subtitle}>우리 동네 공동구매의 시작</p>
        </header>

        <nav className={styles.tabs} aria-label="로그인/회원가입">
          <TabButton active onClick={() => navigate("/login")}>
            로그인
          </TabButton>
          <TabButton active={false} onClick={() => navigate("/signup")}>
            회원가입
          </TabButton>
        </nav>

        <section className={styles.content}>
          <>
            <Field
              id="email"
              label="아이디 (이메일)"
              type="email"
              placeholder="example@udong.com"
              autoComplete="email"
            />
            <Field
              id="password"
              label="비밀번호"
              type="password"
              placeholder="비밀번호를 입력해주세요"
              autoComplete="current-password"
            />

            <div className={styles.row}>
              <label className={styles.keepLogin}>
                <input type="checkbox" className={styles.checkbox} />
                <span>로그인 상태 유지</span>
              </label>

              <a className={styles.findLink} href="#find">
                아이디/비밀번호 찾기
              </a>
            </div>

            <button type="button" className={styles.primaryBtn}>
              로그인
            </button>

            <div className={styles.dividerRow} aria-hidden="true">
              <span className={styles.dividerLine} />
              <span className={styles.dividerText}>SNS 계정으로 로그인</span>
              <span className={styles.dividerLine} />
            </div>

            <div className={styles.snsRow}>
              {/* 카카오 로그인 API 연동 */}
              <SnsButton variant="kakao" label="카카오로 로그인">
                K
              </SnsButton>
              {/* 네이버 로그인 API 연동 */}
              <SnsButton variant="naver" label="네이버로 로그인">
                N
              </SnsButton>
              {/* 구글 로그인 API 연동 */}
              <SnsButton variant="google" label="구글로 로그인">
                G
              </SnsButton>
            </div>
          </>
        </section>

        <footer className={styles.footer} />
      </main>
    </div>
  );
}