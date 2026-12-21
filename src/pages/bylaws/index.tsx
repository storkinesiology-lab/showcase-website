import { Location, useLocation } from "../../app/providers/locationProvider";
import {
    articles,
    executiveCommittee,
    mission,
    organizationInfo,
    platforms,
    platformsIntro,
    roleDescriptions,
} from "./content";
import styles from "./index.module.scss";

const ExternalLink = ({ url }: { url: string }) => (
    <a className={styles.link} href={url} target="_blank" rel="noopener noreferrer">
        {url}
    </a>
);

export const ByLaws = () => {
    const { setLocation } = useLocation();
    setLocation(Location.ByLaws);

    return (
        <div className={styles.bylaws}>
            <h1 className={styles.title}>By-Laws</h1>
            <p className={styles.subtitle}>{organizationInfo.legalName}</p>

            <section className={styles.section}>
                <h2>Organization Information</h2>
                <p><strong>Legal name:</strong> {organizationInfo.legalName}</p>
                <p><strong>Address:</strong> {organizationInfo.address}</p>
                <p><strong>Employer Identification Number (EIN):</strong> {organizationInfo.ein}</p>
            </section>

            <section className={styles.section}>
                <h2>Mission</h2>
                <p>{mission.text}</p>
                <p>For more details: <ExternalLink url={mission.detailsUrl} /></p>
            </section>

            <section className={styles.section}>
                <h2>Executive Committee</h2>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Role</th>
                                <th className={styles.emailColumn}>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {executiveCommittee.map((member, index) => (
                                <tr key={index}>
                                    <td>{member.name ?? '—'}</td>
                                    <td>{member.role}</td>
                                    <td className={styles.emailColumn}>
                                        {member.email
                                            ? <a className={styles.link} href={`mailto:${member.email}`}>{member.email}</a>
                                            : '—'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {roleDescriptions.map(role => (
                    <p key={role.title}>
                        <strong>{role.title}:</strong> {role.text}
                    </p>
                ))}
            </section>

            <section className={styles.section}>
                <h2>STORK’s Platforms</h2>
                <p>{platformsIntro}</p>
                {platforms.map(platform => (
                    <p key={platform.title}>
                        <strong>{platform.title}.</strong> {platform.text}{' '}
                        {platform.url && <ExternalLink url={platform.url} />}
                    </p>
                ))}
            </section>

            <section className={styles.section}>
                <h2>Society By-Laws</h2>
                {articles.map(article => (
                    <div key={article.title} className={styles.article}>
                        <h3>{article.title}</h3>
                        <ol className={styles.clauses}>
                            {article.clauses.map((clause, index) => (
                                <li key={index}>{clause}</li>
                            ))}
                        </ol>
                    </div>
                ))}
            </section>
        </div>
    );
}
