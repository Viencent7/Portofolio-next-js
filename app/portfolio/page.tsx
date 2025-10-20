import styles from './portfolio.module.css';
import Header from '../components/header';

export default function portfolio(){ 
    return (
    <>
      <Header />
    <main className={`${styles.container} min-h-screen flex items-center justify-center`}>
      <div className={styles.card}>
        {/* Bagian kiri - Deskripsi */}
        <div className={styles.left}>
          <h1 className={styles.name}>Christoforus Viencent</h1>
          <p className={styles.role}>Frontend Developer</p>

          <p className={styles.bio}>
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam quasi consectetur repudiandae autem
           necessitatibus cupiditate soluta vero corporis omnis et! Consequuntur, deleniti dolorum nemo est
           neque commodi eveniet libero perferendis?
          </p>

          <div className={styles.skills}>
            <span>Next.js</span>
            <span>React</span>
            <span>Tailwind CSS</span>
            <span>Node.js</span>
          </div>

          <div className={styles.socials}>
            <a href="mailto:christo@example.com">Email</a>
            <a href="https://linkedin.com/in/username" target="_blank">LinkedIn</a>
            <a href="https://github.com/username" target="_blank">GitHub</a>
          </div>
        </div>

        <div className={styles.right}>
          <img
            src="https://plus.unsplash.com/premium_photo-1673967831980-1d377baaded2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
            alt="Foto Profil"
            className={styles.profileImage}
          />
        </div>
      </div>
    </main>

          <section className={styles.educationSection}>
        <h2 className={styles.sectionTitle}>Riwayat Pendidikan</h2>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>SMP Santo Andreas</h3>
              <p className={styles.timelineDate}>2018 - 2021</p>
              <p>Sekolah Menengah</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>SMA Kalam Kudus</h3>
              <p className={styles.timelineDate}>2021 - 2024</p>
              <p>Jurusan IPA</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>Univeresitas Tarmunagara</h3>
              <p className={styles.timelineDate}>2024 - Sekarang</p>
              <p>Fakultas Teknologi Informasi</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.languagesSection}>
  <h2 className={styles.sectionTitle}>Skills</h2>
  <div className={styles.languagesGrid}>
    <div className={styles.languageCard}>
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
      <p>JavaScript</p>
    </div>
    <div className={styles.languageCard}>
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" />
      <p>TypeScript</p>
    </div>
    <div className={styles.languageCard}>
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
      <p>Python</p>
    </div>
    <div className={styles.languageCard}>
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" />
      <p>Java</p>
    </div>
    <div className={styles.languageCard}>
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" />
      <p>C++</p>
    </div>
  </div>
</section>


 </>
    )
}