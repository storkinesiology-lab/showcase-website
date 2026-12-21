// Content of the STORK By-Laws (2026), transcribed from STORK_By-Laws_2026.pdf.

export const organizationInfo = {
    legalName: 'Society for Transparency, Openness, and Replication in Kinesiology (STORK)',
    address: '200 Lees Avenue, K1N 6N5, Ottawa, ON, Canada',
    ein: '85-0520610',
};

export const mission = {
    text: 'The Society for Transparency, Openness, and Replication in Kinesiology (STORK) provides a platform for kinesiologists, movement scientists, sport and exercise scientists, physical activity and health scientists to come together to improve methods and practices within our respective disciplines. Anyone with an interest in improving kinesiology research, regardless of experience, is welcome to join. Whether you are an educator, coach, practitioner, researcher, student, athlete, or consumer of science – you are welcome. The only membership requirement is that you want to see Kinesiology and its related disciplines improve. STORK is a non-profit service organisation with the single goal of improving the quality of research in our respective fields.',
    detailsUrl: 'https://storkinesiology.org/mission',
};

export type CommitteeMember = {
    name?: string;
    role: string;
    email?: string;
};

export const executiveCommittee: CommitteeMember[] = [
    { name: 'Job Fransen', role: 'Executive Chair', email: 'job.fransen@storkinesiology.org' },
    { name: 'Matthieu P. Boisgontier', role: 'Co-Chair', email: 'matthieu.boisgontier@storkinesiology.org' },
    { name: 'François Jabouille', role: 'Treasurer', email: 'francois.jabouille@storkinesiology.org' },
    { name: 'Matthieu P. Boisgontier', role: 'Chair of Publications', email: 'matthieu.boisgontier@storkinesiology.org' },
    { name: 'Sjoerd Bruijn', role: 'Co-Editor-in-Chief of Communication in Kinesiology', email: 'sjoerd.bruijn@storkinesiology.org' },
    { name: 'Matthieu P. Boisgontier', role: 'Co-Editor-in-Chief of Communication in Kinesiology', email: 'matthieu.boisgontier@storkinesiology.org' },
    { name: 'Layan Fessler', role: 'Moderator-in-Chief of SportRxiv', email: 'layan.fessler@storkinesiology.org' },
    { name: 'Zack Zenko', role: 'Editor-in-Chief of Kinesiology Books', email: 'zzenko@csub.edu' },
    { name: 'Aaron Caldwell', role: 'Production Editor', email: 'aaron@storkinesiology.org' },
    { role: 'Outreach Chair' },
];

export type TitledParagraph = {
    title: string;
    text: string;
    url?: string;
};

export const roleDescriptions: TitledParagraph[] = [
    {
        title: 'Executive Chair',
        text: 'The Executive Chair serves as the principal organisational leader and chief executive of STORK. The Executive Chair’s core functions include: executive governance and committee leadership, i.e. leading the executive committee and overseeing all of STORK’s portfolios as well as setting the Society’s overarching direction and agenda; guiding STORK’s core mission of promoting open science, reproducibility, transparency, and accessibility across the movement sciences; acting as the primary external representative of the Society to institutions, partner organizations and the broader academic community; working with the executive team to coordinate society-wide initiatives, resolve high-level administrative issues and maintain operational continuity.',
    },
    {
        title: 'Co-Chair',
        text: 'Supports the Executive Chair and acts in that role when the Chair is unavailable.',
    },
    {
        title: 'Treasurer',
        text: 'Oversees financial administration, budgeting, banking, reimbursements, and coordination of required financial or tax filings, with appropriate reporting to the Executive Committee.',
    },
    {
        title: 'Chair of Publications',
        text: 'The Chair of Publications provides strategic leadership and oversight for STORK’s publication ecosystem, including Communications in Kinesiology (CiK), SportRxiv, Kinesiology Books, and any future publication initiatives established by the Society. They ensure that STORK’s publications advance the Society’s mission of promoting transparency, openness, reproducibility, and accessibility in movement sciences and related disciplines. They coordinate the activities of the Editors-in-Chief, Moderators-in-Chief, editorial boards, production team, and other publication leaders. They facilitate communication and collaboration among STORK publications and websites, promote coherence in policies and practices, and support the development and implementation of long-term publication strategies. They oversee the sustainability and growth of STORK’s publication infrastructure, including relationships with publishing platforms, libraries, indexing services, repositories, technical partners, funding agencies, and other external organizations. They work to secure the financial, technical, and organizational resources necessary to support publication activities while safeguarding their editorial independence. They implement policies that promote high standards of scholarly publishing, research integrity, transparency, open science, and innovation. They serve as the primary representative of STORK’s publication ecosystem and report to the Executive Committee on the status, achievements, and challenges of the Society’s publications. They do not exercise authority over editorial decisions for individual manuscripts, which remain the responsibility of the respective Editors-in-Chief or equivalent publication leaders, except when acting in a delegated editorial role.',
    },
    {
        title: 'Co-Editors-in-Chief of Communications in Kinesiology',
        text: 'The Co-Editors-in-Chief provide scientific, editorial, and strategic leadership for Communications in Kinesiology (CiK). They are responsible for ensuring the quality, integrity, transparency, and scholarly relevance of all content published by the journal and for maintaining its alignment with STORK’s mission and values. They oversee the editorial process, including manuscript evaluation, peer review, editorial decision-making, and publication standards. They appoint and supervise members of the editorial team, promote diversity of expertise within the board, and ensure that editorial practices reflect current best practices in scholarly publishing. They develop and implement journal policies in collaboration with the Chair of Publications. They represent the journal in external partnerships, indexing initiatives, and scholarly publishing organizations and work to increase the visibility, accessibility, and impact of the journal. They report to the Chair of Publications and collaborate with the publication production team and supporting institutions to ensure the long-term sustainability and editorial independence of the journal.',
    },
    {
        title: 'Moderator-in-Chief of SportRxiv',
        text: 'The Moderator-in-Chief provides scientific and operational leadership for SportRxiv, STORK’s preprint server for sport, exercise, health, and rehabilitation research. They are responsible for overseeing the moderation process and ensuring that all posted preprints meet the platform’s scope, quality standards, and policies while supporting the rapid and open dissemination of research. They supervise the moderation team, develop and implement moderation policies and procedures, and ensure consistent and transparent evaluation of submissions. They are responsible for maintaining the integrity of the platform by identifying and addressing concerns related to research ethics, academic integrity, plagiarism, inappropriate use of artificial intelligence, and other issues that may compromise the quality or credibility of the repository. They work to increase the visibility, accessibility, and impact of SportRxiv, promote engagement with the research community, and support initiatives that strengthen the preprint ecosystem and open science practices. They collaborate with technical partners at the University of Ottawa Library to ensure the sustainability and continued development of the platform. They report to the Publications Chair and provide regular updates on platform activity, moderation outcomes, strategic priorities, and emerging challenges.',
    },
    {
        title: 'Editor-in-Chief of Kinesiology Books',
        text: 'The Editor-in-Chief of Kinesiology Books serves as the chief editorial officer of Kinesiology Books and directs its editorial activities in accordance with the mission, bylaws, and policies of STORK. They oversee editorial standards and procedures in accordance with the Press and Author Guidelines. They exercise independent editorial judgment over individual works. They collaborate with technical partners at the University of Ottawa Library to ensure the sustainability and continued development of the platform. They report to the Publications Chair and provide regular updates on editorial activities, publication projects, strategic initiatives, resource needs, and emerging opportunities or challenges affecting the operation and sustainability of Kinesiology Books.',
    },
    {
        title: 'Production Editor',
        text: 'The Production Editor is responsible for managing the production and publication workflow of Communications in Kinesiology. They oversee copyediting, formatting, metadata management, and final publication to ensure that published content meets the technical, formatting, and quality standards of the publication. DOI registration is managed by the University of Ottawa Library. The Production Editor works closely with Editors-in-Chief and authors to facilitate efficient publication processes and maintain the quality of published works. They do not participate in editorial decisions regarding the acceptance or rejection of manuscripts.',
    },
    {
        title: 'Outreach Chair',
        text: 'The outreach Chair leads marketing efforts to communicate about and promote STORK. They organize conferences, public engagement efforts, and awards. They gather and analyze member statistics. They create consistent and engaging media through both print (i.e., posters, leaflets, and brochures) and digital channels (i.e., website and social media). Their activities may involve the management of third-party contractors.',
    },
];

export const platformsIntro = 'The following initiatives are core services of STORK. Their day-to-day editorial and moderation decisions should remain independent and be governed by their respective editorial or operational policies, while remaining aligned with STORK’s mission and applicable legal and ethical requirements.';

export const platforms: TitledParagraph[] = [
    {
        title: 'Communications in Kinesiology (CiK)',
        text: 'Communications in Kinesiology is STORK’s mission-driven, diamond open-access journal. It publishes work across kinesiology and movement and health sciences, with emphasis on methodological and ethical rigor, full reporting, transparency, disclosure, and appropriate data and materials sharing. Editorial decisions are based on the quality and rigor of the work rather than the direction or perceived impact of the results.',
        url: 'https://storkjournals.org/index.php/cik/about',
    },
    {
        title: 'SportRxiv',
        text: 'SportRxiv is a community-led, open-access preprint repository for sport, exercise, performance, kinesiology, and health research. It enables researchers to share scholarly work openly and rapidly while retaining ownership of their work. The service is operated as a nonprofit community initiative, with moderation designed to support responsible and accessible scholarly communication.',
        url: 'https://sportrxiv.org/index.php/server/index',
    },
    {
        title: 'Kinesiology Books (K-Books)',
        text: 'Kinesiology Books is STORK’s open-access press for scholarly and educational materials in kinesiology, sport science, exercise science, and related fields. It supports textbooks, edited volumes, monographs, methods guides, laboratory manuals, evidence-based practice guides, and other teaching resources, with a focus on accessible, transparent, open, and evidence-based scholarship.',
        url: 'https://kinesiologybooks.org/index.php/stork/about',
    },
];

export type Article = {
    title: string;
    clauses: string[];
};

export const articles: Article[] = [
    {
        title: 'Article I: Name and Purpose',
        clauses: [
            'The name of the organization is the Society for Transparency, Openness, and Replication in Kinesiology (STORK).',
            'STORK is a non-profit service organization whose purpose is to improve the quality, transparency, openness, reproducibility, replication, accessibility, and communication of research and education in kinesiology and related movement and health sciences.',
            'STORK may operate scholarly publications, repositories, educational resources, events, working groups, and other services consistent with this purpose.',
        ],
    },
    {
        title: 'Article II: Membership',
        clauses: [
            'Membership is open to individuals who support the mission of STORK, including researchers, students, educators, coaches, practitioners, professionals, athletes, and other members of the public with an interest in improving kinesiology and related fields.',
            'The Executive Committee may establish reasonable membership procedures, categories, dues, or eligibility requirements, provided that they are consistent with the inclusive purpose of the Society.',
            'Unless otherwise determined by the Executive Committee for a specific vote, members in good standing are eligible to participate in Society elections and member ballots. The Executive Committee may adopt practical procedures to define good standing and voting eligibility.',
        ],
    },
    {
        title: 'Article III: Governance and Officers',
        clauses: [
            'The Society shall be governed by an Executive Committee. The size and composition of the Executive Committee may vary according to the needs of the Society and need not remain fixed at a particular number.',
            'Core leadership positions shall ordinarily include an Executive Chair, a Co-Chair, and a Treasurer. Additional positions may include the Chair of Publications, Outreach Co-Chairs, Scientific Chair, publication or platform leads, and other officers or representatives established by the Executive Committee.',
            'The Executive Committee may designate publication and platform leads, including the Editor-in-Chief of Communications in Kinesiology, Moderator-in-Chief of SportRxiv, Editor-in-Chief of Kinesiology Books, Production Editor, and similar positions. Such leads may be voting or non-voting members of the Executive Committee as determined by the Executive Committee.',
            'Officers and role holders shall perform the duties ordinarily associated with their positions, the responsibilities described by the Society, and any additional duties reasonably assigned by the Executive Committee.',
            'The Executive Committee may combine, divide, rename, create, suspend, or discontinue officer or committee roles when reasonably necessary for the effective operation of STORK, provided that the functions of Chair and financial oversight remain assigned.',
        ],
    },
    {
        title: 'Article IV: Terms, Elections, Appointments, and Vacancies',
        clauses: [
            'Terms of elected or appointed service shall ordinarily be one year unless a different term is specified at the time of election or appointment.',
            'There is no mandatory maximum number of consecutive terms. STORK encourages periodic renewal of leadership, but an officer or committee member may continue to serve when willing and when no suitable successor is available, or when continuity is judged to be in the best interests of the Society.',
            'Elections shall ordinarily be held annually by electronic ballot. The Executive Committee may set a reasonable nomination period and election timetable. Self-nominations may be permitted.',
            'If only one eligible candidate stands for a position, that candidate may be elected by acclamation unless the Executive Committee determines that a ballot is appropriate.',
            'If no candidate stands for a position, the incumbent may remain in office with their consent until a successor is elected or appointed. If the incumbent does not wish to continue, the Executive Committee may appoint an eligible member to serve on an interim basis.',
            'A vacancy may be filled by majority vote of the Executive Committee for the remainder of the term or until the next election. Service in an interim vacancy does not restrict future eligibility.',
            'An officer or role holder may resign at any time by written notice. The Executive Committee may remove an officer or appointed role holder by a two-thirds vote when it determines that removal is necessary for the interests, functioning, or integrity of the Society, after providing the individual a reasonable opportunity to respond.',
        ],
    },
    {
        title: 'Article V: Meetings and Decision-Making',
        clauses: [
            'Meetings of the Executive Committee may be called by the Executive Chair or by a majority of Executive Committee members. Meetings may be held in person or by telephone, video conference, or other electronic means.',
            'Reasonable notice should be provided whenever practicable. In urgent circumstances, the Executive Committee may act on shorter notice if a majority agrees to proceed.',
            'A majority of the voting members of the Executive Committee constitutes a quorum. Unless these By-Laws specify otherwise, actions are approved by a majority of votes cast by members participating in a meeting at which a quorum is present.',
            'The Executive Committee may act without a meeting by electronic or written consent. An action approved by a majority of all voting Executive Committee members has the same effect as an action approved at a meeting, unless a greater threshold is required by these By-Laws.',
            'The Executive Committee should maintain reasonable records of material decisions, appointments, financial approvals, and amendments.',
        ],
    },
    {
        title: 'Article VI: Committees, Publications, and Initiatives',
        clauses: [
            'The Executive Committee may create, reorganize, or dissolve standing committees, ad hoc committees, working groups, editorial boards, and other initiatives as needed to conduct the work of the Society.',
            'Committee chairs and members may be elected or appointed as determined by the Executive Committee. Committee members need not be members of the Executive Committee.',
            'Committee and initiative leads may recruit additional volunteers, editors, moderators, reviewers, advisers, or working-group members, subject to any policies established by the Executive Committee.',
            'STORK may operate or support scholarly publishing and open-scholarship services, including Communications in Kinesiology, SportRxiv, and Kinesiology Books. The Executive Committee may establish, rename, transfer, suspend, or discontinue such initiatives when consistent with STORK’s mission and obligations.',
            'Editorial, peer-review, moderation, and publication decisions should be made according to the policies of each publication or platform and should not be directed by the Executive Committee for the purpose of influencing the outcome of an individual scholarly submission.',
        ],
    },
    {
        title: 'Article VII: Financial Administration and Conflicts of Interest',
        clauses: [
            'STORK funds shall be used solely to advance the purposes of the Society. No part of the net earnings of the Society shall inure to the private benefit of any member or officer, except for reasonable reimbursement or compensation for authorized expenses or services consistent with the Society’s non-profit status.',
            'The Treasurer shall maintain or oversee appropriate financial records and provide periodic reports to the Executive Committee.',
            'Material financial commitments, contracts, or changes to banking authority shall require approval in accordance with procedures adopted by the Executive Committee.',
            'Officers and committee members shall disclose material conflicts of interest relating to Society decisions and should not participate in a decision when the Executive Committee determines that recusal is appropriate. The Executive Committee may adopt a separate conflict-of-interest policy.',
        ],
    },
    {
        title: 'Article VIII: Amendments',
        clauses: [
            'Amendments or a complete restatement of these By-Laws may be proposed by the Executive Committee or by a petition signed or electronically supported by at least 10% of the Society’s members.',
            'Proposed amendments shall be communicated to members at least seven days before voting, unless a longer period is established by the Executive Committee.',
            'Voting may be conducted electronically. Unless otherwise required by law or these By-Laws, an amendment is approved by a majority of the valid votes returned during the announced voting period.',
            'The Executive Committee may make non-substantive administrative corrections, such as typographical corrections, updated contact information, role-holder names, or formatting changes, without a member vote, provided that such corrections do not change the meaning or governance rules of these By-Laws.',
        ],
    },
    {
        title: 'Article IX: Adoption and Continuity',
        clauses: [
            'Founding Executive Committee officers already serving at the time these bylaws are adopted will serve terms of two, three, or four years in length in order to create staggered terms within each of the three officer groups (graduate students and postdocs; early career researchers; and others).',
            'Following a majority vote of the founding Executive Committee officers, these bylaws will take effect for 90 days. During that time the Executive Committee will conduct a vote among Society members to ratify the bylaws. Approval by a majority of those who return ballots within two weeks shall result in indefinite adoption.',
        ],
    },
    {
        title: 'Article X: Dissolution',
        clauses: [
            'In the event of dissolution of the Society, whether voluntary or involuntary, the assets of the Society remaining after payment of all debts and obligations shall be distributed to one or more organizations organized and operated exclusively for charitable, educational, or scientific purposes and qualifying for tax-exempt status under Section 501(c)(3) of the Internal Revenue Code, or any successor provision, consistent with STORK’s purposes.',
        ],
    },
];
