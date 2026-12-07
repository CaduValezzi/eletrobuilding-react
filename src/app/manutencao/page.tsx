
import Image from "next/image";
import styles from "./maintenance.module.css";

export default function MaintenancePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Image
            src="/logo/logo.webp"
            alt="Eletro Building"
            width={180}
            height={75}
            className={styles.logo}
            priority
          />

          <div className={styles.headerStatus}>
            <span className={styles.statusDot} />
            SITE EM ATUALIZAÇÃO
          </div>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/images/electricity.webp"
            alt="Torres de transmissão de energia elétrica"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className={styles.image}
          />
          <div className={styles.imageShade} />

          <div className={styles.imageIndex}>
            <span>01</span>
            <span className={styles.indexLine} />
            <span>ENERGIA E INFRAESTRUTURA</span>
          </div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.contentInner}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              COMUNICADO INSTITUCIONAL
            </span>

            <h1>
              Energia que
              <br />
              não pode <span>falhar.</span>
            </h1>

            <div className={styles.divider} />

            <h2>
              Estamos evoluindo
              <span>.</span>
            </h2>

            <p>
              Estamos trabalhando em uma nova experiência
              digital para você. Nosso compromisso com
              engenharia, segurança e disponibilidade
              continua o mesmo.
            </p>

            <a
              href="https://wa.me/551149914110"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactButton}
            >
              <span>FALE COM NOSSA EQUIPE</span>
              <span className={styles.buttonArrow}>↗</span>
            </a>

            <div className={styles.availability}>
              <span />
              Nossa equipe continua disponível para atender você.
            </div>
          </div>

          <div className={styles.sideIndex}>
            <span>EB</span>
            <span>ENGENHARIA ELÉTRICA</span>
          </div>
        </div>
      </section>

      <section className={styles.info}>
        <div className={styles.infoInner}>
          <div className={styles.infoTitle}>
            <span>01 / ELETRO BUILDING</span>
            <h3>
              Precisão. Segurança.
              <strong> Disponibilidade.</strong>
            </h3>
          </div>

          <div className={styles.infoDescription}>
            <p>
              Soluções em engenharia elétrica para os
              segmentos industrial, comercial e residencial.
            </p>
            <span>BRASIL · DESDE SEMPRE EM MOVIMENTO</span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <Image
          src="/logo/logo.webp"
          alt="Eletro Building"
          width={110}
          height={46}
          className={styles.footerLogo}
        />

        <span>
          © 2026 ELETRO BUILDING COMÉRCIO E SERVIÇOS LTDA.
        </span>

        <a href="mailto:contato@eletrobuilding.com.br">
          CONTATO ↗
        </a>
      </footer>
    </main>
  );
}
