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
