import { L1 } from './e1.js';
import { L2 } from './e2.js';
import { L3 } from './e3.js';
import { EX1 } from './e4.js';
import { EX2 } from './e5.js';

export const lessons = [...L1, ...L2, ...L3];
export const examsList = [...EX1, ...EX2];

/* ----------------------------------------------------------------
   True / False practice bank.

   Separate from the lessons and the five exams on purpose: it has
   its own storage keys in hum.js, so nothing here renumbers or
   overwrites a lecture question, an exam, a score or a progress
   record. Every statement is written from the course decks and the
   Egyptian laws file, and carries the slide or article it came from.
   ---------------------------------------------------------------- */

export const tfSets = [
 {
  "id": "tf1",
  "title": "Set 1: the profession, the themes, and professional responsibility",
  "scope": "Lectures 1, 2, 3-1 and 3-2",
  "items": [
   {
    "id": "tf1-1",
    "stem": "Engineering ethics became a subject of systematic study in the 1970s, which makes it younger than medical ethics.",
    "answer": true,
    "why": "The lecture dates systematic attention to the 1970s and contrasts it with the Hippocratic oath.",
    "ref": "Lecture 1 - slide 26"
   },
   {
    "id": "tf1-2",
    "stem": "The key concepts of engineering professional behaviour, as taught in this course, are competence, responsibility and safety.",
    "answer": true,
    "why": "These are the three named in the key-concepts slide; accountability is asked about, not added as a fourth.",
    "ref": "Lecture 1 - slide 32"
   },
   {
    "id": "tf1-3",
    "stem": "Ethical responsibility is shared, while legal responsibility is individual.",
    "answer": true,
    "why": "The slide sets the two side by side exactly this way, and asks what shared ethical responsibility means.",
    "ref": "Lecture 1 - slide 33"
   },
   {
    "id": "tf1-4",
    "stem": "The aim of teaching engineering ethics is to give students a rulebook of clear do's and don'ts to follow in practice.",
    "answer": false,
    "why": "The lecture says no such rulebook exists; students learn analytical tools instead.",
    "ref": "Lecture 1 - slide 35"
   },
   {
    "id": "tf1-5",
    "stem": "A silo mentality inside an engineering company ensures that every engineer benefits from the experience of the others.",
    "answer": false,
    "why": "A silo compartmentalises information, which is why the lecture calls for information sharing.",
    "ref": "Lecture 2 - slide 10"
   },
   {
    "id": "tf1-6",
    "stem": "Group thinking promotes innovation when a new engineering product is designed.",
    "answer": false,
    "why": "Group thinking promotes acceptance at the expense of critical thinking, so it works against innovation.",
    "ref": "Lecture 2 - slide 10"
   },
   {
    "id": "tf1-7",
    "stem": "Punishing engineering wrongdoing is more important than promoting responsible conduct, and legal concerns outweigh ethical ones.",
    "answer": false,
    "why": "Theme 4 reverses it: promoting responsible conduct matters more, and ethical concerns are more important than legal ones.",
    "ref": "Lecture 2 - slide 13"
   },
   {
    "id": "tf1-8",
    "stem": "Ethical relativism is the view that actions are morally right in a society when, and only because, they are approved by that society's law or custom.",
    "answer": true,
    "why": "That is the definition given, and it is followed by the question of whether you approve of it.",
    "ref": "Lecture 2 - slide 20"
   },
   {
    "id": "tf1-9",
    "stem": "Micro-ethics covers the general direction of technological development, while macro-ethics covers the decisions of individual engineers and companies.",
    "answer": false,
    "why": "The two are swapped: micro is the individual and company decisions, macro is the direction of development.",
    "ref": "Lecture 2 - slide 14"
   },
   {
    "id": "tf1-10",
    "stem": "Stakeholder theory limits a corporation's responsibilities to its shareholders and its customers.",
    "answer": false,
    "why": "The stake is vital, not shareholding: employees, dealers, suppliers, local communities and the public are all included.",
    "ref": "Lecture 2 - slide 19"
   },
   {
    "id": "tf1-11",
    "stem": "Engineering projects are carried out in partial ignorance, and the engineer's talent lies in completing the task safely with only partial knowledge.",
    "answer": true,
    "why": "The lecture lists partial ignorance as the first similarity to an experiment, and ties it to the safety factor.",
    "ref": "Lecture 3-1 - slide 6"
   },
   {
    "id": "tf1-12",
    "stem": "Informed consent should be the keystone in the interaction between engineers and the public.",
    "answer": true,
    "why": "Stated as a contrast with laboratory experiments, where consent is built into the protocol.",
    "ref": "Lecture 3-1 - slide 15"
   },
   {
    "id": "tf1-13",
    "stem": "Engineering projects differ from laboratory experiments in that they are not necessarily designed to produce very much knowledge.",
    "answer": true,
    "why": "This is the fourth contrast listed, and it is why the experiment analogy is limited.",
    "ref": "Lecture 3-1 - slide 15"
   },
   {
    "id": "tf1-14",
    "stem": "Responsibility for an engineering project rests with the engineers alone, since they alone understand the design.",
    "answer": false,
    "why": "Responsibility is shared with management, the public and others, and the lecture asks how the public shares it.",
    "ref": "Lecture 3-1 - slide 17"
   },
   {
    "id": "tf1-15",
    "stem": "Accountability, properly defined, means being willing to submit one's actions to moral inspection and being open and responsive to the assessments of others.",
    "answer": true,
    "why": "The lecture rejects the narrower reading of being blameworthy for misdeeds.",
    "ref": "Lecture 3-1 - slide 20"
   },
   {
    "id": "tf1-16",
    "stem": "A safe exit means that if a product fails it fails safely and the user can safely escape the harm.",
    "answer": true,
    "why": "The lecture adds that designing the safe exit is the responsibility of the design engineer.",
    "ref": "Lecture 3-1 - slide 20"
   },
   {
    "id": "tf1-17",
    "stem": "Design flaws, not human factors, are the primary cause of engineering disasters, and human factors play no part in them.",
    "answer": false,
    "why": "Human factors head the list of primary causes, and many design flaws are themselves the result of unethical practices.",
    "ref": "Lecture 3-1 - slide 13"
   },
   {
    "id": "tf1-18",
    "stem": "A conflict of interest exists only where money changes hands, so gifts and the use of insider information fall outside the definition.",
    "answer": false,
    "why": "The definition is an interest that might keep you from meeting your obligations; gifts, bribes, kickbacks and insider information are its own examples.",
    "ref": "Lecture 3-2 - slide 5"
   },
   {
    "id": "tf1-19",
    "stem": "Moonlighting, meaning work done in one's spare time for another company, is given as an example of a conflict of interest.",
    "answer": true,
    "why": "It appears under holding large interests in competing companies.",
    "ref": "Lecture 3-2 - slide 5"
   },
   {
    "id": "tf1-20",
    "stem": "Where a conflict of interest is unavoidable, the simplest and most effective response is to proceed after informing the clients and obtaining their consent.",
    "answer": true,
    "why": "The lecture calls this the simplest and most effective way to deal with a potential conflict.",
    "ref": "Lecture 3-2 - slide 8"
   },
   {
    "id": "tf1-21",
    "stem": "Confidentiality is justified only by the employer's commercial interest, and it has no limits.",
    "answer": false,
    "why": "The justifications include respect for autonomy and public benefit, and it stops where it is used to hide misdeeds.",
    "ref": "Lecture 3-2 - slide 11"
   },
   {
    "id": "tf1-22",
    "stem": "Internal whistleblowing means the information is passed outside the organisation, while external whistleblowing keeps it inside.",
    "answer": false,
    "why": "The two are swapped: internal stays inside the organisation, external goes outside it.",
    "ref": "Lecture 3-2 - slide 15"
   },
   {
    "id": "tf1-23",
    "stem": "One condition for permissible whistleblowing is that the harm reported is serious and has been adequately documented.",
    "answer": true,
    "why": "These are the first two of the five conditions; the remaining ones concern the channels used and the hope of remedy.",
    "ref": "Lecture 3-2 - slide 17"
   },
   {
    "id": "tf1-24",
    "stem": "Open and anonymous whistleblowing differ in whether the individual reveals their identity.",
    "answer": true,
    "why": "Open means the identity is revealed, anonymous means it is concealed.",
    "ref": "Lecture 3-2 - slide 15"
   },
   {
    "id": "tf1-25",
    "stem": "A whistleblower should take the matter outside the organisation first, and inform supervisors afterwards.",
    "answer": false,
    "why": "The procedures run the other way: normal channels first, supervisors kept informed throughout, and the professional society's ethics committee consulted before going outside.",
    "ref": "Lecture 3-2 - slides 20-22"
   }
  ]
 },
 {
  "id": "tf2",
  "title": "Set 2: safety, risk and the moral frameworks",
  "scope": "Lectures 4 and 5",
  "items": [
   {
    "id": "tf2-1",
    "stem": "Lowrance's definition of safety is that a thing is safe if its risks are judged to be acceptable.",
    "answer": true,
    "why": "The lecture offers it first and then improves on it, because groups may make no judgement at all.",
    "ref": "Lecture 4 - slide 5"
   },
   {
    "id": "tf2-2",
    "stem": "Absolute safety is attainable but not affordable.",
    "answer": false,
    "why": "It is neither attainable nor affordable, which is why the lecture asks what degree of safety satisfies everyone.",
    "ref": "Lecture 4 - slide 8"
   },
   {
    "id": "tf2-3",
    "stem": "Basic safety features may be dropped when the product is sold cheaply.",
    "answer": false,
    "why": "The lecture says the opposite: basic safety features must be met even if the product is cheap.",
    "ref": "Lecture 4 - slide 8"
   },
   {
    "id": "tf2-4",
    "stem": "People are more willing to be the subjects of their own experiments than of someone else's, and this is one factor in whether a risk is accepted.",
    "answer": true,
    "why": "This is the first factor affecting risk acceptability, under voluntary acceptance.",
    "ref": "Lecture 4 - slide 11"
   },
   {
    "id": "tf2-5",
    "stem": "Predictions of harm that lie in the future should be discounted by using higher probabilities.",
    "answer": false,
    "why": "The discount works the other way: future effects are entered with lower probabilities.",
    "ref": "Lecture 4 - slide 11"
   },
   {
    "id": "tf2-6",
    "stem": "Any improvement in the safety of an engineered product is usually accompanied by an increase in the cost of that product.",
    "answer": true,
    "why": "The lecture pairs the two directly, which is why safety decisions are cost decisions as well.",
    "ref": "Lecture 4 - slide 15"
   },
   {
    "id": "tf2-7",
    "stem": "Warranty expenses, litigation and loss of customer goodwill are secondary costs of an unsafe product, on top of its primary production costs.",
    "answer": true,
    "why": "These are the secondary costs the lecture lists for the manufacturer.",
    "ref": "Lecture 4 - slide 15"
   },
   {
    "id": "tf2-8",
    "stem": "Risk is usually designed into a product deliberately by the design engineer.",
    "answer": false,
    "why": "Risk is seldom intentionally designed in; it arises from the uncertainties the three kinds of engineer face.",
    "ref": "Lecture 4 - slide 16"
   },
   {
    "id": "tf2-9",
    "stem": "A risk-benefit analysis studies which design has the greatest merit, while a cost-benefit analysis asks whether the product is worth the risks of its use.",
    "answer": false,
    "why": "The two are swapped: the merit of a design is the cost-benefit study, and whether the risks are worth it is the risk-benefit study.",
    "ref": "Lecture 4 - slide 19"
   },
   {
    "id": "tf2-10",
    "stem": "Designing the safe exit of a product is the responsibility of the design engineer.",
    "answer": true,
    "why": "The lecture states this plainly, after defining the safe exit.",
    "ref": "Lecture 4 - slide 21"
   },
   {
    "id": "tf2-11",
    "stem": "Lifeboats, fire escapes and evacuation plans for critical facilities are given as examples of safe exits.",
    "answer": true,
    "why": "They are the examples attached to the definition of a safe exit.",
    "ref": "Lecture 4 - slide 21"
   },
   {
    "id": "tf2-12",
    "stem": "In industries where the cost of failure is less than the cost of fixing the problem, safety information tends to be shared freely.",
    "answer": false,
    "why": "That is exactly the case where information is not freely shared, which is one of the gaps in safety knowledge.",
    "ref": "Lecture 4 - slide 17"
   },
   {
    "id": "tf2-13",
    "stem": "Utilitarianism holds that we ought to maximise the overall good, taking into account all those affected by our actions.",
    "answer": true,
    "why": "It is the first of the five theories, and it gives equal consideration to everyone affected.",
    "ref": "Lecture 5 - slide 5"
   },
   {
    "id": "tf2-14",
    "stem": "Rights ethics and duty ethics are described as mirror images of each other.",
    "answer": true,
    "why": "Your right to life pairs with my duty not to kill you, and the lecture uses exactly that example.",
    "ref": "Lecture 5 - slide 5"
   },
   {
    "id": "tf2-15",
    "stem": "Virtue ethics places good character at the centre of morality.",
    "answer": true,
    "why": "It is listed fourth of the five theories, and it goes beyond rights and rules.",
    "ref": "Lecture 5 - slide 6"
   },
   {
    "id": "tf2-16",
    "stem": "Self-realisation ethics holds that right action consists in seeking self-fulfilment, understood in a selfish sense with no regard for others.",
    "answer": false,
    "why": "The self to be realised is defined by caring relationships, and the lecture says it is not a selfish point of view.",
    "ref": "Lecture 5 - slide 16"
   },
   {
    "id": "tf2-17",
    "stem": "Act-utilitarianism applies a set of rules regardless of the situation, while rule-utilitarianism applies the theory differently in each situation.",
    "answer": false,
    "why": "The two are swapped: act-utilitarianism judges each action in its own situation, rule-utilitarianism lives by a set of rules.",
    "ref": "Lecture 5 - slide 9"
   },
   {
    "id": "tf2-18",
    "stem": "Utilitarianism weighs the interests of each person affected equally and gives no preference to the members of a corporation.",
    "answer": true,
    "why": "This is how the lecture separates utilitarianism from a plain cost-benefit analysis.",
    "ref": "Lecture 5 - slide 8"
   },
   {
    "id": "tf2-19",
    "stem": "To apply utilitarianism to a project we identify the stakeholders and use a risk-benefit analysis rather than a cost-benefit analysis, especially for environmental impact.",
    "answer": true,
    "why": "Both steps are stated, and the risk-benefit preference is stated especially for environmental impact.",
    "ref": "Lecture 5 - slide 8"
   },
   {
    "id": "tf2-20",
    "stem": "The right to informed consent about the risks of technological products is not part of rights ethics; it belongs only to contract law.",
    "answer": false,
    "why": "It is one of the rights listed inside rights ethics, next to the right to life and the right not to be injured.",
    "ref": "Lecture 5 - slide 10"
   },
   {
    "id": "tf2-21",
    "stem": "Human rights and legal rights are the same thing, since the law always protects every human right.",
    "answer": false,
    "why": "The lecture asks whether the two can differ, and answers that human rights are the more general.",
    "ref": "Lecture 5 - slide 11"
   },
   {
    "id": "tf2-22",
    "stem": "Duty ethics holds that right actions are those required by principles of duty that respect the autonomy of individuals.",
    "answer": true,
    "why": "Autonomy, meaning self-determination, is the key word in the definition.",
    "ref": "Lecture 5 - slide 12"
   },
   {
    "id": "tf2-23",
    "stem": "Competence, honesty, courage and fairness are listed as virtues, while incompetence, dishonesty and arrogance are listed as vices.",
    "answer": true,
    "why": "The slide pairs each virtue with its vice in the same list.",
    "ref": "Lecture 5 - slide 14"
   },
   {
    "id": "tf2-24",
    "stem": "Of the five ethical theories, utilitarianism has won a clear consensus and the others are now obsolete.",
    "answer": false,
    "why": "No theory has won a consensus; each has versions, and they complement each other.",
    "ref": "Lecture 5 - slide 24"
   },
   {
    "id": "tf2-25",
    "stem": "When different loyalties conflict, virtue theory gives the guidance, and where a virtue such as loyalty needs to be satisfied, utilitarianism does.",
    "answer": false,
    "why": "The two are swapped: virtue theory for satisfying loyalty, utilitarianism for the conflict between loyalties.",
    "ref": "Lecture 5 - slide 25"
   }
  ]
 },
 {
  "id": "tf3",
  "title": "Set 3: regulation, standards and engineering contracts",
  "scope": "Lectures 6 and 7",
  "items": [
   {
    "id": "tf3-1",
    "stem": "Only a licensed engineer may sign, seal or stamp technical documentation such as reports, plans and calculations.",
    "answer": true,
    "why": "The regulation covers signing, sealing and stamping, and with it design analysis, repair, servicing and supervision.",
    "ref": "Lecture 6 - slide 5"
   },
   {
    "id": "tf3-2",
    "stem": "A licensed engineer's signature on a drawing transfers legal responsibility for the work to the client.",
    "answer": false,
    "why": "The licensed engineer takes legal responsibility for the work; the signature is what creates that responsibility, not what moves it away.",
    "ref": "Lecture 6 - slide 5"
   },
   {
    "id": "tf3-3",
    "stem": "Breaches of engineering law can lead to suspension or loss of licence and financial penalties, and to imprisonment where gross negligence has been a factor in loss of human life.",
    "answer": true,
    "why": "Imprisonment is conditional on gross negligence, which is what makes the sentence exact.",
    "ref": "Lecture 6 - slide 6"
   },
   {
    "id": "tf3-4",
    "stem": "It is legal for a practising engineer to jeopardise public safety provided the client has agreed to the risk.",
    "answer": false,
    "why": "It is illegal for a practising engineer to jeopardise public safety in any way; client agreement creates no exception.",
    "ref": "Lecture 6 - slide 6"
   },
   {
    "id": "tf3-5",
    "stem": "Laws set the rules for minimal compliance rather than providing the full substance of engineering ethics.",
    "answer": true,
    "why": "The lecture illustrates it with a pollutant limit that names no procedure for meeting it, and says ethics fills the gap.",
    "ref": "Lecture 6 - slide 14"
   },
   {
    "id": "tf3-6",
    "stem": "Regulations should be narrow and detailed, and should avoid holding engineers accountable for their decisions.",
    "answer": false,
    "why": "The lecture asks for regulations that are broad but written to hold engineers accountable for their decisions.",
    "ref": "Lecture 6 - slide 14"
   },
   {
    "id": "tf3-7",
    "stem": "A regulatory body needs to be independent from the other branches or arms of government.",
    "answer": true,
    "why": "It is described as an autonomous authority, and the slide asks why that independence is needed.",
    "ref": "Lecture 6 - slide 15"
   },
   {
    "id": "tf3-8",
    "stem": "The regulatory function is to protect the public and to maximise the profits of the regulated industry.",
    "answer": false,
    "why": "The two functions are to protect the public and to uphold public confidence.",
    "ref": "Lecture 6 - slide 15"
   },
   {
    "id": "tf3-9",
    "stem": "The Egyptian Environmental Affairs Agency works under the supervision of the Ministry of Environment and is the executive arm of the ministry at central level.",
    "answer": true,
    "why": "Both the supervision and the executive-arm role are stated, which is what makes it a regulatory arm and not a ministry.",
    "ref": "Lecture 6 - slide 17"
   },
   {
    "id": "tf3-10",
    "stem": "The Egyptian Environmental Affairs Agency was established by Law 66 of 1974.",
    "answer": false,
    "why": "It was restructured under Law 4 of 1994 for the protection of the environment. Law 66 of 1974 is the Engineers Syndicate law.",
    "ref": "Lecture 6 - slide 17"
   },
   {
    "id": "tf3-11",
    "stem": "Standards are explicit specifications that, when followed with care, ensure that stated criteria for interchangeability and quality will be attained.",
    "answer": true,
    "why": "That is the definition the lecture works from before listing the benefits.",
    "ref": "Lecture 6 - slide 22"
   },
   {
    "id": "tf3-12",
    "stem": "Standards raise production costs, because each component then has to be made to a separate specification.",
    "answer": false,
    "why": "They decrease production costs, and they serve as ready-made substitutes for lengthy design specifications.",
    "ref": "Lecture 6 - slide 22"
   },
   {
    "id": "tf3-13",
    "stem": "A code is a standard that has been enacted into law by an authority having jurisdiction, so that compliance is legally obligatory.",
    "answer": true,
    "why": "This is the distinction between a standard and a code that the exam keeps returning to.",
    "ref": "Lecture 6 - slide 25"
   },
   {
    "id": "tf3-14",
    "stem": "Descriptive standards tend to encourage innovation.",
    "answer": false,
    "why": "The lecture lists the opposite as a problem of standards: descriptive standards tend to hinder innovation.",
    "ref": "Lecture 6 - slide 26"
   },
   {
    "id": "tf3-15",
    "stem": "ASME's Boiler and Pressure Vessel Code was first issued in 1914, after two boiler explosions in Massachusetts shoe factories.",
    "answer": false,
    "why": "The explosions came in 1905 and 1906, and the first edition was issued in 1914 but published in 1915, so the dating has to be kept straight.",
    "ref": "Lecture 6 - slide 29"
   },
   {
    "id": "tf3-16",
    "stem": "IEEE develops each standard by appointing a single editor who drafts and issues it alone.",
    "answer": false,
    "why": "No standard is developed by one person alone; group collaboration and consensus are required.",
    "ref": "Lecture 6 - slide 31"
   },
   {
    "id": "tf3-17",
    "stem": "About half of a project's success is attributable to careful preparation during contract negotiations, and the other half to the management of the implementation.",
    "answer": true,
    "why": "The lecture splits it 50/50 in exactly that way.",
    "ref": "Lecture 7 - slide 11"
   },
   {
    "id": "tf3-18",
    "stem": "The four functions of an engineering contract are scope of work, period of performance, payment and arbitration.",
    "answer": false,
    "why": "The fourth function is termination, not arbitration. Arbitration is a dispute method, not a function of the contract.",
    "ref": "Lecture 7 - slide 13"
   },
   {
    "id": "tf3-19",
    "stem": "In a lump-sum contract the client reimburses the contractor for all project costs plus a fee, which makes it suitable where the scope is unclear.",
    "answer": false,
    "why": "That describes cost-plus. Lump sum is a fixed price for the whole project, and it needs a well-defined scope.",
    "ref": "Lecture 7 - slides 19-20"
   },
   {
    "id": "tf3-20",
    "stem": "A unit-price contract suits projects where the exact quantities are uncertain at the outset, because the contractor quotes a rate for each unit of work.",
    "answer": true,
    "why": "The total follows the actual quantities completed, which is what makes it fit uncertain quantities.",
    "ref": "Lecture 7 - slide 19"
   },
   {
    "id": "tf3-21",
    "stem": "In a build-operate-transfer contract a private entity builds a facility, operates it for a period, and then transfers ownership to the government.",
    "answer": true,
    "why": "BOOT is the variant that keeps ownership during operation; plain BOT transfers it at the end.",
    "ref": "Lecture 7 - slide 21"
   },
   {
    "id": "tf3-22",
    "stem": "The FIDIC Red Book covers design-build, where the contractor designs the mechanical and electrical works.",
    "answer": false,
    "why": "That is the Yellow Book. The Red Book covers works designed by the employer.",
    "ref": "Lecture 7 - slide 24"
   },
   {
    "id": "tf3-23",
    "stem": "The FIDIC Silver Book covers projects that follow the engineering, procurement and construction and turnkey approach.",
    "answer": true,
    "why": "Silver is the EPC and turnkey book, which pairs with the lump-sum turnkey agreement.",
    "ref": "Lecture 7 - slide 24"
   },
   {
    "id": "tf3-24",
    "stem": "The FIDIC Green Book is the full form for large civil works designed by the employer.",
    "answer": false,
    "why": "Green is the short form of contract; the employer-designed works are on the Red Book.",
    "ref": "Lecture 7 - slide 24"
   },
   {
    "id": "tf3-25",
    "stem": "Internal contracts are contracts in which both the principal and the contractor belong to the same organisation.",
    "answer": true,
    "why": "It is one of the two contract types classified by management relationship, next to subcontracts.",
    "ref": "Lecture 7 - slide 18"
   }
  ]
 },
 {
  "id": "tf4",
  "title": "Set 4: disputes, liability, environment and Egyptian law",
  "scope": "Lectures 8, 9 and 10",
  "items": [
   {
    "id": "tf4-1",
    "stem": "In mediation a neutral third party issues a binding decision, while in arbitration the third party only helps the parties find their own solution.",
    "answer": false,
    "why": "The two are swapped: mediation facilitates, arbitration decides and binds.",
    "ref": "Lecture 8 - slide 7"
   },
   {
    "id": "tf4-2",
    "stem": "Arbitration can only take place if it is provided for in a contract, or if the parties agree to it.",
    "answer": true,
    "why": "The lecture states it as a condition, which is what separates arbitration from a court's jurisdiction.",
    "ref": "Lecture 8 - slide 19"
   },
   {
    "id": "tf4-3",
    "stem": "Unless otherwise agreed, the arbitrator's award is final and binding and cannot be appealed, except in limited circumstances.",
    "answer": true,
    "why": "Litigation is the process where either party may appeal on an alleged material error.",
    "ref": "Lecture 8 - slide 22"
   },
   {
    "id": "tf4-4",
    "stem": "Sealing a document absolves the engineer of liability for negligence.",
    "answer": false,
    "why": "Sealing does not absolve; the courts still examine the engineer's conduct.",
    "ref": "Lecture 8 - slide 26"
   },
   {
    "id": "tf4-5",
    "stem": "Criminal liability requires a guilty mind, whereas civil liability typically deals with professional negligence or breach of contract.",
    "answer": true,
    "why": "The guilty mind means acting intentionally, knowingly cutting corners, or showing wilful disregard for safety.",
    "ref": "Lecture 8 - slide 29"
   },
   {
    "id": "tf4-6",
    "stem": "An employer's indemnity for negligent acts in a civil case removes the individual engineer's personal criminal responsibility for severe misconduct.",
    "answer": false,
    "why": "The engineer who signs or seals the plans stays personally responsible and can still face criminal prosecution.",
    "ref": "Lecture 8 - slide 29"
   },
   {
    "id": "tf4-7",
    "stem": "Environmental ethics is the study of the ethical relationships between human beings and the natural environment, including the nonhuman individuals that populate it.",
    "answer": true,
    "why": "That is the definition given, and it is why engineers are named as players in it.",
    "ref": "Lecture 9 - slide 9"
   },
   {
    "id": "tf4-8",
    "stem": "Sustainability has a single accepted definition on which developed and developing countries agree, and the tension between protecting the environment and enabling growth has been resolved.",
    "answer": false,
    "why": "The lecture says many definitions reveal a tension between those two ideals, and that social equality and governance have to be brought in.",
    "ref": "Lecture 9 - slides 13-14"
   },
   {
    "id": "tf4-9",
    "stem": "The UN Framework Convention on Climate Change was negotiated and signed by 154 states at the Earth Summit in Rio de Janeiro in 1992.",
    "answer": true,
    "why": "Both the number of states and the venue and date are stated on the slide.",
    "ref": "Lecture 9 - slide 15"
   },
   {
    "id": "tf4-10",
    "stem": "The Conference of the Parties meets every two years, and its first meeting was held in Berlin in March 1995.",
    "answer": false,
    "why": "The first meeting in Berlin in 1995 is right, but the COP meets every year.",
    "ref": "Lecture 9 - slide 16"
   },
   {
    "id": "tf4-11",
    "stem": "The Sustainable Development Goals were released in 2016 with a target date of 2030, and there are 17 of them.",
    "answer": true,
    "why": "Seventeen goals, released 2016, target 2030, and SDG-13 is the climate action one.",
    "ref": "Lecture 9 - slide 18"
   },
   {
    "id": "tf4-12",
    "stem": "Life cycle analysis assesses the environmental impact of a product only at the disposal stage of its life.",
    "answer": false,
    "why": "It runs from cradle to grave: raw material extraction, processing, manufacture, distribution, use, repair, and disposal or recycling.",
    "ref": "Lecture 9 - slide 21"
   },
   {
    "id": "tf4-13",
    "stem": "The precautionary principle requires waiting for incontrovertible scientific evidence before an activity suspected of harming the environment is controlled.",
    "answer": false,
    "why": "It requires the opposite: control the activity now on a strong suspicion, rather than wait for incontrovertible evidence.",
    "ref": "Lecture 9 - slide 30"
   },
   {
    "id": "tf4-14",
    "stem": "Command-and-control legislation identifies a harmful activity, imposes conditions or standards on it, and prohibits the forms of it that fail to comply.",
    "answer": true,
    "why": "These are the three elements of the category, and most environmental law falls into it.",
    "ref": "Lecture 9 - slide 26"
   },
   {
    "id": "tf4-15",
    "stem": "Environmental law developed during the late 20th century from public health regulations, and it now protects only human health, not nonhuman nature.",
    "answer": false,
    "why": "It grew out of public health regulation into protecting both human health and nonhuman nature.",
    "ref": "Lecture 9 - slide 24"
   },
   {
    "id": "tf4-16",
    "stem": "Practising engineering in Egypt requires registration with the Egyptian Engineers Syndicate under Law 66 of 1974.",
    "answer": true,
    "why": "Registration is the condition of lawful practice, which is the licensing point the regulation lecture makes in general form.",
    "ref": "Egyptian laws - Syndicate Law 66/1974, Article 7"
   },
   {
    "id": "tf4-17",
    "stem": "The Egyptian Environment Law was issued by Law 4 of 1994 and contains 104 articles.",
    "answer": true,
    "why": "The deck gives 104 articles across a preliminary chapter and the chapters on land, air and water protection, plus penalties.",
    "ref": "Egyptian laws - slide 14"
   },
   {
    "id": "tf4-18",
    "stem": "Under Environment Law 4 of 1994, the environmental impact assessment may be submitted to the competent authority at any time before the project is completed.",
    "answer": false,
    "why": "It must be submitted before implementation begins, not before completion.",
    "ref": "Egyptian laws - Law 4/1994, Article 19"
   },
   {
    "id": "tf4-19",
    "stem": "Under Environment Law 4 of 1994, the competent administrative authorities listed in Article 38 include the Egyptian Environmental Affairs Agency, the Suez Canal Authority and the petroleum authority.",
    "answer": true,
    "why": "The article lists those bodies, alongside the maritime safety authority, the ports authorities and the water police.",
    "ref": "Egyptian laws - Law 4/1994, Article 38"
   },
   {
    "id": "tf4-20",
    "stem": "Under Environment Law 4 of 1994, an environmental disaster is an accident caused by natural factors or human action that causes severe harm to the environment and whose response exceeds local capabilities.",
    "answer": true,
    "why": "That is the wording of the definition, and it is why the law then names the authorities that respond.",
    "ref": "Egyptian laws - Law 4/1994, Article 37"
   },
   {
    "id": "tf4-21",
    "stem": "The Egyptian Arbitration Law is Law 27 of 1994, and where the parties do not agree on the number of arbitrators it defaults to a single arbitrator.",
    "answer": false,
    "why": "The default is three arbitrators. The single arbitrator needs an agreement.",
    "ref": "Egyptian laws - Law 27/1994, Article 15"
   },
   {
    "id": "tf4-22",
    "stem": "An employment contract under the Egyptian Labour Law 12 of 2003 must be drawn up in writing in Arabic in three copies.",
    "answer": true,
    "why": "The three copies are one each for the parties and one lodged with the competent office.",
    "ref": "Egyptian laws - Labour Law 12/2003, Article 32"
   },
   {
    "id": "tf4-23",
    "stem": "Law 159 of 1981 regulates the establishment and the forms of companies in Egypt, and its amendments permitted single-person companies.",
    "answer": true,
    "why": "It is the general framework for companies, and the one-person company came in through the amendments.",
    "ref": "Egyptian laws - Companies Law 159/1981"
   },
   {
    "id": "tf4-24",
    "stem": "The law regulating contracts concluded by public entities recognises the public tender and the practice, and in both the price is arrived at by open negotiation between the parties.",
    "answer": false,
    "why": "The tender takes its price from the bids and the practice is the negotiated route; the two are not the same method.",
    "ref": "Egyptian laws - slide 34"
   },
   {
    "id": "tf4-25",
    "stem": "Environment Law 4 of 1994 protects the land, the air and the water environment, and its fourth chapter sets out incentives for compliance.",
    "answer": false,
    "why": "The fourth chapter is penalties. Incentives are a type of environmental law in the lecture, not a chapter of this law.",
    "ref": "Egyptian laws - slide 14"
   }
  ]
 }
];

/* ----------------------------------------------------------------
   Mixed practice bank, all sixteen lectures.

   Its own store in hum.js (hum.v1.mixed.m1), so nothing here touches
   a lecture question, an exam, a True/False set or any score.
   ---------------------------------------------------------------- */

export const mixedBank = {
 "id": "mixed1",
 "title": "Mixed practice bank: all sixteen lectures",
 "scope": "Lectures 1 to 9, the Egyptian laws, and business 1 to 5",
 "note": "Written to read the way the paper reads: long scenario stems, options that are half true, and the traps that separate the close answers. Separate from the five exams and from the True/False sets, with its own store.",
 "questions": [
  {
   "id": "mx1",
   "stem": "Engineering ethics is younger than medical ethics, and the lecture's explanation is that attention went to products and their effects rather than to the engineers who made them.",
   "tf": true,
   "correct": 0,
   "why": "The historical slide gives exactly that reason for the late start, then dates systematic attention to the 1970s.",
   "ref": "Lecture 1 — slide 26"
  },
  {
   "id": "mx2",
   "stem": "The Babylonian building code of 1758 BC is the oldest item in the lecture's historical list.",
   "tf": true,
   "correct": 0,
   "why": "It predates the steamboat code of 1838 and all the societies by millennia.",
   "ref": "Lecture 1 — slide 28"
  },
  {
   "id": "mx3",
   "stem": "The NSPE was founded in 1915 and the American Association of Engineers in 1934.",
   "tf": true,
   "correct": 1,
   "why": "The dates are swapped: the American Association of Engineers is 1915 and the NSPE 1934.",
   "ref": "Lecture 1 — slide 30"
  },
  {
   "id": "mx4",
   "stem": "An engineer who carries legal responsibility for a failure is, on the lecture's account, the only person ethically responsible for it.",
   "tf": true,
   "correct": 1,
   "why": "Legal responsibility is individual, but ethical responsibility is shared, which is the distinction the lecture draws.",
   "ref": "Lecture 1 — slide 33"
  },
  {
   "id": "mx5",
   "stem": "The lecture says competence is what college gives the engineer, while responsibility can be practised through any group work as a student.",
   "tf": true,
   "correct": 0,
   "why": "Both remarks sit on the key-concepts slide, under competence and responsibility.",
   "ref": "Lecture 1 — slide 32"
  },
  {
   "id": "mx6",
   "stem": "Promoting the public's well-being requires only that the engineer avoid acts the profession prohibits.",
   "tf": true,
   "correct": 1,
   "why": "That is one of three elements; preventing harm and actively promoting well-being are the other two.",
   "ref": "Lecture 1 — slide 23"
  },
  {
   "id": "mx7",
   "stem": "Engineering ethics became interdisciplinary in the 1970s, drawing on philosophy, social science, law and business theory.",
   "tf": true,
   "correct": 0,
   "why": "The slide uses that word and lists those disciplines alongside engineering theory.",
   "ref": "Lecture 1 — slide 26"
  },
  {
   "id": "mx8",
   "stem": "The two midterms together carry more marks than the final.",
   "tf": true,
   "correct": 1,
   "why": "The midterms are 25 and 20, so 45 between them, against 50 for the final. The trap is that two papers sound heavier than one.",
   "ref": "Lecture 1 — slide 6"
  },
  {
   "id": "mx9",
   "stem": "A student may move to another group to sit the exam when his timetable clashes, because attendance is not tracked.",
   "tf": true,
   "correct": 1,
   "why": "Not tracking attendance is not permission: the same slide says moving from one group to another is not allowed.",
   "ref": "Lecture 1 — slide 6"
  },
  {
   "id": "mx10",
   "stem": "Ethical relativism holds that an action is morally right within a society when, and only because, that society's law, custom or other conventions approve it.",
   "tf": true,
   "correct": 0,
   "why": "That is the lecture's definition, which it then opens for discussion rather than adopting.",
   "ref": "Lecture 2 — slide 20"
  },
  {
   "id": "mx11",
   "stem": "Preventive ethics means waiting for harm to occur and then analysing who caused it.",
   "tf": true,
   "correct": 1,
   "why": "Preventive ethics is reflection and action aimed at preventing moral harm and avoidable dilemmas, and the lecture compares it to designing safety systems and preventive maintenance.",
   "ref": "Lecture 2 — slide 18"
  },
  {
   "id": "mx12",
   "stem": "Stakeholder theory, in the lecture, covers employees, customers, dealers, suppliers, local communities and the general public.",
   "tf": true,
   "correct": 0,
   "why": "That is the list of groups with a vital stake in the corporation.",
   "ref": "Lecture 2 — slide 19"
  },
  {
   "id": "mx13",
   "stem": "The lecture lists group thinking as a cause of engineering problems because it promotes critical thinking at the expense of acceptance.",
   "tf": true,
   "correct": 1,
   "why": "It is the reverse: group thinking promotes acceptance at the expense of critical thinking.",
   "ref": "Lecture 2 — slide 10"
  },
  {
   "id": "mx14",
   "stem": "The five steps of resolving an ethical dilemma end with a well-reasoned decision, one that can be justified to others.",
   "tf": true,
   "correct": 0,
   "why": "The last step asks whether you can justify the decision to others, which is what makes it well reasoned.",
   "ref": "Lecture 2 — slide 23"
  },
  {
   "id": "mx15",
   "stem": "The design analogy treats moral choice as having a single permissible solution, just as engineering design does.",
   "tf": true,
   "correct": 1,
   "why": "The slide insists that design does not have only one solution, and that moral choice likewise involves alternative permissible solutions.",
   "ref": "Lecture 2 — slide 26"
  },
  {
   "id": "mx16",
   "stem": "A consultant is asked to sign a design for a plant that will serve 200,000 residents. He believes the design is adequate but not robust, and the client wants the signature today. Which set of the lecture's key concepts is being tested?",
   "options": [
    "Competence, responsibility and safety",
    "Competence, profitability and speed",
    "Loyalty, obedience and confidentiality",
    "Accountability, litigation and insurance"
   ],
   "correct": 0,
   "why": "The three key concepts are competence, responsibility and safety, and a signature on a design the engineer doubts puts all three in play at once.",
   "ref": "Lecture 1 — slide 32"
  },
  {
   "id": "mx17",
   "stem": "Which sequence puts the lecture's historical items in the right order, oldest first?",
   "options": [
    "Babylonian building code, steamboat code, Boston Society of Civil Engineers, NSPE",
    "Steamboat code, Babylonian building code, NSPE, Boston Society",
    "Boston Society, Babylonian building code, steamboat code, NSPE",
    "Babylonian building code, Boston Society, steamboat code, NSPE"
   ],
   "correct": 0,
   "why": "The dates are 1758 BC, 1838, 1848 and 1934, in that order.",
   "ref": "Lecture 1 — slides 28-30"
  },
  {
   "id": "mx18",
   "stem": "A student plans to prepare for the ethics paper by memorising a rulebook of do's and don'ts. What does the lecture say he will find?",
   "options": [
    "That no such rulebook exists, and the course teaches analytical tools applied to experience",
    "That the rulebook is the syndicate's code of conduct",
    "That the rulebook is the NSPE code",
    "That the rulebook is the law of contract"
   ],
   "correct": 0,
   "why": "The lecture says there is no ethics rulebook with hard and fast do's and don'ts, and that students learn analytical tools instead.",
   "ref": "Lecture 1 — slide 35"
  },
  {
   "id": "mx19",
   "stem": "An engineer argues that because he is an honest man, formal ethics teaching adds nothing to him. Which reply follows the lecture's own move?",
   "options": [
    "Character is not enough on its own: the lecture keeps the question open and turns to application, conditions and tools",
    "Character is enough and the course is redundant for him",
    "Ethics teaching replaces character",
    "Ethics is only a matter of company reputation"
   ],
   "correct": 0,
   "why": "The group discussion does not settle for character; it moves to whether ethics can be applied, by whom, when, how, and what the challenges are.",
   "ref": "Lecture 1 — slide 16"
  },
  {
   "id": "mx20",
   "stem": "A design team promises a completion date based on quick estimates, with the drawings far from finished. Which task does the lecture attach that ethical problem to?",
   "options": [
    "Scheduling of tasks",
    "Purchasing",
    "Recycling and disposal",
    "Shipping and installation"
   ],
   "correct": 0,
   "why": "The task list puts the promise of unrealistic completion based on insufficient data under scheduling of tasks.",
   "ref": "Lecture 2 — slide 7"
  },
  {
   "id": "mx21",
   "stem": "Which of the seven themes states that ethical concerns are more important than legal concerns?",
   "options": [
    "Theme 4",
    "Theme 1",
    "Theme 6",
    "Theme 7"
   ],
   "correct": 0,
   "why": "Theme 4 says promoting responsible conduct matters more than punishing wrongdoing, and that ethical concerns outrank legal ones.",
   "ref": "Lecture 2 — slide 13"
  },
  {
   "id": "mx22",
   "stem": "A company decides to predict the ethical risks of a new product line before any harm occurs. Which working concept from the lecture is that?",
   "options": [
    "Preventive ethics",
    "Ethical relativism",
    "Stakeholder theory",
    "The design analogy"
   ],
   "correct": 0,
   "why": "Preventive ethics is proactive prediction and analysis of dilemmas, compared to designing safety systems and preventive maintenance.",
   "ref": "Lecture 2 — slide 18"
  },
  {
   "id": "mx23",
   "stem": "Why does the lecture say engineering decisions are like engineering design?",
   "options": [
    "Both involve optimisation, feedback, alternative permissible solutions and uncertainty",
    "Both have exactly one correct answer",
    "Both are purely mathematical",
    "Both are governed by the code of the profession"
   ],
   "correct": 0,
   "why": "The design analogy rests on optimisation and feedback, several permissible solutions, and uncertainties and ambiguities.",
   "ref": "Lecture 2 — slide 26"
  },
  {
   "id": "mx24",
   "stem": "An exam asks which of these is a cause of engineering problems rather than a problem attached to one task:",
   "options": [
    "A silo mentality that compartmentalises information",
    "False advertising of availability",
    "Installation and training subcontracted out",
    "Operations manuals not ready"
   ],
   "correct": 0,
   "why": "The silo mentality is on the causes list, while the other three are task-level ethical problems.",
   "ref": "Lecture 2 — slides 8 and 10"
  },
  {
   "id": "mx25",
   "stem": "A manager argues that engineering ethics should now focus on corporations rather than on individual engineers. Which development does the lecture give as the reason?",
   "options": [
    "Large projects that only large organisations could undertake, exploding demand for engineers, and science-based training",
    "The arrival of computers in design",
    "The growth of professional codes after 1970",
    "The spread of litigation against engineers"
   ],
   "correct": 0,
   "why": "Those three developments are what the slide gives for the shift of focus from the ethical professional to the ethical corporation.",
   "ref": "Lecture 2 — slide 24"
  },
  {
   "id": "mx26",
   "stem": "A student writes that an ethical dilemma is a situation where one option is obviously right and the rest are obviously wrong. Which correction does the lecture give?",
   "options": [
    "A dilemma is where moral reasons conflict and it is not immediately obvious what should be done",
    "A dilemma is any decision with a financial cost",
    "A dilemma is a choice between two illegal options",
    "A dilemma is a disagreement between two engineers"
   ],
   "correct": 0,
   "why": "The definition is about conflicting moral reasons and the absence of an immediate obvious answer, and the lecture separates right-wrong problems from better-worse ones.",
   "ref": "Lecture 2 — slides 21 and 25"
  },
  {
   "id": "mx27",
   "stem": "The lecture calls engineering a natural experiment on a social scale, using human subjects.",
   "tf": true,
   "correct": 0,
   "why": "That is the first of the four contrasts with a laboratory experiment.",
   "ref": "Lecture 3-1 — slide 15"
  },
  {
   "id": "mx28",
   "stem": "Informed consent requires the consenter to be competent to process the information and make rational decisions.",
   "tf": true,
   "correct": 0,
   "why": "Competence is one of the five conditions the lecture lists for informed consent.",
   "ref": "Lecture 3-1 — slide 16"
  },
  {
   "id": "mx29",
   "stem": "The lecture says engineering projects are designed to produce as much knowledge as laboratory experiments.",
   "tf": true,
   "correct": 1,
   "why": "The fourth contrast says engineering projects are not necessarily designed to produce very much knowledge.",
   "ref": "Lecture 3-1 — slide 15"
  },
  {
   "id": "mx30",
   "stem": "The lecture's proper definition of accountability includes being willing to submit one's actions to moral inspection, being open, and being responsive to the assessments of others.",
   "tf": true,
   "correct": 0,
   "why": "Those three parts correct the usual, narrower sense of being blameworthy for misdeeds.",
   "ref": "Lecture 3-1 — slide 20"
  },
  {
   "id": "mx31",
   "stem": "A safe exit means the product must never fail.",
   "tf": true,
   "correct": 1,
   "why": "A safe exit accepts failure and requires that the product fail safely, can be abandoned safely, or lets the user escape it.",
   "ref": "Lecture 3-1 — slide 21"
  },
  {
   "id": "mx32",
   "stem": "The lecture calls it a comfortable illusion to think that in working for an employer one is no longer morally and personally identified with one's actions.",
   "tf": true,
   "correct": 0,
   "why": "That sentence sits among the implications for engineers as social experimenters.",
   "ref": "Lecture 3-1 — slide 19"
  },
  {
   "id": "mx33",
   "stem": "Non-governmental organisations are named in the lecture as bodies that can play the public's monitoring role.",
   "tf": true,
   "correct": 0,
   "why": "The responsibility slide says the public role can be played by specialised NGOs.",
   "ref": "Lecture 3-1 — slide 17"
  },
  {
   "id": "mx34",
   "stem": "Because some conflicts of interest are unavoidable, the lecture concludes that the engineer should simply refuse the work.",
   "tf": true,
   "correct": 1,
   "why": "The lecture says some are unavoidable or even acceptable, and gives the practical route: proceed after informing the client and obtaining consent.",
   "ref": "Lecture 3-2 — slide 8"
  },
  {
   "id": "mx35",
   "stem": "Confidentiality, in the lecture, is justified by respect for autonomy, by creating an atmosphere of trustworthiness, and by the public benefit of protected investment in development.",
   "tf": true,
   "correct": 0,
   "why": "Those three justifications are on the confidentiality slide, which then adds the limits.",
   "ref": "Lecture 3-2 — slide 11"
  },
  {
   "id": "mx36",
   "stem": "Whistleblowing that stays inside the organisation but outside the approved channels is called external whistleblowing.",
   "tf": true,
   "correct": 1,
   "why": "That is internal whistleblowing; external means the information goes outside the organisation.",
   "ref": "Lecture 3-2 — slide 15"
  },
  {
   "id": "mx37",
   "stem": "One of the conditions for permissible whistleblowing is a reasonable hope that the disclosure can prevent or remedy the harm.",
   "tf": true,
   "correct": 0,
   "why": "That is the fifth condition, and the slide asks whether culture might change one's view of it.",
   "ref": "Lecture 3-2 — slide 18"
  },
  {
   "id": "mx38",
   "stem": "The lecture lists job loss, impact on the family and the possibility of being blacklisted in the profession as impacts of whistleblowing.",
   "tf": true,
   "correct": 0,
   "why": "Those impacts are on the motives slide, next to the rights to pursue one's career.",
   "ref": "Lecture 3-2 — slide 19"
  },
  {
   "id": "mx39",
   "stem": "Absolute safety is attainable if the product is expensive enough.",
   "tf": true,
   "correct": 1,
   "why": "The lecture says absolute safety is neither attainable nor affordable, and that basic safety features must be met even in a cheap product.",
   "ref": "Lecture 4 — slide 8"
  },
  {
   "id": "mx40",
   "stem": "The lecture says people are more willing to accept a risk they chose themselves than one imposed on them.",
   "tf": true,
   "correct": 0,
   "why": "Voluntary acceptance is the first factor affecting the acceptability of risk, with the remark that people prefer being the subject of their own experiment.",
   "ref": "Lecture 4 — slide 11"
  },
  {
   "id": "mx41",
   "stem": "A legal settlement carrying a nondisclosure condition is one of the gaps the lecture gives in the information available about safety.",
   "tf": true,
   "correct": 0,
   "why": "Problems and causes not being revealed after such a settlement is the second of the four gaps.",
   "ref": "Lecture 4 — slide 17"
  },
  {
   "id": "mx42",
   "stem": "A hospital installs a new imaging system beside housing. Which set of conditions must be met before the residents' consent counts as informed?",
   "options": [
    "Voluntary, based on information a rational person would want, given by a competent person, widely disseminated, and given by a representative proxy group where that is needed",
    "Written, notarised and approved by a ministry",
    "Given by the contractor's engineer on the public's behalf",
    "Given after the system has operated for a year without incident"
   ],
   "correct": 0,
   "why": "Those are the five conditions on the informed-consent slide; an engineer consenting on the public's behalf is exactly what informed consent excludes.",
   "ref": "Lecture 3-1 — slide 16"
  },
  {
   "id": "mx43",
   "stem": "Which of these is one of the implications for engineers as social experimenters?",
   "options": [
    "Accepting a primary obligation to protect the safety of human subjects and respect their right of consent",
    "Leaving consent to the client's marketing department",
    "Treating the project as a controlled laboratory test",
    "Avoiding personal involvement in the project"
   ],
   "correct": 0,
   "why": "The first implication is that obligation, followed by awareness of the experimental nature of the project, personal involvement, and accountability.",
   "ref": "Lecture 3-1 — slide 18"
  },
  {
   "id": "mx44",
   "stem": "Why does the lecture say it is better for engineers if the public is educated and responsible enough to monitor a project's impact?",
   "options": [
    "Because responsibility is shared, and an informed public takes part of the monitoring burden",
    "Because it removes the engineer's liability",
    "Because it lowers the project cost",
    "Because the law requires public monitoring"
   ],
   "correct": 0,
   "why": "The responsibility slide says the engineer's responsibility is shared with management, the public and others, and that an educated public can monitor impact, with NGOs playing that role.",
   "ref": "Lecture 3-1 — slide 17"
  },
  {
   "id": "mx45",
   "stem": "A machine is likely to fail in a way that traps its operator inside. Which part of the safe-exit concept does that design breach?",
   "options": [
    "That the product fail safely, can be abandoned safely, or lets the user escape it",
    "That the product be cheap to buy",
    "That the product carry a warranty",
    "That the product be certified by a body"
   ],
   "correct": 0,
   "why": "Safe exit is exactly the requirement about failure: fail safely, be abandoned safely, or let the user escape.",
   "ref": "Lecture 3-1 — slide 21"
  },
  {
   "id": "mx46",
   "stem": "Which of these is one of the implications of the safe-exit concept that the lecture lists?",
   "options": [
    "Avenues for employees to report hazardous conditions without having to resort to whistleblowing",
    "A ban on night shifts in hazardous plants",
    "Insurance for the design engineer",
    "An annual audit by the client"
   ],
   "correct": 0,
   "why": "The three implications are regular maintenance and safety checks, free reporting avenues short of whistleblowing, and emergency procedures built on human factors engineering.",
   "ref": "Lecture 4 — slide 22"
  },
  {
   "id": "mx47",
   "stem": "An engineer buying equipment is offered a commission by a supplier on every order he places. Which of the lecture's questions is designed to expose that?",
   "options": [
    "Will maximising my interest negatively affect the client's interest?",
    "Is the supplier's price the lowest?",
    "Does my contract allow gifts?",
    "Will the client find out?"
   ],
   "correct": 0,
   "why": "The managing-conflicts slide asks what the client's interest is, what mine is, whether maximising mine hurts his, and whether I can always put his interest first.",
   "ref": "Lecture 3-2 — slide 7"
  },
  {
   "id": "mx48",
   "stem": "What does the lecture give as the simplest and most effective way to deal with a potential conflict of interest?",
   "options": [
    "Proceed with the work after informing the client and obtaining consent",
    "Resign from the project at once",
    "Keep silent and manage the conflict privately",
    "Ask the supplier to raise his price"
   ],
   "correct": 0,
   "why": "The slide calls informing the client and obtaining consent the simplest and most effective route, with a conversation with all parties about the circumstances.",
   "ref": "Lecture 3-2 — slide 8"
  },
  {
   "id": "mx49",
   "stem": "Which of these does the lecture give as a limit on confidentiality?",
   "options": [
    "When confidentiality is used to hide misdeeds",
    "When the client is a foreign firm",
    "When the engineer moves to another department",
    "When the information is technical"
   ],
   "correct": 0,
   "why": "The limit is hiding misdeeds, which is where the line has to be drawn and what can force an employee to whistleblow.",
   "ref": "Lecture 3-2 — slide 11"
  },
  {
   "id": "mx50",
   "stem": "Residents fear a waste site far more than the statistics suggest they should. Which of the lecture's factors explains that best?",
   "options": [
    "Whether the risk is accepted voluntarily, and whether the victims can be identified beforehand",
    "The size of the project's budget",
    "The nationality of the contractor",
    "The length of the risk report"
   ],
   "correct": 0,
   "why": "Voluntary acceptance and identifiable victims are two of the five factors, and the lecture adds that risk communication matters as much as assessment and management.",
   "ref": "Lecture 4 — slide 11"
  },
  {
   "id": "mx51",
   "stem": "A dam is justified because the electricity benefits outweigh the risk of drowning downstream. Which question does the lecture's risk-distribution point raise?",
   "options": [
    "Under what conditions is someone entitled to impose a risk on others for a supposed benefit to others?",
    "How much does the dam cost to build?",
    "Who will operate the dam?",
    "How long will construction take?"
   ],
   "correct": 0,
   "why": "Risk distribution is stated in exactly that form, which is the ethical question behind a risk-benefit justification.",
   "ref": "Lecture 4 — slide 19"
  },
  {
   "id": "mx52",
   "stem": "A manufacturer says the safety factor cannot be raised because the extra cost would make the product uncompetitive. Which answer does the lecture's cost-of-risk section support?",
   "options": [
    "Unsafe products carry secondary costs such as warranty, litigation, downtime and lost goodwill, which the price does not show",
    "Safety and cost are unrelated",
    "The safety factor is only a legal formality",
    "Secondary costs fall on the customer alone"
   ],
   "correct": 0,
   "why": "The slide lists the secondary costs a manufacturer bears beyond production cost, which is what the price comparison leaves out.",
   "ref": "Lecture 4 — slide 15"
  },
  {
   "id": "mx53",
   "stem": "Utilitarianism, as the lecture defines it, requires maximising the overall good while giving equal consideration to everyone affected.",
   "tf": true,
   "correct": 0,
   "why": "The definition on the utilitarianism slide has both halves: the most good, and equal consideration for all affected.",
   "ref": "Lecture 5 — slide 7"
  },
  {
   "id": "mx54",
   "stem": "Self-realization ethics says right action consists in seeking self-fulfilment, where the self to be realised is defined by caring relationships with others.",
   "tf": true,
   "correct": 0,
   "why": "The slide adds that this is not a selfish point of view, precisely because the self is defined through those relationships.",
   "ref": "Lecture 5 — slide 16"
  },
  {
   "id": "mx55",
   "stem": "The lecture calls rights ethics and duty ethics mirror images of each other.",
   "tf": true,
   "correct": 0,
   "why": "The slide says so and gives the example of a right to life matched by a duty not to kill.",
   "ref": "Lecture 5 — slide 5"
  },
  {
   "id": "mx56",
   "stem": "On the lecture's list of duties, 'do your duty' refers only to work obligations.",
   "tf": true,
   "correct": 1,
   "why": "The slide glosses it as referring to work, family and other special responsibilities.",
   "ref": "Lecture 5 — slide 13"
  },
  {
   "id": "mx57",
   "stem": "Proficiency motives, in the lecture, are about excellence in meeting the technical standards of the profession.",
   "tf": true,
   "correct": 0,
   "why": "The slide adds that students who study engineering are motivated by a desire for interesting and challenging work.",
   "ref": "Lecture 5 — slide 17"
  },
  {
   "id": "mx58",
   "stem": "The lecture treats compensation motives such as money, power and recognition as wrong in themselves.",
   "tf": true,
   "correct": 1,
   "why": "The slide says plainly that there is nothing wrong with them.",
   "ref": "Lecture 5 — slide 17"
  },
  {
   "id": "mx59",
   "stem": "Religious commitment, in the lecture, can set a higher moral standard than is conventional and, above all, provides standards.",
   "tf": true,
   "correct": 0,
   "why": "Those are the third and fourth of the four ways the slide gives, with the fourth in capitals.",
   "ref": "Lecture 5 — slide 20"
  },
  {
   "id": "mx60",
   "stem": "A code, in the lecture's distinction, is a standard enacted into law by an authority, so that the engineer or contractor is legally obliged to comply with it.",
   "tf": true,
   "correct": 0,
   "why": "That is the standards-versus-codes distinction on the slide.",
   "ref": "Lecture 6 — slide 25"
  },
  {
   "id": "mx61",
   "stem": "Standards may be established by companies for in-house use, by professional associations, by trade associations, and as parts of laws and official regulations.",
   "tf": true,
   "correct": 0,
   "why": "The slide lists all four sources.",
   "ref": "Lecture 6 — slide 25"
  },
  {
   "id": "mx62",
   "stem": "Descriptive standards tend to encourage innovation.",
   "tf": true,
   "correct": 1,
   "why": "The lecture says descriptive standards tend to hinder innovation, one of the problems of standards.",
   "ref": "Lecture 6 — slide 26"
  },
  {
   "id": "mx63",
   "stem": "The lecture warns that the public often assumes stricter regulations exist than actually do.",
   "tf": true,
   "correct": 0,
   "why": "That is the third problem of standards on the slide.",
   "ref": "Lecture 6 — slide 26"
  },
  {
   "id": "mx64",
   "stem": "ASME's founders met in New York in 1880 and agreed that standards would ensure safety, reliability and operational efficiency in machine design and mechanical production.",
   "tf": true,
   "correct": 0,
   "why": "The slide dates the first meeting to 1880 and gives those three aims.",
   "ref": "Lecture 6 — slide 28"
  },
  {
   "id": "mx65",
   "stem": "A contract's four functions, as the lecture gives them, are scope of work, period of performance, payment and termination.",
   "tf": true,
   "correct": 0,
   "why": "Those four are the functions, each with its own section on the following slides.",
   "ref": "Lecture 7 — slide 13"
  },
  {
   "id": "mx66",
   "stem": "A lump-sum contract shifts the risk of scope changes onto the client.",
   "tf": true,
   "correct": 1,
   "why": "The slide says the fixed price offers financial predictability for the client but carries the risk for the contractor if scope changes.",
   "ref": "Lecture 7 — slide 19"
  },
  {
   "id": "mx67",
   "stem": "In a BOOT contract the contractor owns the facility during the operating phase, unlike a BOT contract.",
   "tf": true,
   "correct": 0,
   "why": "BOOT adds ownership to build-operate-transfer, which is the difference the slide draws.",
   "ref": "Lecture 7 — slide 21"
  },
  {
   "id": "mx68",
   "stem": "Which of the five theories makes good character central to morality?",
   "options": [
    "Virtue ethics",
    "Rights ethics",
    "Utilitarianism",
    "Self-realization ethics"
   ],
   "correct": 0,
   "why": "Virtue ethics develops and manifests good character as defined by the virtues, which the lecture says goes further than rights and rules.",
   "ref": "Lecture 5 — slide 6"
  },
  {
   "id": "mx69",
   "stem": "Which of these is on the lecture's list of human rights in engineering?",
   "options": [
    "The right to informed consent about the risks of technological products",
    "The right to a job in one's field",
    "The right to own shares in the employer",
    "The right to patent an invention"
   ],
   "correct": 0,
   "why": "The list runs: life, privacy, not being injured, fair and honest exchange in a free market, and informed consent about technological risks.",
   "ref": "Lecture 5 — slide 10"
  },
  {
   "id": "mx70",
   "stem": "Which of these pairs a vice with the virtue it opposes, as the lecture lists them?",
   "options": [
    "Arrogance, against humility",
    "Courage, against cowardice",
    "Loyalty, against fairness",
    "Honesty, against competence"
   ],
   "correct": 0,
   "why": "The virtues are competence, honesty, courage, fairness, loyalty and humility, and the vices are their opposites: incompetence, dishonesty, cowardliness, unfairness, disloyalty and arrogance.",
   "ref": "Lecture 5 — slide 14"
  },
  {
   "id": "mx71",
   "stem": "A student says he chose engineering because he wants interesting and challenging work. Which motive is that, on the lecture's list?",
   "options": [
    "Proficiency",
    "Compensation",
    "Moral",
    "Self-realization"
   ],
   "correct": 0,
   "why": "The slide names that desire as the proficiency motive, alongside compensation and moral motives.",
   "ref": "Lecture 5 — slide 17"
  },
  {
   "id": "mx72",
   "stem": "Which of these does the lecture give as a regulatory body's publication?",
   "options": [
    "Annual reports, policy documents and guidance",
    "Arrest warrants",
    "The audited accounts of private firms",
    "Court judgments"
   ],
   "correct": 0,
   "why": "The regulatory-body slide says it issues annual reports, policy documents and guidance to improve practice.",
   "ref": "Lecture 6 — slide 15"
  },
  {
   "id": "mx73",
   "stem": "A trade association gets an important clause removed from a standard while another group imposes an unnecessary one. Which problem of standards is that?",
   "options": [
    "Special interests managing to impose or remove provisions",
    "Descriptive standards hindering innovation",
    "The public assuming stricter rules exist",
    "Standards being written by one person"
   ],
   "correct": 0,
   "why": "The slide names manufacturers, trade unions, exporters and importers as the special interests that do this, and calls both directions damaging.",
   "ref": "Lecture 6 — slide 26"
  },
  {
   "id": "mx74",
   "stem": "A contract must state when payments are received, from whom, how much, and the instructions for invoicing. Which of the four functions is that?",
   "options": [
    "Payment",
    "Scope of work",
    "Period of performance",
    "Termination"
   ],
   "correct": 0,
   "why": "The payment function covers those four items, and adds preset milestones for projects paid in instalments.",
   "ref": "Lecture 7 — slide 15"
  },
  {
   "id": "mx75",
   "stem": "A project has an unclear scope and the client agrees to reimburse all costs plus a fee. Which risk does the lecture attach to that arrangement?",
   "options": [
    "Higher financial risk for the client",
    "Higher financial risk for the contractor",
    "No financial risk for either party",
    "The risk moves to the regulator"
   ],
   "correct": 0,
   "why": "The cost-plus slide says it offers flexibility for unclear scopes but can carry higher financial risk for the client.",
   "ref": "Lecture 7 — slide 20"
  },
  {
   "id": "mx76",
   "stem": "Which FIDIC book covers design-build, where the contractor designs the mechanical, electrical, building and engineering works?",
   "options": [
    "The Yellow Book",
    "The Red Book",
    "The Silver Book",
    "The Green Book"
   ],
   "correct": 0,
   "why": "Yellow is design-build, Red is employer-designed works, Silver is EPC and turnkey, Green is the short form.",
   "ref": "Lecture 7 — slide 24"
  },
  {
   "id": "mx77",
   "stem": "Under a public-private partnership, what arrangement does the lecture describe?",
   "options": [
    "Collaboration between government and the private sector for infrastructure development",
    "The outright sale of a public asset to a private buyer",
    "A loan from a development bank",
    "A contract for maintenance only"
   ],
   "correct": 0,
   "why": "The PPP line describes collaboration between government and the private sector for infrastructure.",
   "ref": "Lecture 7 — slide 21"
  },
  {
   "id": "mx78",
   "stem": "The lecture names the Tacoma Narrows Bridge and the Titanic among failures that came from a combination of factors.",
   "tf": true,
   "correct": 0,
   "why": "The failure slide lists those cases next to Chernobyl, after naming communication, planning, budget and technical errors as the mix.",
   "ref": "Lecture 8 — slide 3"
  },
  {
   "id": "mx79",
   "stem": "Litigation is described as typically faster than arbitration because the courts work to fixed rules.",
   "tf": true,
   "correct": 1,
   "why": "The lecture says litigation usually takes longer because of the formal rules and the court backlog, while arbitration can be speedier.",
   "ref": "Lecture 8 — slide 20"
  },
  {
   "id": "mx80",
   "stem": "In litigation the parties choose the judge for his expertise in the field of the dispute.",
   "tf": true,
   "correct": 1,
   "why": "The judge is assigned by the court without the parties' input; choosing the decision-maker for expertise is an advantage of arbitration.",
   "ref": "Lecture 8 — slide 22"
  },
  {
   "id": "mx81",
   "stem": "The arbitrator's decision is final and binding and cannot be appealed, except in limited circumstances.",
   "tf": true,
   "correct": 0,
   "why": "That is the appeals point on the comparison slide, set against the appeal available in civil litigation.",
   "ref": "Lecture 8 — slide 22"
  },
  {
   "id": "mx82",
   "stem": "Engineering investigation is described as an evidence-based process that reconstructs events and determines the root cause.",
   "tf": true,
   "correct": 0,
   "why": "It collects design and construction documents, analyses contracts, runs forensic analysis, and ends in a structured technical report.",
   "ref": "Lecture 8 — slide 15"
  },
  {
   "id": "mx83",
   "stem": "Sealing a document absolves the engineer of liability for negligence.",
   "tf": true,
   "correct": 1,
   "why": "The lecture says sealing does not necessarily absolve the engineer, and the courts will still examine his conduct.",
   "ref": "Lecture 8 — slide 26"
  },
  {
   "id": "mx84",
   "stem": "The lecture says engineers can be held personally liable for mistakes even while working for an employer.",
   "tf": true,
   "correct": 0,
   "why": "Personal liability is one of the key aspects, which is why the individual who signs or seals is exposed.",
   "ref": "Lecture 8 — slide 26"
  },
  {
   "id": "mx85",
   "stem": "Aiding an unlicensed person to practise engineering is treated in the lecture only as an ethical breach, never a criminal one.",
   "tf": true,
   "correct": 1,
   "why": "The slide calls it an ethical breach and potentially a criminal one, because it jeopardises public safety.",
   "ref": "Lecture 8 — slide 31"
  },
  {
   "id": "mx86",
   "stem": "White-collar crimes in the lecture include bribery, kickbacks, embezzlement and falsified progress reports.",
   "tf": true,
   "correct": 0,
   "why": "The slide groups them under nonviolent business crimes centred on fraud, with fraudulent invoicing and forged documentation.",
   "ref": "Lecture 8 — slide 30"
  },
  {
   "id": "mx87",
   "stem": "The lecture warns that a student who cheats in exams or presents false excuses will most probably face civil or criminal liability later.",
   "tf": true,
   "correct": 0,
   "why": "That is the moment-of-truth slide at the end of the criminal liability section.",
   "ref": "Lecture 8 — slide 33"
  },
  {
   "id": "mx88",
   "stem": "Environmental law, in the lecture, covers principles, policies, directives and regulations enacted by local, national or international bodies to regulate human treatment of the nonhuman world.",
   "tf": true,
   "correct": 0,
   "why": "That is the definition on the environmental law slide.",
   "ref": "Lecture 9 — slide 24"
  },
  {
   "id": "mx89",
   "stem": "Set-aside schemes are one of the six types of environmental law in the lecture.",
   "tf": true,
   "correct": 0,
   "why": "The six are command-and-control, assessment mandates, economic incentives, set-aside schemes, the precautionary principle and polluter pays.",
   "ref": "Lecture 9 — slide 25"
  },
  {
   "id": "mx90",
   "stem": "The precautionary principle waits for incontrovertible scientific evidence before an activity is restricted.",
   "tf": true,
   "correct": 1,
   "why": "It is the opposite: strong suspicion is enough to control the activity now rather than wait for conclusive proof.",
   "ref": "Lecture 9 — slide 30"
  },
  {
   "id": "mx91",
   "stem": "Environment Law 4 of 1994 has a preliminary chapter, then parts on land, air and water pollution, then penalties.",
   "tf": true,
   "correct": 0,
   "why": "That is the structure on the law's opening page, which gives 104 articles.",
   "ref": "Egyptian laws — Environment Law 4/1994"
  },
  {
   "id": "mx92",
   "stem": "The arbitration law's list of commercial matters includes cutting roads and tunnels and reclaiming agricultural land.",
   "tf": true,
   "correct": 0,
   "why": "Both are on the list, next to construction, engineering and consultancy, energy supply and laying pipelines.",
   "ref": "Egyptian laws — Arbitration law, commercial matters"
  },
  {
   "id": "mx93",
   "stem": "Which of these does the lecture give as a cause of disputes rather than a cause of failure?",
   "options": [
    "Scope and variation",
    "Poor communication",
    "Budget overruns",
    "Material selection"
   ],
   "correct": 0,
   "why": "Scope and variation is on the disputes list; the other three are on the failure list.",
   "ref": "Lecture 8 — slides 3 and 6"
  },
  {
   "id": "mx94",
   "stem": "Which step of the litigation process follows discovery?",
   "options": [
    "Expert testimony",
    "Pleadings",
    "Filing a claim",
    "Judgment"
   ],
   "correct": 0,
   "why": "The order is filing a claim, pleadings, discovery, expert testimony, trial, judgment.",
   "ref": "Lecture 8 — slide 12"
  },
  {
   "id": "mx95",
   "stem": "What do the results of an engineering investigation become in a dispute, according to the lecture?",
   "options": [
    "Technical evidence, often presented by an expert witness",
    "The final judgment of the tribunal",
    "A confidential note that cannot be used",
    "An appendix to the contract"
   ],
   "correct": 0,
   "why": "The investigation's findings serve as technical evidence, and its confidentiality belongs to the expert's work, not to the findings once they enter proceedings.",
   "ref": "Lecture 8 — slide 15"
  },
  {
   "id": "mx96",
   "stem": "Which of these falls within the scope of engineering civil liability as the lecture lists it?",
   "options": [
    "Misrepresentation through false statements in professional services",
    "A supplier's late delivery to the site",
    "A salary dispute between the firm and a draughtsman",
    "A bank refusing a loan to the client"
   ],
   "correct": 0,
   "why": "The scope covers design failures, negligence, errors and omissions, and misrepresentation, with libel, slander and document mishandling also covered.",
   "ref": "Lecture 8 — slide 25"
  },
  {
   "id": "mx97",
   "stem": "What does the cost of professional liability insurance depend on, per the lecture?",
   "options": [
    "The number of employees, the type of project and the revenue",
    "The engineer's age and degree",
    "The client's nationality",
    "The number of drawings issued"
   ],
   "correct": 0,
   "why": "Those three factors are given on the insurance point of the key-aspects slide.",
   "ref": "Lecture 8 — slide 26"
  },
  {
   "id": "mx98",
   "stem": "Falsifying project data or issuing fraudulent invoices falls under which area of criminal liability?",
   "options": [
    "White-collar crime",
    "Gross negligence",
    "Worksite safety violation",
    "Environmental crime"
   ],
   "correct": 0,
   "why": "Fraud, bribery, embezzlement and falsified records are the white-collar group on the slide.",
   "ref": "Lecture 8 — slide 30"
  },
  {
   "id": "mx99",
   "stem": "An employer indemnifies an engineer for a negligent act within his duties. What does the lecture say about criminal prosecution?",
   "options": [
    "The engineer who signs or seals the plans stays personally responsible and may still face prosecution for severe misconduct",
    "The indemnity covers criminal prosecution as well",
    "The employer is prosecuted in the engineer's place",
    "Prosecution is barred once the indemnity is paid"
   ],
   "correct": 0,
   "why": "The slide says indemnity may cover negligent acts in civil cases, but the individual who signs or seals remains personally responsible and may still face criminal prosecution.",
   "ref": "Lecture 8 — slide 29"
  },
  {
   "id": "mx100",
   "stem": "What does the lecture give as the COP's key task?",
   "options": [
    "Reviewing the national communications and emission inventories submitted by the parties",
    "Setting national tax rates",
    "Funding the secretariat",
    "Appointing the arbitrators of climate disputes"
   ],
   "correct": 0,
   "why": "The COP reviews those submissions, then assesses the effects of measures and progress towards the convention's objective.",
   "ref": "Lecture 9 — slide 16"
  },
  {
   "id": "mx101",
   "stem": "Which of these is one of the six climate-positive actions under SDG-13?",
   "options": [
    "Confronting all climate risks and cooperating, since no country can succeed alone",
    "Expanding coal capacity",
    "Removing environmental reporting requirements",
    "Subsidising fossil fuels"
   ],
   "correct": 0,
   "why": "The six actions include confronting all climate risks and cooperation, and they call for fossil fuel subsidies to end, not grow.",
   "ref": "Lecture 9 — slide 20"
  },
  {
   "id": "mx102",
   "stem": "In the labour law as the file presents it, provisions specific to certain categories of workers sit:",
   "options": [
    "inside the law, alongside inspection, penalties and occupational safety and health",
    "outside the labour law altogether",
    "only in the constitution",
    "in the companies law"
   ],
   "correct": 0,
   "why": "The file's labour section lists organising articles on safety and health, articles on inspection and penalties, and provisions specific to certain categories of workers.",
   "ref": "Egyptian laws — Labour law"
  },
  {
   "id": "mx103",
   "stem": "The deck dates the global function era, with the split into marketing, HR, finance and R&D, to the late 20th century.",
   "tf": true,
   "correct": 0,
   "why": "The evolution slide puts corporate division into specialised functions in the late 20th century.",
   "ref": "Business 1 — slide 5"
  },
  {
   "id": "mx104",
   "stem": "Nokia's collapse is attributed in the deck partly to a fear of cannibalising its feature-phone revenue.",
   "tf": true,
   "correct": 0,
   "why": "Internal bureaucracy, including that fear, is one of the three causes given with the software shift and the delayed adaptation.",
   "ref": "Business 1 — slide 8"
  },
  {
   "id": "mx105",
   "stem": "Division of labour, economies of scale and standardisation are the three Ford innovations the deck names.",
   "tf": true,
   "correct": 0,
   "why": "They sit under the 1913 assembly line for the Model T.",
   "ref": "Business 1 — slide 9"
  },
  {
   "id": "mx106",
   "stem": "The deck lists proprietary technology and operational efficiency among the uncontrollable factors of the external environment.",
   "tf": true,
   "correct": 1,
   "why": "They are internal and controllable, alongside leadership style, human capital, liquidity and infrastructure.",
   "ref": "Business 1 — slide 19"
  },
  {
   "id": "mx107",
   "stem": "A clothing shop selling a T-shirt to a customer is a B2B transaction.",
   "tf": true,
   "correct": 1,
   "why": "That is B2C; B2B is a business selling to a business, such as a textile factory selling fabric to a clothing factory.",
   "ref": "Business 2 — slide 17"
  },
  {
   "id": "mx108",
   "stem": "The AMA definition of marketing covers creating, communicating, delivering and exchanging offerings that have value for customers, clients, partners and society.",
   "tf": true,
   "correct": 0,
   "why": "That is the definition on the marketing slide, with the four verbs set out under it.",
   "ref": "Business 2 — slide 5"
  },
  {
   "id": "mx109",
   "stem": "In the selling orientation the company starts with what it has produced and uses advertising, promotion and sales effort to persuade customers to buy.",
   "tf": true,
   "correct": 0,
   "why": "That is the push-what-we-have orientation, set against the marketing orientation that starts from customer needs.",
   "ref": "Business 2 — slide 3"
  },
  {
   "id": "mx110",
   "stem": "A niche or focused targeting strategy serves one narrow segment with a specialised offer.",
   "tf": true,
   "correct": 0,
   "why": "That is one of the three targeting strategies the deck lists with undifferentiated and differentiated.",
   "ref": "Business 3 — slide 3"
  },
  {
   "id": "mx111",
   "stem": "In the BCG matrix a star combines high market share with high sales growth and aligns with the growth stage.",
   "tf": true,
   "correct": 0,
   "why": "The alignment slide pairs stars with growth, question marks with introduction, cash cows with maturity and dogs with decline.",
   "ref": "Business 3 — slide 12"
  },
  {
   "id": "mx112",
   "stem": "The deck says a product in the dog cell should always be eliminated, with no exception.",
   "tf": true,
   "correct": 1,
   "why": "The exception given is a dog that has to be kept because another key product cannot be sold without it.",
   "ref": "Business 3 — slide 13"
  },
  {
   "id": "mx113",
   "stem": "SWOT's key question is how to use strengths to capture opportunities and reduce threats.",
   "tf": true,
   "correct": 0,
   "why": "That is the key question at the foot of the SWOT slide.",
   "ref": "Business 3 — slide 20"
  },
  {
   "id": "mx114",
   "stem": "The deck defines a budget as a record of the expenses a company has already paid.",
   "tf": true,
   "correct": 1,
   "why": "A budget is a financial plan estimating expected income and expenses over a period, used to control spending and allocate resources.",
   "ref": "Business 5 — slide 9"
  },
  {
   "id": "mx115",
   "stem": "A machine costing 500,000 with a 10-year life and a 50,000 residual value depreciates at 45,000 a year on the straight-line method.",
   "tf": true,
   "correct": 0,
   "why": "450,000 of depreciable cost over 10 years gives 45,000 a year, the deck's second example.",
   "ref": "Business 5 — slide 13"
  },
  {
   "id": "mx116",
   "stem": "Manufacturing overhead includes factory rent, maintenance and machine depreciation.",
   "tf": true,
   "correct": 0,
   "why": "The overhead category is the indirect production cost, given as electricity, rent, maintenance and depreciation.",
   "ref": "Business 5 — slide 4"
  },
  {
   "id": "mx117",
   "stem": "The deck says the plant with the higher sales is always the more profitable one.",
   "tf": true,
   "correct": 1,
   "why": "Its comparison shows the higher-selling plant earning the lower profit because its costs are higher.",
   "ref": "Business 4 — slide 15"
  },
  {
   "id": "mx118",
   "stem": "A firm holding 40% of its market loses its place within three years after missing a shift to software platforms. Which case does the deck use for that?",
   "options": [
    "Nokia",
    "Ford",
    "Kodak",
    "Blackberry"
   ],
   "correct": 0,
   "why": "The Nokia case gives the 40% share and the software paradigm shift as the missed move.",
   "ref": "Business 1 — slide 8"
  },
  {
   "id": "mx119",
   "stem": "Which stage of the evolution of business is marked by agile, software-driven models, platforms and AI integration?",
   "options": [
    "The 21st-century digital ecosystems stage",
    "The mass production era",
    "The global function era",
    "The industrial revolution"
   ],
   "correct": 0,
   "why": "The evolution slide assigns digital ecosystems, agile models and AI to the 21st century.",
   "ref": "Business 1 — slide 5"
  },
  {
   "id": "mx120",
   "stem": "A manager wants to know which function identifies customer needs, positions value propositions and drives profitable transactions. Which function is it?",
   "options": [
    "Marketing",
    "Operations",
    "Finance",
    "Human resources"
   ],
   "correct": 0,
   "why": "Those are the marketing tasks in the four-pillar table; operations converts inputs, finance manages capital, HR manages people.",
   "ref": "Business 1 — slide 14"
  },
  {
   "id": "mx121",
   "stem": "A firm sets its price below a competitor's while claiming higher quality, and lays the comparison out brand by brand. Which tool is the deck using?",
   "options": [
    "A competitor matrix",
    "A BCG matrix",
    "A SWOT analysis",
    "A product life cycle"
   ],
   "correct": 0,
   "why": "The competitor matrix rates each brand on price, quality, sustainability, distribution and promotion.",
   "ref": "Business 3 — slide 6"
  },
  {
   "id": "mx122",
   "stem": "A product in the maturity stage holds about 80% of its market with flat sales growth. In BCG terms it is:",
   "options": [
    "A cash cow",
    "A star",
    "A question mark",
    "A dog"
   ],
   "correct": 0,
   "why": "High share with low growth is the cash cow, and the deck's example of a captured market is exactly the 80% case.",
   "ref": "Business 3 — slide 13"
  },
  {
   "id": "mx123",
   "stem": "Which of these is a weakness rather than a threat in a SWOT analysis?",
   "options": [
    "An internal skill the firm lacks",
    "A new competitor entering the market",
    "A change in trade law",
    "A rise in material prices"
   ],
   "correct": 0,
   "why": "Weaknesses are internal and negative; the other three are external and negative, which makes them threats.",
   "ref": "Business 3 — slide 20"
  },
  {
   "id": "mx124",
   "stem": "A factory's sales are 900,000 pounds and its costs are 780,000. What is its profit?",
   "options": [
    "120,000",
    "180,000",
    "1,680,000",
    "80,000"
   ],
   "correct": 0,
   "why": "Profit is sales minus costs: 900,000 minus 780,000 gives 120,000.",
   "ref": "Business 4 — slide 8"
  },
  {
   "id": "mx125",
   "stem": "A firm's assets are 3 million pounds and its liabilities 1.2 million. What is its equity?",
   "options": [
    "1.8 million",
    "4.2 million",
    "1.2 million",
    "3 million"
   ],
   "correct": 0,
   "why": "Equity is assets minus liabilities, so 3 million minus 1.2 million gives 1.8 million.",
   "ref": "Business 4 — slides 4-6"
  },
  {
   "id": "mx126",
   "stem": "A factory produces 200 units at a total manufacturing cost of 120,000 pounds. What is the cost per unit?",
   "options": [
    "600",
    "60",
    "6,000",
    "1,200"
   ],
   "correct": 0,
   "why": "Product costing divides the total manufacturing cost by the units produced: 120,000 over 200 gives 600.",
   "ref": "Business 5 — slides 4 and 7"
  },
  {
   "id": "mx127",
   "stem": "The garment factory's business model lists which items as its resources?",
   "options": [
    "Machines, workers, fabrics and technology",
    "Clothing brands and retailers",
    "Revenue and costs",
    "T-shirts, trousers and jackets"
   ],
   "correct": 0,
   "why": "The example separates customers, products, resources, revenue and costs, with machines, workers, fabrics and technology as the resources.",
   "ref": "Business 5 — slide 3"
  },
  {
   "id": "mx128",
   "stem": "The lecture says engineers use judgement and not only technical decisions, which is part of why the profession needs ethics.",
   "tf": true,
   "correct": 0,
   "why": "That point comes in the recap of the first lecture, on the way to the key concepts.",
   "ref": "Lecture 2 — slide 2"
  },
  {
   "id": "mx129",
   "stem": "The course counts attendance at 5 marks even though attendance itself is not tracked.",
   "tf": true,
   "correct": 0,
   "why": "Both statements are on the evaluation slide, and the lecture does not treat them as a contradiction.",
   "ref": "Lecture 1 — slide 6"
  },
  {
   "id": "mx130",
   "stem": "The Hippocratic oath of 460-370 BC is given in the lecture as the earliest engineering code.",
   "tf": true,
   "correct": 1,
   "why": "The oath is medical; the earliest construction document on the list is the Babylonian building code of 1758 BC.",
   "ref": "Lecture 1 — slides 27-28"
  },
  {
   "id": "mx131",
   "stem": "Because responsibility is shared with management and the public, an individual engineer can never be held accountable for a failure.",
   "tf": true,
   "correct": 1,
   "why": "Shared responsibility does not remove accountability, which the lecture defines as submitting one's actions to moral inspection and answering to others.",
   "ref": "Lecture 3-1 — slides 17-20"
  },
  {
   "id": "mx132",
   "stem": "The lecture's causes of engineering problems include dishonesty and management pressure for shortcuts.",
   "tf": true,
   "correct": 0,
   "why": "That cause sits in the list next to inattention to how the product performs, with the question of what your bottom line is.",
   "ref": "Lecture 2 — slide 10"
  },
  {
   "id": "mx133",
   "stem": "Following a product's performance after the project is complete is one of the lecture's remedies, under inattention to how the product performs.",
   "tf": true,
   "correct": 0,
   "why": "The cause is inattention, and the need given is to monitor performance after project completion.",
   "ref": "Lecture 2 — slide 10"
  },
  {
   "id": "mx134",
   "stem": "The design analogy says uncertainties and ambiguities belong to design but not to moral decisions.",
   "tf": true,
   "correct": 1,
   "why": "The analogy rests on both having uncertainties and ambiguities, alternative permissible solutions, and feedback.",
   "ref": "Lecture 2 — slide 26"
  },
  {
   "id": "mx135",
   "stem": "The lecture calls informed consent the keystone of the interaction between engineers and the public.",
   "tf": true,
   "correct": 0,
   "why": "That is the phrase on the contrasts slide, and the next slide sets out its five conditions.",
   "ref": "Lecture 3-1 — slide 15"
  },
  {
   "id": "mx136",
   "stem": "The lecture counts materials failure as the single cause of engineering disasters, excluding human factors.",
   "tf": true,
   "correct": 1,
   "why": "Human factors come first on the list, and materials failure is one of four causes that can also combine.",
   "ref": "Lecture 3-1 — slide 13"
  },
  {
   "id": "mx137",
   "stem": "The lecture's example of a confidentiality agreement covers business operations, customer information, intellectual property and production processes.",
   "tf": true,
   "correct": 0,
   "why": "Those are among the items on the sample list, which ends with the advice to check first when in doubt.",
   "ref": "Lecture 3-2 — slide 12"
  },
  {
   "id": "mx138",
   "stem": "The lecture warns that waiting too long to express an objection may create the appearance of plotting for personal advantage.",
   "tf": true,
   "correct": 0,
   "why": "That is commonsense procedure 2, about being prompt.",
   "ref": "Lecture 3-2 — slide 20"
  },
  {
   "id": "mx139",
   "stem": "Consulting a lawyer about potential legal liability is one of the lecture's commonsense procedures before going outside the organisation.",
   "tf": true,
   "correct": 0,
   "why": "It is procedure 8, right after consulting the professional society's ethics committee.",
   "ref": "Lecture 3-2 — slide 22"
  },
  {
   "id": "mx140",
   "stem": "The lecture says a whistleblower's motive is always public interest.",
   "tf": true,
   "correct": 1,
   "why": "It lists public interest, self interest such as fame or revenge, dedication to the profession, and religious commitment.",
   "ref": "Lecture 3-2 — slide 19"
  },
  {
   "id": "mx141",
   "stem": "Theme 1 says engineering projects are social experiments that generate new possibilities and risks, and that engineers share responsibility for creating benefits, preventing harm and pointing out dangers.",
   "tf": true,
   "correct": 0,
   "why": "That is the first of the seven themes, stated almost verbatim.",
   "ref": "Lecture 2 — slide 12"
  },
  {
   "id": "mx142",
   "stem": "The lecture's five-step method for ethical dilemmas begins with being informed about the facts.",
   "tf": true,
   "correct": 1,
   "why": "It begins with moral clarity, then conceptual clarity, then the facts, then the options, then the reasoned decision.",
   "ref": "Lecture 2 — slide 22"
  },
  {
   "id": "mx143",
   "stem": "A firm wants to avoid ethical problems by writing a detailed procedure for every situation. Which of the lecture's points bears on that?",
   "options": [
    "There is no rulebook of do's and don'ts; what students learn is analytical tools and judgement",
    "Written procedures replace the need for judgement",
    "A professional code settles every case in advance",
    "The law answers every ethical question"
   ],
   "correct": 0,
   "why": "The lecture is explicit that no ethics rulebook exists, and that analytical tools applied to experience are what the course teaches.",
   "ref": "Lecture 1 — slide 35"
  },
  {
   "id": "mx144",
   "stem": "A team treats one successful prototype test under ideal conditions as proof that the design is sound. Which part of the experiment comparison does that ignore?",
   "options": [
    "That projects are carried out in partial ignorance and need monitoring and feedback",
    "That projects have certain outcomes",
    "That projects are conducted in laboratories",
    "That projects exist to produce knowledge"
   ],
   "correct": 0,
   "why": "The task list itself warns about prototypes tested only under the most favourable conditions, and the comparison adds partial ignorance and feedback.",
   "ref": "Lecture 3-1 — slides 6 and 2-7"
  },
  {
   "id": "mx145",
   "stem": "An engineer says his duty ended when the plant was handed over. Which point from the task list answers him?",
   "options": [
    "Monitoring the effect of the product after completion is itself one of the engineer's tasks",
    "Responsibility ends at handover",
    "The client takes over all risk",
    "The law assigns the risk to the operator"
   ],
   "correct": 0,
   "why": "The list of tasks runs through use, maintenance and monitoring the product's effect, with inattention to performance given as a cause of problems.",
   "ref": "Lecture 2 — slide 8"
  },
  {
   "id": "mx146",
   "stem": "Which of these best captures what the lecture means by calling engineering ethics interdisciplinary?",
   "options": [
    "It draws on philosophy, social science, law and business theory as well as engineering theory",
    "It is taught by several departments at once",
    "It borrows its cases from medicine",
    "It is written by engineers alone"
   ],
   "correct": 0,
   "why": "The slide names those four disciplines alongside engineering theory as the 1970s made the field interdisciplinary.",
   "ref": "Lecture 1 — slide 26"
  },
  {
   "id": "mx147",
   "stem": "A manager says ethical responsibility belongs to the firm, so an engineer should stay quiet about a design doubt. Which lecture point answers him?",
   "options": [
    "Ethical responsibility is shared, and the engineer remains morally and personally identified with his actions",
    "Ethical responsibility is individual, so the firm is irrelevant",
    "The firm is legally responsible, so the engineer says nothing",
    "Responsibility belongs to the client who ordered the design"
   ],
   "correct": 0,
   "why": "The lecture pairs shared ethical responsibility with the warning that working for an employer does not dissolve personal identification with one's actions.",
   "ref": "Lecture 1 — slide 33 and Lecture 3-1 — slide 19"
  },
  {
   "id": "mx148",
   "stem": "The lecture keeps the question of whether an ethical person can be an ethical engineer open. Which answer does the course build towards?",
   "options": [
    "That professional ethics is not merely personal intention, and applying it needs conditions and tools",
    "That personal character is sufficient",
    "That ethics cannot be taught at all",
    "That the law replaces ethics"
   ],
   "correct": 0,
   "why": "The discussion questions move to application: whether it can be applied, by whom, when, how, and what the challenges are.",
   "ref": "Lecture 1 — slide 16"
  },
  {
   "id": "mx149",
   "stem": "Which of these is the task-level ethical problem the lecture attaches to advertising and sales?",
   "options": [
    "False advertising about availability or quality",
    "Inadequate testing of purchased parts",
    "Operations manuals not ready",
    "The absence of a safety exit"
   ],
   "correct": 0,
   "why": "Advertising and sales carries false advertising, with availability and quality named as the two things misrepresented.",
   "ref": "Lecture 2 — slide 8"
  },
  {
   "id": "mx150",
   "stem": "A firm wants every objection in writing, raised promptly and in a low-key manner, with no personal criticism. Which part of the lecture does that follow?",
   "options": [
    "The commonsense procedures for raising objections",
    "The definition of a conflict of interest",
    "The types of whistleblowing",
    "The implications of the safe-exit concept"
   ],
   "correct": 0,
   "why": "Procedures 2, 3, 4 and 5 cover promptness, a tactful manner, keeping supervisors informed, and accurate records.",
   "ref": "Lecture 3-2 — slides 20-21"
  },
  {
   "id": "mx151",
   "stem": "An engineer reports a violation to a regulator after every internal channel, up to the highest management level, produced no satisfaction. Which condition of permissible whistleblowing has he met?",
   "options": [
    "The regular channels were used up to the highest levels of management",
    "The harm was undocumented",
    "The report went only to his immediate superior",
    "There was no hope of remedying the harm"
   ],
   "correct": 0,
   "why": "That is condition 4, and the documented harm and the hope of remedy are separate conditions that must also hold.",
   "ref": "Lecture 3-2 — slide 18"
  },
  {
   "id": "mx152",
   "stem": "Which statement best captures what the lecture means by an alert engineer?",
   "options": [
    "One who keeps a questioning attitude and stays informed at every stage of the project",
    "One who avoids questioning his superiors",
    "One who works only from handbooks and programs",
    "One who leaves site work entirely to the technicians"
   ],
   "correct": 0,
   "why": "The lecture asks engineers to visit shop floors, exchange ideas freely, and keep a questioning attitude, which it ties to safety.",
   "ref": "Lecture 3-1 — slides 8-9"
  },
  {
   "id": "mx153",
   "stem": "The lecture notes that a group may make no judgement at all about whether a risk is acceptable, which is one reason it prefers the reasonable-person definition of safety.",
   "tf": true,
   "correct": 0,
   "why": "The slide lists under- and over-estimation and no judgement at all before giving the better definition.",
   "ref": "Lecture 4 — slide 5"
  },
  {
   "id": "mx154",
   "stem": "The lecture says risk is often deliberately designed into a product.",
   "tf": true,
   "correct": 1,
   "why": "It says risk is seldom intentionally designed in, and arises from the uncertainties the design, manufacturing and sales engineers face.",
   "ref": "Lecture 4 — slide 16"
  },
  {
   "id": "mx155",
   "stem": "Sources of uncertainty in design include the purpose of the design, manufacturing and material problems, and product applications.",
   "tf": true,
   "correct": 0,
   "why": "Those three are the sources the slide gives, spread across the design, manufacturing and sales engineers.",
   "ref": "Lecture 4 — slide 16"
  },
  {
   "id": "mx156",
   "stem": "The lecture says risk communication is as important as risk assessment and risk management.",
   "tf": true,
   "correct": 0,
   "why": "That is the group-discussion line on the risk-perception slide, and it links to informed consent.",
   "ref": "Lecture 4 — slide 13"
  },
  {
   "id": "mx157",
   "stem": "Getting informed consent, in the lecture, requires risk communication to the public.",
   "tf": true,
   "correct": 0,
   "why": "The slide ties the two directly: consent cannot be informed without communication of the risk.",
   "ref": "Lecture 4 — slide 13"
  },
  {
   "id": "mx158",
   "stem": "Emergency procedures should be based on human factors engineering, which takes account of how people react and interact under stress.",
   "tf": true,
   "correct": 0,
   "why": "That is the third implication of the safe-exit concept.",
   "ref": "Lecture 4 — slide 22"
  },
  {
   "id": "mx159",
   "stem": "Utilitarianism, in the lecture, adopts a long-term view and usually does not reduce good and bad to dollars.",
   "tf": true,
   "correct": 0,
   "why": "Both are on the utilitarianism-versus-cost-benefit slide, along with equal weighing of everyone affected.",
   "ref": "Lecture 5 — slide 8"
  },
  {
   "id": "mx160",
   "stem": "Cost-benefit analysis, in the lecture, weighs the interests of each affected person equally and gives no preference to the corporation.",
   "tf": true,
   "correct": 1,
   "why": "That is utilitarianism; the slide criticises cost-benefit analysis for asking whose good is promoted and how it is measured.",
   "ref": "Lecture 5 — slide 8"
  },
  {
   "id": "mx161",
   "stem": "Act-utilitarianism applies the theory differently in different situations, while rule-utilitarianism applies a set of rules regardless of the situation.",
   "tf": true,
   "correct": 0,
   "why": "The slide defines the two that way, with the example of keeping the public ignorant versus a rule of informing the public.",
   "ref": "Lecture 5 — slide 9"
  },
  {
   "id": "mx162",
   "stem": "The lecture treats human rights and legal rights as the same thing.",
   "tf": true,
   "correct": 1,
   "why": "It says human rights are more general than legal rights, which are what the law allows, and asks what makes them differ.",
   "ref": "Lecture 5 — slide 11"
  },
  {
   "id": "mx163",
   "stem": "The lecture treats loyalty as a virtue guided by virtue theory, and says utilitarianism guides the choice when different loyalties conflict.",
   "tf": true,
   "correct": 0,
   "why": "That is the worked example at the end of the moral frameworks lecture.",
   "ref": "Lecture 5 — slide 25"
  },
  {
   "id": "mx164",
   "stem": "A regulatory body imposes requirements, restrictions and conditions on the activities it regulates.",
   "tf": true,
   "correct": 0,
   "why": "That is part of the definition, alongside issuing publications and being independent of other arms of government.",
   "ref": "Lecture 6 — slide 15"
  },
  {
   "id": "mx165",
   "stem": "The lecture says it is illegal for a practising engineer to jeopardise public safety in any way.",
   "tf": true,
   "correct": 0,
   "why": "That sentence opens the second licensure slide, before the enforcement measures.",
   "ref": "Lecture 6 — slide 6"
  },
  {
   "id": "mx166",
   "stem": "The first edition of the Boiler and Pressure Vessel Code was issued in 1914 and published in 1915, after two boiler explosions in Massachusetts shoe factories.",
   "tf": true,
   "correct": 0,
   "why": "The slide dates the explosions to Brockton in 1905 and Lynn in 1906, then the code to 1914 and 1915.",
   "ref": "Lecture 6 — slide 29"
  },
  {
   "id": "mx167",
   "stem": "ASME published the first edition of BPVC Section III on nuclear vessels in 1953.",
   "tf": true,
   "correct": 1,
   "why": "The year is 1963, and the section has since expanded to cover almost all pressure and liquid storage components at a nuclear site.",
   "ref": "Lecture 6 — slide 29"
  },
  {
   "id": "mx168",
   "stem": "A community accepts a risk it chose for itself but rejects an identical risk imposed on it. Which factor explains the difference?",
   "options": [
    "Whether the risk is accepted voluntarily",
    "Whether the victims are identifiable",
    "The cost of the risk",
    "The amount of information available"
   ],
   "correct": 0,
   "why": "Voluntary acceptance is the first factor, and the slide remarks that people prefer being the subject of their own experiment.",
   "ref": "Lecture 4 — slide 11"
  },
  {
   "id": "mx169",
   "stem": "Which of these is the source of uncertainty the lecture attributes to the sales and applications engineer?",
   "options": [
    "Product applications",
    "The purpose of the design",
    "Material problems in manufacturing",
    "The choice of safety factor"
   ],
   "correct": 0,
   "why": "The three sources are the purpose of the design, manufacturing and material problems, and product applications, one for each of the three engineers.",
   "ref": "Lecture 4 — slide 16"
  },
  {
   "id": "mx170",
   "stem": "A designer issues an operating manual for residents in dense technical language. Which requirement does that fail?",
   "options": [
    "That consent be based on information presented in an understandable form",
    "That the manual be notarised",
    "That the manual be approved by the contractor",
    "That the manual be kept confidential"
   ],
   "correct": 0,
   "why": "Informed consent requires information a rational person would want, presented in understandable form, and risk communication is what delivers it.",
   "ref": "Lecture 3-1 — slide 16"
  },
  {
   "id": "mx171",
   "stem": "A company calls its product safe because its risks stay within the code limits. Which definition of safety does the lecture prefer over that?",
   "options": [
    "Safe if the risks, fully known, would be judged acceptable by a reasonable person in light of settled value principles",
    "Safe if the code limits are met",
    "Safe if no accident has occurred yet",
    "Safe if the insurer accepts the risk"
   ],
   "correct": 0,
   "why": "That is the better definition on the concept-of-safety slide, which the code-limit answer does not satisfy on its own.",
   "ref": "Lecture 4 — slide 5"
  },
  {
   "id": "mx172",
   "stem": "Why does the lecture tie utilitarianism for engineers to holding paramount the safety, health and welfare of the public?",
   "options": [
    "Because that duty maximises the good of everyone affected, giving each equal consideration",
    "Because the law requires that wording",
    "Because clients insist on it",
    "Because it protects the firm from liability"
   ],
   "correct": 0,
   "why": "The slide moves from the definition of utilitarianism straight to that professional duty as its engineering form.",
   "ref": "Lecture 5 — slide 7"
  },
  {
   "id": "mx173",
   "stem": "A firm argues that because local law does not protect privacy, collecting customer data raises no ethical question. Which theory answers that argument?",
   "options": [
    "Rights ethics, since human rights are more general than legal rights",
    "Cost-benefit analysis",
    "Virtue ethics alone",
    "Self-realization ethics"
   ],
   "correct": 0,
   "why": "The lecture lists a right to privacy among human rights and separates human rights from what the law allows.",
   "ref": "Lecture 5 — slides 10-11"
  },
  {
   "id": "mx174",
   "stem": "What is the lecture's list of important duties meant to illustrate?",
   "options": [
    "Duty ethics, which respects the autonomy of individuals",
    "Utilitarianism",
    "Virtue ethics",
    "Self-realization ethics"
   ],
   "correct": 0,
   "why": "The list runs from don't kill to do your duty, under the definition of duty ethics as respecting autonomy.",
   "ref": "Lecture 5 — slides 12-13"
  },
  {
   "id": "mx175",
   "stem": "An engineer is appraised as competent, honest and fair, but he never speaks up when a design is wrong. Which virtue from the lecture's list is missing?",
   "options": [
    "Courage",
    "Humility",
    "Loyalty",
    "Competence"
   ],
   "correct": 0,
   "why": "Courage is on the virtues list, and staying silent about a wrong design is the case where it is needed.",
   "ref": "Lecture 5 — slide 14"
  },
  {
   "id": "mx176",
   "stem": "According to the IEEE lifecycle, when does a standards project begin?",
   "options": [
    "When there is a need for an idea or concept to be standardised",
    "When the previous standard expires",
    "When a ballot of all members is requested",
    "When a regulator orders it"
   ],
   "correct": 0,
   "why": "The slide says projects start when an idea or concept needs standardising, broad or very specific, and that consensus is then required.",
   "ref": "Lecture 6 — slide 31"
  },
  {
   "id": "mx177",
   "stem": "An engineer signs and seals a calculation issued for a study estimate. What does the lecture say that carries?",
   "options": [
    "Legal responsibility for the work",
    "No responsibility, since it is only an estimate",
    "Responsibility only if the client asks for it",
    "Responsibility only once construction begins"
   ],
   "correct": 0,
   "why": "Only a licensed engineer may sign such documents, and a licensed engineer takes legal responsibility for the work.",
   "ref": "Lecture 6 — slide 5"
  },
  {
   "id": "mx178",
   "stem": "The lecture says 50% of a project's success comes from careful preparation during contract negotiations and the other 50% from managing the implementation of the contracts.",
   "tf": true,
   "correct": 0,
   "why": "That split is on the why-contracts slide, and it is why contract basics are taught to engineers.",
   "ref": "Lecture 7 — slide 11"
  },
  {
   "id": "mx179",
   "stem": "A termination clause specifies how, and for what reasons, the contractor or the client can end the agreement.",
   "tf": true,
   "correct": 0,
   "why": "That is the fourth function of a contract, with the valid reasons listed under it.",
   "ref": "Lecture 7 — slide 15"
  },
  {
   "id": "mx180",
   "stem": "Natural disasters and one party's breach of contract are given as valid reasons for termination.",
   "tf": true,
   "correct": 0,
   "why": "The slide lists convenience issues, natural disasters, and breach or default, and asks that the contract say how such events are handled.",
   "ref": "Lecture 7 — slide 15"
  },
  {
   "id": "mx181",
   "stem": "In a cost-plus contract the fee can be fixed, a percentage of the costs, or a sliding or fluctuating fee.",
   "tf": true,
   "correct": 0,
   "why": "The slide gives those three forms of the fee on top of the reimbursed costs.",
   "ref": "Lecture 7 — slide 20"
  },
  {
   "id": "mx182",
   "stem": "A subcontract is usually for work of a specialised or industry-specific nature that the main contractor lacks the expertise for.",
   "tf": true,
   "correct": 0,
   "why": "That is the definition on the management-relationship slide, set against internal contracts.",
   "ref": "Lecture 7 — slide 18"
  },
  {
   "id": "mx183",
   "stem": "FIDIC's Particular Conditions may be used for project-specific sub-clauses, while the non-project-specific clauses should not be modified.",
   "tf": true,
   "correct": 0,
   "why": "The slide says FIDIC gives guidance on where Particular Conditions apply, and lists the clauses that should not be changed.",
   "ref": "Lecture 7 — slide 25"
  },
  {
   "id": "mx184",
   "stem": "FIDIC is the international federation of consulting engineers, which publishes contracts and business practice documents used globally.",
   "tf": true,
   "correct": 0,
   "why": "That is the background slide's description of the organisation.",
   "ref": "Lecture 7 — slide 23"
  },
  {
   "id": "mx185",
   "stem": "Arbitration is more formal than mediation but less formal than litigation.",
   "tf": true,
   "correct": 0,
   "why": "The arbitration slide places it between the two on formality.",
   "ref": "Lecture 8 — slide 8"
  },
  {
   "id": "mx186",
   "stem": "The arbitrator considers the evidence presented by both sides, including expert engineering reports, before making a final determination.",
   "tf": true,
   "correct": 0,
   "why": "That is the process the slide describes, ending in a binding award.",
   "ref": "Lecture 8 — slide 8"
  },
  {
   "id": "mx187",
   "stem": "Litigation is described as typically a last resort because of its cost and time.",
   "tf": true,
   "correct": 0,
   "why": "The methods slide calls it a last resort for exactly those reasons.",
   "ref": "Lecture 8 — slide 7"
  },
  {
   "id": "mx188",
   "stem": "In the lecture, both the individual engineer and the engineering firm can be held liable.",
   "tf": true,
   "correct": 0,
   "why": "That is the first key aspect, with professional liability insurance often covering the firm and its employees.",
   "ref": "Lecture 8 — slide 26"
  },
  {
   "id": "mx189",
   "stem": "The lecture says a professional liability policy is often used to cover claims against the firm and its employees.",
   "tf": true,
   "correct": 0,
   "why": "The who-can-be-held-liable point says exactly that, and adds that personal liability can still attach to the individual.",
   "ref": "Lecture 8 — slide 26"
  },
  {
   "id": "mx190",
   "stem": "One of SDG-13's six climate-positive actions is making societies and people more resilient through a transition that is fair to all and leaves no one behind.",
   "tf": true,
   "correct": 0,
   "why": "That is the green economy action on the SDG-13 slide.",
   "ref": "Lecture 9 — slide 20"
  },
  {
   "id": "mx191",
   "stem": "The polluter pays principle, in the lecture, responds to producers externalising the costs of their activities.",
   "tf": true,
   "correct": 0,
   "why": "The slide says much environmental harm comes from externalised costs, so regulation forces polluters to bear the real costs, though they are hard to calculate.",
   "ref": "Lecture 9 — slide 31"
  },
  {
   "id": "mx192",
   "stem": "The air protection part of the environment law takes account of open burning of waste, pesticide spraying, and excavation, construction or demolition work.",
   "tf": true,
   "correct": 0,
   "why": "Those are among the points the law's air chapter lists, with vehicle and engine use and fuel burning.",
   "ref": "Egyptian laws — Environment Law 4/1994, air environment"
  },
  {
   "id": "mx193",
   "stem": "A contract on a two-year project, paid for up front by the client, states no deadline for total completion. Which function is deficient?",
   "options": [
    "Period of performance",
    "Scope of work",
    "Payment",
    "Termination"
   ],
   "correct": 0,
   "why": "The period of performance gives the expected time frame and the deadline for total completion, which matters most when the client has paid at the start.",
   "ref": "Lecture 7 — slide 14"
  },
  {
   "id": "mx194",
   "stem": "A turnkey contract covers which range of work?",
   "options": [
    "Establishment of the project, engineering, procurement of equipment, and construction",
    "Design only",
    "Operation of the finished plant only",
    "Maintenance after handover only"
   ],
   "correct": 0,
   "why": "The slide defines turnkey as all the works of an investment project from establishment through engineering and procurement to construction.",
   "ref": "Lecture 7 — slide 21"
  },
  {
   "id": "mx195",
   "stem": "What does the lecture say about who learns of an arbitration and its result?",
   "options": [
    "The proceedings and the resolution are confidential and private",
    "They are public unless the parties object",
    "They are published in the official gazette",
    "They are sealed for ten years and then published"
   ],
   "correct": 0,
   "why": "Confidentiality is the reason the slide gives for businesses choosing arbitration, alongside choosing an expert decision-maker.",
   "ref": "Lecture 8 — slide 19"
  },
  {
   "id": "mx196",
   "stem": "A claim alleges that a design did not meet safety or functionality standards. Which scope item of civil liability is that?",
   "options": [
    "Design failure",
    "Negligence in performing services",
    "Misrepresentation",
    "Errors and omissions in advice"
   ],
   "correct": 0,
   "why": "The scope list separates design failures from negligence, errors and omissions, and misrepresentation.",
   "ref": "Lecture 8 — slide 25"
  },
  {
   "id": "mx197",
   "stem": "Which of these is a key area of criminal liability connected with conditions on site?",
   "options": [
    "Failure to comply with health and safety laws where an accident causes serious injury or death",
    "Late payment to a supplier",
    "A dispute over variations",
    "A breach of the arbitration clause"
   ],
   "correct": 0,
   "why": "Worksite safety violations are a key area, and they can lead to criminal negligence charges.",
   "ref": "Lecture 8 — slide 31"
  },
  {
   "id": "mx198",
   "stem": "What consequences does the lecture list for a finding of criminal liability?",
   "options": [
    "Imprisonment, fines and penalties, loss or suspension of license, and reputational damage",
    "A warning from the professional body",
    "Compulsory insurance for the firm",
    "A civil settlement only"
   ],
   "correct": 0,
   "why": "Those four are on the consequences slide, which ends by asking whether the reader cares.",
   "ref": "Lecture 8 — slide 32"
  },
  {
   "id": "mx199",
   "stem": "A state sets aside land in its natural state, so that development needs a federal agency's approval. Which type of environmental law is that?",
   "options": [
    "A set-aside scheme",
    "Command-and-control legislation",
    "An economic incentive",
    "An assessment mandate"
   ],
   "correct": 0,
   "why": "Set-aside schemes keep lands and waters in their natural state, with the US federal lands as the slide's example.",
   "ref": "Lecture 9 — slide 29"
  },
  {
   "id": "mx200",
   "stem": "An environmental impact statement must analyse the impact and consider a range of alternatives. Which alternative does the lecture single out?",
   "options": [
    "The no-action alternative",
    "The cheapest alternative",
    "The fastest alternative",
    "The government's preferred alternative"
   ],
   "correct": 0,
   "why": "The slide names the so-called no-action alternative among the alternatives that must be considered.",
   "ref": "Lecture 9 — slide 27"
  },
  {
   "id": "mx201",
   "stem": "Under the companies law as the file shows it, what follows the notarisation of the contract and the deposit of capital?",
   "options": [
    "Sending the documents to the investment authority and publishing in the official gazette",
    "The company may begin operating at once",
    "Registration with the engineering syndicate",
    "Approval by the environment ministry"
   ],
   "correct": 0,
   "why": "The incorporation steps run through the articles and memorandum, notarisation, the bank account and capital, then the investment authority and publication.",
   "ref": "Egyptian laws — Companies Law 159/1981"
  },
  {
   "id": "mx202",
   "stem": "The public contracting law's comparison table sets the general tender against the limited tender on which basis?",
   "options": [
    "Whether participation is open or restricted",
    "Whether the price is lump sum or unit rate",
    "Whether arbitration applies",
    "Whether the works are civil or electrical"
   ],
   "correct": 0,
   "why": "The table compares the tenders by the scope of participation, general or limited, and by reach, local or international, with the practice as the negotiated route.",
   "ref": "Egyptian laws — Public contracting law, comparison table"
  },
  {
   "id": "mx203",
   "stem": "The deck's four pillars are operations, finance, marketing and human resources.",
   "tf": true,
   "correct": 0,
   "why": "The functions slide names those four as the primary functional pillars every business model relies on.",
   "ref": "Business 1 — slide 13"
  },
  {
   "id": "mx204",
   "stem": "Operations covers manufacturing, supply chains, quality control, inventory tracking and logistics.",
   "tf": true,
   "correct": 0,
   "why": "Those are the key tasks listed under operations and production, with efficiency and low waste as the goal.",
   "ref": "Business 1 — slide 15"
  },
  {
   "id": "mx205",
   "stem": "The goal of the marketing function, in the deck, is to keep the business solvent.",
   "tf": true,
   "correct": 1,
   "why": "Solvency is the finance goal; marketing's goal is to attract and retain customers and build brand awareness.",
   "ref": "Business 1 — slides 15-16"
  },
  {
   "id": "mx206",
   "stem": "The deck says an owner cannot be good at only one function: cash flow, customers and quality have to be managed at the same time.",
   "tf": true,
   "correct": 0,
   "why": "That is the balancing-the-pillars point on the art of keeping a business open.",
   "ref": "Business 1 — slide 17"
  },
  {
   "id": "mx207",
   "stem": "The deck places the societal and relationship era after the marketing orientation, in the modern period.",
   "tf": true,
   "correct": 0,
   "why": "The history slide runs production, product, selling, marketing, then societal and relationship as the modern era.",
   "ref": "Business 2 — slide 2"
  },
  {
   "id": "mx208",
   "stem": "In the marketing orientation, the first step is to design the value proposition.",
   "tf": true,
   "correct": 1,
   "why": "The first step is to understand and research the market; creating the value proposition comes second.",
   "ref": "Business 2 — slide 4"
  },
  {
   "id": "mx209",
   "stem": "Promotion is the fourth P, and the deck treats it as how value is communicated to the customer.",
   "tf": true,
   "correct": 0,
   "why": "The 7Ps slide defines promotion as how value is communicated, next to product, price and place.",
   "ref": "Business 3 — slide 2"
  },
  {
   "id": "mx210",
   "stem": "In the 4Ps, price is what the customer gives.",
   "tf": true,
   "correct": 0,
   "why": "The slide sets product as what the customer receives and price as what the customer gives.",
   "ref": "Business 3 — slide 2"
  },
  {
   "id": "mx211",
   "stem": "The BCG matrix classifies products by market share and market growth.",
   "tf": true,
   "correct": 0,
   "why": "The four cells are built from high or low share crossed with high or low growth.",
   "ref": "Business 3 — slide 9"
  },
  {
   "id": "mx212",
   "stem": "Segmentation by age, income and location uses the demographic and geographic bases.",
   "tf": true,
   "correct": 0,
   "why": "Age and income are demographic and location is geographic, two of the four bases.",
   "ref": "Business 3 — slide 3"
  },
  {
   "id": "mx213",
   "stem": "SWOT appears in the market-research slide under the decision step, not under data collection.",
   "tf": true,
   "correct": 0,
   "why": "The data column lists surveys, interviews, focus groups, observation and secondary data; SWOT sits in the decision column.",
   "ref": "Business 2 — slide 12"
  },
  {
   "id": "mx214",
   "stem": "The deck treats needs, wants and demands as the same thing.",
   "tf": true,
   "correct": 1,
   "why": "Its takeaways say needs, wants and demands are different, and the final question asks what makes a want a demand.",
   "ref": "Business 3 — slide 22"
  },
  {
   "id": "mx215",
   "stem": "The deck's closing question asks who the customer is, what need is being solved, what makes it a demand, the 7Ps, and what the SWOT says.",
   "tf": true,
   "correct": 0,
   "why": "That is the final question on the takeaways slide, applied to launching a new textile product.",
   "ref": "Business 3 — slide 22"
  },
  {
   "id": "mx216",
   "stem": "The deck says the factory with the lower cost per unit always earns the higher total profit.",
   "tf": true,
   "correct": 1,
   "why": "The deck compares total sales against total expenses, which is what decides profit in its examples.",
   "ref": "Business 4 — slide 15"
  },
  {
   "id": "mx217",
   "stem": "On the deck's method, the whole cost of a machine is charged as an expense in the year of purchase.",
   "tf": true,
   "correct": 1,
   "why": "Depreciation allocates the cost over the useful life instead of charging it all in the first year.",
   "ref": "Business 5 — slide 11"
  },
  {
   "id": "mx218",
   "stem": "A firm logs customer complaints and follows product faults after sale. Which of the four pillars does that sit in?",
   "options": [
    "Operations",
    "Finance",
    "Human resources",
    "Marketing"
   ],
   "correct": 0,
   "why": "Quality control and following the product sit inside operations and production, whose goal is efficient, low-waste output.",
   "ref": "Business 1 — slide 15"
  },
  {
   "id": "mx219",
   "stem": "A firm has a finished product the market did not ask for, and raises its advertising and sales pressure to move the stock. Which orientation is that?",
   "options": [
    "Selling",
    "Production",
    "Product",
    "Marketing"
   ],
   "correct": 0,
   "why": "The selling orientation starts from what has been produced and pushes it with advertising, promotion and sales effort.",
   "ref": "Business 2 — slide 3"
  },
  {
   "id": "mx220",
   "stem": "Which pairing of orientation and era is correct?",
   "options": [
    "Product orientation, 1930s to 1940s",
    "Production orientation, 1950s onward",
    "Selling orientation, 1900 to 1930s",
    "Marketing orientation, 1930s to 1940s"
   ],
   "correct": 0,
   "why": "Production is about 1900 to the 1930s, product the 1930s to 1940s, selling the 1930s to 1950s, and marketing from the 1950s.",
   "ref": "Business 2 — slide 2"
  },
  {
   "id": "mx221",
   "stem": "A firm divides its market by lifestyle and personal values. Which segmentation base is that?",
   "options": [
    "Psychographic",
    "Demographic",
    "Geographic",
    "Behavioural"
   ],
   "correct": 0,
   "why": "Lifestyle and values are psychographic; age and income are demographic, and purchase behaviour is behavioural.",
   "ref": "Business 3 — slide 3"
  },
  {
   "id": "mx222",
   "stem": "A product has low share and low growth and is a financial burden, yet the firm keeps it because another product cannot be sold without it. How does the deck treat that case?",
   "options": [
    "It accepts keeping it as the stated exception for a dog",
    "It classifies it as a cash cow",
    "It classifies it as a question mark",
    "It says the product is a star"
   ],
   "correct": 0,
   "why": "Dogs are generally eliminated, unless keeping one is necessary because another key product cannot be sold without it.",
   "ref": "Business 3 — slide 13"
  },
  {
   "id": "mx223",
   "stem": "Which set gives the three elements the 7Ps add to the 4Ps, in the deck's order?",
   "options": [
    "People, process, physical evidence",
    "Product, price, place",
    "Promotion, people, profit",
    "Process, price, packaging"
   ],
   "correct": 0,
   "why": "The added Ps are people, process and physical evidence, for service businesses where experience and delivery matter.",
   "ref": "Business 3 — slide 2"
  },
  {
   "id": "mx224",
   "stem": "Firm A has sales of 1 million and total expenses of 950,000. Firm B has sales of 700,000 and expenses of 650,000. What does the comparison show?",
   "options": [
    "They are equally profitable, at 50,000 each",
    "A is ahead by 50,000",
    "B is ahead by 50,000",
    "A is ahead by 300,000"
   ],
   "correct": 0,
   "why": "Both make 50,000, so the higher sales volume tells you nothing about profitability on its own, which is the deck's point.",
   "ref": "Business 4 — slide 15"
  },
  {
   "id": "mx225",
   "stem": "A plant's total manufacturing cost is 180,000 pounds for 300 units. What is the unit cost?",
   "options": [
    "600",
    "60",
    "540",
    "1,800"
   ],
   "correct": 0,
   "why": "Product costing divides total manufacturing cost by units produced: 180,000 over 300 gives 600.",
   "ref": "Business 5 — slide 4"
  },
  {
   "id": "mx226",
   "stem": "A machine costs 400,000 pounds with a 5-year life and zero residual value. What is the annual straight-line depreciation?",
   "options": [
    "80,000",
    "40,000",
    "100,000",
    "20,000"
   ],
   "correct": 0,
   "why": "400,000 over 5 years gives 80,000 a year.",
   "ref": "Business 5 — slide 11"
  },
  {
   "id": "mx227",
   "stem": "A firm's assets are 6 million pounds and its equity is 4 million. What are its liabilities?",
   "options": [
    "2 million",
    "10 million",
    "1.5 million",
    "4 million"
   ],
   "correct": 0,
   "why": "Liabilities are assets minus equity: 6 million minus 4 million gives 2 million.",
   "ref": "Business 4 — slides 4-6"
  },
  {
   "id": "mx228",
   "stem": "The lecture defines a risk as the potential that something unwanted and harmful may occur, covering bodily harm, economic loss and environmental degradation.",
   "tf": true,
   "correct": 0,
   "why": "That is the definition on the risk slide, which then lists what causes technological risk.",
   "ref": "Lecture 4 — slide 10"
  },
  {
   "id": "mx229",
   "stem": "Delayed job completion, faulty products and economically or environmentally injurious solutions are given as causes of technological risk.",
   "tf": true,
   "correct": 0,
   "why": "Those three are listed under the risk definition as what produces it.",
   "ref": "Lecture 4 — slide 10"
  },
  {
   "id": "mx230",
   "stem": "The lecture presents the safety factor as one of the ways engineers cope with working from only partial knowledge.",
   "tf": true,
   "correct": 0,
   "why": "Partial ignorance is the first similarity to an experiment, and the slide names the importance of the safety factor under it.",
   "ref": "Lecture 3-1 — slide 6"
  },
  {
   "id": "mx231",
   "stem": "The lecture says knowledge management, review reports and lessons learned are needed if engineers are to learn from past projects.",
   "tf": true,
   "correct": 0,
   "why": "The learning-from-the-past slide lists those as what is needed, beyond relying on one's own results.",
   "ref": "Lecture 3-1 — slide 7"
  },
  {
   "id": "mx232",
   "stem": "The lecture says handbooks and computer programs can be relied on without knowing the limits of their tables and algorithms.",
   "tf": true,
   "correct": 1,
   "why": "It says the opposite: relying on them without knowing their limits is not enough.",
   "ref": "Lecture 3-1 — slide 7"
  },
  {
   "id": "mx233",
   "stem": "The four implications for engineers as social experimenters include accepting accountability for the results of projects.",
   "tf": true,
   "correct": 0,
   "why": "Accountability is the fourth implication, after protecting human subjects, staying aware of the experimental nature, and personal involvement.",
   "ref": "Lecture 3-1 — slide 18"
  },
  {
   "id": "mx234",
   "stem": "The lecture says ethical theories are needed because engineers will always face new ethical problems.",
   "tf": true,
   "correct": 0,
   "why": "That is why the lecture turns to guidelines and problem-solving strategies, which is what the theories are.",
   "ref": "Lecture 5 — slide 3"
  },
  {
   "id": "mx235",
   "stem": "The lecture says utilitarianism is applied to environmental impact assessment through risk-benefit analysis, not cost-benefit analysis.",
   "tf": true,
   "correct": 0,
   "why": "The slide says that applying utilitarianism needs risk-benefit analysis rather than cost-benefit analysis, especially in environmental impact work.",
   "ref": "Lecture 5 — slide 8"
  },
  {
   "id": "mx236",
   "stem": "The lecture says a regulator should be independent of other arms of government so that it can protect the public and uphold public confidence.",
   "tf": true,
   "correct": 0,
   "why": "Independence and those two functions are both on the regulatory-body slide.",
   "ref": "Lecture 6 — slide 15"
  },
  {
   "id": "mx237",
   "stem": "The lecture's list of FIDIC non-project-specific clauses includes liability for errors in the drawings or employer's requirements, and liability for unforeseeable physical conditions.",
   "tf": true,
   "correct": 0,
   "why": "Both are on the list of clauses that should not be modified, alongside site access, permits, labour conditions, delays by authorities, defects liability and dispute procedures.",
   "ref": "Lecture 7 — slide 26"
  },
  {
   "id": "mx238",
   "stem": "The lecture says the contract's scope of work should state the parts of the project the contracted engineer is not to handle.",
   "tf": true,
   "correct": 0,
   "why": "The scope section asks for each task and its deadline, the vision and end goal, and a clear statement of what the engineer is not taking on.",
   "ref": "Lecture 7 — slide 14"
  },
  {
   "id": "mx239",
   "stem": "The lecture says the confidentiality of an engineering investigation is inherent to the expert's work, but the findings become evidence in proceedings.",
   "tf": true,
   "correct": 0,
   "why": "That sentence closes the investigation slide, which is why the report is written in a structured way.",
   "ref": "Lecture 8 — slide 15"
  },
  {
   "id": "mx240",
   "stem": "The lecture says arbitration is chosen partly because the parties can tailor the procedure to their needs.",
   "tf": true,
   "correct": 0,
   "why": "Flexibility is one of the comparison points, with speed and confidentiality.",
   "ref": "Lecture 8 — slide 20"
  },
  {
   "id": "mx241",
   "stem": "The lecture names technology assessment, incentives and taxes as the government's tools in environmental ethics.",
   "tf": true,
   "correct": 0,
   "why": "The government paragraph of the players slide lists those three, with laws and regulations as the lightning rod of controversy.",
   "ref": "Lecture 9 — slide 11"
  },
  {
   "id": "mx242",
   "stem": "The lecture says communities at local and state level have a special responsibility to conserve natural resources and beauty for future generations.",
   "tf": true,
   "correct": 0,
   "why": "That is the communities paragraph on the players slide.",
   "ref": "Lecture 9 — slide 11"
  },
  {
   "id": "mx243",
   "stem": "Which of these is the procedural difference between arbitration and litigation that the lecture draws?",
   "options": [
    "Arbitration can be tailored to the parties' needs, while litigation follows fixed rules of procedure and evidence",
    "Litigation can be tailored while arbitration is fixed",
    "Both follow the same rules of procedure",
    "Neither has any rules of procedure"
   ],
   "correct": 0,
   "why": "Litigation carries established rules of procedure and evidence; arbitration can be shaped to the dispute.",
   "ref": "Lecture 8 — slides 18-20"
  },
  {
   "id": "mx244",
   "stem": "Why does the lecture say arbitration suits technical disputes?",
   "options": [
    "The parties can choose an arbitrator with subject-matter expertise, and the proceedings stay private",
    "It is always cheaper than litigation",
    "It allows a full appeal on the facts",
    "It is run by the court on the parties' behalf"
   ],
   "correct": 0,
   "why": "Choosing the decision-maker for expertise and keeping the matter private are both advantages the comparison slide gives.",
   "ref": "Lecture 8 — slides 19-22"
  },
  {
   "id": "mx245",
   "stem": "Which of these is one of the three functions of an environmental assessment mandate?",
   "options": [
    "Identifying the threshold of impact at which an assessment is required",
    "Setting the tax rate on emissions",
    "Creating a market in pollution permits",
    "Setting aside land in its natural state"
   ],
   "correct": 0,
   "why": "The mandate identifies the threshold, sets the goals of the assessment, and requires that the assessment be considered before proceeding.",
   "ref": "Lecture 9 — slide 27"
  },
  {
   "id": "mx246",
   "stem": "Which of these does the lecture list as a type of environmental law alongside command-and-control legislation and economic incentives?",
   "options": [
    "Assessment mandates",
    "Criminal prosecution of engineers",
    "Trade union regulation",
    "Arbitration of disputes"
   ],
   "correct": 0,
   "why": "The six types are command-and-control, assessment mandates, economic incentives, set-aside schemes, the precautionary principle and polluter pays.",
   "ref": "Lecture 9 — slide 25"
  },
  {
   "id": "mx247",
   "stem": "A public body runs a tender with a technical offer first and contracting second. Which law governs it, and what is the second stage?",
   "options": [
    "The law regulating contracts concluded by public bodies, with contracting as the second stage",
    "The arbitration law, with an award as the second stage",
    "The companies law, with incorporation as the second stage",
    "The labour law, with a contract of employment as the second stage"
   ],
   "correct": 0,
   "why": "The file's public contracting section presents the two-stage tender in exactly that order, with a chapter on the institutional organisation of public contracting.",
   "ref": "Egyptian laws — Public contracting law"
  },
  {
   "id": "mx248",
   "stem": "In the arbitration law as the file presents it, what does Part One hold?",
   "options": [
    "General provisions",
    "The arbitration agreement",
    "The enforcement of awards",
    "The arbitrators' fees"
   ],
   "correct": 0,
   "why": "Part One is general provisions and Part Two is the arbitration agreement.",
   "ref": "Egyptian laws — Arbitration law, Part One"
  },
  {
   "id": "mx249",
   "stem": "The environment law's water part divides pollution sources into which two chapters?",
   "options": [
    "Pollution from ships and pollution from land-based sources",
    "Oil pollution and chemical pollution",
    "River pollution and sea pollution",
    "Domestic pollution and industrial pollution"
   ],
   "correct": 0,
   "why": "The first chapter covers ships, with oil, harmful substances and sewage; the second covers land-based sources.",
   "ref": "Egyptian laws — Environment Law 4/1994, water environment"
  },
  {
   "id": "mx250",
   "stem": "What is the practical use of a risk-benefit analysis in a public project, as the lecture defines it?",
   "options": [
    "Deciding whether the project or product is worth the risks associated with its use",
    "Calculating the contractor's fee",
    "Choosing the construction method",
    "Setting the project schedule"
   ],
   "correct": 0,
   "why": "The definition is a study of the risks, the benefits, and whether the project is worth the risks, which is how public works are justified.",
   "ref": "Lecture 4 — slide 19"
  }
 ]
};
