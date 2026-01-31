import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../css/SignupCard.module.css";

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

function Field({ label, id, type = "text", placeholder, rightSlot, hint }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <div className={styles.inputRow}>
        <input id={id} className={styles.input} type={type} placeholder={placeholder} />
        {rightSlot ? <div className={styles.rightSlot}>{rightSlot}</div> : null}
      </div>

      {hint ? <p className={styles.hint}>{hint}</p> : null}
    </div>
  );
}

function SelectField({ label, id, placeholder, options = [] }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.selectWrap}>
        <select id={id} className={styles.select} defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.chevron} aria-hidden="true" />
      </div>
    </div>
  );
}

function Divider() {
  return <hr className={styles.divider} />;
}

function SectionTitle({ children }) {
  return <h2 className={styles.sectionTitle}>{children}</h2>;
}

function Check({ checked, onChange, label, strong, rightLinkText, onRightLink }) {
  return (
    <div className={styles.checkRow}>
      <label className={`${styles.checkLabel} ${strong ? styles.checkStrong : ""}`}>
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className={styles.checkFake} aria-hidden="true" />
        <span>{label}</span>
      </label>

      {rightLinkText ? (
        <button type="button" className={styles.viewLink} onClick={onRightLink}>
          {rightLinkText}
        </button>
      ) : null}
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

export default function SignupCard() {
  const navigate = useNavigate();

  // 약관 체크 상태
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);

  const allChecked = useMemo(
    () => agreeTerms && agreePrivacy && agreeMarketing,
    [agreeTerms, agreePrivacy, agreeMarketing]
  );

  const requiredOk = useMemo(() => agreeTerms && agreePrivacy, [agreeTerms, agreePrivacy]);

  const toggleAll = (v) => {
    setAgreeTerms(v);
    setAgreePrivacy(v);
    setAgreeMarketing(v);
  };

  // 가입 완료 버튼 클릭 핸들러
  const handleSignupComplete = () => {
    navigate("/signup-complete");
  };

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.brand}>우동마켓</h1>
          <p className={styles.subtitle}>우리 동네 이웃과 함께해요</p>
        </header>

        <nav className={styles.tabs} aria-label="로그인/회원가입">
          <TabButton active={false} onClick={() => navigate("/login")}>
            로그인
          </TabButton>
          <TabButton active={true} onClick={() => navigate("/signup")}>
            회원가입
          </TabButton>
        </nav>

        <section className={styles.content}>
          {/* 1. 계정 정보 */}
          <SectionTitle>1. 계정 정보</SectionTitle>

          <Field
            label="아이디 (이메일)"
            id="email"
            type="email"
            placeholder="example@udong.com"
            rightSlot={
              <button type="button" className={styles.grayBtn}>
                중복 확인
              </button>
            }
          />

          <Field
            label="비밀번호"
            id="password"
            type="password"
            placeholder="영문, 숫자, 특수문자 포함 8자 이상"
          />

          <Field 
            label="비밀번호 확인" 
            id="password2" 
            type="password" 
            placeholder="비밀번호를 다시 입력해주세요" 
          />

          <Field
            label="닉네임"
            id="nickname"
            placeholder="우동마켓에서 사용할 별명"
            rightSlot={
              <button type="button" className={styles.grayBtn}>
                중복 확인
              </button>
            }
          />

          <Divider />

          {/* 2. 본인 인증 */}
          <SectionTitle>2. 본인 인증</SectionTitle>

          <Field label="이름" id="name" placeholder="실명 입력" />

          <div className={styles.birthRow}>
            <div className={styles.birthLeft}>
              <Field label="생년월일" id="birth" placeholder="8자리 (예: 19900101)" />
            </div>

            <div className={styles.birthRight}>
              <label className={styles.label} htmlFor="genderDigit">
                &nbsp;
              </label>
              <div className={styles.birthDashWrap}>
                <span className={styles.birthDash} aria-hidden="true">
                  -
                </span>
                <input
                  id="genderDigit"
                  className={styles.birthDigit}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  placeholder="1"
                />
                <span className={styles.birthMask} aria-hidden="true">
                  ●●●●●●
                </span>
              </div>
            </div>
          </div>

          {/* 휴대폰 본인인증 */}
          <SelectField
            label="통신사"
            id="carrier"
            placeholder="선택해주세요"
            options={[
              { value: "skt", label: "SKT" },
              { value: "kt", label: "KT" },
              { value: "lgu", label: "LG U+" },
              { value: "mvno", label: "알뜰폰(MVNO)" },
            ]}
          />

          <Field
            label="휴대폰 번호"
            id="phone"
            placeholder="- 없이 숫자만 입력"
            rightSlot={
              <button type="button" className={styles.outlineBtn}>
                인증
              </button>
            }
          />

          <Field
            label="인증번호"
            id="otp"
            placeholder="인증번호 입력"
            hint="인증번호를 받으신 뒤 입력해주세요."
          />

          <Divider />

          {/* 3. 약관 동의 */}
          <SectionTitle>3. 약관 동의</SectionTitle>

          <div className={styles.agreeBox}>
            <Check checked={allChecked} onChange={toggleAll} label="약관 전체 동의" strong />

            <div className={styles.agreeList}>
              <Check
                checked={agreeTerms}
                onChange={setAgreeTerms}
                label="[필수] 우동마켓 이용약관 동의"
                rightLinkText="보기"
                onRightLink={() => alert("이용약관 보기")}
              />
              <Check
                checked={agreePrivacy}
                onChange={setAgreePrivacy}
                label="[필수] 개인정보 수집 및 이용 동의"
                rightLinkText="보기"
                onRightLink={() => alert("개인정보 동의 보기")}
              />
              <Check
                checked={agreeMarketing}
                onChange={setAgreeMarketing}
                label="[선택] 마케팅 정보 수신 동의"
              />
            </div>
          </div>

          <button 
            type="button" 
            className={styles.primaryBtn} 
            disabled={!requiredOk}
            onClick={handleSignupComplete}
          >
            가입 완료 
          </button>

          <div className={styles.dividerRow} aria-hidden="true">
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>SNS 계정으로 간편 가입</span>
            <span className={styles.dividerLine} />
          </div>

          <div className={styles.snsRow}>
            <SnsButton variant="kakao" label="카카오로 간편가입">
              K
            </SnsButton>
            <SnsButton variant="naver" label="네이버로 간편가입">
              N
            </SnsButton>
            <SnsButton variant="google" label="구글로 간편가입">
              G
            </SnsButton>
          </div>

          <p className={styles.sellerCta}>
            우동마켓 판매자 가입을 원하시나요?{" "}
            <a className={styles.sellerLink} href="#seller">
              판매자로 가입하기
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}