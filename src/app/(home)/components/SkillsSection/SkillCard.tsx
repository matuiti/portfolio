import { findSkillByName } from '@/data/skills';
import { SkillCardData } from './types';
import styles from './SkillsSection.module.css';

type SkillCardProps = {
  card: SkillCardData;
};

export const SkillCard = ({ card }: SkillCardProps) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>{card.title}</h3>
      <ul className={styles.skillList}>
        {card.skillNames.map((name) => {
          const skill = findSkillByName(name);
          return (
            <li key={name} className={styles.skillItem}>
              <span className={styles.skillName}>{name}</span>
              {skill && skill.labels.length > 0 && (
                <span className={styles.labels}>
                  {skill.labels.map((label) => (
                    <span key={label} className={styles.label}>
                      {label}
                    </span>
                  ))}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
