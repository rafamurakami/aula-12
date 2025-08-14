import React from 'react';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <span className={styles.config}>Configuração</span>
        <span className={styles.profile}>Perfil: ADM ?</span>
      </div>
      <nav className={styles.navBar}>
        <ul className={styles.navList}>
          <li><a href="#historico">Histórico</a></li>
          <li><a href="#listas">Listas</a></li>
          <li><a href="#promocoes">Promoções</a></li>
          <li><a href="#avaliacoes">Avaliações</a></li>
        </ul>
        <a href="#sair" className={styles.logout}>Sair</a>
      </nav>
    </header>
  );
};

export default Header;